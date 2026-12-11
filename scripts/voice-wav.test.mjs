import assert from 'node:assert/strict';
import test from 'node:test';

import { createVoiceWave, VOICE_LIMIT_SECONDS } from '../src/lib/voice-wav.ts';

test('formats the microphone samples as playable mono 16-bit PCM', () => {
  const wave = createVoiceWave();
  assert.equal(wave.finish(), null);
  wave.append(new Float32Array([-2, 0]), 16000);
  wave.append(new Float32Array([0.5, 2]), 16000);

  const { wav, duration } = wave.finish();
  const data = new DataView(wav.buffer);
  const header = Buffer.from(wav);
  assert.equal(header.toString('ascii', 0, 4), 'RIFF');
  assert.equal(header.toString('ascii', 8, 16), 'WAVEfmt ');
  assert.equal(header.toString('ascii', 36, 40), 'data');
  assert.equal(data.getUint32(4, true), wav.length - 8);
  assert.equal(data.getUint16(20, true), 1);
  assert.equal(data.getUint16(22, true), 1);
  assert.equal(data.getUint32(24, true), 16000);
  assert.equal(data.getUint16(34, true), 16);
  assert.equal(data.getUint32(40, true), 8);
  assert.deepEqual([44, 46, 48, 50].map((offset) => data.getInt16(offset, true)), [-32768, 0, 16384, 32767]);
  assert.equal(duration, 4 / 16000);
});

test('caps each clip at one minute of samples', () => {
  const wave = createVoiceWave();
  const rate = 16000;
  wave.append(new Float32Array(rate * (VOICE_LIMIT_SECONDS + 1)), rate);
  wave.append(new Float32Array(rate), rate);
  assert.equal(wave.finish().duration, VOICE_LIMIT_SECONDS);
});
