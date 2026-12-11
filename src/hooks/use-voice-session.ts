import { createAudioPlayer } from 'expo-audio';
import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState, Platform } from 'react-native';

import { amplitudeFromSamples } from '@/lib/wave-math';
import { VOICE_LIMIT_SECONDS } from '@/lib/voice-wav';

export type VoiceClip = { uri: string; duration: number; dispose: () => void };
export type VoiceRecording = { finish: () => Promise<VoiceClip | null>; discard: () => void };
type Capture = { release: () => void; record: () => VoiceRecording };
type AudioPlayer = ReturnType<typeof createAudioPlayer>;

export type CaptureRequest = {
  onSamples: (samples: Float32Array) => void;
  onStopped: () => void;
  isCancelled: () => boolean;
  setPermissionPromptOpen: (open: boolean) => void;
};
export type StartCapture = (request: CaptureRequest) => Promise<Capture | null>;

export function useVoiceSession(beginCapture: StartCapture) {
  const [status, setStatus] = useState<'idle' | 'starting' | 'listening'>('idle');
  const [amplitude, setAmplitude] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [recordingStatus, setRecordingStatus] = useState<'idle' | 'recording' | 'finishing'>('idle');
  const [clip, setClip] = useState<VoiceClip | null>(null);
  const [recordingError, setRecordingError] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const playback = useRef<{ player: AudioPlayer; subscription: ReturnType<AudioPlayer['addListener']> } | null>(null);
  const operation = useRef(0);
  const focused = useRef(true);
  const openingCapture = useRef(false);
  const pending = useRef(false);
  const permissionPromptOpen = useRef(false);
  const capture = useRef<Capture | null>(null);
  const recording = useRef<VoiceRecording | null>(null);
  const finishing = useRef<VoiceRecording | null>(null);
  const latestClip = useRef<VoiceClip | null>(null);
  const latest = useRef({ value: 0, received: 0 });
  const smoothed = useRef(0);

  const stopPlayback = useCallback(() => {
    const active = playback.current;
    if (!active) return;
    playback.current = null;
    active.subscription.remove();
    active.player.pause();
    active.player.release();
    setPlaying(false);
  }, []);

  const deleteClip = useCallback(() => {
    stopPlayback();
    latestClip.current?.dispose();
    latestClip.current = null;
    setClip(null);
  }, [stopPlayback]);

  const togglePlayback = useCallback(() => {
    if (playback.current) { stopPlayback(); return; }
    const current = latestClip.current;
    if (!current || !focused.current || pending.current || capture.current || finishing.current) return;
    setRecordingError(null);
    try {
      // Create the player from the tap, after web rendering and microphone capture end.
      const player = createAudioPlayer(current.uri, { allowsExternalPlayback: false });
      const subscription = player.addListener('playbackStatusUpdate', (event) => {
        if (event.didJustFinish || event.error || event.mediaServicesDidReset) stopPlayback();
        if (event.error || event.mediaServicesDidReset) setRecordingError('Could not play the clip. Please try again.');
      });
      playback.current = { player, subscription };
      setPlaying(true);
      player.play();
    } catch {
      stopPlayback();
      setRecordingError('Could not play the clip. Please try again.');
    }
  }, [stopPlayback]);

  const stop = useCallback((keepClip = true) => {
    operation.current += 1;
    const activeCapture = capture.current;
    const activeRecording = recording.current;
    capture.current = null;
    recording.current = null;
    pending.current = false;
    permissionPromptOpen.current = false;

    if (!keepClip) {
      activeRecording?.discard();
      finishing.current = null;
      setRecordingStatus('idle');
      setRecordingError(null);
      deleteClip();
    } else if (activeRecording) {
      finishing.current = activeRecording;
      setRecordingStatus('finishing');
      void activeRecording.finish().then((next) => {
        if (finishing.current !== activeRecording) { next?.dispose(); return; }
        if (!next) {
          setRecordingError('No audio was captured. Try a slightly longer recording.');
          return;
        }
        latestClip.current?.dispose();
        latestClip.current = next;
        setClip(next);
      }).catch(() => {
        if (finishing.current === activeRecording) setRecordingError('Could not finish the recording. Please try again.');
      }).finally(() => {
        if (finishing.current !== activeRecording) return;
        finishing.current = null;
        setRecordingStatus('idle');
      });
    }
    activeCapture?.release();
    setStatus('idle');
  }, [deleteClip]);

  useFocusEffect(useCallback(() => {
    focused.current = true;
    return () => { focused.current = false; stop(false); };
  }, [stop]));

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      // Android can report its permission activity as backgrounding the app.
      if (Platform.OS === 'android' && permissionPromptOpen.current) return;
      if (state === 'background' || (state === 'inactive' && !pending.current)) stop(false);
    });
    return () => subscription.remove();
  }, [stop]);

  useEffect(() => {
    if (status !== 'listening') return;
    const started = Date.now();
    const timer = setInterval(() => {
      if (Date.now() - Math.max(started, latest.current.received) > 5000) {
        stop();
        setError('No microphone signal arrived. Try again or use the manual controls.');
        return;
      }
      const target = latest.current.value;
      smoothed.current += (target - smoothed.current) * (target > smoothed.current ? 0.45 : 0.22);
      setAmplitude(Math.round(smoothed.current * 100) / 100);
    }, 80);
    const timeout = setTimeout(() => { stop(); setError('The microphone paused after one minute. Start again whenever you like.'); }, VOICE_LIMIT_SECONDS * 1000);
    return () => { clearInterval(timer); clearTimeout(timeout); };
  }, [status, stop]);

  const startRecording = useCallback(() => {
    if (!focused.current || !capture.current || recording.current || finishing.current) return;
    setRecordingError(null);
    try {
      recording.current = capture.current.record();
      setRecordingStatus('recording');
    } catch {
      setRecordingError('Could not start recording. You can still use the live graph.');
    }
  }, []);

  const start = useCallback(async (recordVoice = false) => {
    if (!focused.current || openingCapture.current || capture.current || finishing.current) return false;
    stopPlayback();
    openingCapture.current = true;
    pending.current = true;
    const attempt = ++operation.current;
    const cancelled = () => !focused.current || attempt !== operation.current;
    setStatus('starting');
    setError(null);
    setAmplitude(0);
    smoothed.current = 0;
    latest.current = { value: 0, received: 0 };
    try {
      const nextCapture = await beginCapture({
        isCancelled: cancelled,
        setPermissionPromptOpen: (open) => {
          if (!cancelled()) permissionPromptOpen.current = open;
        },
        onSamples: (samples) => {
          if (!cancelled()) latest.current = { value: amplitudeFromSamples(samples), received: Date.now() };
        },
        onStopped: () => {
          if (!cancelled()) { stop(); setError('The microphone stopped. Start again or continue with the manual controls.'); }
        },
      });
      if (cancelled()) { nextCapture?.release(); return false; }
      pending.current = false;
      if (!nextCapture) { setStatus('idle'); return false; }
      capture.current = nextCapture;
      setStatus('listening');
      if (recordVoice) startRecording();
      return true;
    } catch (failure) {
      if (!cancelled()) {
        pending.current = false;
        setStatus('idle');
        setError(failure instanceof Error ? failure.message : 'The microphone could not start. You can use the manual controls.');
      }
      return false;
    } finally {
      openingCapture.current = false;
    }
  }, [beginCapture, startRecording, stop, stopPlayback]);

  const isFresh = useCallback(() => latest.current.received > 0 && Date.now() - latest.current.received < 400, []);
  return {
    amplitude, listening: status === 'listening', busy: status === 'starting', error, start, stop, isFresh,
    clip, recordingStatus, recordingError, startRecording, deleteClip, playing, togglePlayback,
  };
}
