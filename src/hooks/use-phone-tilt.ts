import { useFocusEffect } from 'expo-router';
import { DeviceMotion } from 'expo-sensors';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';

import { amplitudeFromTilt, smoothTilt, tiltAngle } from '@/lib/tilt-math';

export function usePhoneTilt() {
  const [status, setStatus] = useState<'idle' | 'starting' | 'active'>('idle');
  const [amplitude, setAmplitude] = useState(1.5);
  const [error, setError] = useState<string | null>(null);
  const [upright, setUpright] = useState(false);
  const [calibration, setCalibration] = useState(0);
  const attempt = useRef(0);
  const focused = useRef(true);
  const pending = useRef(false);
  const subscription = useRef<ReturnType<typeof DeviceMotion.addListener> | null>(null);
  const neutral = useRef<number | null>(null);
  const lastEvent = useRef(0);
  const last = useRef({ angle: null as number | null, orientation: 0, received: 0 });
  const smoothed = useRef(1.5);
  const receivedAt = useRef(0);
  const stop = useCallback(() => {
    attempt.current += 1; pending.current = false;
    subscription.current?.remove(); subscription.current = null;
    last.current.received = 0;
    setStatus('idle'); setUpright(false);
  }, []);
  useFocusEffect(useCallback(() => {
    focused.current = true;
    return () => { focused.current = false; stop(); };
  }, [stop]));
  useEffect(() => {
    const listener = AppState.addEventListener('change', (state) => {
      if (state === 'background' || (state === 'inactive' && subscription.current)) stop();
    });
    return () => listener.remove();
  }, [stop]);
  useEffect(() => {
    if (status !== 'active') return;
    const started = Date.now();
    const timer = setInterval(() => {
      if (Date.now() - Math.max(started, lastEvent.current) > 5000) {
        stop(); setError('No usable tilt signal. Hold the phone upright and try again, or use the manual controls.');
        return;
      }
      // The sensor updates refs at 25 Hz. Publish the numeric readout at 10 Hz;
      // WaveGraph animates between readings without 25 React screen renders/s.
      setAmplitude(Math.round(smoothed.current * 100) / 100);
      setUpright(last.current.angle !== null && Date.now() - last.current.received < 400);
    }, 100);
    return () => clearInterval(timer);
  }, [status, stop]);
  const start = useCallback(async () => {
    if (pending.current || subscription.current) return false;
    pending.current = true;
    const id = ++attempt.current;
    const cancelled = () => !focused.current || id !== attempt.current;
    setStatus('starting'); setError(null); setUpright(false);
    neutral.current = null; last.current = { angle: null, orientation: 0, received: 0 };
    lastEvent.current = 0;
    receivedAt.current = 0;
    try {
      // Request from the button gesture, before the web availability probe.
      const permission = await DeviceMotion.requestPermissionsAsync();
      if (cancelled()) return false;
      if (!permission.granted) throw new Error('Motion access was not allowed. You can still use voice or manual controls.');
      const available = await DeviceMotion.isAvailableAsync();
      if (cancelled()) return false;
      if (!available) throw new Error('Tilt is unavailable here. Try Expo Go on your phone, or use the manual controls.');
      DeviceMotion.setUpdateInterval(40);
      subscription.current = DeviceMotion.addListener((measurement) => {
        if (cancelled()) return;
        lastEvent.current = Date.now();
        const gravity = measurement.accelerationIncludingGravity;
        const linear = measurement.acceleration;
        // Remove hand acceleration when the platform provides it. Gravity
        // gives a stable lean; a small hand movement should not jerk the wave.
        const angle = gravity ? tiltAngle(gravity.x - (linear?.x ?? 0), gravity.y - (linear?.y ?? 0), gravity.z - (linear?.z ?? 0), measurement.orientation ?? 0) : null;
        if (angle === null) { last.current.received = 0; last.current.angle = null; return; }
        if (neutral.current === null || last.current.orientation !== (measurement.orientation ?? 0)) {
          neutral.current = angle; smoothed.current = 1.5;
          setCalibration((value) => value + 1);
        }
        last.current = { angle, orientation: measurement.orientation ?? 0, received: Date.now() };
        const next = amplitudeFromTilt(angle, neutral.current);
        const dt = receivedAt.current ? Math.min(150, Date.now() - receivedAt.current) : 40;
        smoothed.current = smoothTilt(smoothed.current, next, dt);
        receivedAt.current = Date.now();
      });
      pending.current = false; setStatus('active'); return true;
    } catch (failure) {
      if (!cancelled()) {
        stop(); setError(failure instanceof Error ? failure.message : 'Tilt could not start. Use voice or manual controls.');
      }
      return false;
    }
  }, [stop]);
  const calibrate = useCallback(() => {
    if (last.current.angle === null || Date.now() - last.current.received > 400) return;
    neutral.current = last.current.angle; smoothed.current = 1.5;
    setAmplitude(1.5); setCalibration((value) => value + 1);
  }, []);
  const isFresh = useCallback(() => last.current.received > 0 && Date.now() - last.current.received < 400, []);
  return { amplitude, active: status === 'active', busy: status === 'starting', upright, calibration, error, start, stop, calibrate, isFresh };
}
