import assert from 'node:assert/strict';
import test from 'node:test';
import { advanceHold, emptyHold, HOLD_MS } from '../src/lib/studio-challenge.ts';
import { amplitudeFromTilt, androidTiltAngle, smoothTilt, tiltAngle } from '../src/lib/tilt-math.ts';

import { amplitudeFromSamples, asymptotes, clampAmplitude, experimentNote, graphPath, PERIOD, sinePath, sineValue, TRIG_FUNCTIONS, trigValue } from '../src/lib/wave-math.ts';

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

test('target holds require three uninterrupted seconds and reset on drift or stale input', () => {
  let hold = emptyHold();
  for (let now = 0; now < HOLD_MS; now += 100) hold = advanceHold(hold, now, 2.1, 2, true);
  assert.equal(hold.completed, false);
  assert.equal(hold.elapsed, 2900);
  const drifted = advanceHold(hold, 3000, 2.21, 2, true);
  assert.equal(drifted.elapsed, 0);
  assert.equal(advanceHold(hold, 3000, 2, 2, false).elapsed, 0);
  assert.equal(advanceHold(hold, 7000, 2, 2, true).elapsed, 0);
  assert.equal(advanceHold(hold, -1, 2, 2, true).elapsed, 0);
  assert.equal(advanceHold(hold, 3000, NaN, 2, true).elapsed, 0);
  hold = advanceHold(hold, 3000, 2.2, 2, true);
  assert.equal(hold.completed, true);
  assert.equal(hold.elapsed, HOLD_MS);
});

test('Android portrait accelerometer centers upright and maps both directions of lean', () => {
  const neutral = androidTiltAngle(0, 1, 0);
  const lean = Math.PI / 9;
  assert.equal(amplitudeFromTilt(neutral, neutral), 1.5);
  assert.ok(amplitudeFromTilt(androidTiltAngle(-Math.sin(lean), Math.cos(lean), 0), neutral) > 1.5);
  assert.ok(amplitudeFromTilt(androidTiltAngle(Math.sin(lean), Math.cos(lean), 0), neutral) < 1.5);
  assert.equal(androidTiltAngle(0, 0, 1), null);
  assert.equal(androidTiltAngle(0, 0, 0), null);
});

test('tilt is calibrated, bounded, wraps angles, and rejects flat or invalid readings', () => {
  assert.equal(tiltAngle(0, -9.8, 0), 0);
  assert.equal(tiltAngle(0, 0, 9.8), null);
  assert.equal(tiltAngle(NaN, -9.8, 0), null);
  assert.equal(tiltAngle(25, -25, 0), null);
  const center = tiltAngle(1, -9, 1);
  assert.equal(amplitudeFromTilt(center, center), 1.5);
  const limit = 35 * Math.PI / 180;
  assert.ok(Math.abs(amplitudeFromTilt(center + limit, center) - 3) < 1e-12);
  assert.ok(amplitudeFromTilt(center - limit, center) < 1e-12);
  assert.equal(amplitudeFromTilt(center + 2 * limit, center), 3);
  assert.ok(Math.abs(amplitudeFromTilt(-Math.PI + 0.1, Math.PI - 0.1) - amplitudeFromTilt(0.2, 0)) < 1e-12);
  assert.equal(amplitudeFromTilt(NaN, center), 0);
});

test('tilt challenge notes preserve the actual frozen target and fit the database limit', () => {
  const note = experimentNote({ amplitude: 1.49, source: 'tilt', targetReached: true, targetAmplitude: 1.5, completedChallenges: 3 }, 'a'.repeat(800));
  assert.match(note, /Phone tilt/);
  assert.match(note, /1\.49 sin\(x\)/);
  assert.match(note, /Challenge A = 1.5: reached/);
  assert.match(note, /Targets held for 3s: 3\/3/);
  assert.ok(note.length <= 1000);
});

test('tilt smoothing ignores small jitter and responds consistently across sample rates', () => {
  assert.equal(smoothTilt(1.5, 1.51, 40), 1.5);
  const once = smoothTilt(1, 2, 80);
  const twice = smoothTilt(smoothTilt(1, 2, 40), 2, 40);
  assert.ok(Math.abs(once - twice) < 1e-12);
  assert.ok(once > 1.6 && once < 2);
  assert.equal(smoothTilt(1, 2, 0), 1);
  assert.ok(smoothTilt(2, 0, 40) > 0);
});

test('six trig functions have the correct values, periods, and undefined points', () => {
  assert.equal(trigValue(0, 2, 'cos'), 2);
  assert.equal(trigValue(0, 2, 'sin'), 0);
  for (const id of ['tan', 'cot']) assert.ok(Math.abs(trigValue(Math.PI / 4, 1, id) - 1) < 1e-12);
  for (const id of ['sec', 'csc']) assert.ok(Math.abs(trigValue(Math.PI / 4, 1, id) - Math.SQRT2) < 1e-12);
  for (const { id, period } of TRIG_FUNCTIONS) {
    for (const x of [0.2, 0.6, 1.1]) assert.ok(Math.abs(trigValue(x, 1.5, id) - trigValue(x + (period === 'π' ? Math.PI : PERIOD), 1.5, id)) < 1e-10);
    for (const pole of asymptotes(id)) {
      assert.equal(trigValue(pole, 1, id), null);
      assert.equal(trigValue(pole, 0, id), null);
    }
    assert.equal(trigValue(NaN, 1, id), null);
  }
});

test('graph paths stay clipped and never draw across an asymptote, even at tiny A', () => {
  for (const { id } of TRIG_FUNCTIONS) for (const amplitude of [0, 0.001, 0.75, 3]) {
    const path = graphPath(amplitude, id);
    assert.ok(path.length > 100 && !/NaN|Infinity/.test(path));
    let lastX = null;
    for (const match of path.matchAll(/([ML])([\d.]+),([\d.]+)/g)) {
      const [, command, rawX, rawY] = match;
      const x = Number(rawX), y = Number(rawY);
      assert.ok(y >= 24 && y <= 232);
      if (command === 'L') for (const pole of asymptotes(id)) {
        const screenX = 200 + pole / PERIOD * 172;
        assert.ok(!(lastX < screenX - 0.01 && x > screenX + 0.01), `${id} crossed its pole`);
      }
      lastX = x;
    }
  }
});

test('saved experiments preserve the chosen trig function and correct base period', () => {
  for (const { id, period } of TRIG_FUNCTIONS) {
    const note = experimentNote({ amplitude: 2.25, source: 'tilt', targetReached: true, targetAmplitude: 2.25, completedChallenges: 3, functionId: id }, 'a'.repeat(800));
    assert.ok(note.includes(`2.25 ${id}(x)`) && note.includes(`Base period: ${period}`));
    assert.ok(note.length <= 1000);
  }
});

test('free exploration does not invent a target or imply a failed challenge', () => {
  const note = experimentNote({ amplitude: 1.5, source: 'manual', functionId: 'cot', targetReached: false, completedChallenges: 0 }, 'I compared the vertical scale.');
  assert.match(note, /Free exploration. No target challenge attempted/);
  assert.doesNotMatch(note, /Challenge A = 2|not reached/);
  assert.match(note, /1\.50 cot\(x\)/);
});
