import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import StudioControls from '@/components/studio/StudioControls';
import StudioIcon from '@/components/studio/StudioIcon';
import StudioResult from '@/components/studio/StudioResult';
import WaveGraph from '@/components/studio/WaveGraph';
import { studio } from '@/constants/studio-theme';
import { useMicrophone } from '@/hooks/use-microphone';
import { usePhoneTilt } from '@/hooks/use-phone-tilt';
import { useWaveChallenge } from '@/hooks/use-wave-challenge';
import { HOLD_MS, WAVE_TARGETS } from '@/lib/studio-challenge';
import { clampAmplitude } from '@/lib/wave-math';
import type { ExperimentSnapshot, InputSource } from '@/lib/wave-math';

const alwaysFresh = () => true;

export default function StudioScreen() {
  const microphone = useMicrophone();
  const tilt = usePhoneTilt();
  const [source, setSource] = useState<InputSource>('voice');
  const [manualAmplitude, setManualAmplitude] = useState(1);
  const [interacted, setInteracted] = useState(false);
  const [step, setStep] = useState<'explore' | 'challenge'>('explore');
  const [round, setRound] = useState(0);
  const [completed, setCompleted] = useState<ExperimentSnapshot | null>(null);
  const [snapshot, setSnapshot] = useState<ExperimentSnapshot | null>(null);
  const target = WAVE_TARGETS[round];
  const liveAmplitude = source === 'voice' ? microphone.amplitude : source === 'tilt' ? tilt.amplitude : manualAmplitude;
  const amplitude = completed?.amplitude ?? liveAmplitude;
  const busy = microphone.busy || tilt.busy;
  const ready = interacted && !busy && (source === 'manual' || (source === 'voice' ? microphone.listening : tilt.active && tilt.upright));
  const stopVoice = microphone.stop;
  const stopTilt = tilt.stop;
  const hold = useWaveChallenge({ enabled: step === 'challenge' && !snapshot && !completed, amplitude: liveAmplitude,
    target: target.amplitude, ready, isFresh: source === 'voice' ? microphone.isFresh : source === 'tilt' ? tilt.isFresh : alwaysFresh,
    roundKey: `${round}:${source}:${tilt.calibration}`, onComplete: (matchedAmplitude) => {
      setCompleted({ amplitude: matchedAmplitude, source, targetReached: true, targetAmplitude: target.amplitude, completedChallenges: round + 1 });
      stopVoice(); stopTilt();
    } });

  function chooseSource(value: InputSource) {
    if (source === value) return;
    stopVoice(); stopTilt(); setInteracted(false); setSource(value);
    if (value === 'manual') setManualAmplitude(clampAmplitude(amplitude));
  }
  function adjust(value: number) { setManualAmplitude(Math.round(clampAmplitude(value) * 100) / 100); setInteracted(true); }
  async function toggleMicrophone() {
    if (microphone.listening || microphone.busy) { stopVoice(); return; }
    stopTilt(); if (await microphone.start()) setInteracted(true);
  }
  async function toggleTilt() {
    if (tilt.active || tilt.busy) { stopTilt(); return; }
    stopVoice(); if (await tilt.start()) setInteracted(true);
  }
  function startChallenge() {
    stopVoice(); stopTilt(); setStep('challenge'); setRound(0); setCompleted(null); setInteracted(false);
  }
  function freeze() {
    stopVoice(); stopTilt();
    setSnapshot(completed ?? { amplitude, source, targetReached: false, targetAmplitude: step === 'challenge' ? target.amplitude : undefined, completedChallenges: step === 'challenge' ? round : 0 });
  }
  function nextRound() { setRound((value) => value + 1); setCompleted(null); setInteracted(false); }
  function again() {
    stopVoice(); stopTilt(); setSource('voice'); setManualAmplitude(1); setInteracted(false); setStep('explore'); setRound(0); setCompleted(null); setSnapshot(null);
  }
  const challenge = step === 'challenge';
  const progress = completed ? HOLD_MS : hold.elapsed;
  return <ScrollView key={snapshot ? 'result' : `${step}:${round}`} style={styles.page} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets>
    {snapshot ? <StudioResult snapshot={snapshot} onAgain={again} /> : <>
      <View style={styles.topline}><Text style={styles.eyebrow}>{challenge ? '02 / MATCH' : '01 / EXPLORE'}</Text><Text style={styles.badge}>{challenge ? `WAVE ${round + 1} OF ${WAVE_TARGETS.length}` : 'THE AMPLITUDE LAB'}</Text></View>
      <View><Text style={[styles.title, challenge && styles.challengeTitle]}>{challenge ? target.title : <>Feel the sound.{"\n"}<Text style={styles.accent}>See the height.</Text></>}</Text>
        <Text style={styles.subtitle}>{challenge ? 'Match the dashed wave. Stay close for 3 seconds without drifting away.' : 'Try a quiet voice, then a little more energy. Watch the peaks grow while the spacing stays the same.'}</Text></View>
      <View style={styles.graphCard}>
        <View style={styles.graphHeader}><Text style={styles.formula}>y = {amplitude.toFixed(2)} sin(x)</Text><Text style={styles.status}>{completed ? 'HELD ✓' : source === 'voice' ? (microphone.listening ? 'LIVE VOICE' : 'VOICE PAUSED') : source === 'tilt' ? (tilt.active ? 'LIVE TILT' : 'TILT PAUSED') : 'MANUAL'}</Text></View>
        <WaveGraph amplitude={amplitude} animate={!completed} reference={!challenge} targetAmplitude={challenge ? target.amplitude : undefined} />
        <View style={styles.legend}><Text style={styles.waveLegend}>━ Your wave</Text><Text style={challenge ? styles.targetLegend : styles.referenceLegend}>{challenge ? `┄ Target · A = ${target.amplitude}` : '┄ Compare · A = 1'}</Text></View>
        <View style={styles.metrics}><Text style={styles.value}>A = {amplitude.toFixed(2)}</Text><Text style={styles.constant}>Period 2π · {amplitude === 0 ? 'flat at A = 0' : 'stays fixed'}</Text></View>
      </View>
      {challenge ? <View style={[styles.holdPanel, completed && styles.heldPanel]}>
        <View style={styles.holdHeader}><Text accessibilityLiveRegion="polite" style={styles.holdTitle}>{completed ? 'Wave matched!' : progress > 0 ? 'You’re on it. Keep steady…' : `Find A = ${target.amplitude}`}</Text><Text style={styles.seconds}>{(progress / 1000).toFixed(1)} / 3.0 s</Text></View>
        <View accessibilityRole="progressbar" accessibilityLabel="Continuous target hold" aria-valuemin={0} aria-valuemax={3} aria-valuenow={progress / 1000} aria-valuetext={`${(progress / 1000).toFixed(1)} of 3 seconds`} accessibilityValue={{ min: 0, max: 3, now: progress / 1000 }} style={styles.track}><View style={[styles.fill, { width: `${progress / HOLD_MS * 100}%` }]} /></View>
        <Text style={styles.hint}>{completed ? 'Three continuous seconds. You changed the height, not the repetition.' : !ready ? 'Choose a control below and start moving your wave. The hold begins when you get close.' : progress > 0 ? 'Keep the two waves together. Leaving the target resets the timer.' : `${target.hint} Aim within ±0.20 of the target.`}</Text>
      </View> : <View style={styles.insight}><Text style={styles.insightTitle}>{amplitude < 1 ? 'Small A. Shorter peaks.' : amplitude < 2 ? 'More A. More height.' : 'Big A. Taller peaks.'}</Text><Text style={styles.hint}>The dashed wave stays at A = 1 so you can compare. Try phone tilt too: same idea, a different way to feel it.</Text></View>}
      <StudioControls source={source} amplitude={amplitude} disabled={!!completed} onSource={chooseSource} onAdjust={adjust}
        microphone={microphone} tilt={tilt} onMicrophone={() => { void toggleMicrophone(); }} onTilt={() => { void toggleTilt(); }} onCalibrate={tilt.calibrate} />
      {completed ? <Pressable accessibilityRole="button" onPress={round === WAVE_TARGETS.length - 1 ? freeze : nextRound} style={styles.primary}><Text style={styles.primaryText}>{round === WAVE_TARGETS.length - 1 ? 'All 3 waves matched · reflect' : 'Next target wave'}</Text><StudioIcon kind="arrow" size={22} /></Pressable>
        : challenge ? <Pressable accessibilityRole="button" onPress={() => { stopVoice(); stopTilt(); setStep('explore'); setInteracted(false); }} style={styles.secondary}><Text style={styles.secondaryText}>Back to free exploration</Text></Pressable>
        : <>
          <Pressable accessibilityRole="button" onPress={startChallenge} style={styles.primary}><Text style={styles.primaryText}>Ready? Match a wave</Text><StudioIcon kind="arrow" size={22} /></Pressable>
          <Pressable accessibilityRole="button" accessibilityLabel="Freeze wave and reflect" disabled={!interacted || busy} onPress={freeze} style={[styles.secondary, (!interacted || busy) && styles.disabled]}><Text style={styles.secondaryText}>Save an exploration & reflect</Text></Pressable>
        </>}
      <Text style={styles.footnote}>Voice and tilt control A in this generated graph, not its pitch or repetition. Sound and motion stay on your device; no recordings are saved or uploaded.</Text>
    </>}
  </ScrollView>;
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: studio.background }, content: { padding: 20, paddingTop: 22, paddingBottom: 60, gap: 18, maxWidth: 620, width: '100%', alignSelf: 'center' },
  topline: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }, eyebrow: { color: studio.purple, fontSize: 10, letterSpacing: 2.5, fontWeight: '700' }, badge: { color: studio.muted, fontSize: 9, letterSpacing: 1.5, fontWeight: '700' },
  title: { color: studio.text, fontSize: 38, lineHeight: 43, fontWeight: '800', letterSpacing: -1.2 }, accent: { color: studio.purple }, challengeTitle: { fontSize: 29, lineHeight: 35 },
  subtitle: { color: studio.muted, fontSize: 13, lineHeight: 21, marginTop: 10 }, graphCard: { backgroundColor: studio.panel, borderRadius: 22, borderWidth: 1, borderColor: studio.border, padding: 12, gap: 5, overflow: 'hidden' },
  graphHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 4, flexWrap: 'wrap', gap: 6 }, formula: { color: studio.text, fontSize: 14, fontWeight: '600' }, status: { color: studio.cyan, fontSize: 8, fontWeight: '700', letterSpacing: 1 },
  legend: { flexDirection: 'row', justifyContent: 'center', flexWrap: 'wrap', gap: 14, marginBottom: 10 }, waveLegend: { color: studio.cyan, fontSize: 10 }, referenceLegend: { color: studio.purple, fontSize: 10 }, targetLegend: { color: studio.lime, fontSize: 10 },
  metrics: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, borderTopColor: studio.border, borderTopWidth: 1, padding: 9 }, value: { color: studio.cyan, fontSize: 23, fontWeight: '600', fontVariant: ['tabular-nums'] }, constant: { color: studio.muted, fontSize: 11 },
  insight: { padding: 16, backgroundColor: '#191C2C', borderRadius: 16, gap: 7 }, insightTitle: { color: studio.purple, fontSize: 15, fontWeight: '700' }, hint: { color: studio.muted, fontSize: 12, lineHeight: 19 },
  holdPanel: { padding: 16, gap: 12, backgroundColor: '#191F29', borderWidth: 1, borderColor: '#3A4940', borderRadius: 18 }, heldPanel: { backgroundColor: '#172B26', borderColor: studio.cyan },
  holdHeader: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 7 }, holdTitle: { color: studio.lime, fontSize: 14, fontWeight: '700' }, seconds: { color: studio.text, fontSize: 13, fontVariant: ['tabular-nums'] },
  track: { height: 7, borderRadius: 4, backgroundColor: '#303A40', overflow: 'hidden' }, fill: { height: '100%', backgroundColor: studio.lime, borderRadius: 4 },
  primary: { backgroundColor: studio.cyan, borderRadius: 16, minHeight: 54, padding: 17, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 12 }, primaryText: { color: studio.background, fontSize: 14, fontWeight: '800' },
  secondary: { minHeight: 48, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: studio.border, borderRadius: 15, padding: 12 }, secondaryText: { color: studio.purple, fontSize: 13, fontWeight: '600' }, disabled: { opacity: 0.4 }, footnote: { color: studio.faint, fontSize: 11, lineHeight: 18, textAlign: 'center' },
});
