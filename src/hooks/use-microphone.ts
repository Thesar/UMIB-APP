import { AudioModule, setAudioModeAsync, useAudioStream } from 'expo-audio';
import { useCallback, useRef } from 'react';

import { useVoiceSession } from './use-voice-session';
import type { StartCapture } from './use-voice-session';

let audioModeQueue: Promise<void> = Promise.resolve();
function updateAudioMode(mode: Parameters<typeof setAudioModeAsync>[0]) {
  const next = audioModeQueue.then(() => setAudioModeAsync(mode));
  audioModeQueue = next.catch(() => undefined);
  return next;
}

export function useMicrophone() {
  const receive = useRef<(samples: Float32Array) => void>(() => undefined);
  const { stream } = useAudioStream({
    sampleRate: 16000, channels: 1, encoding: 'float32',
    onBuffer: (buffer) => receive.current(new Float32Array(buffer.data)),
  });

  const begin = useCallback<StartCapture>(async ({ onSamples, onStopped, isCancelled }) => {
    const permission = await AudioModule.requestRecordingPermissionsAsync();
    if (isCancelled()) return () => undefined;
    if (!permission.granted) throw new Error('Microphone access is off. Use the manual controls, or enable microphone access in your device settings.');
    receive.current = onSamples;
    let active = true;
    const resetAudioMode = () => { void updateAudioMode({ allowsRecording: false }).catch(() => undefined); };
    const cleanup = () => {
      if (!active) return;
      active = false;
      receive.current = () => undefined;
      subscription.remove();
      try { stream.stop(); } catch { /* Already released by the native lifecycle. */ }
      resetAudioMode();
    };
    const subscription = stream.addListener('audioStreamStatus', (status) => {
      if (active && !status.isStreaming) onStopped();
    });
    try {
      await updateAudioMode({ allowsRecording: true, playsInSilentMode: true, shouldPlayInBackground: false, allowsBackgroundRecording: false });
      if (isCancelled()) { cleanup(); return () => undefined; }
      await stream.start();
      if (isCancelled()) { cleanup(); return () => undefined; }
      return cleanup;
    } catch {
      cleanup();
      throw new Error('The microphone could not start. Try again, or use the manual controls.');
    }
  }, [stream]);

  return useVoiceSession(begin);
}
