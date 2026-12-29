import { mathText } from '@/i18n/messages';
import { useLanguage } from '@/providers/LanguageProvider';
import { Link } from 'expo-router';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { studio } from '@/constants/studio-theme';
import { saveExperimentReflection } from '@/data/experiment-reflections';
import { nextReflectionScope } from '@/lib/reflection-owner';
import { functionInfo } from '@/lib/wave-math';
import type { ExperimentSnapshot } from '@/lib/wave-math';
import { useAuth } from '@/providers/AuthProvider';

import StudioIcon from './StudioIcon';
import GraphCoach from './GraphCoach';
import WaveGraph from './WaveGraph';

export default function StudioResult({ snapshot, onAgain, voiceClip }: { snapshot: ExperimentSnapshot; onAgain: () => void; voiceClip?: ReactNode }) {
  const { t, language } = useLanguage();
  const [answer, setAnswer] = useState<string | null>(null);
  const info = functionInfo(snapshot.functionId);
  const correct = answer === 'scale';
  const options = [
    { id: 'scale', label: info.bounded ? 'The height of the wave' : 'The vertical scale of the graph' },
    { id: 'period', label: 'How often the graph repeats' },
    { id: 'positions', label: 'Where its zeros or asymptotes sit' },
  ];
  return <>
    <View style={styles.topline}><Text style={styles.eyebrow}>{t("03 / REFLECT")}</Text><Text style={styles.badge}>{t("YOUR FROZEN WAVE")}</Text></View>
    <Text style={styles.title}>{t("You made math move.")}</Text>
    <Text style={styles.description}>{t("Take a closer look at the wave you finished with.")}</Text>
    <View style={styles.graphCard}>
      <Text style={styles.formula}>y = {mathText(snapshot.amplitude.toFixed(2), language)} {mathText(info.label, language)}(x)</Text>
      <WaveGraph amplitude={snapshot.amplitude} functionId={snapshot.functionId} reference />
      <View style={styles.legend}><Text style={styles.current}>{t("━ Your wave")}</Text><Text style={styles.reference}>{t("┄ Starting wave · A = 1")}</Text></View>
    </View>
    <View style={styles.summary}>
      <Text style={styles.summaryText}>{snapshot.source === 'voice' ? t("Made with your voice") : snapshot.source === 'tilt' ? t("Made with phone tilt") : t("Made with manual controls")}</Text>
      <Text style={styles.summaryText}>{snapshot.targetReached ? t('✓ {count}/3 targets held for 3 seconds', { count: snapshot.completedChallenges ?? 1 }) : t("Free exploration")}</Text>
    </View>
    {voiceClip}
    <Text style={styles.question}>{t('For A > 0, what changes when A increases?')}</Text>
    {options.map((option) => <Pressable key={option.id}
      accessibilityRole="radio" aria-checked={answer === option.id} accessibilityState={{ checked: answer === option.id }} onPress={() => setAnswer(option.id)}
      style={[styles.option, answer === option.id && (correct ? styles.selected : styles.incorrect)]}>
      <Text style={styles.optionText}>{t(option.label)}</Text>{answer === option.id ? <StudioIcon kind={correct ? 'check' : 'cross'} color={correct ? studio.cyan : studio.error} size={20} /> : null}
    </Pressable>)}
    {answer ? <View style={[styles.feedback, !correct && styles.incorrect]} accessibilityLiveRegion="polite">
      <Text style={[styles.feedbackTitle, !correct && styles.errorText]}>{correct ? (info.bounded ? t("Exactly. A is amplitude.") : t("Exactly. A is a vertical scale.")) : t('Not quite. Compare y-values at the same x.')}</Text>
      <Text style={styles.description}>{snapshot.amplitude === 0 ? t("At A = 0 the graph is flat wherever the function is defined. Increase A and compare again.") : t(info.bounded ? 'Increasing A stretches {function} vertically. Its base period stays {period}: the same number of waves fits across the graph.' : 'Increasing A multiplies each defined y-value. {function} has no finite amplitude; its base period stays {period} and its asymptotes stay in the same places.', { function: t(info.name), period: info.period })}</Text>
    </View> : null}
    {answer ? <ReflectionSession snapshot={snapshot} /> : null}
    <Pressable accessibilityRole="button" onPress={onAgain} style={styles.again}><Text style={styles.againText}>{t("Try another wave")}</Text><StudioIcon kind="arrow" color={studio.purple} size={20} /></Pressable>
    <Link href="/artikull/s2" dismissTo style={styles.link}>{t("Back to Amplitude & my notes")}</Link>
  </>;
}

function ReflectionSession({ snapshot }: { snapshot: ExperimentSnapshot }) {
  const { user, loading } = useAuth();
  const owner = user?.id ?? null;
  const [scope, setScope] = useState({ owner, generation: 0 });
  const next = nextReflectionScope(scope, owner);
  if (next !== scope) setScope(next);
  return <ReflectionForm key={next.generation} ownerId={owner} authLoading={loading} snapshot={snapshot} />;
}

