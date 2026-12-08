import { useLanguage } from '@/providers/LanguageProvider';

import { Link, useLocalSearchParams } from "expo-router";
import { useCallback } from "react";
import { View, Text, StyleSheet, ScrollView, Pressable } from "react-native";

import { getLesson } from "../../data/lessons";
import DataState from "../../components/DataState";
import StudyNotes from "../../components/StudyNotes";
import StudioIcon from '@/components/studio/StudioIcon';
import { studio } from '@/constants/studio-theme';
import { useRemoteData } from "../../hooks/use-remote-data";

export default function LessonDetails() {
  const { t } = useLanguage();
  const { id } = useLocalSearchParams<{ id: string | string[] }>();
  const lessonId = Array.isArray(id) ? id[0] : id;
  const loadLesson = useCallback(
    (signal: AbortSignal) => getLesson(lessonId ?? "", signal),
    [lessonId],
  );
  const { data: lesson, loading, error, retry } = useRemoteData(loadLesson);

  if (loading || error) {
    return (
      <View style={styles.container}>
        <DataState
          title={loading ? t("Loading lesson…") : t("Lesson unavailable")}
          message={error ?? undefined}
          loading={loading}
          onRetry={loading ? undefined : retry}
        />
        <Link href="/" dismissTo style={styles.back}>{t("Back to lessons")}</Link>
      </View>
    );
  }

  if (!lesson) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>{t("Lesson not found.")}</Text>
        <Link href="/" dismissTo style={styles.back}>
          {t("Back to lessons")}
        </Link>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets>
      <Text style={styles.category}>{t(lesson.category)}</Text>

      <Text style={styles.title}>{t(lesson.title)}</Text>

      <View style={styles.formulaBox}>
        <Text style={styles.formula}>{lesson.formula}</Text>
      </View>

      <Text style={styles.heading}>{t("What does it mean?")}</Text>

      <Text style={styles.description}>
        {t(lesson.explanation)}
      </Text>

      {lesson.id === 's2' ? <View style={styles.studioCard}>
        <Text style={styles.studioKicker}>{t("TAKE THE IDEA FOR A SPIN")}</Text>
        <Text style={styles.studioTitle}>{t("Feel what amplitude means.")}</Text>
        <Text style={styles.studioCopy}>{t("Explore six trigonometric graphs with voice or phone tilt, then match a target for three seconds.")}</Text>
        <Link href="/studio" asChild><Pressable accessibilityRole="link" style={styles.studioButton}><Text style={styles.studioButtonText}>{t("Try it in Scream Studio")}</Text><StudioIcon kind="arrow" size={20} /></Pressable></Link>
      </View> : null}

      <StudyNotes key={lesson.id} lessonId={lesson.id} />

      <Link href="/" dismissTo style={styles.back}>
        {t("← Back to lessons")}
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  studioCard: { marginTop: 28, padding: 20, backgroundColor: studio.panel, borderRadius: 20, borderWidth: 1, borderColor: '#50456C', gap: 12 },
  studioKicker: { color: studio.purple, fontSize: 8, fontWeight: '700', letterSpacing: 1.8 },
  studioTitle: { color: studio.text, fontSize: 23, lineHeight: 30, fontWeight: '700' },
  studioCopy: { color: studio.muted, fontSize: 13, lineHeight: 22 },
  studioButton: { padding: 16, backgroundColor: studio.cyan, borderRadius: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  studioButtonText: { color: studio.background, fontSize: 13, lineHeight: 20, fontWeight: '700', flexShrink: 1 },
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: "#0b1020",
  },
  category: {
    color: "#a78bfa",
    fontSize: 14,
    marginBottom: 14,
  },
  title: {
    color: "#ffffff",
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 24,
  },
  formulaBox: {
    backgroundColor: "#1e293b",
    padding: 24,
    borderRadius: 16,
    marginBottom: 28,
  },
  formula: {
    color: "#67e8f9",
    fontSize: 23,
    fontWeight: "bold",
    textAlign: "center",
  },
  heading: {
    color: "#ffffff",
    fontSize: 21,
    fontWeight: "bold",
    marginBottom: 14,
  },
  description: {
    color: "#cbd5e1",
    fontSize: 16,
    lineHeight: 27,
  },
  back: {
    color: "#a78bfa",
    fontSize: 16,
    marginTop: 35,
    marginBottom: 60,
  },
});
