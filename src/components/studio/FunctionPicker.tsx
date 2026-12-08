import { useLanguage } from '@/providers/LanguageProvider';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { studio } from '@/constants/studio-theme';
import { functionInfo, TRIG_FUNCTIONS } from '@/lib/wave-math';
import type { TrigFunction } from '@/lib/wave-math';

export default function FunctionPicker({ value, onChange }: { value: TrigFunction; onChange: (value: TrigFunction) => void }) {
  const { t } = useLanguage();
  const info = functionInfo(value);
  return <View style={styles.picker}>
    <Text style={styles.label}>{t("CHOOSE YOUR FUNCTION")}</Text>
    <View style={styles.choices}>{TRIG_FUNCTIONS.map((item) => <Pressable key={item.id} accessibilityRole="button" accessibilityLabel={t('Explore {function}', { function: t(item.name) })}
      aria-pressed={value === item.id} accessibilityState={{ selected: value === item.id }} onPress={() => onChange(item.id)} style={[styles.choice, value === item.id && styles.selected]}>
      <Text style={[styles.choiceText, value === item.id && styles.selectedText]}>{item.label}</Text>
    </Pressable>)}</View>
    <Text style={styles.description}>{t(info.description)}</Text>
  </View>;
}
const styles = StyleSheet.create({
  picker: { gap: 12 }, label: { color: studio.faint, fontSize: 9, fontWeight: '700', letterSpacing: 1.7 },
  choices: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 }, choice: { flexGrow: 1, minWidth: 75, minHeight: 44, borderWidth: 1, borderColor: studio.border, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  selected: { backgroundColor: '#292440', borderColor: '#7963AF' }, choiceText: { color: studio.muted, fontSize: 15, fontWeight: '700' }, selectedText: { color: studio.purple }, description: { color: studio.muted, fontSize: 12, lineHeight: 20 },
});
