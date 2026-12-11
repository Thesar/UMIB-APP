import { useCallback } from 'react';

import { useVoiceSession } from './use-voice-session';
import type { StartCapture, VoiceClip, VoiceRecording } from './use-voice-session';

function recordVoice(media: MediaStream): VoiceRecording {
  const recorder = new MediaRecorder(media);
  const chunks: Blob[] = [];
  const startedAt = performance.now();
  let failed = false;
  let stopped = false;
  let resolveStop: (() => void) | undefined;
  recorder.ondataavailable = ({ data }) => { if (data.size) chunks.push(data); };
  recorder.onstop = () => {
    stopped = true;
    resolveStop?.();
  };
  recorder.onerror = () => { failed = true; resolveStop?.(); };
  recorder.start();

  return {
    discard() {
      recorder.ondataavailable = null;
      if (recorder.state !== 'inactive') recorder.stop();
    },
    async finish(): Promise<VoiceClip | null> {
      const finishedAt = performance.now();
      if (!stopped && !failed) {
        await new Promise<void>((resolve) => {
          const timeout = setTimeout(() => { failed = true; resolve(); }, 3000);
          resolveStop = () => { clearTimeout(timeout); resolve(); };
          if (recorder.state !== 'inactive') recorder.stop();
        });
      }
      recorder.ondataavailable = null;
      recorder.onstop = null;
      recorder.onerror = null;
      if (failed) throw new Error('Recording could not finish.');
      if (!chunks.length) return null;
      const uri = URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType || chunks[0].type }));
      return { uri, duration: (finishedAt - startedAt) / 1000, dispose: () => URL.revokeObjectURL(uri) };
    },
  };
}

export function useMicrophone() {
  const begin = useCallback<StartCapture>(async ({ onSamples, onStopped, isCancelled }) => {
    if (!navigator.mediaDevices?.getUserMedia || typeof AudioContext === 'undefined') {
      throw new Error('Microphone access needs a supported browser on HTTPS or localhost. The manual controls work here too.');
    }
    let media: MediaStream | undefined;
    const context = new AudioContext();
    let timer: ReturnType<typeof setInterval> | undefined;
    let source: MediaStreamAudioSourceNode | undefined;
    const cleanup = () => {
      if (timer) clearInterval(timer);
      source?.disconnect();
      media?.getTracks().forEach((track) => { track.onended = null; track.stop(); });
      void context.close().catch(() => undefined);
    };
    try {
      media = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: false }, video: false });
      const stream = media;
      if (isCancelled()) { cleanup(); return null; }
      source = context.createMediaStreamSource(stream);
      const analyser = context.createAnalyser();
      analyser.fftSize = 1024;
      source.connect(analyser);
      await context.resume();
      if (isCancelled()) { cleanup(); return null; }
      const samples = new Float32Array(analyser.fftSize);
      timer = setInterval(() => { analyser.getFloatTimeDomainData(samples); onSamples(samples); }, 60);
      media.getTracks().forEach((track) => { track.onended = onStopped; });
      return { release: cleanup, record: () => recordVoice(stream) };
    } catch (failure) {
      cleanup();
      if (failure instanceof DOMException && failure.name === 'NotAllowedError') {
        throw new Error('Microphone access is off. Allow it in your browser, or use the manual controls.');
      }
      throw new Error('The microphone could not start. Try again, or use the manual controls.');
    }
  }, []);
  return useVoiceSession(begin);
}
