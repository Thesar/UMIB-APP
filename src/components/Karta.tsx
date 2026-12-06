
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
  return (
    <View style={styles.card}>
      <View style={styles.top}><Text style={styles.category}>{category}</Text><Text style={styles.number}>{String(order).padStart(2, '0')}</Text></View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.summary}>{summary}</Text>
      <Text style={styles.link}>Explore the idea  ↗</Text>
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
