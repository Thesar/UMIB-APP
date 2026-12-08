import { useLanguage } from '@/providers/LanguageProvider';

import { View, Text, StyleSheet } from "react-native";
import { studio } from '@/constants/studio-theme';

type Props = {
  title: string;
  category: string;
  summary: string;
  order?: number;
};

export default function Karta({
  title,
  category,
  summary,
  order = 1,
}: Props) {
  const { t } = useLanguage();
  return (
    <View style={styles.card}>
      <View style={styles.top}><Text style={styles.category}>{t(category)}</Text><Text style={styles.number}>{String(order).padStart(2, '0')}</Text></View>
      <Text style={styles.title}>{t(title)}</Text>
      <Text style={styles.summary}>{t(summary)}</Text>
      <Text style={styles.link}>{t('Explore the idea  ↗')}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: studio.panel,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: studio.border,
    padding: 20,
    marginBottom: 12,
  },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  number: { color: studio.faint, fontSize: 12, marginBottom: 8, fontVariant: ['tabular-nums'] },
  category: {
    color: studio.purple,
    fontSize: 10,
    fontWeight: "bold",
    marginBottom: 8,
  },
  title: {
    color: studio.text,
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 6,
  },
  summary: {
    color: studio.muted,
    fontSize: 13,
    lineHeight: 21,
    marginBottom: 12,
  },
  link: {
    color: studio.cyan,
    fontSize: 11,
    fontWeight: "600",
  },
});
