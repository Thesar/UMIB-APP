import { Link } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { studio } from '@/constants/studio-theme';
import { quests } from '@/i18n/lesson-quests';
import { useLanguage } from '@/providers/LanguageProvider';

export default function LessonQuest({ id }: { id: string }) {
  const { language } = useLanguage();
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState<number>();
  const [show, setShow] = useState(false);
  const sq = language === 'sq';
  const local = sq ? 1 : 0;
  if (!Object.hasOwn(quests, id)) return null;
  const steps = quests[id];
  const step = steps[index];
  const solved = answer === step.correct;
  const done = solved && index === steps.length - 1;
  const lab = ['s1', 's2', 's6'].includes(id);
  return <View style={s.card}>
    <Text style={s.tag}>{done ? (sq ? '✓ Sfida u krye' : '✓ Challenge complete') : (sq ? 'Hapi' : 'Step')} · {index + 1}/{steps.length}</Text>
    <View style={s.row}>{steps.map((_, i) => <View key={i} style={[s.segment, i < index + Number(solved) && s.filled]} />)}</View>
    <Text style={s.title}>{step.question[local]}</Text>
    <View style={s.row}>{step.choices.map((choice, i) => {
      const selected = answer === i;
      return <Pressable key={choice} accessibilityRole="button" accessibilityState={{ selected, disabled: solved }}
        disabled={solved} onPress={() => setAnswer(i)} style={[s.choice, selected && { borderColor: solved ? studio.cyan : studio.error }]}>
        <Text style={[s.math, selected && { color: solved ? studio.cyan : studio.error }]}>{selected && (solved ? '✓ ' : '× ')}{choice}</Text>
      </Pressable>;
    })}</View>
    {answer !== undefined && <Text accessibilityLiveRegion="polite" style={{ color: solved ? studio.cyan : studio.error }}>
      {solved ? (sq ? '✓ Saktë' : '✓ Correct') : (sq ? '× Provo përsëri' : '× Try again')}
    </Text>}
    {solved || show ? <View style={s.work}>
      <Text style={s.math}>{step.work}</Text><Text style={s.body}>{step.why[local]}</Text>
    </View> : <Pressable accessibilityRole="button" style={s.link} onPress={() => setShow(true)}>
      <Text style={s.tag}>{sq ? 'Si zgjidhet?' : 'Show me how'}</Text>
    </Pressable>}
    {solved && <Pressable accessibilityRole="button" style={s.next} onPress={() => {
      setIndex(done ? 0 : index + 1); setAnswer(undefined); setShow(false);
    }}><Text style={s.nextText}>{done ? (sq ? 'Luaj përsëri' : 'Play again') : (sq ? 'Hapi tjetër →' : 'Next step →')}</Text></Pressable>}
    {lab && <Link style={s.tag} href={id === 's1' ? '/unit-circle' : '/studio'}>
      {id === 's1' ? (sq ? 'Provoje në rrethin njësi →' : 'Try the unit circle →') : (sq ? 'Provoje në Studio →' : 'Try it in Studio →')}
    </Link>}
  </View>;
}

const s = StyleSheet.create({
  card: { backgroundColor: studio.panel, borderRadius: 20, padding: 16, gap: 14, marginVertical: 24 },
  tag: { color: studio.purple, fontWeight: '700', fontSize: 15, paddingVertical: 5 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  segment: { flex: 1, height: 5, backgroundColor: studio.border, borderRadius: 4 },
  filled: { backgroundColor: studio.cyan },
  title: { color: studio.text, fontSize: 18, fontWeight: '600', lineHeight: 26 },
  choice: { flexGrow: 1, minWidth: 66, borderWidth: 1, borderColor: studio.border, borderRadius: 12, padding: 12, minHeight: 48, justifyContent: 'center' },
  math: { color: studio.text, fontSize: 17, textAlign: 'center', fontWeight: '600' },
  body: { color: studio.muted, fontSize: 15, lineHeight: 22 },
  work: { backgroundColor: studio.panelRaised, borderRadius: 12, gap: 10, padding: 14 },
  link: { minHeight: 44, justifyContent: 'center' },
  next: { backgroundColor: studio.cyan, padding: 14, borderRadius: 12 },
  nextText: { color: studio.background, fontWeight: '700', textAlign: 'center' },
});
