import { mathText } from '@/i18n/messages';
import { useLanguage } from '@/providers/LanguageProvider';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { studio } from '@/constants/studio-theme';
import type { InputSource } from '@/lib/wave-math';

import StudioIcon from './StudioIcon';

type Props = {
  source: InputSource; amplitude: number; disabled: boolean;
  onSource: (source: InputSource) => void; onAdjust: (value: number) => void;
  microphone: { busy: boolean; listening: boolean; error: string | null };
  tilt: { busy: boolean; active: boolean; upright: boolean; error: string | null };
  onMicrophone: () => void; onTilt: () => void; onCalibrate: () => void;
};

export default function StudioControls({ source, amplitude, disabled, onSource, onAdjust, microphone, tilt, onMicrophone, onTilt, onCalibrate }: Props) {
  const { t, language } = useLanguage();
  const voice = source === 'voice';
  const sensor = voice ? microphone : tilt;
  const active = voice ? microphone.listening : tilt.active;
  const action = voice
    ? sensor.busy ? 'Cancel microphone request' : active ? 'Pause microphone' : 'Start microphone'
    : sensor.busy ? 'Cancel tilt request' : active ? 'Pause phone tilt' : 'Start phone tilt';
  const hint = voice
    ? sensor.busy ? 'Waiting for permission…' : 'Try a steady “ah”. Speak up to raise A, soften to lower it.'
    : sensor.busy ? 'Checking motion access…' : !active ? 'Hold upright, then start. This sets your center at A = 1.5.'
      : tilt.upright ? 'Upright = 1.5. Lean sideways slowly. If the marker moves away, reverse direction.' : 'Hold your phone upright';
  return <View style={styles.panel}>
    <View style={styles.tabs}>
      {(['voice', 'tilt', 'manual'] as const).map((value) => <Pressable key={value} accessibilityRole="button"
        accessibilityLabel={t('Use {source} controls', { source: t(value === 'voice' ? 'Voice' : value === 'tilt' ? 'Phone tilt' : 'Manual') })} aria-pressed={source === value}
        accessibilityState={{ selected: source === value, disabled }} disabled={disabled} onPress={() => onSource(value)}
        style={[styles.tab, source === value && styles.selected, disabled && styles.disabled]}>
        <Text style={[styles.tabText, source === value && styles.selectedText]}>{value === 'voice' ? t("Voice") : value === 'tilt' ? t("Phone tilt") : t("Manual")}</Text>
      </Pressable>)}
    </View>
    {source !== 'manual' ? <View style={styles.sensor}>
      <Pressable accessibilityRole="button" disabled={disabled} accessibilityState={{ busy: sensor.busy, disabled }}
        onPress={voice ? onMicrophone : onTilt} style={({ pressed }) => [styles.action, (disabled || pressed) && styles.disabled]}>
        <View style={voice ? styles.mic : styles.tilt}>
          {voice ? <StudioIcon kind={active ? 'stop' : 'mic'} size={26} /> : <Text style={styles.tiltIcon}>{active ? 'Ⅱ' : '↔'}</Text>}
        </View>
        <View style={styles.instructions}>
          <Text style={styles.label}>{t(action)}</Text>
          <Text style={styles.hint}>{t(hint)}</Text>
        </View>
      </Pressable>
      {!voice && tilt.active && <Pressable accessibilityRole="button" disabled={disabled || !tilt.upright} onPress={onCalibrate} style={styles.recenter}><Text style={styles.recenterText}>{t("Use this position as center")}</Text></Pressable>}
      {sensor.error && <Text accessibilityLiveRegion="polite" style={styles.error}>{t(sensor.error)}</Text>}
    </View> : <View style={styles.manual}>
      <Text style={styles.hint}>{t("Compare different heights, then choose one to hold.")}</Text>
      <View style={styles.buttons}>
        <Pressable accessibilityRole="button" accessibilityLabel={t("Decrease A")} disabled={disabled || amplitude <= 0} onPress={() => onAdjust(amplitude - 0.25)} style={[styles.adjust, (disabled || amplitude <= 0) && styles.disabled]}><Text style={styles.adjustText}>−</Text></Pressable>
        {[0.75, 1.5, 2.25].map((value) => <Pressable key={value} accessibilityRole="button" accessibilityLabel={t('Set A to {a}', { a: mathText(value, language) })} disabled={disabled}
          aria-pressed={amplitude === value} accessibilityState={{ selected: amplitude === value, disabled }} onPress={() => onAdjust(value)} style={[styles.preset, amplitude === value && styles.selected, disabled && styles.disabled]}>
          <Text style={[styles.presetText, amplitude === value && styles.selectedText]}>{mathText(value, language)}</Text>
        </Pressable>)}
        <Pressable accessibilityRole="button" accessibilityLabel={t("Increase A")} disabled={disabled || amplitude >= 3} onPress={() => onAdjust(amplitude + 0.25)} style={[styles.adjust, (disabled || amplitude >= 3) && styles.disabled]}><Text style={styles.adjustText}>+</Text></Pressable>
      </View>
    </View>}
  </View>;
}

const styles = StyleSheet.create({
  panel: { gap: 8 }, tabs: { flexDirection: 'row', gap: 6, padding: 4, backgroundColor: studio.panel, borderRadius: 16, borderWidth: 1, borderColor: studio.border },
  tab: { flex: 1, minHeight: 44, justifyContent: 'center', alignItems: 'center', borderRadius: 12 }, selected: { backgroundColor: '#292440', borderColor: '#7963AF' },
  tabText: { color: studio.muted, fontSize: 12, fontWeight: '600' }, selectedText: { color: studio.purple },
  sensor: { gap: 8 },
  action: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 12, padding: 12, backgroundColor: studio.panelRaised, borderRadius: 16 },
  mic: { width: 64, height: 64, backgroundColor: studio.cyan, borderRadius: 32, alignItems: 'center', justifyContent: 'center' },
  tilt: { width: 64, height: 64, backgroundColor: '#28243F', borderRadius: 22, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#7963AF' },
  tiltIcon: { color: studio.purple, fontSize: 30 }, instructions: { flex: 1, minWidth: 144, gap: 5 }, label: { color: studio.text, fontSize: 13, fontWeight: '700', lineHeight: 20 },
  hint: { color: studio.muted, fontSize: 12, lineHeight: 19 }, error: { color: studio.error, fontSize: 12, lineHeight: 20, width: '100%' },
  recenter: { minHeight: 44, borderWidth: 1, borderColor: studio.border, borderRadius: 12, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 14, width: '100%' },
  recenterText: { color: studio.purple, fontSize: 12 }, manual: { gap: 12 }, buttons: { flexDirection: 'row', gap: 7 },
  adjust: { width: 44, minHeight: 46, borderWidth: 1, borderColor: studio.border, borderRadius: 13, justifyContent: 'center', alignItems: 'center' }, adjustText: { color: studio.text, fontSize: 23 },
  preset: { flex: 1, minHeight: 46, justifyContent: 'center', alignItems: 'center', borderColor: studio.border, borderWidth: 1, borderRadius: 13 }, presetText: { color: studio.muted, fontSize: 13, fontWeight: '600' },
  disabled: { opacity: 0.4 },
});
