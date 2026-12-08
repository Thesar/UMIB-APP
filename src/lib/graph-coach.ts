import type { ExperimentSnapshot, functionInfo } from './wave-math';

type FunctionInfo = ReturnType<typeof functionInfo>;
export type GuidedExplanation = {
  formula: string;
  explanation: string;
  reflectionHint: string;
  prediction: { question: string; expected: number; explanation: string };
};

const exampleX = { sin: 'π/2', cos: '0', tan: 'π/4', cot: 'π/4', sec: '0', csc: 'π/2' } as const;

// This is a transparent, deterministic study guide, not an LLM or a grade.
// The function metadata comes from the same definition as the displayed graph.
export function explainExperiment(snapshot: ExperimentSnapshot, reflection: string, info: FunctionInfo): GuidedExplanation {
  const a = snapshot.amplitude;
  if (!Number.isFinite(a) || a < 0 || a > 3 || info.id !== (snapshot.functionId ?? 'sin')) throw new Error('The frozen experiment is invalid.');
  const text = reflection.trim();
  if (!text || text.length > 800) throw new Error('Write a reflection between 1 and 800 characters.');
  const formula = `y = ${a.toFixed(2)} ${info.id}(x)`;
  const point = exampleX[info.id];
  const scale = a === 0 ? 'The graph is flat wherever the function is defined.'
    : a === 1 ? 'Your graph matches the A = 1 reference: its defined y-values are unchanged.'
      : a < 1 ? `Your defined y-values are ${a.toFixed(2)} times the A = 1 reference, so the graph is compressed vertically.`
        : `Your defined y-values are ${a.toFixed(2)} times the A = 1 reference, so the graph is stretched vertically.`;
  const period = a === 0 ? `At A = 0, the period label ${info.period} describes the base function; the defined parts of your graph are flat.`
    : `The base period stays ${info.period}.`;
  const shape = info.bounded ? `For ${info.name.toLowerCase()}, A is amplitude.`
    : `${info.name} is unbounded, so A is a vertical scale, not a finite amplitude. Its undefined points stay in the same places.`;
  const explanation = `${scale} ${shape} ${period} At x = ${point}, ${info.id}(x) = 1, so your y-value is ${a.toFixed(2)}.`;

  const mentionsHeight = /\b(amplitude|height|peaks?|tall(?:er)?|short(?:er)?|stretch\w*|vertical\w*|y[ -]?values?)\b/i.test(text);
  const mentionsPeriod = /\b(period|repet\w*|frequen\w*|cycles?|spacing|asymptot\w*)\b/i.test(text);
  // We acknowledge topics mentioned, never mark prose as understood/correct.
  // Even a wrong claim like "A doubles the frequency" gets the fixed fact.
  const reflectionHint = text.split(/\s+/).length < 6
    ? `Try adding a concrete observation: compare your A = ${a.toFixed(2)} graph with A = 1, then describe a defined y-value and the spacing.`
    : !info.bounded && /\bamplitude\b/i.test(text)
      ? `You mentioned amplitude. Keep the distinction explicit for ${info.name.toLowerCase()}: it has no finite amplitude; A scales its defined y-values and leaves its asymptotes fixed.`
      : mentionsHeight && mentionsPeriod
        ? `You mentioned both vertical shape and repetition or gaps. Check your wording against ${formula}: A scales the defined y-values; it does not change the base period or move asymptotes.`
        : mentionsPeriod
          ? `You focused on repetition or gaps. With A > 0, changing A leaves the base period and asymptote positions fixed. Add what changed in the defined y-values.`
          : mentionsHeight
            ? `You described the vertical shape. Add the comparison at x = ${point}, where y = ${a.toFixed(2)}, and explain what stayed the same in the spacing.`
            : `Make your explanation specific to ${formula}. Describe how a defined y-value compares with A = 1 and what happens to the base period.`;

  const nextA = a === 0 ? 1 : a < 1 ? 2 : a < 2 ? 0.5 : 1;
  return {
    formula, explanation, reflectionHint,
    prediction: {
      question: `If A became ${nextA.toFixed(2)}, what would y be at x = ${point} in y = A ${info.id}(x)?`,
      expected: nextA,
      explanation: `At x = ${point}, ${info.id}(x) = 1. Multiply by A: y = ${nextA.toFixed(2)} × 1 = ${nextA.toFixed(2)}.`,
    },
  };
}

export function checkPrediction(input: string, expected: number): 'empty' | 'invalid' | 'correct' | 'retry' {
  const text = input.trim().replace(',', '.');
  if (!text) return 'empty';
  if (!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(text) || !Number.isFinite(Number(text))) return 'invalid';
  return Math.abs(Number(text) - expected) < 0.005 ? 'correct' : 'retry';
}
