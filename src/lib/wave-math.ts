export const MAX_AMPLITUDE = 3;
export const TARGET_AMPLITUDE = 2;
export const PERIOD = 2 * Math.PI;
export type InputSource = 'voice' | 'tilt' | 'manual';
export const inputLabels: Record<InputSource, string> = { voice: 'Microphone', tilt: 'Phone tilt', manual: 'Manual controls' };
export function clampAmplitude(value: number) {
  'worklet';
  return Number.isFinite(value) ? Math.max(0, Math.min(MAX_AMPLITUDE, value)) : 0;
}
export type TrigFunction = 'sin' | 'cos' | 'tan' | 'cot' | 'sec' | 'csc';
export const TRIG_FUNCTIONS = [
  { id: 'sin', name: 'Sine', label: 'sin', period: '2π', bounded: true, description: 'Sine crosses zero at x = 0. Change A to grow or shrink its peaks; the spacing stays the same.' },
  { id: 'cos', name: 'Cosine', label: 'cos', period: '2π', bounded: true, description: 'Cosine starts at y = A when x = 0. Like sine, its amplitude is A and its base period is 2π.' },
  { id: 'tan', name: 'Tangent', label: 'tan', period: 'π', bounded: false, description: 'tan(x) = sin(x) / cos(x). It is undefined where cosine is zero. A stretches its y-values; tangent has no finite amplitude.' },
  { id: 'cot', name: 'Cotangent', label: 'cot', period: 'π', bounded: false, description: 'cot(x) = cos(x) / sin(x). It is undefined where sine is zero. Its branches decrease, and A controls their vertical scale.' },
  { id: 'sec', name: 'Secant', label: 'sec', period: '2π', bounded: false, description: 'sec(x) = 1 / cos(x). Its separate branches never cross zero. The gaps stay where cosine is zero as A changes.' },
  { id: 'csc', name: 'Cosecant', label: 'csc', period: '2π', bounded: false, description: 'csc(x) = 1 / sin(x). Its separate branches never cross zero. The gaps stay where sine is zero as A changes.' },
] as const;
export function functionInfo(id: TrigFunction = 'sin') { return TRIG_FUNCTIONS.find((item) => item.id === id)!; }

export function trigValue(x: number, amplitude: number, id: TrigFunction = 'sin'): number | null {
  const sin = Math.sin(x), cos = Math.cos(x);
  if (!Number.isFinite(x)) return null;
  if ((id === 'tan' || id === 'sec') && Math.abs(cos) < 1e-8) return null;
  if ((id === 'cot' || id === 'csc') && Math.abs(sin) < 1e-8) return null;
  const unit = id === 'sin' ? sin : id === 'cos' ? cos : id === 'tan' ? sin / cos : id === 'cot' ? cos / sin : id === 'sec' ? 1 / cos : 1 / sin;
  return clampAmplitude(amplitude) * unit;
}

export function asymptotes(id: TrigFunction): number[] {
  if (id === 'tan' || id === 'sec') return [-1.5, -0.5, 0.5, 1.5].map((value) => value * Math.PI);
  if (id === 'cot' || id === 'csc') return [-2, -1, 0, 1, 2].map((value) => value * Math.PI);
  return [];
}
const TRIG_POINTS = Object.fromEntries(TRIG_FUNCTIONS.map(({ id }) => [id, Array.from({ length: 181 }, (_, index) => {
  const angle = -PERIOD + index / 180 * PERIOD * 2;
  return {
    x: 28 + index / 180 * 344, value: trigValue(angle, 1, id),
    branch: id === 'tan' || id === 'sec' ? Math.floor((angle + Math.PI / 2) / Math.PI) : id === 'cot' || id === 'csc' ? Math.floor(angle / Math.PI) : 0,
  };
})])) as Record<TrigFunction, { x: number; value: number | null; branch: number }[]>;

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

export function graphPath(amplitude: number, id: TrigFunction = 'sin') {
  'worklet';
  // Fixed scales, explicit branch boundaries, and clipping prevent a line
  // from connecting opposite sides of a pole, including at very small A.
  const bounded = clampAmplitude(amplitude);
  let path = '', drawing = false, branch = 0;
  for (const point of TRIG_POINTS[id]) {
    if (point.value === null || Math.abs(point.value * bounded) > 3.35) { drawing = false; continue; }
    const screenY = 128 - point.value * bounded * 31;
    path += `${drawing && branch === point.branch ? ' L' : ' M'}${point.x.toFixed(2)},${screenY.toFixed(2)}`;
    drawing = true; branch = point.branch;
  }
  return path.trim();
}
export function sinePath(amplitude: number) { return graphPath(amplitude, 'sin'); }

export type ExperimentSnapshot = {
  amplitude: number;
  source: InputSource;
  targetReached: boolean;
  targetAmplitude?: number;
  completedChallenges?: number;
  functionId?: TrigFunction;
};

export function experimentNote(snapshot: ExperimentSnapshot, reflection: string) {
  const explanation = reflection.trim();
  if (!explanation || explanation.length > 800) throw new Error('Write an explanation between 1 and 800 characters.');
  const amplitude = clampAmplitude(snapshot.amplitude).toFixed(2);
  const info = functionInfo(snapshot.functionId);
  return `${info.name} Studio | ${inputLabels[snapshot.source]}\n`
    + `Frozen graph: y = ${amplitude} ${info.id}(x). Base period: ${info.period}.\n`
    + (snapshot.completedChallenges === 0 && snapshot.targetAmplitude === undefined
      ? 'Free exploration. No target challenge attempted.\n'
      : `Challenge A = ${snapshot.targetAmplitude ?? TARGET_AMPLITUDE}: ${snapshot.targetReached ? 'reached' : 'not reached'}.\n`)
    + (snapshot.completedChallenges !== undefined ? `Targets held for 3s: ${snapshot.completedChallenges}/3.\n` : '')
    + `\n${explanation}`;
}
