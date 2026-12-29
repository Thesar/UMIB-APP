import { useLanguage } from '@/providers/LanguageProvider';

import { Link, useLocalSearchParams } from "expo-router";
import { useCallback } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";

import { getLesson } from "../../data/lessons";
import DataState from "../../components/DataState";
import StudyNotes from "../../components/StudyNotes";
import LessonQuest from '@/components/LessonQuest';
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

      <LessonQuest key={lesson.id} id={lesson.id} />

      <StudyNotes key={lesson.id} lessonId={lesson.id} />

      <Link href="/" dismissTo style={styles.back}>
        {t("← Back to lessons")}
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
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
