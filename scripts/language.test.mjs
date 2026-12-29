import assert from 'node:assert/strict';
import test from 'node:test';
import { albanian, mathText, translate } from '../src/i18n/messages.ts';
import { explainExperiment, checkPrediction } from '../src/lib/graph-coach.ts';
import { TRIG_FUNCTIONS } from '../src/lib/wave-math.ts';

test('translations preserve every interpolation token and safely insert user values once', () => {
  const tokens = (text) => [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
  for (const [english, sq] of Object.entries(albanian)) {
    assert.ok(sq.trim(), english);
    assert.deepEqual(tokens(sq), tokens(english), english);
  }
  assert.equal(translate('Enter the code sent to {email}.', 'sq', { email: 'test+{count}@example.com' }), 'Shkruaj kodin e dërguar në test+{count}@example.com.');
  assert.equal(translate('{count} lessons', 'en', { count: 6 }), '6 lessons');
  assert.equal(translate('New remote content', 'sq'), 'New remote content');
  assert.equal(translate('constructor', 'sq'), 'constructor');
});

test('switching coach language preserves frozen math and prediction grading for every function', () => {
  for (const info of TRIG_FUNCTIONS) for (const amplitude of [0, 0.5, 1, 1.5, 3]) {
    const snapshot = { functionId: info.id, amplitude, source: 'manual', targetReached: false };
    const reflection = 'Lartësia ndryshoi, ndërsa perioda dhe largësia mes përsëritjeve mbetën njësoj.';
    const en = explainExperiment(snapshot, reflection, info);
    const sq = explainExperiment(snapshot, reflection, info, 'sq');
    assert.equal(sq.formula, en.formula);
    assert.equal(sq.prediction.expected, en.prediction.expected);
    assert.match(sq.prediction.question, /Nëse A bëhet/);
    assert.ok(sq.explanation.includes(info.period));
    assert.ok(sq.explanation.includes(amplitude.toFixed(2)));
    assert.equal(checkPrediction(String(sq.prediction.expected).replace('.', ','), sq.prediction.expected), 'correct');
    assert.equal(checkPrediction('99', sq.prediction.expected), 'retry');
    if (amplitude === 0) assert.match(sq.explanation, /etiketa e periodës.*funksionin bazë/);
    if (!info.bounded) assert.match(sq.explanation, /jo amplitudë e fundme.*papërcaktuara/);
  }
});

test('Albanian hints address the stated topic without approving a misconception', () => {
  const snapshot = { functionId: 'cot', amplitude: 2, source: 'manual', targetReached: false };
  const guide = explainExperiment(snapshot, 'Mendoj se amplituda rritet dhe perioda dyfishohet kur rritet A.', TRIG_FUNCTIONS[3], 'sq');
  assert.match(guide.reflectionHint, /nuk ka amplitudë të fundme/);
  assert.doesNotMatch(guide.reflectionHint, /Saktë|e kuptove|shumë mirë/);
});

test('Albanian display uses tg, ctg and decimal commas without altering identifiers', () => {
  const formula = '1.50 tan(x) + 0.75 cot(x)';
  assert.equal(mathText(formula, 'sq'), '1,50 tg(x) + 0,75 ctg(x)');
  assert.equal(mathText(formula, 'en'), formula);
  assert.equal(mathText('kotangjentja', 'sq'), 'kotangjentja');
});
