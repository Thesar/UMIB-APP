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
export function explainExperiment(snapshot: ExperimentSnapshot, reflection: string | null, info: FunctionInfo, language: 'en' | 'sq' = 'en'): GuidedExplanation {
  const a = snapshot.amplitude;
  if (!Number.isFinite(a) || a < 0 || a > 3 || info.id !== (snapshot.functionId ?? 'sin')) throw new Error('The frozen experiment is invalid.');
  const text = reflection?.trim() ?? '';
  if (reflection !== null && (!text || text.length > 800)) throw new Error('Write a reflection between 1 and 800 characters.');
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

  const mentionsHeight = /\b(amplitud|height|peaks?|tall|short|stretch|vertika|vertical|lart[eë]s|kulm|shkall[eë]z|y[ -]?value)/i.test(text);
  const mentionsPeriod = /\b(period|repet|frequen|cycles?|spacing|asymptot|p[eë]rs[eë]rit|frekuenc|asimptot|larg[eë]si)/i.test(text);
  // We acknowledge topics mentioned, never mark prose as understood/correct.
  // Even a wrong claim like "A doubles the frequency" gets the fixed fact.
  const reflectionHint = text.split(/\s+/).length < 6
    ? `Try adding a concrete observation: compare your A = ${a.toFixed(2)} graph with A = 1, then describe a defined y-value and the spacing.`
    : !info.bounded && /\bamplitud/i.test(text)
      ? `You mentioned amplitude. Keep the distinction explicit for ${info.name.toLowerCase()}: it has no finite amplitude; A scales its defined y-values and leaves its asymptotes fixed.`
      : mentionsHeight && mentionsPeriod
        ? `You mentioned both vertical shape and repetition or gaps. Check your wording against ${formula}: A scales the defined y-values; it does not change the base period or move asymptotes.`
        : mentionsPeriod
          ? `You focused on repetition or gaps. With A > 0, changing A leaves the base period and asymptote positions fixed. Add what changed in the defined y-values.`
          : mentionsHeight
            ? `You described the vertical shape. Add the comparison at x = ${point}, where y = ${a.toFixed(2)}, and explain what stayed the same in the spacing.`
            : `Make your explanation specific to ${formula}. Describe how a defined y-value compares with A = 1 and what happens to the base period.`;

  const nextA = a === 0 ? 1 : a < 1 ? 2 : a < 2 ? 0.5 : 1;
  if (language === 'sq') {
    const name = { sin: 'sinusin', cos: 'kosinusin', tan: 'tangjenten', cot: 'kotangjenten', sec: 'sekanten', csc: 'kosekanten' }[info.id];
    const scaleSq = a === 0 ? 'Grafiku është i rrafshët kudo ku funksioni është i përcaktuar.'
      : a === 1 ? 'Grafiku yt përputhet me referencën A = 1: vlerat e përcaktuara të y mbeten të njëjta.'
        : `Vlerat e përcaktuara të y janë ${a.toFixed(2)} herë sa te referenca A = 1, prandaj grafiku ${a < 1 ? 'ngjeshet' : 'zgjatet'} vertikalisht.`;
    const shapeSq = info.bounded ? `Për ${name}, A është amplituda.`
      : `Për ${name}, funksioni është i pakufizuar. A është shkallëzim vertikal, jo amplitudë e fundme. Pikat e papërcaktuara mbeten në të njëjtat vende.`;
    const periodSq = a === 0 ? `Kur A = 0, etiketa e periodës ${info.period} përshkruan funksionin bazë; pjesët e përcaktuara të grafikut janë të rrafshëta.`
      : `Perioda bazë mbetet ${info.period}.`;
    const reflectionHintSq = text.split(/\s+/).length < 6
      ? `Shto një vëzhgim konkret: krahaso grafikun tënd A = ${a.toFixed(2)} me A = 1, pastaj përshkruaj një vlerë të përcaktuar të y dhe largësinë mes përsëritjeve.`
      : !info.bounded && /\bamplitud/i.test(text)
        ? `Përmende amplitudën. Për ${name}, bëje të qartë dallimin: nuk ka amplitudë të fundme; A shkallëzon vlerat e përcaktuara të y dhe asimptotat mbeten fikse.`
        : mentionsHeight && mentionsPeriod
          ? `Përmende formën vertikale dhe përsëritjen ose ndërprerjet. Krahasoje shpjegimin me ${formula}: A shkallëzon vlerat e përcaktuara të y; nuk ndryshon periodën bazë dhe nuk lëviz asimptotat.`
          : mentionsPeriod
            ? 'U përqendrove te përsëritja ose ndërprerjet. Për A > 0, ndryshimi i A e lë periodën bazë dhe vendndodhjen e asimptotave të pandryshuara. Shto çfarë ndryshoi te vlerat e përcaktuara të y.'
            : mentionsHeight
              ? `Përshkrove formën vertikale. Shto krahasimin te x = ${point}, ku y = ${a.toFixed(2)}, dhe shpjego çfarë mbeti e njëjtë te largësia mes përsëritjeve.`
              : `Lidhe shpjegimin me ${formula}. Përshkruaj si krahasohet një vlerë e përcaktuar e y me A = 1 dhe çfarë ndodh me periodën bazë.`;
    return { formula, explanation: `${scaleSq} ${shapeSq} ${periodSq} Te x = ${point}, ${info.id}(x) = 1, prandaj vlera jote e y është ${a.toFixed(2)}.`, reflectionHint: reflectionHintSq,
      prediction: { question: `Nëse A bëhet ${nextA.toFixed(2)}, sa do të jetë y te x = ${point} në y = A ${info.id}(x)?`, expected: nextA,
        explanation: `Te x = ${point}, ${info.id}(x) = 1. Shumëzo me A: y = ${nextA.toFixed(2)} × 1 = ${nextA.toFixed(2)}.` } };
  }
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
