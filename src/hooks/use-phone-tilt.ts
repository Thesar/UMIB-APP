import { useFocusEffect } from 'expo-router';
import { Accelerometer, DeviceMotion } from 'expo-sensors';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState, Platform } from 'react-native';

import { amplitudeFromTilt, androidTiltAngle, smoothTilt, tiltAngle } from '@/lib/tilt-math';

export function usePhoneTilt() {
  const [status, setStatus] = useState<'idle' | 'starting' | 'active'>('idle');
  const [amplitude, setAmplitude] = useState(1.5);
  const [error, setError] = useState<string | null>(null);
  const [upright, setUpright] = useState(false);
  const [calibration, setCalibration] = useState(0);
  const attempt = useRef(0);
  const focused = useRef(true);
  const pending = useRef(false);
  const subscription = useRef<{ remove: () => void } | null>(null);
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
      const android = Platform.OS === 'android';
      if (!android) {
        const permission = await DeviceMotion.requestPermissionsAsync();
        if (cancelled()) return false;
        if (!permission.granted) throw new Error('Motion access was not allowed. You can still use voice or manual controls.');
      }
      const sensor = android ? Accelerometer : DeviceMotion;
      const available = await sensor.isAvailableAsync();
      if (cancelled()) return false;
      if (!available) throw new Error('This device has no available tilt sensor. You can use the manual controls.');
      sensor.setUpdateInterval(40);
      const updateTilt = (angle: number | null, orientation: number) => {
        if (cancelled()) return;
        lastEvent.current = Date.now();
        if (angle === null) { last.current.received = 0; last.current.angle = null; return; }
        if (neutral.current === null || last.current.orientation !== orientation) {
          neutral.current = angle; smoothed.current = 1.5;
          setCalibration((value) => value + 1);
        }
        last.current = { angle, orientation, received: Date.now() };
        const next = amplitudeFromTilt(angle, neutral.current);
        const dt = receivedAt.current ? Math.min(150, Date.now() - receivedAt.current) : 40;
        smoothed.current = smoothTilt(smoothed.current, next, dt);
        receivedAt.current = Date.now();
      };
      if (android) {
        // Android is portrait-locked. The accelerometer needs no activity permission.
        subscription.current = Accelerometer.addListener(({ x, y, z }) => {
          updateTilt(androidTiltAngle(x, y, z), 0);
        });
      } else {
        subscription.current = DeviceMotion.addListener((measurement) => {
          const gravity = measurement.accelerationIncludingGravity;
          const linear = measurement.acceleration;
          const orientation = measurement.orientation ?? 0;
          const angle = gravity ? tiltAngle(gravity.x - (linear?.x ?? 0), gravity.y - (linear?.y ?? 0), gravity.z - (linear?.z ?? 0), orientation) : null;
          updateTilt(angle, orientation);
        });
      }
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
