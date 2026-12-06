export const HOLD_MS = 3000;
export const TARGET_TOLERANCE = 0.2;
export const WAVE_TARGETS = [
  { amplitude: 0.75, title: 'A gentle ripple', hint: 'Make a smaller wave. Try a softer voice or lean toward the shorter side.' },
  { amplitude: 2.25, title: 'Reach a little higher', hint: 'Grow the peaks. Use a little more voice energy or tilt toward the taller side.' },
  { amplitude: 1.5, title: 'Find the middle', hint: 'Come back halfway. Same spacing, a different height.' },
] as const;

export type HoldState = { startedAt: number | null; lastAt: number | null; elapsed: number; completed: boolean };
export function emptyHold(): HoldState { return { startedAt: null, lastAt: null, elapsed: 0, completed: false }; }

// A continuous hold needs fresh, in-range observations. A delayed JS timer must
// never turn time spent backgrounded or disconnected into a completed challenge.
export function advanceHold(previous: HoldState, now: number, amplitude: number, target: number, ready: boolean): HoldState {
  if (previous.completed) return previous;
  if (!ready || !Number.isFinite(now) || !Number.isFinite(amplitude) || Math.abs(amplitude - target) > TARGET_TOLERANCE + 1e-9) return emptyHold();
  const uninterrupted = previous.lastAt !== null && now >= previous.lastAt && now - previous.lastAt <= 350;
  const startedAt = uninterrupted && previous.startedAt !== null ? previous.startedAt : now;
  const elapsed = Math.min(HOLD_MS, now - startedAt);
  return { startedAt, lastAt: now, elapsed, completed: elapsed >= HOLD_MS };
}
