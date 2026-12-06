export const MAX_AMPLITUDE = 3;
export const TARGET_AMPLITUDE = 2;
export const PERIOD = 2 * Math.PI;
export type InputSource = 'voice' | 'tilt' | 'manual';
export const inputLabels: Record<InputSource, string> = { voice: 'Microphone', tilt: 'Phone tilt', manual: 'Manual controls' };
const SINE_POINTS = Array.from({ length: 181 }, (_, index) => ({
  x: 28 + index / 180 * 344,
  height: Math.sin(-PERIOD + index / 180 * PERIOD * 2) * 31,
}));

export function clampAmplitude(value: number) {
  'worklet';
  return Number.isFinite(value) ? Math.max(0, Math.min(MAX_AMPLITUDE, value)) : 0;
}

// Relative microphone energy controls a generated sine graph. This is neither
// a calibrated sound-pressure reading nor a plot of the captured audio samples.
export function amplitudeFromSamples(samples: ArrayLike<number>) {
  if (!samples.length) return 0;
  let energy = 0;
  for (let index = 0; index < samples.length; index += 1) {
    const sample = Number.isFinite(samples[index]) ? Math.max(-1, Math.min(1, samples[index])) : 0;
    energy += sample * sample;
  }
  const rms = Math.sqrt(energy / samples.length);
  const decibels = 20 * Math.log10(Math.max(rms, 0.000001));
  return clampAmplitude(((decibels + 55) / 40) * MAX_AMPLITUDE);
}

export function sineValue(x: number, amplitude: number) {
  'worklet';
  return clampAmplitude(amplitude) * Math.sin(x);
}

export function sinePath(amplitude: number) {
  'worklet';
  // A fixed domain and scale make changes in height comparable across frames.
  const bounded = clampAmplitude(amplitude);
  const points = SINE_POINTS.map((point, index) => {
    const screenY = 128 - point.height * bounded;
    return `${index === 0 ? 'M' : 'L'}${point.x.toFixed(2)},${screenY.toFixed(2)}`;
  });
  return points.join(' ');
}

export type ExperimentSnapshot = {
  amplitude: number;
  source: InputSource;
  targetReached: boolean;
  targetAmplitude?: number;
  completedChallenges?: number;
};

export function experimentNote(snapshot: ExperimentSnapshot, reflection: string) {
  const explanation = reflection.trim();
  if (!explanation || explanation.length > 800) throw new Error('Write an explanation between 1 and 800 characters.');
  const amplitude = clampAmplitude(snapshot.amplitude).toFixed(2);
  return `Amplitude Studio | ${inputLabels[snapshot.source]}\n`
    + `Frozen graph: y = ${amplitude} sin(x). Sine period: 2π.\n`
    + `Challenge A = ${snapshot.targetAmplitude ?? TARGET_AMPLITUDE}: ${snapshot.targetReached ? 'reached' : 'not reached'}.\n`
    + (snapshot.completedChallenges !== undefined ? `Targets held for 3s: ${snapshot.completedChallenges}/3.\n` : '')
    + `\n${explanation}`;
}
