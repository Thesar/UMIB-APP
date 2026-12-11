import { uuid } from 'expo';
import { AudioModule, setAudioModeAsync, useAudioStream } from 'expo-audio';
import type { AudioStreamBuffer } from 'expo-audio';
import { File, Paths } from 'expo-file-system';
import { useCallback, useRef } from 'react';

import { createVoiceWave } from '@/lib/voice-wav';

import { useVoiceSession } from './use-voice-session';
import type { StartCapture } from './use-voice-session';

let audioModeQueue: Promise<void> = Promise.resolve();
function updateAudioMode(mode: Parameters<typeof setAudioModeAsync>[0]) {
  const next = audioModeQueue.then(() => setAudioModeAsync(mode));
  audioModeQueue = next.catch(() => undefined);
  return next;
}

export function useMicrophone() {
  const receive = useRef<((buffer: AudioStreamBuffer) => void) | null>(null);
  const { stream } = useAudioStream({
    sampleRate: 16000, channels: 1, encoding: 'float32',
    onBuffer: (buffer) => receive.current?.(buffer),
  });

  const begin = useCallback<StartCapture>(async ({ onSamples, onStopped, isCancelled }) => {
    const permission = await AudioModule.requestRecordingPermissionsAsync();
    if (isCancelled()) return null;
    if (!permission.granted) throw new Error('Microphone access is off. Use the manual controls, or enable microphone access in your device settings.');
    let wave: ReturnType<typeof createVoiceWave> | null = null;
    const onBuffer = (buffer: AudioStreamBuffer) => {
      if (isCancelled()) return;
      const samples = new Float32Array(buffer.data);
      onSamples(samples);
      if (buffer.channels === 1) wave?.append(samples, buffer.sampleRate);
    };
    let active = true;
    const cleanup = () => {
      if (!active) return;
      active = false;
      if (receive.current === onBuffer) receive.current = null;
      subscription.remove();
      try { stream.stop(); } catch { /* Already released by the native lifecycle. */ }
      void updateAudioMode({ allowsRecording: false }).catch(() => undefined);
    };
    const subscription = stream.addListener('audioStreamStatus', (status) => {
      if (active && !status.isStreaming) onStopped();
    });
    try {
      await updateAudioMode({ allowsRecording: true, playsInSilentMode: true, shouldPlayInBackground: false, allowsBackgroundRecording: false });
      if (isCancelled()) { cleanup(); return null; }
      receive.current = onBuffer;
      await stream.start();
      if (isCancelled()) { cleanup(); return null; }
      return {
        release: cleanup,
        record() {
          const captured = createVoiceWave();
          wave = captured;
          return {
            discard() { wave = null; },
            async finish() {
              wave = null;
              const result = captured.finish();
              if (!result) return null;
              const file = new File(Paths.cache, `screamulus-voice-${uuid.v4()}.wav`);
              const dispose = () => {
                try { if (file.exists) file.delete(); } catch { /* The system manages the private cache. */ }
              };
              try {
                file.create();
                await file.write(result.wav);
                return { uri: file.uri, duration: result.duration, dispose };
              } catch (error) {
                dispose();
                throw error;
              }
            },
          };
        },
      };
    } catch {
      cleanup();
      throw new Error('The microphone could not start. Try again, or use the manual controls.');
    }
  }, [stream]);

  return useVoiceSession(begin);
}
