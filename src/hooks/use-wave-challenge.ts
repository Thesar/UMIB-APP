import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useEffectEvent, useRef, useState } from 'react';
import { AppState } from 'react-native';

import { advanceHold, emptyHold } from '@/lib/studio-challenge';

export function useWaveChallenge({ enabled, amplitude, target, ready, isFresh, roundKey, onComplete }: {
  enabled: boolean; amplitude: number; target: number; ready: boolean; isFresh: () => boolean; roundKey: string;
  onComplete: (amplitude: number) => void;
}) {
  const state = useRef(emptyHold());
  const key = `${roundKey}:${target}:${enabled}:${ready}`;
  const [frame, setFrame] = useState({ key: '', hold: emptyHold() });
  const focused = useRef(true);
  const foreground = useRef(AppState.currentState !== 'background' && AppState.currentState !== 'inactive');
  const reset = useCallback(() => { state.current = emptyHold(); setFrame({ key: '', hold: emptyHold() }); }, []);
  useFocusEffect(useCallback(() => {
    focused.current = true;
    return () => { focused.current = false; reset(); };
  }, [reset]));
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (status) => {
      foreground.current = status === 'active';
      if (!foreground.current) reset();
    });
    return () => subscription.remove();
  }, [reset]);
  const tick = useEffectEvent(() => {
    const next = advanceHold(state.current, Date.now(), amplitude, target,
      ready && focused.current && foreground.current && isFresh());
    const justCompleted = next.completed && !state.current.completed;
    if (next.elapsed !== state.current.elapsed || next.startedAt !== state.current.startedAt || justCompleted) setFrame({ key, hold: next });
    state.current = next;
    if (justCompleted) onComplete(amplitude);
  });
  useEffect(() => {
    state.current = emptyHold();
    if (!enabled) return;
    const timer = setInterval(tick, 100);
    return () => clearInterval(timer);
  }, [enabled, key]);
  return frame.key === key ? frame.hold : emptyHold();
}
