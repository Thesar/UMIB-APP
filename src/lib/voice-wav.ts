const WAV_HEADER_BYTES = 44;
export const VOICE_LIMIT_SECONDS = 60;

export function createVoiceWave() {
  const chunks: Uint8Array[] = [];
  let sampleRate = 0;
  let frames = 0;

  return {
    append(samples: Float32Array, rate: number) {
      if (!Number.isInteger(rate) || rate <= 0 || rate > 192000 || !samples.length) return;
      if (sampleRate && rate !== sampleRate) return;
      sampleRate = rate;
      const count = Math.min(samples.length, rate * VOICE_LIMIT_SECONDS - frames);
      if (!count) return;
      const pcm = new Uint8Array(count * 2);
      const view = new DataView(pcm.buffer);
      for (let index = 0; index < count; index++) {
        const value = Math.max(-1, Math.min(1, samples[index]));
        view.setInt16(index * 2, Math.round(value * (value < 0 ? 32768 : 32767)), true);
      }
      chunks.push(pcm);
      frames += count;
    },

    finish() {
      if (!frames) return null;
      const dataBytes = frames * 2;
      const wav = new Uint8Array(WAV_HEADER_BYTES + dataBytes);
      const header = new DataView(wav.buffer);
      wav.set([82, 73, 70, 70], 0); // RIFF
      header.setUint32(4, wav.length - 8, true);
      wav.set([87, 65, 86, 69, 102, 109, 116, 32], 8); // WAVEfmt
      header.setUint32(16, 16, true);
      header.setUint16(20, 1, true); // PCM
      header.setUint16(22, 1, true); // Mono
      header.setUint32(24, sampleRate, true);
      header.setUint32(28, sampleRate * 2, true);
      header.setUint16(32, 2, true);
      header.setUint16(34, 16, true);
      wav.set([100, 97, 116, 97], 36); // data
      header.setUint32(40, dataBytes, true);
      let offset = WAV_HEADER_BYTES;
      for (const chunk of chunks) {
        wav.set(chunk, offset);
        offset += chunk.length;
      }
      return { wav, duration: frames / sampleRate };
    },
  };
}
