import { Link } from 'expo-router';
import { useCallback, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import DataState from '@/components/DataState';
import { studio } from '@/constants/studio-theme';
import { ensureStudyUser } from '@/data/auth';
import { createStudyNote } from '@/data/study-notes';
import { useRemoteData } from '@/hooks/use-remote-data';
import { experimentNote, functionInfo } from '@/lib/wave-math';
import type { ExperimentSnapshot } from '@/lib/wave-math';
import { useAuth } from '@/providers/AuthProvider';

import StudioIcon from './StudioIcon';
import WaveGraph from './WaveGraph';

export default function StudioResult({ snapshot, onAgain }: { snapshot: ExperimentSnapshot; onAgain: () => void }) {
  const [answer, setAnswer] = useState<string | null>(null);
  const info = functionInfo(snapshot.functionId);
  const correctAnswer = info.bounded ? 'The height of the wave' : 'The vertical scale of the graph';
  return <>
    <View style={styles.topline}><Text style={styles.eyebrow}>03 / REFLECT</Text><Text style={styles.badge}>YOUR FROZEN WAVE</Text></View>
    <Text style={styles.title}>You made math move.</Text>
    <Text style={styles.description}>Take a closer look at the wave you finished with.</Text>
    <View style={styles.graphCard}>
      <Text style={styles.formula}>y = {snapshot.amplitude.toFixed(2)} {info.label}(x)</Text>
      <WaveGraph amplitude={snapshot.amplitude} functionId={snapshot.functionId} reference />
      <View style={styles.legend}><Text style={styles.current}>━ Your wave</Text><Text style={styles.reference}>┄ Starting wave · A = 1</Text></View>
    </View>
    <View style={styles.summary}>
      <Text style={styles.summaryText}>{snapshot.source === 'voice' ? 'Made with your voice' : snapshot.source === 'tilt' ? 'Made with phone tilt' : 'Made with manual controls'}</Text>
      <Text style={styles.summaryText}>{snapshot.targetReached ? `✓ ${snapshot.completedChallenges ?? 1}/3 targets held for 3 seconds` : 'Free exploration'}</Text>
    </View>
    <Text style={styles.question}>For A &gt; 0, what changes when A increases?</Text>
    {[correctAnswer, 'How often the graph repeats', 'Where its zeros or asymptotes sit'].map((option) => <Pressable key={option}
      accessibilityRole="radio" aria-checked={answer === option} accessibilityState={{ checked: answer === option }} onPress={() => setAnswer(option)}
      style={[styles.option, answer === option && styles.selected]}>
      <Text style={styles.optionText}>{option}</Text>{answer === option ? <StudioIcon kind="check" color={studio.cyan} size={20} /> : null}
    </Pressable>)}
    {answer ? <View style={styles.feedback} accessibilityLiveRegion="polite">
      <Text style={styles.feedbackTitle}>{answer === correctAnswer ? (info.bounded ? 'Exactly. A is amplitude.' : 'Exactly. A is a vertical scale.') : 'Compare y-values at the same x.'}</Text>
      <Text style={styles.description}>{snapshot.amplitude === 0 ? 'At A = 0 the graph is flat wherever the function is defined. Increase A and compare again.' : info.bounded ? `Increasing A stretches ${info.name.toLowerCase()} vertically. Its base period stays ${info.period}: the same number of waves fits across the graph.` : `Increasing A multiplies each defined y-value. ${info.name} has no finite amplitude; its base period stays ${info.period} and its asymptotes stay in the same places.`}</Text>
    </View> : null}
    {answer ? <ReflectionSession snapshot={snapshot} /> : null}
    <Pressable accessibilityRole="button" onPress={onAgain} style={styles.again}><Text style={styles.againText}>Try another wave</Text><StudioIcon kind="arrow" color={studio.purple} size={20} /></Pressable>
    <Link href="/artikull/s2" dismissTo style={styles.link}>Back to Amplitude & my notes</Link>
  </>;
}

function ReflectionSession({ snapshot }: { snapshot: ExperimentSnapshot }) {
  const { user, loading: authLoading, error: authError } = useAuth();
  const connect = useCallback(() => ensureStudyUser(), []);
  const { loading, error, retry } = useRemoteData(connect);
  if (authLoading || loading || !user || error || authError) {
    return <DataState title={error || authError ? 'Notes are unavailable' : 'Preparing your private notebook…'} loading={authLoading || loading}
      message={authError ?? error ?? undefined} onRetry={authLoading || loading ? undefined : retry} />;
  }
  return <ReflectionForm key={user.id} ownerId={user.id} snapshot={snapshot} />;
}

function ReflectionForm({ ownerId, snapshot }: { ownerId: string; snapshot: ExperimentSnapshot }) {
  const [reflection, setReflection] = useState('');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const pending = useRef(false);
  async function save() {
    if (pending.current || !reflection.trim() || saved) return;
    pending.current = true; setSaving(true); setError(null);
    try {
      await createStudyNote('s2', experimentNote(snapshot, reflection), ownerId);
      setSaved(true);
    } catch {
      setError('Your reflection was not confirmed saved. Your words are still here—check your connection and try again.');
    } finally { pending.current = false; setSaving(false); }
  }
  return <View style={styles.notebook}>
    <Text style={styles.question}>Make it yours.</Text>
    <Text style={styles.description}>Explain what happened in your own words. Your frozen formula and explanation will be saved with your private Amplitude notes.</Text>
    <TextInput accessibilityLabel="My experiment reflection" multiline maxLength={800} textAlignVertical="top" value={reflection}
      onChangeText={setReflection} editable={!saving && !saved} placeholder="When I changed A, I noticed…" placeholderTextColor={studio.faint} style={styles.input} />
    <Text style={styles.counter}>{reflection.length}/800</Text>
    {error ? <Text accessibilityLiveRegion="polite" style={styles.message}>{error}</Text> : null}
    {saved ? <View style={styles.feedback} accessibilityLiveRegion="polite"><Text style={styles.feedbackTitle}>Saved to your Amplitude notes.</Text><Text style={styles.description}>Your explanation and frozen formula are saved online.</Text></View>
      : <Pressable accessibilityRole="button" accessibilityState={{ disabled: saving || !reflection.trim(), busy: saving }} disabled={saving || !reflection.trim()}
        onPress={() => { void save(); }} style={[styles.save, (saving || !reflection.trim()) && styles.disabled]}>
        <Text style={styles.saveText}>{saving ? 'Saving your reflection…' : 'Save my reflection'}</Text><StudioIcon kind="arrow" size={20} />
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
  optionText: { color: studio.text, fontSize: 14, flex: 1, lineHeight: 21 },
  feedback: { padding: 18, borderRadius: 16, backgroundColor: '#122B30', borderWidth: 1, borderColor: '#285057', gap: 8 },
  feedbackTitle: { color: studio.cyan, fontSize: 16, fontWeight: '700', lineHeight: 23 },
  notebook: { gap: 14, borderTopWidth: 1, borderTopColor: studio.border, marginTop: 12, paddingTop: 16 },
  input: { minHeight: 135, padding: 16, backgroundColor: studio.panel, borderColor: studio.border, borderWidth: 1, borderRadius: 16, fontSize: 16, lineHeight: 24, color: studio.text },
  counter: { color: studio.faint, fontSize: 11, textAlign: 'right' },
  save: { backgroundColor: studio.cyan, minHeight: 54, borderRadius: 16, padding: 17, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 14 },
  saveText: { color: studio.background, fontSize: 14, fontWeight: '800' }, disabled: { opacity: 0.45 },
  message: { color: studio.purple, fontSize: 13, lineHeight: 21 },
  again: { borderWidth: 1, borderColor: '#5B4D87', borderRadius: 16, minHeight: 54, padding: 17, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 14 },
  againText: { color: studio.purple, fontSize: 14, fontWeight: '700' },
  link: { padding: 12, color: studio.muted, textAlign: 'center', fontSize: 13, lineHeight: 22 },
});
