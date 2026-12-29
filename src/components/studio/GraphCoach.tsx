import { mathText } from '@/i18n/messages';
import { useLanguage } from '@/providers/LanguageProvider';
import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { studio } from '@/constants/studio-theme';
import { graphCoachUrl, requestOnlineGuide, type OnlineGuide } from '@/data/online-graph-coach';
import { checkPrediction, explainExperiment } from '@/lib/graph-coach';
import type { GuidedExplanation } from '@/lib/graph-coach';
import { functionInfo } from '@/lib/wave-math';
import type { ExperimentSnapshot } from '@/lib/wave-math';

import StudioIcon from './StudioIcon';

export default function GraphCoach({ snapshot, reflection }: { snapshot: ExperimentSnapshot; reflection: string }) {
  const { t, language } = useLanguage();
  const [requested, setRequested] = useState<string | null>(null);
  const input = reflection.trim();
  const current = requested === input ? explainExperiment(snapshot, input, functionInfo(snapshot.functionId), language) : null;
  return <View style={styles.coach}>
    <View style={styles.heading}><StudioIcon kind="wave" color={studio.cyan} size={23} /><Text style={styles.title}>{t("Your graph coach")}</Text></View>
    <Text style={styles.badge}>{t("GUIDED · WORKS OFFLINE")}</Text>
    <Text style={styles.body}>{t("Write what you noticed above, then get an explanation of this exact graph and a question to try.")}</Text>
    <Pressable accessibilityRole="button" disabled={!input} accessibilityState={{ disabled: !input }}
      onPress={() => setRequested(input)}
      style={[styles.explain, !input && styles.disabled]}>
      <Text style={styles.explainText}>{current ? t("Explain my graph again") : t("Explain my graph")}</Text><StudioIcon kind="arrow" color={studio.cyan} size={20} />
    </Pressable>
    {requested !== null && !current ? <Text style={styles.caption}>{t("Your reflection changed. Get updated guidance when you’re ready.")}</Text> : null}
    {current ? <CoachResponse key={requested} guide={current} /> : null}
    {graphCoachUrl ? <OnlineExplanation key={language} url={graphCoachUrl} snapshot={snapshot} /> : null}
  </View>;
}

function OnlineExplanation({ url, snapshot }: { url: string; snapshot: ExperimentSnapshot }) {
  const { t, language } = useLanguage();
  const [result, setResult] = useState<OnlineGuide | null>(null);
  const [loading, setLoading] = useState(false);
  const active = useRef<AbortController | null>(null);
  useEffect(() => () => {
    active.current?.abort();
    active.current = null;
  }, []);

  async function explain() {
    if (active.current) return;
    const controller = new AbortController();
    active.current = controller;
    setLoading(true);
    setResult(null);
    const next = await requestOnlineGuide(url, snapshot, language, controller);
    if (active.current !== controller) return;
    active.current = null;
    setResult(next);
    setLoading(false);
  }

  return <View style={styles.response}>
    <Text style={styles.caption}>{t('AI uses your formula, scale, and language. Your reflection and recordings stay private.')}</Text>
    <Pressable accessibilityRole="button" accessibilityState={{ disabled: loading, busy: loading }} disabled={loading}
      style={[styles.explain, loading && styles.disabled]} onPress={() => { void explain(); }}>
      <Text style={styles.explainText}>{loading ? t('Getting an AI explanation…') : result ? t('Try AI again') : t('Explain with AI')}</Text>
      <StudioIcon kind="arrow" color={studio.cyan} size={20} />
    </Pressable>
    {result ? <View accessibilityLiveRegion="polite" style={styles.feedback}>
      <Text style={styles.feedbackTitle}>{t(result.state === 'ready' ? 'AI explanation' : 'Offline explanation')}</Text>
      {result.state === 'ready' ? <Text style={styles.body}>{mathText(result.explanation, language)}</Text> : <>
        <Text style={styles.caption}>{t(result.state === 'limit' ? 'The free AI limit was reached. Here is the offline coach.' : 'AI is unavailable right now. Here is the offline coach.')}</Text>
        <Text style={styles.body}>{mathText(explainExperiment(snapshot, null, functionInfo(snapshot.functionId), language).explanation, language)}</Text>
      </>}
    </View> : null}
  </View>;
}

