import { Pressable, StyleSheet, Text, View } from 'react-native';

import { studio } from '@/constants/studio-theme';
import { useLanguage } from '@/providers/LanguageProvider';

import StudioIcon from './StudioIcon';

type Props = {
  duration?: number;
  level?: number;
  recording: boolean;
  finishing: boolean;
  playing: boolean;
  canPlay: boolean;
  error: string | null;
  recordDisabled?: boolean;
  onRecord?: () => void;
  onPlay: () => void;
  onDelete: () => void;
};

export default function VoiceClipControls({
  duration, level, recording, finishing, playing, canPlay, error, recordDisabled, onRecord, onPlay, onDelete,
}: Props) {
  const { t } = useLanguage();
  if (!onRecord && duration === undefined && !finishing && !error) return null;
  let description = level === undefined
    ? t('Record up to 1 minute. The clip stays on this device.')
    : t('Record this level and listen back after you stop or match the wave.');
  if (duration !== undefined) {
    const seconds = duration.toFixed(1);
    description = level === undefined
      ? t('Latest clip · {seconds} s', { seconds })
      : t('Level {level} clip · {seconds} s', { level, seconds });
  }
  if (recording) description = t('Recording your voice…');
  if (finishing) description = t('Preparing your clip…');

  return <View style={styles.panel}>
    <Text style={[styles.status, recording && styles.recording]} accessibilityLiveRegion="polite">{description}</Text>
    <View style={styles.actions}>
      {onRecord ? <Pressable accessibilityRole="button" disabled={recordDisabled || finishing} onPress={onRecord}
        style={[styles.button, recording && styles.recordButton, (recordDisabled || finishing) && styles.disabled]}>
        <StudioIcon kind={recording ? 'stop' : 'record'} color={studio.error} size={17} />
        <Text style={styles.label}>{recording ? t('Stop recording') : t('Record my voice')}</Text>
      </Pressable> : null}
      {duration !== undefined && !recording && !finishing ? <>
        <Pressable accessibilityRole="button" disabled={!canPlay} onPress={onPlay} style={[styles.button, !canPlay && styles.disabled]}>
          <StudioIcon kind={playing ? 'stop' : 'play'} color={studio.cyan} size={17} />
          <Text style={styles.label}>{playing ? t('Stop playback') : t('Play my voice')}</Text>
        </Pressable>
        <Pressable accessibilityRole="button" onPress={onDelete} style={styles.button}>
          <Text style={styles.label}>{t('Delete clip')}</Text>
        </Pressable>
      </> : null}
    </View>
    {error ? <Text accessibilityLiveRegion="polite" style={styles.recording}>{t(error)}</Text> : null}
  </View>;
}

const styles = StyleSheet.create({
  panel: { backgroundColor: studio.panel, borderWidth: 1, borderColor: studio.border, padding: 13, borderRadius: 16, gap: 10 },
  status: { color: studio.muted, fontSize: 12, lineHeight: 18 },
  recording: { color: studio.error, fontSize: 12, lineHeight: 18 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  button: { minHeight: 44, maxWidth: '100%', paddingHorizontal: 12, paddingVertical: 8, flexDirection: 'row', alignItems: 'center', gap: 7, borderWidth: 1, borderColor: studio.border, borderRadius: 11 },
  recordButton: { backgroundColor: studio.errorPanel, borderColor: studio.errorBorder },
  label: { color: studio.text, fontSize: 13, fontWeight: '600', flexShrink: 1 },
  disabled: { opacity: 0.45 },
});
