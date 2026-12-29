import test from 'node:test';
import assert from 'node:assert/strict';
import { quests } from '../src/i18n/lesson-quests.ts';

test('each lesson has three bilingual steps with the expected solution', () => {
  const solutions = [
    ['0', '1', '450°'], ['3', '3/2', '2π'], ['4', '2x', '−4'],
    ['x = 0', '−, +', '+, +'], ['1', '1/2', '0'], ['2', '2 sin(x)', '0, −2'],
  ];
  solutions.forEach((answers, i) => {
    const steps = quests['s' + (i + 1)];
    assert.deepEqual(steps.map(s => s.choices[s.correct]), answers);
    for (const step of steps) {
      assert.equal(new Set(step.choices).size, 3);
      assert.ok(step.work && step.question.every(Boolean) && step.why.every(Boolean));
    }
  });
});
