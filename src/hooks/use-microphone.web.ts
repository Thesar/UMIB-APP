import { useCallback } from 'react';

import { useVoiceSession } from './use-voice-session';
import type { StartCapture } from './use-voice-session';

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
      // There is no MediaRecorder and no file or network destination.
      media = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: false }, video: false });
      if (isCancelled()) { cleanup(); return () => undefined; }
      source = context.createMediaStreamSource(media);
      const analyser = context.createAnalyser();
      analyser.fftSize = 1024;
      source.connect(analyser);
      await context.resume();
      if (isCancelled()) { cleanup(); return () => undefined; }
      const samples = new Float32Array(analyser.fftSize);
      timer = setInterval(() => { analyser.getFloatTimeDomainData(samples); onSamples(samples); }, 60);
      media.getTracks().forEach((track) => { track.onended = onStopped; });
      return cleanup;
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
