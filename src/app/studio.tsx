import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import StudioIcon from '@/components/studio/StudioIcon';
import StudioResult from '@/components/studio/StudioResult';
import WaveGraph from '@/components/studio/WaveGraph';
import { studio } from '@/constants/studio-theme';
import { useMicrophone } from '@/hooks/use-microphone';
import { clampAmplitude, TARGET_AMPLITUDE } from '@/lib/wave-math';
import type { ExperimentSnapshot } from '@/lib/wave-math';

export default function StudioScreen() {
  const microphone = useMicrophone();
  const [mode, setMode] = useState<'manual' | 'voice'>('manual');
  const [manualAmplitude, setManualAmplitude] = useState(1);
  const [interacted, setInteracted] = useState(false);
  const [reached, setReached] = useState(false);
  const [snapshot, setSnapshot] = useState<ExperimentSnapshot | null>(null);
  const amplitude = mode === 'voice' ? microphone.amplitude : manualAmplitude;
  const onTarget = interacted && Math.abs(amplitude - TARGET_AMPLITUDE) <= 0.2;
  useEffect(() => {
    if (snapshot || reached || !onTarget) return;
    const timeout = setTimeout(() => setReached(true), 700);
    return () => clearTimeout(timeout);
  }, [snapshot, reached, onTarget]);

  function adjust(value: number) {
    microphone.stop(); setMode('manual'); setInteracted(true);
    setManualAmplitude(Math.round(clampAmplitude(value) * 100) / 100);
  }
  async function toggleMicrophone() {
    if (microphone.listening || microphone.busy) { microphone.stop(); return; }
    if (await microphone.start()) { setMode('voice'); setInteracted(true); }
  }
  function finish() { microphone.stop(); setSnapshot({ amplitude, source: mode, targetReached: reached }); }
  function again() {
    microphone.stop(); setMode('manual'); setManualAmplitude(1); setReached(false); setInteracted(false); setSnapshot(null);
  }

  return <ScrollView key={snapshot ? 'result' : 'explore'} style={styles.page} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets>
    {snapshot ? <StudioResult snapshot={snapshot} onAgain={again} /> : <>
      <View style={styles.topline}><Text style={styles.eyebrow}>01 / EXPLORE</Text><Text style={styles.badge}>THE AMPLITUDE LAB</Text></View>
      <View><Text style={styles.title}>Your voice.{"\n"}<Text style={styles.accent}>Your wave.</Text></Text>
        <Text style={styles.subtitle}>Speak softly. Speak a little louder. Watch the height change.</Text></View>
      <View style={styles.graphCard}>
        <View style={styles.graphHeader}><Text style={styles.graphLabel}>y = A sin(x)</Text>
          <View style={styles.status}><View style={[styles.dot, microphone.listening && styles.liveDot]} /><Text style={styles.statusText}>{microphone.listening ? 'LISTENING' : mode === 'voice' ? 'PAUSED' : 'MANUAL'}</Text></View></View>
        <WaveGraph amplitude={amplitude} reference />
        <View style={styles.legend}><Text style={styles.waveLegend}>━ Your wave</Text><Text style={styles.referenceLegend}>┄ Starting wave · A = 1</Text></View>
        <View style={styles.metrics}>
          <View style={styles.metric}><Text style={styles.metricLabel}>AMPLITUDE</Text><Text style={styles.value}>A <Text style={styles.mutedValue}>=</Text> {amplitude.toFixed(2)}</Text></View>
          <View style={styles.metric}><Text style={styles.metricLabel}>SINE PERIOD</Text><Text style={styles.period}>2π <Text style={styles.constant}>{amplitude === 0 ? '· flat at A = 0' : '· stays fixed'}</Text></Text></View>
        </View>
      </View>
      <View style={styles.voiceControl}>
        <View style={styles.micHalo}><Pressable accessibilityRole="button" accessibilityLabel={microphone.busy ? 'Cancel microphone request' : microphone.listening ? 'Pause microphone' : 'Start microphone'}
          accessibilityState={{ busy: microphone.busy }} onPress={() => { void toggleMicrophone(); }}
          style={[styles.mic, microphone.listening && styles.micActive, { transform: [{ scale: microphone.listening ? 1 + amplitude * 0.025 : 1 }] }]}><StudioIcon kind={microphone.listening ? 'stop' : 'mic'} size={30} /></Pressable></View>
        <Text style={styles.micLabel}>{microphone.busy ? 'Waiting for microphone access…' : microphone.listening ? 'Listening. A normal speaking voice is enough.' : 'Tap the microphone to shape your wave.'}</Text>
        <View style={styles.meter} accessible={false}>{Array.from({ length: 19 }, (_, index) => <View key={index} style={[styles.bar, { height: 5 + (1 - Math.abs(index - 9) / 10) * 15, backgroundColor: microphone.listening && index / 19 < amplitude / 3 ? studio.cyan : '#2C3650' }]} />)}</View>
        {microphone.error ? <Text accessibilityLiveRegion="polite" style={styles.error}>{microphone.error}</Text> : null}
      </View>
      <View style={styles.manualPanel}><Text style={styles.manualLabel}>Or explore with your hands</Text>
        <View style={styles.manualControls}>
          <Pressable accessibilityRole="button" accessibilityLabel="Decrease amplitude" disabled={mode === 'manual' && manualAmplitude <= 0} onPress={() => adjust(amplitude - 0.25)} style={styles.adjust}><Text style={styles.adjustText}>−</Text></Pressable>
          {[1, 2, 3].map((value) => <Pressable key={value} accessibilityRole="button" accessibilityLabel={`Set amplitude to ${value}`} aria-pressed={mode === 'manual' && manualAmplitude === value} accessibilityState={{ selected: mode === 'manual' && manualAmplitude === value }} onPress={() => adjust(value)} style={[styles.preset, mode === 'manual' && manualAmplitude === value && styles.presetSelected]}><Text style={[styles.presetText, mode === 'manual' && manualAmplitude === value && styles.presetTextSelected]}>A = {value}</Text></Pressable>)}
          <Pressable accessibilityRole="button" accessibilityLabel="Increase amplitude" disabled={mode === 'manual' && manualAmplitude >= 3} onPress={() => adjust(amplitude + 0.25)} style={styles.adjust}><Text style={styles.adjustText}>+</Text></Pressable>
        </View>
      </View>
      <View style={[styles.challenge, reached && styles.challengeReached]}>
        <View style={styles.challengeNumber}>{reached ? <StudioIcon kind="check" color={studio.lime} size={19} /> : <Text style={styles.challengeGlyph}>↗</Text>}</View>
        <View style={styles.challengeBody}><Text style={styles.challengeHeading}>{reached ? 'You found twice the height.' : 'A little challenge'}</Text><Text style={styles.challengeText}>{reached ? 'A reached 2. Keep exploring, then explain what changed.' : 'Make the starting wave twice as tall. Find A = 2 and hold it for a moment.'}</Text></View>
      </View>
      <Pressable accessibilityRole="button" accessibilityLabel="Freeze wave and reflect" accessibilityState={{ disabled: !interacted || microphone.busy }} disabled={!interacted || microphone.busy} onPress={finish} style={[styles.finish, (!interacted || microphone.busy) && styles.disabled]}><Text style={styles.finishText}>Freeze & reflect</Text><StudioIcon kind="arrow" size={22} /></Pressable>
      <Text style={styles.footnote}>Your microphone controls A in this generated graph. It is not a recording of your sound wave. Audio is processed on your device; no audio is saved or uploaded.</Text>
    </>}
  </ScrollView>;
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: studio.background },
  content: { padding: 20, paddingTop: 25, paddingBottom: 60, gap: 20, maxWidth: 620, width: '100%', alignSelf: 'center' },
  topline: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 },
  eyebrow: { color: studio.purple, fontSize: 10, letterSpacing: 2.5, fontWeight: '700' },
  badge: { color: studio.muted, fontSize: 9, letterSpacing: 1.5, fontWeight: '700' },
  title: { color: studio.text, fontSize: 42, lineHeight: 47, fontWeight: '800', letterSpacing: -1.5 }, accent: { color: studio.purple },
  subtitle: { color: studio.muted, fontSize: 14, lineHeight: 22, marginTop: 12, maxWidth: 340 },
  graphCard: { backgroundColor: studio.panel, borderRadius: 22, borderWidth: 1, borderColor: studio.border, padding: 14, gap: 6, overflow: 'hidden' },
  graphHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 4, paddingTop: 6 },
  graphLabel: { color: studio.text, fontSize: 15, fontWeight: '600' }, status: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  dot: { width: 5, height: 5, backgroundColor: studio.faint, borderRadius: 3 }, liveDot: { backgroundColor: studio.cyan },
  statusText: { color: studio.muted, fontSize: 8, fontWeight: '700', letterSpacing: 1.5 },
  legend: { flexDirection: 'row', justifyContent: 'center', flexWrap: 'wrap', gap: 15, marginBottom: 14 },
  waveLegend: { color: studio.cyan, fontSize: 10 }, referenceLegend: { color: studio.purple, fontSize: 10 },
  metrics: { flexDirection: 'row', borderTopColor: studio.border, borderTopWidth: 1, paddingTop: 17, paddingBottom: 7 },
  metric: { flex: 1, paddingHorizontal: 6, gap: 8 }, metricLabel: { color: studio.faint, fontSize: 8, letterSpacing: 2, fontWeight: '700' },
  value: { color: studio.cyan, fontSize: 26, fontWeight: '600', fontVariant: ['tabular-nums'] }, mutedValue: { color: studio.faint },
  period: { color: studio.text, fontSize: 23, lineHeight: 31 }, constant: { color: studio.muted, fontSize: 10 },
  voiceControl: { alignItems: 'center', gap: 12 },
  micHalo: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#18293A', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#285159' },
  mic: { width: 76, height: 76, borderRadius: 38, backgroundColor: studio.cyan, justifyContent: 'center', alignItems: 'center' }, micActive: { backgroundColor: '#A3FFF0' },
  micLabel: { color: studio.muted, fontSize: 12, lineHeight: 19, textAlign: 'center' },
  meter: { flexDirection: 'row', height: 22, gap: 4, alignItems: 'center' }, bar: { width: 3, borderRadius: 2 },
  error: { color: studio.purple, fontSize: 12, lineHeight: 20, textAlign: 'center', paddingHorizontal: 12 },
  manualPanel: { gap: 12 }, manualLabel: { color: studio.faint, textAlign: 'center', fontSize: 11 },
  manualControls: { flexDirection: 'row', gap: 7, alignItems: 'center' },
  adjust: { width: 44, minHeight: 46, borderWidth: 1, borderColor: studio.border, borderRadius: 13, justifyContent: 'center', alignItems: 'center' }, adjustText: { color: studio.text, fontSize: 23 },
  preset: { flex: 1, minHeight: 46, justifyContent: 'center', alignItems: 'center', borderColor: studio.border, borderWidth: 1, borderRadius: 13 }, presetSelected: { backgroundColor: '#26223E', borderColor: '#7963AF' },
  presetText: { color: studio.muted, fontSize: 12, fontWeight: '600' }, presetTextSelected: { color: studio.purple },
  challenge: { backgroundColor: '#191C2C', borderWidth: 1, borderColor: '#353551', padding: 16, borderRadius: 18, flexDirection: 'row', gap: 13 }, challengeReached: { backgroundColor: '#19291F', borderColor: '#3D563D' },
  challengeNumber: { width: 28, height: 28, borderRadius: 9, backgroundColor: '#303049', alignItems: 'center', justifyContent: 'center' }, challengeGlyph: { color: studio.purple, fontSize: 19 },
  challengeBody: { flex: 1, gap: 6 }, challengeHeading: { color: studio.text, fontSize: 14, fontWeight: '700' }, challengeText: { color: studio.muted, fontSize: 12, lineHeight: 20 },
  finish: { backgroundColor: studio.cyan, borderRadius: 16, minHeight: 54, padding: 17, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 15 }, finishText: { color: studio.background, fontSize: 14, fontWeight: '800' },
  disabled: { opacity: 0.4 }, footnote: { color: studio.faint, fontSize: 11, lineHeight: 19, textAlign: 'center', paddingHorizontal: 6 },
});