function ReflectionForm({ ownerId, snapshot, authLoading }: { ownerId: string | null; snapshot: ExperimentSnapshot; authLoading: boolean }) {
  const { t } = useLanguage();
  const [reflection, setReflection] = useState('');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const pending = useRef(false);
  const active = useRef<AbortController | null>(null);
  useEffect(() => () => { active.current?.abort(); }, []);
  async function save() {
    if (pending.current || !reflection.trim() || saved || authLoading) return;
    const controller = new AbortController(); active.current = controller;
    pending.current = true; setSaving(true); setError(null);
    try {
      await saveExperimentReflection(snapshot, reflection, ownerId, controller.signal);
      if (!controller.signal.aborted) setSaved(true);
    } catch {
      if (!controller.signal.aborted) setError('Your reflection was not confirmed saved. Your words and guided coach still work here. Check your connection and try again.');
    } finally { pending.current = false; if (!controller.signal.aborted) setSaving(false); }
  }
  return <View style={styles.notebook}>
    <Text style={styles.question}>{t("Make it yours.")}</Text>
    <Text style={styles.description}>{t("Explain what happened in your own words. Your frozen formula and explanation will be saved with your private Amplitude notes.")}</Text>
    <TextInput accessibilityLabel={t("My experiment reflection")} multiline maxLength={800} textAlignVertical="top" value={reflection}
      onChangeText={setReflection} editable={!saving && !saved} placeholder={t("When I changed A, I noticed…")} placeholderTextColor={studio.faint} style={styles.input} />
    <Text style={styles.counter}>{reflection.length}/800</Text>
    <GraphCoach snapshot={snapshot} reflection={reflection} />
    {error ? <Text accessibilityLiveRegion="polite" style={styles.message}>{t(error)}</Text> : null}
    {saved ? <View style={styles.feedback} accessibilityLiveRegion="polite"><Text style={styles.feedbackTitle}>{t("Saved to your Amplitude notes.")}</Text><Text style={styles.description}>{t("Your explanation and frozen formula are saved online.")}</Text></View>
      : <Pressable accessibilityRole="button" accessibilityState={{ disabled: authLoading || saving || !reflection.trim(), busy: saving }} disabled={authLoading || saving || !reflection.trim()}
        onPress={() => { void save(); }} style={[styles.save, (authLoading || saving || !reflection.trim()) && styles.disabled]}>
        <Text style={styles.saveText}>{authLoading ? t("Loading your study account…") : saving ? t("Saving your reflection…") : t("Save my reflection")}</Text><StudioIcon kind="arrow" size={20} />
      </Pressable>}
  </View>;
}

const styles = StyleSheet.create({
  topline: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10 },
  eyebrow: { color: studio.purple, fontSize: 11, letterSpacing: 2, fontWeight: '700' },
  badge: { color: studio.cyan, fontSize: 9, fontWeight: '700', letterSpacing: 1 },
  title: { color: studio.text, fontSize: 32, lineHeight: 38, fontWeight: '800', letterSpacing: -1 },
  description: { color: studio.muted, fontSize: 14, lineHeight: 23 },
  graphCard: { borderWidth: 1, borderColor: studio.border, backgroundColor: studio.panel, borderRadius: 22, padding: 14, gap: 10 },
  formula: { color: studio.cyan, fontSize: 22, fontWeight: '600', textAlign: 'center', paddingTop: 12 },
  legend: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 16, paddingBottom: 10 },
  current: { color: studio.cyan, fontSize: 11 }, reference: { color: studio.purple, fontSize: 11 },
  summary: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 10 },
  summaryText: { color: studio.muted, fontSize: 11, lineHeight: 18 },
  question: { color: studio.text, fontSize: 21, fontWeight: '700', lineHeight: 29, marginTop: 8 },
  option: { borderWidth: 1, borderColor: studio.border, paddingHorizontal: 18, paddingVertical: 17, minHeight: 54, borderRadius: 14, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12 },
  selected: { borderColor: studio.cyan, backgroundColor: '#122B30' },
  incorrect: { borderColor: studio.errorBorder, backgroundColor: studio.errorPanel },
  errorText: { color: studio.error },
  optionText: { color: studio.text, fontSize: 14, flex: 1, lineHeight: 21 },
  feedback: { padding: 18, borderRadius: 16, backgroundColor: '#122B30', borderWidth: 1, borderColor: '#285057', gap: 8 },
  feedbackTitle: { color: studio.cyan, fontSize: 16, fontWeight: '700', lineHeight: 23 },
  notebook: { gap: 14, borderTopWidth: 1, borderTopColor: studio.border, marginTop: 12, paddingTop: 16 },
  input: { minHeight: 135, padding: 16, backgroundColor: studio.panel, borderColor: studio.border, borderWidth: 1, borderRadius: 16, fontSize: 16, lineHeight: 24, color: studio.text },
  counter: { color: studio.faint, fontSize: 11, textAlign: 'right' },
  save: { backgroundColor: studio.cyan, minHeight: 54, borderRadius: 16, padding: 17, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 14 },
  saveText: { color: studio.background, fontSize: 14, lineHeight: 21, fontWeight: '800', flexShrink: 1 }, disabled: { opacity: 0.45 },
  message: { color: studio.purple, fontSize: 13, lineHeight: 21 },
  again: { borderWidth: 1, borderColor: '#5B4D87', borderRadius: 16, minHeight: 54, padding: 17, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 14 },
  againText: { color: studio.purple, fontSize: 14, lineHeight: 21, fontWeight: '700', flexShrink: 1 },
  link: { padding: 12, color: studio.muted, textAlign: 'center', fontSize: 13, lineHeight: 22 },
});
