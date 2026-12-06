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
  return <View style={styles.panel}>
    <View style={styles.tabs}>
      {(['voice', 'tilt', 'manual'] as const).map((value) => <Pressable key={value} accessibilityRole="button"
        accessibilityLabel={`Use ${value === 'tilt' ? 'phone tilt' : value} controls`} aria-pressed={source === value}
        accessibilityState={{ selected: source === value, disabled }} disabled={disabled} onPress={() => onSource(value)}
        style={[styles.tab, source === value && styles.selected, disabled && styles.disabled]}>
        <Text style={[styles.tabText, source === value && styles.selectedText]}>{value === 'voice' ? 'Voice' : value === 'tilt' ? 'Phone tilt' : 'Manual'}</Text>
      </Pressable>)}
    </View>
    {source === 'voice' ? <View style={styles.sensor}>
      <Pressable accessibilityRole="button" accessibilityLabel={microphone.busy ? 'Cancel microphone request' : microphone.listening ? 'Pause microphone' : 'Start microphone'}
        accessibilityState={{ busy: microphone.busy, disabled }} disabled={disabled} onPress={onMicrophone} style={[styles.mic, disabled && styles.disabled]}>
        <StudioIcon kind={microphone.listening ? 'stop' : 'mic'} size={27} />
      </Pressable>
      <View style={styles.instructions}><Text style={styles.label}>{microphone.busy ? 'Waiting for permission…' : microphone.listening ? 'Listening to your voice' : 'Give the wave your voice'}</Text>
        <Text style={styles.hint}>{microphone.listening ? 'Softer = shorter. Louder = taller. No need to shout.' : 'Tap the microphone, then try a soft, steady “ah”.'}</Text></View>
      {microphone.error ? <Text accessibilityLiveRegion="polite" style={styles.error}>{microphone.error}</Text> : null}
    </View> : source === 'tilt' ? <View style={styles.sensor}>
      <Pressable accessibilityRole="button" accessibilityLabel={tilt.busy ? 'Cancel tilt request' : tilt.active ? 'Pause phone tilt' : 'Start phone tilt'}
        accessibilityState={{ busy: tilt.busy, disabled }} disabled={disabled} onPress={onTilt} style={[styles.tilt, disabled && styles.disabled]}>
        <Text style={styles.tiltIcon}>{tilt.active ? 'Ⅱ' : '↔'}</Text>
      </Pressable>
      <View style={styles.instructions}><Text style={styles.label}>{tilt.busy ? 'Checking motion access…' : tilt.active ? (tilt.upright ? 'Tilt is following you' : 'Hold your phone upright') : 'Move the wave with your phone'}</Text>
        <Text style={styles.hint}>Hold it upright, tap start, then lean sideways. One side grows the peaks; the other shrinks them.</Text></View>
      {tilt.active ? <Pressable accessibilityRole="button" disabled={disabled || !tilt.upright} onPress={onCalibrate} style={styles.recenter}><Text style={styles.recenterText}>Use this position as center</Text></Pressable> : null}
      {tilt.error ? <Text accessibilityLiveRegion="polite" style={styles.error}>{tilt.error}</Text> : null}
    </View> : <View style={styles.manual}>
      <Text style={styles.hint}>Compare different heights, then choose one to hold.</Text>
      <View style={styles.buttons}>
        <Pressable accessibilityRole="button" accessibilityLabel="Decrease amplitude" disabled={disabled || amplitude <= 0} onPress={() => onAdjust(amplitude - 0.25)} style={[styles.adjust, (disabled || amplitude <= 0) && styles.disabled]}><Text style={styles.adjustText}>−</Text></Pressable>
        {[0.75, 1.5, 2.25].map((value) => <Pressable key={value} accessibilityRole="button" accessibilityLabel={`Set amplitude to ${value}`} disabled={disabled}
          aria-pressed={amplitude === value} accessibilityState={{ selected: amplitude === value, disabled }} onPress={() => onAdjust(value)} style={[styles.preset, amplitude === value && styles.selected, disabled && styles.disabled]}>
          <Text style={[styles.presetText, amplitude === value && styles.selectedText]}>{value}</Text>
        </Pressable>)}
        <Pressable accessibilityRole="button" accessibilityLabel="Increase amplitude" disabled={disabled || amplitude >= 3} onPress={() => onAdjust(amplitude + 0.25)} style={[styles.adjust, (disabled || amplitude >= 3) && styles.disabled]}><Text style={styles.adjustText}>+</Text></Pressable>
      </View>
    </View>}
  </View>;
}

const styles = StyleSheet.create({
  panel: { gap: 16 }, tabs: { flexDirection: 'row', gap: 6, padding: 4, backgroundColor: studio.panel, borderRadius: 16, borderWidth: 1, borderColor: studio.border },
  tab: { flex: 1, minHeight: 44, justifyContent: 'center', alignItems: 'center', borderRadius: 12 }, selected: { backgroundColor: '#292440', borderColor: '#7963AF' },
  tabText: { color: studio.muted, fontSize: 12, fontWeight: '600' }, selectedText: { color: studio.purple },
  sensor: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 14 },
  mic: { width: 64, height: 64, backgroundColor: studio.cyan, borderRadius: 32, alignItems: 'center', justifyContent: 'center' },
  tilt: { width: 64, height: 64, backgroundColor: '#28243F', borderRadius: 22, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#7963AF' },
  tiltIcon: { color: studio.purple, fontSize: 30 }, instructions: { flex: 1, minWidth: 180, gap: 5 }, label: { color: studio.text, fontSize: 13, fontWeight: '700', lineHeight: 20 },
  hint: { color: studio.muted, fontSize: 12, lineHeight: 19 }, error: { color: studio.purple, fontSize: 12, lineHeight: 20, width: '100%' },
  recenter: { minHeight: 44, borderWidth: 1, borderColor: studio.border, borderRadius: 12, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 14, width: '100%' },
  recenterText: { color: studio.purple, fontSize: 12 }, manual: { gap: 12 }, buttons: { flexDirection: 'row', gap: 7 },
  adjust: { width: 44, minHeight: 46, borderWidth: 1, borderColor: studio.border, borderRadius: 13, justifyContent: 'center', alignItems: 'center' }, adjustText: { color: studio.text, fontSize: 23 },
  preset: { flex: 1, minHeight: 46, justifyContent: 'center', alignItems: 'center', borderColor: studio.border, borderWidth: 1, borderRadius: 13 }, presetText: { color: studio.muted, fontSize: 13, fontWeight: '600' },
  disabled: { opacity: 0.4 },
});
