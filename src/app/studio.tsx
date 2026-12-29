import { mathText } from '@/i18n/messages';
import { useLanguage } from '@/providers/LanguageProvider';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import StudioControls from '@/components/studio/StudioControls';
import FunctionPicker from '@/components/studio/FunctionPicker';
import StudioIcon from '@/components/studio/StudioIcon';
import StudioResult from '@/components/studio/StudioResult';
import VoiceClipControls from '@/components/studio/VoiceClipControls';
import WaveGraph from '@/components/studio/WaveGraph';
import { studio } from '@/constants/studio-theme';
import { useMicrophone } from '@/hooks/use-microphone';
import { usePhoneTilt } from '@/hooks/use-phone-tilt';
import { useWaveChallenge } from '@/hooks/use-wave-challenge';
import { HOLD_MS, TARGET_TOLERANCE, WAVE_TARGETS } from '@/lib/studio-challenge';
import { clampAmplitude, functionInfo } from '@/lib/wave-math';
import type { ExperimentSnapshot, InputSource, TrigFunction } from '@/lib/wave-math';

const alwaysFresh = () => true;

export default function StudioScreen() {
  const { t, language } = useLanguage();
  const fmt = (value: number | string) => mathText(value, language);
  const microphone = useMicrophone();
  const tilt = usePhoneTilt();
  const [source, setSource] = useState<InputSource>('voice');
  const [functionId, setFunctionId] = useState<TrigFunction>('sin');
  const info = functionInfo(functionId);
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
    roundKey: `${functionId}:${round}:${source}:${tilt.calibration}`, onComplete: (matchedAmplitude) => {
      setCompleted({ amplitude: matchedAmplitude, source, functionId, targetReached: true, targetAmplitude: target.amplitude, completedChallenges: round + 1 });
      stopVoice(); stopTilt();
    } });

  function chooseSource(value: InputSource) {
    if (source === value) return;
    stopVoice(false); stopTilt(); setInteracted(false); setSource(value);
    if (value === 'manual') setManualAmplitude(clampAmplitude(amplitude));
  }
  function adjust(value: number) { setManualAmplitude(Math.round(clampAmplitude(value) * 100) / 100); setInteracted(true); }
  function chooseFunction(value: TrigFunction) {
    if (value === functionId) return;
    stopVoice(false); stopTilt(); setFunctionId(value); setRound(0); setCompleted(null); setInteracted(false);
  }
  async function toggleMicrophone() {
    if (microphone.listening || microphone.busy) { stopVoice(); return; }
    stopTilt(); if (await microphone.start()) setInteracted(true);
  }
  async function toggleRecording() {
    if (microphone.recordingStatus === 'recording') { stopVoice(); return; }
    if (microphone.busy || microphone.recordingStatus === 'finishing') return;
    if (microphone.listening) { microphone.startRecording(); return; }
    stopTilt();
    if (await microphone.start(true)) setInteracted(true);
  }
  async function toggleTilt() {
    if (tilt.active || tilt.busy) { stopTilt(); return; }
    stopVoice(); if (await tilt.start()) setInteracted(true);
  }
  function startChallenge() {
    if (recording || busy) { stopVoice(); stopTilt(); setInteracted(false); }
    setStep('challenge'); setRound(0); setCompleted(null);
  }
  function freeze() {
    stopVoice(); stopTilt();
    setSnapshot(completed ?? { amplitude, source, functionId, targetReached: false, targetAmplitude: step === 'challenge' ? target.amplitude : undefined, completedChallenges: step === 'challenge' ? round : 0 });
  }
  function nextRound() {
    stopVoice(false);
    setRound((value) => value + 1);
    setCompleted(null);
    setInteracted(false);
  }
  function again() {
    stopVoice(false); stopTilt(); setSource('voice'); setManualAmplitude(1); setInteracted(false); setStep('explore'); setRound(0); setCompleted(null); setSnapshot(null);
  }
  const challenge = step === 'challenge';
  const higher = amplitude < target.amplitude;
  const onTarget = Math.abs(amplitude - target.amplitude) <= TARGET_TOLERANCE + 1e-9;
  const cue = onTarget ? 'Hold steady' : source === 'voice' ? (higher ? 'A little louder ↑' : 'A little softer ↓')
    : source === 'tilt' ? (higher ? 'Tilt to raise A ↑' : 'Tilt to lower A ↓')
      : higher ? 'Tap + to raise A' : 'Tap − to lower A';
  const progress = completed ? HOLD_MS : hold.elapsed;
  const recording = microphone.recordingStatus === 'recording';
  const finishing = microphone.recordingStatus === 'finishing';
  const voiceClip = source === 'voice' ? <VoiceClipControls duration={microphone.clip?.duration} level={challenge ? round + 1 : undefined}
    recording={recording} finishing={finishing} playing={microphone.playing}
    canPlay={!microphone.listening && !microphone.busy} error={microphone.recordingError}
    recordDisabled={microphone.busy} onRecord={snapshot || completed ? undefined : () => { void toggleRecording(); }}
    onPlay={microphone.togglePlayback} onDelete={microphone.deleteClip} /> : null;

  return <ScrollView key={snapshot ? 'result' : `${step}:${round}`} style={styles.page} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets>
    {snapshot ? <StudioResult snapshot={snapshot} onAgain={again} voiceClip={voiceClip} /> : <>
      <View style={styles.topline}><Text style={styles.eyebrow}>{challenge ? t("02 / MATCH") : t("01 / EXPLORE")}</Text><Text style={styles.badge}>{challenge ? t('{function} · WAVE {round} OF {count}', { function: fmt(info.label).toUpperCase(), round: round + 1, count: WAVE_TARGETS.length }) : t("THE TRIG LAB")}</Text></View>
      <View><Text style={styles.title}>{challenge ? t(target.title) : t('Shape the wave')}</Text>
        <Text style={styles.subtitle}>{t(challenge ? 'Hold the marker in the green zone for 3 seconds.' : info.bounded
          ? 'A multiplies each defined y-value. For sine and cosine the amplitude is |A|.'
          : 'A multiplies each defined y-value. Here it controls vertical scale.')}</Text></View>
      {!challenge ? <FunctionPicker value={functionId} onChange={chooseFunction} /> : null}
      <View style={styles.graphCard}>
        <View style={styles.graphHeader}><Text style={styles.formula}>y = {fmt(amplitude.toFixed(2))} {fmt(info.label)}(x)</Text><Text style={[styles.status, recording && styles.recording]}>{completed ? t("HELD ✓") : source === 'voice' ? (recording ? t("● RECORDING") : microphone.listening ? t("LIVE VOICE") : t("VOICE PAUSED")) : source === 'tilt' ? (tilt.active ? t("LIVE TILT") : t("TILT PAUSED")) : t("MANUAL")}</Text></View>
        <WaveGraph amplitude={amplitude} functionId={functionId} animate={!completed} reference={!challenge} targetAmplitude={challenge ? target.amplitude : undefined} />
        <View style={styles.legend}><Text style={styles.waveLegend}>{t("━ Your wave")}</Text><Text style={challenge ? styles.targetLegend : styles.referenceLegend}>{challenge ? t('┄ Target · A = {a}', { a: fmt(target.amplitude) }) : t("┄ Compare · A = 1")}</Text></View>
        <View style={styles.metrics}><Text style={styles.value}>A = {fmt(amplitude.toFixed(2))}</Text><Text style={styles.constant}>{t('{scale} · base period {period}', { scale: t(info.bounded ? 'Amplitude' : 'Vertical scale'), period: info.period })}</Text></View>
        <View style={styles.meter}>
          {challenge && <View style={[styles.zone, { left: `${(target.amplitude - TARGET_TOLERANCE) / 3 * 100}%`, width: `${2 * TARGET_TOLERANCE / 3 * 100}%` }]} />}
          <View style={[styles.marker, { left: `${amplitude / 3 * 100}%` }]} />
        </View>
        <View style={styles.topline}><Text style={styles.constant}>0</Text><Text style={styles.constant}>{fmt(1.5)}</Text><Text style={styles.constant}>3</Text></View>
        {amplitude === 0 ? <Text style={styles.hint}>{t('At zero the graph is flat wherever defined.')}</Text> : !info.bounded ? <Text style={styles.hint}>{t("Dotted vertical lines mark asymptotes. The graph breaks where this function is undefined.")}</Text> : null}
      </View>
      {challenge ? <View style={[styles.holdPanel, completed && styles.heldPanel]}>
        <View style={styles.holdHeader}><Text accessibilityLiveRegion="polite" style={styles.holdTitle}>{completed ? t("Wave matched!") : ready ? t(cue) : t('Find A = {a}', { a: fmt(target.amplitude) })}</Text><Text style={styles.seconds}>{fmt((Math.floor(progress / 100) / 10).toFixed(1))} / 3 s</Text></View>
        <View accessibilityRole="progressbar" accessibilityLabel={t("Continuous target hold")} aria-valuemin={0} aria-valuemax={3} aria-valuenow={progress / 1000} aria-valuetext={t('{seconds} of 3 seconds', { seconds: (progress / 1000).toFixed(1) })} accessibilityValue={{ min: 0, max: 3, now: progress / 1000 }} style={styles.track}><View style={[styles.fill, { width: `${progress / HOLD_MS * 100}%` }]} /></View>
        {completed && <Text style={styles.hint}>{t("Three continuous seconds. You changed the vertical scale, not the base period.")}</Text>}
      </View> : null}
      {!completed && <StudioControls source={source} amplitude={amplitude} disabled={!!completed} onSource={chooseSource} onAdjust={adjust}
        microphone={microphone} tilt={tilt} onMicrophone={() => { void toggleMicrophone(); }} onTilt={() => { void toggleTilt(); }} onCalibrate={tilt.calibrate} />}
      {!challenge && <Text style={styles.hint}>{t(info.description)}</Text>}
      {voiceClip}
      {completed ? <Pressable accessibilityRole="button" disabled={finishing} onPress={round === WAVE_TARGETS.length - 1 ? freeze : nextRound} style={[styles.primary, finishing && styles.disabled]}><Text style={styles.primaryText}>{round === WAVE_TARGETS.length - 1 ? t("All 3 waves matched · reflect") : t("Next target wave")}</Text><StudioIcon kind="arrow" size={22} /></Pressable>
        : challenge ? <Pressable accessibilityRole="button" onPress={() => { stopVoice(false); stopTilt(); setStep('explore'); setInteracted(false); }} style={styles.secondary}><Text style={styles.secondaryText}>{t("Back to free exploration")}</Text></Pressable>
        : <>
          <Pressable accessibilityRole="button" onPress={startChallenge} style={styles.primary}><Text style={styles.primaryText}>{t("Ready? Match a wave")}</Text><StudioIcon kind="arrow" size={22} /></Pressable>
          <Pressable accessibilityRole="button" accessibilityLabel={t("Freeze wave and reflect")} disabled={!interacted || busy} onPress={freeze} style={[styles.secondary, (!interacted || busy) && styles.disabled]}><Text style={styles.secondaryText}>{t("Save an exploration & reflect")}</Text></Pressable>
        </>}
      <Text style={styles.footnote}>{t("Voice and tilt change A. The base period stays the same. Audio and motion stay on your device.")}</Text>
    </>}
  </ScrollView>;
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: studio.background }, content: { padding: 16, paddingTop: 14, paddingBottom: 60, gap: 12, maxWidth: 620, width: '100%', alignSelf: 'center' },
  topline: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }, eyebrow: { color: studio.purple, fontSize: 10, letterSpacing: 2.5, fontWeight: '700' }, badge: { color: studio.muted, fontSize: 9, letterSpacing: 1.5, fontWeight: '700' },
  title: { color: studio.text, fontSize: 26, lineHeight: 32, fontWeight: '800' },
  meter: { height: 9, backgroundColor: studio.border, borderRadius: 6, marginHorizontal: 6, marginVertical: 5 },
  zone: { position: 'absolute', height: 9, backgroundColor: studio.lime, borderRadius: 6 },
  marker: { position: 'absolute', top: -5, marginLeft: -5, height: 19, width: 10, borderRadius: 5, backgroundColor: studio.cyan, borderWidth: 2, borderColor: studio.background },
  subtitle: { color: studio.muted, fontSize: 13, lineHeight: 21, marginTop: 4 }, graphCard: { backgroundColor: studio.panel, borderRadius: 22, borderWidth: 1, borderColor: studio.border, padding: 12, gap: 5, overflow: 'hidden' },
  graphHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 4, flexWrap: 'wrap', gap: 6 }, formula: { color: studio.text, fontSize: 14, fontWeight: '600' }, status: { color: studio.cyan, fontSize: 8, fontWeight: '700', letterSpacing: 1 },
  recording: { color: studio.error },
  legend: { flexDirection: 'row', justifyContent: 'center', flexWrap: 'wrap', gap: 14, marginBottom: 2 }, waveLegend: { color: studio.cyan, fontSize: 10 }, referenceLegend: { color: studio.purple, fontSize: 10 }, targetLegend: { color: studio.lime, fontSize: 10 },
  metrics: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, borderTopColor: studio.border, borderTopWidth: 1, padding: 9 }, value: { color: studio.cyan, fontSize: 23, fontWeight: '600', fontVariant: ['tabular-nums'] }, constant: { color: studio.muted, fontSize: 11 },
  insight: { padding: 16, backgroundColor: '#191C2C', borderRadius: 16, gap: 7 }, insightTitle: { color: studio.purple, fontSize: 15, fontWeight: '700' }, hint: { color: studio.muted, fontSize: 12, lineHeight: 19 },
  holdPanel: { padding: 12, gap: 8, backgroundColor: '#191F29', borderWidth: 1, borderColor: '#3A4940', borderRadius: 18 }, heldPanel: { backgroundColor: '#172B26', borderColor: studio.cyan },
  holdHeader: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 7 }, holdTitle: { color: studio.lime, fontSize: 14, fontWeight: '700' }, seconds: { color: studio.text, fontSize: 13, fontVariant: ['tabular-nums'] },
  track: { height: 7, borderRadius: 4, backgroundColor: '#303A40', overflow: 'hidden' }, fill: { height: '100%', backgroundColor: studio.lime, borderRadius: 4 },
  primary: { backgroundColor: studio.cyan, borderRadius: 16, minHeight: 54, padding: 17, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 12 }, primaryText: { color: studio.background, fontSize: 14, lineHeight: 21, fontWeight: '800', flexShrink: 1 },
  secondary: { minHeight: 48, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: studio.border, borderRadius: 15, padding: 12 }, secondaryText: { color: studio.purple, fontSize: 13, fontWeight: '600' }, disabled: { opacity: 0.4 }, footnote: { color: studio.faint, fontSize: 11, lineHeight: 18, textAlign: 'center' },
});
