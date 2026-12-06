import assert from 'node:assert/strict';
import test from 'node:test';

import { amplitudeFromSamples, clampAmplitude, experimentNote, PERIOD, sinePath, sineValue } from '../src/lib/wave-math.ts';

test('changing amplitude scales height while preserving sine zeros and cycle length', () => {
  for (const amplitude of [0.25, 1, 2, 3]) {
    assert.ok(Math.abs(sineValue(Math.PI / 2, amplitude) - amplitude) < 1e-12);
    assert.ok(Math.abs(sineValue(Math.PI * 1.5, amplitude) + amplitude) < 1e-12);
    for (const x of [-2, -0.4, 0, 0.3, 2]) {
      assert.ok(Math.abs(sineValue(x, amplitude) - sineValue(x + PERIOD, amplitude)) < 1e-12);
    }
    for (const x of [0, Math.PI, PERIOD]) assert.ok(Math.abs(sineValue(x, amplitude)) < 1e-12);
  }
  assert.equal(sineValue(1, 0), 0);
});

test('microphone mapping measures energy, handles silence, and ignores sample sign', () => {
  assert.equal(amplitudeFromSamples(new Float32Array()), 0);
  assert.equal(amplitudeFromSamples(new Float32Array(256)), 0);
  const soft = amplitudeFromSamples(new Float32Array(100).fill(0.01));
  const louder = amplitudeFromSamples(new Float32Array(100).fill(0.05));
  assert.ok(soft > 0 && louder > soft && louder <= 3);
  assert.equal(amplitudeFromSamples([0.03, -0.03]), amplitudeFromSamples([-0.03, 0.03]));
  assert.equal(amplitudeFromSamples([1, -1]), 3);
  assert.ok(Number.isFinite(amplitudeFromSamples([NaN, Infinity, -Infinity, 0])));
});

test('out-of-range values cannot produce a broken SVG path', () => {
  assert.equal(clampAmplitude(-1), 0);
  assert.equal(clampAmplitude(9), 3);
  assert.equal(clampAmplitude(NaN), 0);
  for (const value of [0, 1, 3, Infinity, NaN]) {
    const path = sinePath(value);
    assert.ok(!/NaN|Infinity/.test(path));
    assert.match(path, /^M28\.00,128\.00/);
    assert.equal((path.match(/L/g) ?? []).length, 180);
  }
});

test('saved notes contain the frozen experiment and a real bounded explanation', () => {
  const snapshot = { amplitude: 2.25, source: 'manual', targetReached: true };
  const note = experimentNote(snapshot, '  The peaks got taller.  ');
  assert.match(note, /Manual controls/);
  assert.match(note, /2\.25 sin\(x\)/);
  assert.match(note, /Challenge A = 2: reached/);
  assert.ok(note.endsWith('The peaks got taller.'));
  assert.ok(experimentNote(snapshot, 'a'.repeat(800)).length <= 1000);
  assert.throws(() => experimentNote(snapshot, '   '));
  assert.throws(() => experimentNote(snapshot, 'a'.repeat(801)));
  assert.match(experimentNote({ ...snapshot, source: 'voice', targetReached: false }, 'My own observation'), /Microphone[\s\S]*not reached/);
});
