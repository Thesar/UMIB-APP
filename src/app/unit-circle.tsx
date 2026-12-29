import { Link } from 'expo-router';
import { type ComponentRef, useMemo, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { CircleDiagram, CircleWaves } from '@/components/CircleDiagram';
import { studio } from '@/constants/studio-theme';
import { circleChapters, circleQuestions } from '@/i18n/circle-lesson';
import { circlePoint, firstQuadrantAngles, radianLabel } from '@/lib/unit-circle';
import { useLanguage } from '@/providers/LanguageProvider';

const angleStops = [-90, 0, 30, 45, 60, 90, 120, 150, 180, 210, 225, 240, 270, 315, 330, 360, 390];
const quadrantLabels = ['I', 'II', 'III', 'IV'];

export default function UnitCircleScreen() {
  const { language, t } = useLanguage();
  const local = language === 'sq' ? 1 : 0;
  const [degrees, setDegrees] = useState(0);
  const [chapterIndex, setChapterIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const lessonTop = useRef(0);
  const chapter = circleChapters[chapterIndex];
  const question = circleQuestions[chapterIndex];
  const answer = answers[chapterIndex];
  const point = circlePoint(degrees);
  const { format } = useMemo(() => new Intl.NumberFormat(language === 'sq' ? 'sq-AL' : 'en', {
    maximumFractionDigits: 3, useGrouping: false,
  }), [language]);
  const functions = [
    ['tan θ', 'tg θ', point.tan], ['cot θ', 'ctg θ', point.cot],
    ['sec θ', 'sec θ', point.sec], ['csc θ', 'csc θ', point.csc],
  ] as const;

  function chooseChapter(index: number) {
    setChapterIndex(index);
    setDegrees(circleChapters[index].angle);
    scroll.current?.scrollTo({ y: Math.max(0, lessonTop.current - 18), animated: true });
  }

  function adjustAngle(delta: number) {
    const next = degrees + delta;
    setDegrees(next > 720 ? next - 360 : next < -720 ? next + 360 : next);
  }

  return <ScrollView ref={scroll} style={styles.page} contentContainerStyle={styles.content}>
    <View style={styles.intro}>
      <Text style={styles.title}>{t('The trigonometric circle')}</Text>
      <Text style={styles.body}>{t('Move a point around the unit circle and see how its coordinates become waves.')}</Text>
    </View>

    <View style={styles.chapters} accessibilityLabel={t('Lesson steps')}
      onLayout={({ nativeEvent }) => { lessonTop.current = nativeEvent.layout.y; }}>
      {circleChapters.map((step, index) => {
        const selected = chapterIndex === index;
        const completed = answers[index] === circleQuestions[index].correct;
        return <Pressable key={step.angle} accessibilityRole="button"
          accessibilityLabel={step.title[local]} accessibilityState={{ selected }}
          onPress={() => chooseChapter(index)} style={[styles.step, selected && styles.selected]}>
          <Text style={[styles.stepText, completed && styles.cos]}>{completed ? '✓' : index + 1}</Text>
        </Pressable>;
      })}
    </View>

    <View style={styles.card}>
      <Text style={styles.heading}>{chapter.title[local]}</Text>
      <Text style={styles.body}>{chapter.explanation[local]}</Text>
      <Text style={styles.example}>{chapter.example[local]}</Text>
    </View>

    <View style={styles.card}>
      <View style={styles.readout}>
        <View>
          <Text style={styles.angle}>{degrees}°</Text>
          <Text style={styles.body}>{radianLabel(degrees) ?? '≈ ' + format(degrees * Math.PI / 180)} rad</Text>
        </View>
        <View style={styles.measurements}>
          <Text style={styles.cos}>cos θ {point.exactX === null ? '≈ ' + format(point.x) : '= ' + point.exactX}</Text>
          <Text style={styles.sin}>sin θ {point.exactY === null ? '≈ ' + format(point.y) : '= ' + point.exactY}</Text>
        </View>
      </View>
      <CircleDiagram degrees={degrees} onAngle={setDegrees} />
      <Text style={styles.body}>{t('Drag or tap around the circle, or choose an angle below.')}</Text>
      <View style={styles.angles}>
        <Pressable accessibilityRole="button" accessibilityLabel={t('Decrease angle by 1 degree')} style={styles.chip} onPress={() => adjustAngle(-1)}><Text style={styles.value}>−1°</Text></Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel={t('Increase angle by 1 degree')} style={styles.chip} onPress={() => adjustAngle(1)}><Text style={styles.value}>+1°</Text></Pressable>
        {angleStops.map((angle) => <Pressable key={angle} accessibilityRole="button" accessibilityState={{ selected: angle === degrees }}
          style={[styles.chip, angle === degrees && styles.selected]} onPress={() => setDegrees(angle)}>
          <Text style={styles.value}>{angle}°</Text>
        </Pressable>)}
      </View>
      <Text style={styles.body}>{point.quadrant === null ? t('Point on an axis') : t('Quadrant {number} · Reference angle {angle}°', { number: quadrantLabels[point.quadrant - 1], angle: Math.round(point.reference) })}</Text>
      {chapterIndex >= 4 && <View style={styles.angles}>
        {functions.map(([en, sq, value]) => <Text key={en} style={styles.functionValue}>{language === 'sq' ? sq : en} {value === null
          ? '· ' + t('undefined') : Number.isInteger(value) ? '= ' + format(value) : '≈ ' + format(value)}</Text>)}
      </View>}
      {chapterIndex === 5 && <CircleWaves degrees={degrees} />}
    </View>

    {chapterIndex === 2 && <View style={styles.card}>
      <Text style={styles.heading}>{t('Exact values')}</Text>
      <View style={styles.tableRow}><Text style={styles.cell}>θ</Text><Text style={[styles.cell, styles.cos]}>cos θ</Text><Text style={[styles.cell, styles.sin]}>sin θ</Text></View>
      {firstQuadrantAngles.map((angle) => {
        const { exactX, exactY } = circlePoint(angle);
        return <View key={angle} style={styles.tableRow}>
          <Text style={styles.cell}>{angle}°</Text><Text style={styles.cell}>{exactX}</Text><Text style={styles.cell}>{exactY}</Text>
        </View>;
      })}
    </View>}

    <View style={styles.card}>
      <Text style={styles.heading}>{t('Try it yourself')}</Text>
      <Text style={styles.body}>{question.prompt[local]}</Text>
      {question.options.map((option, index) => <Pressable key={option} accessibilityRole="radio"
        accessibilityState={{ checked: answer === index }} onPress={() => setAnswers((previous) => ({ ...previous, [chapterIndex]: index }))}
        style={[styles.option, answer === index && (answer === question.correct ? styles.correct : styles.incorrect)]}>
        <Text style={styles.value}>{local === 1 ? option.replace('cot', 'ctg').replace('tan', 'tg') : option}</Text>
        {answer === index && <Text style={answer === question.correct ? styles.cos : styles.error}>{answer === question.correct ? '✓' : '×'}</Text>}
      </Pressable>)}
      {answer !== undefined && <Text accessibilityLiveRegion="polite" style={answer === question.correct ? styles.cos : styles.error}>
        {answer !== question.correct && (local === 1 ? '× Provo përsëri. ' : '× Try again. ')}{question.why[local]}
      </Text>}
    </View>

    <View style={styles.navigation}>
      {chapterIndex > 0 && <Pressable accessibilityRole="button" style={styles.option} onPress={() => chooseChapter(chapterIndex - 1)}>
        <Text style={styles.value}>{t('Previous lesson step')}</Text>
      </Pressable>}
      {chapterIndex < circleChapters.length - 1
        ? <Pressable accessibilityRole="button" accessibilityLabel={t('Next lesson step')}
          style={styles.primary} onPress={() => chooseChapter(chapterIndex + 1)}>
          <Text style={styles.primaryText}>{t('Next lesson step')} →</Text>
        </Pressable>
        : <Link href="/studio" asChild><Pressable accessibilityRole="link" style={styles.primary}>
          <Text style={styles.primaryText}>{t('Enter Scream Studio')} →</Text>
        </Pressable></Link>}
    </View>
    <View style={styles.sources}>
      <Text style={styles.body}>{t('Kosovo math resources')}</Text>
      <Link style={styles.link} href="https://edu.kren-ks.eu/local/krenhub/course.php?id=671" target="_blank">KREN Kosova · Matematika 11</Link>
      <Link style={styles.link} href="https://masht.rks-gov.net/wp-content/uploads/2022/05/programi-orientues-dhe-modele-te-pyetje-per-provimin-e-matures-shteteror_1.pdf#page=178" target="_blank">MASHT · Modele të pyetjeve të Maturës</Link>
    </View>
  </ScrollView>;
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: studio.background },
  content: { width: '100%', maxWidth: 620, alignSelf: 'center', padding: 18, paddingBottom: 54, gap: 16 },
  intro: { gap: 8, paddingVertical: 6 },
  title: { color: studio.text, fontSize: 32, lineHeight: 39, fontWeight: '800' },
  heading: { color: studio.text, fontSize: 20, lineHeight: 26, fontWeight: '700' },
  body: { color: studio.muted, fontSize: 14, lineHeight: 22 },
  example: { color: studio.lime, fontSize: 13, lineHeight: 21, borderLeftWidth: 2, borderLeftColor: studio.lime, paddingLeft: 10 },
  card: { backgroundColor: studio.panel, borderColor: studio.border, borderWidth: 1, borderRadius: 18, padding: 14, gap: 10 },
  chapters: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  step: { minWidth: 40, minHeight: 44, flexGrow: 1, alignItems: 'center', justifyContent: 'center', borderRadius: 10, borderWidth: 1, borderColor: studio.border },
  selected: { borderColor: studio.purple, backgroundColor: '#292440' },
  stepText: { color: studio.text, fontWeight: '700' },
  readout: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12 },
  angle: { color: studio.lime, fontSize: 29, fontWeight: '700', fontVariant: ['tabular-nums'] },
  measurements: { gap: 4, justifyContent: 'flex-end' },
  cos: { color: studio.cyan, fontSize: 14, lineHeight: 22 },
  sin: { color: studio.purple, fontSize: 14, lineHeight: 22 },
  error: { color: studio.error, fontSize: 14, lineHeight: 22 },
  angles: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  chip: { minWidth: 44, minHeight: 44, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: studio.border, borderRadius: 9 },
  value: { color: studio.text, fontSize: 14, flexShrink: 1 },
  functionValue: { color: studio.text, fontSize: 13, padding: 8, backgroundColor: studio.panelRaised, borderRadius: 8, flexGrow: 1 },
  tableRow: { flexDirection: 'row', borderBottomColor: studio.border, borderBottomWidth: 1, paddingVertical: 5 },
  cell: { flex: 1, color: studio.text, textAlign: 'center' },
  navigation: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  option: { minHeight: 44, padding: 12, borderRadius: 10, borderWidth: 1, borderColor: studio.border, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  correct: { borderColor: studio.cyan },
  incorrect: { borderColor: studio.errorBorder, backgroundColor: studio.errorPanel },
  primary: { minHeight: 48, padding: 12, borderRadius: 10, backgroundColor: studio.cyan, alignItems: 'center', justifyContent: 'center', flexGrow: 1 },
  primaryText: { color: studio.background, fontWeight: '800' },
  sources: { gap: 8 },
  link: { color: studio.purple, textDecorationLine: 'underline' },
});