function CoachResponse({ guide }: { guide: GuidedExplanation }) {
  const { t, language } = useLanguage();
  const [prediction, setPrediction] = useState('');
  const [checked, setChecked] = useState<ReturnType<typeof checkPrediction> | null>(null);
  return <View style={styles.response}>
    <Text style={styles.formula}>{mathText(guide.formula, language)}</Text>
    <Text style={styles.label}>{t("WHAT YOUR GRAPH SHOWS")}</Text><Text style={styles.body}>{mathText(guide.explanation, language)}</Text>
    <Text style={styles.label}>{t("BUILD ON YOUR REFLECTION")}</Text><Text style={styles.body}>{mathText(guide.reflectionHint, language)}</Text>
    <View style={styles.prediction}>
      <Text style={styles.question}>{t("One to try")}</Text><Text style={styles.body}>{mathText(guide.prediction.question, language)}</Text>
      <TextInput accessibilityLabel={t("My predicted y value")} keyboardType="decimal-pad" value={prediction} maxLength={20}
        onChangeText={(value) => { setPrediction(value); setChecked(null); }} placeholder={t("Your y-value")} placeholderTextColor={studio.faint} style={styles.input} />
      <Pressable accessibilityRole="button" disabled={!prediction.trim()} accessibilityState={{ disabled: !prediction.trim() }}
        onPress={() => setChecked(checkPrediction(prediction, guide.prediction.expected))} style={[styles.check, !prediction.trim() && styles.disabled]}>
        <Text style={styles.checkText}>{t("Check my prediction")}</Text>
      </Pressable>
      {checked ? <View accessibilityLiveRegion="polite" style={[styles.feedback, checked !== 'correct' && styles.incorrect]}>
        <View style={styles.feedbackHeading}><StudioIcon kind={checked === 'correct' ? 'check' : 'cross'} color={checked === 'correct' ? studio.cyan : studio.error} size={20} /><Text style={[styles.feedbackTitle, checked !== 'correct' && styles.errorText]}>{checked === 'correct' ? t("That matches the formula.") : checked === 'invalid' || checked === 'empty' ? t("Enter a number for y.") : t('Not quite. Try the multiplication once more.')}</Text></View>
        {checked === 'correct' || checked === 'retry' ? <Text style={styles.body}>{mathText(guide.prediction.explanation, language)}</Text> : null}
      </View> : null}
    </View>
    <Text style={styles.caption}>{t("Guided hints help you revise your own words. Your reflection is saved only when you tap Save.")}</Text>
  </View>;
}

const styles = StyleSheet.create({
  coach: { padding: 17, borderRadius: 20, backgroundColor: '#141F30', borderWidth: 1, borderColor: '#35535E', gap: 13 },
  heading: { flexDirection: 'row', alignItems: 'center', gap: 9 }, title: { color: studio.text, fontSize: 19, fontWeight: '700', flex: 1 },
  badge: { color: studio.cyan, fontSize: 9, letterSpacing: 1.5, fontWeight: '700' }, body: { color: studio.muted, fontSize: 13, lineHeight: 22 },
  explain: { minHeight: 48, borderColor: '#477A81', borderWidth: 1, backgroundColor: '#17333B', borderRadius: 13, padding: 13, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 10 },
  explainText: { color: studio.cyan, fontSize: 13, lineHeight: 20, fontWeight: '700', flexShrink: 1 }, disabled: { opacity: 0.4 },
  response: { gap: 12, borderTopColor: '#35535E', borderTopWidth: 1, paddingTop: 17 }, formula: { color: studio.cyan, fontSize: 19, fontWeight: '600' },
  label: { color: studio.purple, fontSize: 9, letterSpacing: 1.2, fontWeight: '700', marginTop: 6 },
  prediction: { paddingTop: 14, gap: 12, borderTopColor: studio.border, borderTopWidth: 1 }, question: { color: studio.text, fontSize: 18, fontWeight: '700' },
  input: { minHeight: 48, padding: 13, borderColor: '#52647B', borderWidth: 1, borderRadius: 12, backgroundColor: studio.background, color: studio.text, fontSize: 17 },
  check: { minHeight: 46, backgroundColor: studio.cyan, padding: 13, alignItems: 'center', justifyContent: 'center', borderRadius: 12 }, checkText: { color: studio.background, fontSize: 13, fontWeight: '700' },
  feedback: { gap: 8, padding: 12, borderRadius: 12, borderWidth: 1, borderColor: '#285057', backgroundColor: '#122B30' },
  feedbackHeading: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  incorrect: { borderColor: studio.errorBorder, backgroundColor: studio.errorPanel }, errorText: { color: studio.error },
  feedbackTitle: { color: studio.cyan, fontSize: 14, fontWeight: '700', flex: 1 }, caption: { color: studio.faint, fontSize: 11, lineHeight: 18 },
});
