import assert from 'node:assert/strict';
import test from 'node:test';
import { circlePoint, degreesAtPoint, radianLabel } from '../src/lib/unit-circle.ts';

test('circle keeps exact signs and handles full and negative turns', () => {
  assert.deepEqual(circlePoint(-90), circlePoint(270));
  assert.deepEqual(circlePoint(390), circlePoint(30));
  assert.deepEqual([circlePoint(150).exactX, circlePoint(150).exactY], ['−√3/2', '1/2']);
  assert.deepEqual([circlePoint(225).exactX, circlePoint(225).exactY], ['−√2/2', '−√2/2']);
  assert.equal(circlePoint(330).reference, 30);
});
test('reciprocals and quotients are undefined at the correct axes', () => {
  for (const angle of [90, 270]) {
    assert.equal(circlePoint(angle).tan, null);
    assert.equal(circlePoint(angle).sec, null);
    assert.equal(circlePoint(angle).cot, 0);
  }
  for (const angle of [0, 180, 360]) {
    assert.equal(circlePoint(angle).cot, null);
    assert.equal(circlePoint(angle).csc, null);
    assert.equal(circlePoint(angle).quadrant, null);
  }
});
test('radians preserve the whole turn while dragging reads counterclockwise', () => {
  assert.equal(radianLabel(-90), '−π/2');
  assert.equal(radianLabel(225), '5π/4');
  assert.equal(radianLabel(390), '13π/6');
  assert.equal(degreesAtPoint(100, 20, 200), 90);
  assert.equal(degreesAtPoint(20, 100, 200), 180);
  assert.equal(degreesAtPoint(100, 180, 200), 270);
  assert.equal(degreesAtPoint(100, 100, 200), null);
});
