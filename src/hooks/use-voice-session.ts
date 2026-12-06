import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';

import { amplitudeFromSamples } from '@/lib/wave-math';

export type CaptureRequest = {
  onSamples: (samples: Float32Array) => void;
  onStopped: () => void;
  isCancelled: () => boolean;
};
export type StartCapture = (request: CaptureRequest) => Promise<() => void>;

export function useVoiceSession(beginCapture: StartCapture) {
  const [status, setStatus] = useState<'idle' | 'starting' | 'listening'>('idle');
  const [amplitude, setAmplitude] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const operation = useRef(0);
  const focused = useRef(true);
  const pending = useRef(false);
  const release = useRef<(() => void) | null>(null);
  const latest = useRef({ value: 0, received: 0 });
  const smoothed = useRef(0);

  const stop = useCallback(() => {
    operation.current += 1;
    const cleanup = release.current;
    release.current = null;
    pending.current = false;
    cleanup?.();
    setStatus('idle');
  }, []);

  useFocusEffect(useCallback(() => {
    focused.current = true;
    return () => { focused.current = false; stop(); };
  }, [stop]));

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      // A permission dialog can briefly make iOS inactive during startup.
      if (state === 'background' || (state === 'inactive' && release.current)) stop();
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
    const timeout = setTimeout(() => { stop(); setError('The microphone paused after one minute. Start again whenever you like.'); }, 60000);
    return () => { clearInterval(timer); clearTimeout(timeout); };
  }, [status, stop]);

  const start = useCallback(async () => {
    if (pending.current || release.current) return false;
    pending.current = true;
    const attempt = ++operation.current;
    const cancelled = () => !focused.current || attempt !== operation.current;
    setStatus('starting');
    setError(null);
    setAmplitude(0);
    smoothed.current = 0;
    latest.current = { value: 0, received: 0 };
    try {
      const cleanup = await beginCapture({
        isCancelled: cancelled,
        onSamples: (samples) => {
          if (!cancelled()) latest.current = { value: amplitudeFromSamples(samples), received: Date.now() };
        },
        onStopped: () => {
          if (!cancelled()) { stop(); setError('The microphone stopped. Start again or continue with the manual controls.'); }
        },
      });
      if (cancelled()) { cleanup(); return false; }
      release.current = cleanup;
      pending.current = false;
      setStatus('listening');
      return true;
    } catch (failure) {
      if (!cancelled()) {
        pending.current = false;
        setStatus('idle');
        setError(failure instanceof Error ? failure.message : 'The microphone could not start. You can use the manual controls.');
      }
      return false;
    }
  }, [beginCapture, stop]);

  const isFresh = useCallback(() => latest.current.received > 0 && Date.now() - latest.current.received < 400, []);
  return { amplitude, listening: status === 'listening', busy: status === 'starting', error, start, stop, isFresh };
}
