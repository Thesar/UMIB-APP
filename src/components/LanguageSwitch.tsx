import { Pressable, StyleSheet, Text } from 'react-native';
import { studio } from '@/constants/studio-theme';
import { useLanguage } from '@/providers/LanguageProvider';

export default function LanguageSwitch() {
  const { language, setLanguage, t } = useLanguage();
  return <Pressable accessibilityRole="button" accessibilityLabel={t(language === 'en' ? 'Switch to Albanian' : 'Switch to English')}
    onPress={() => setLanguage(language === 'en' ? 'sq' : 'en')} style={styles.button}>
    <Text style={styles.label}>{language === 'en' ? 'SQ' : 'EN'}</Text>
  </Pressable>;
}
const styles = StyleSheet.create({
  button: { minWidth: 44, minHeight: 44, paddingHorizontal: 10, alignItems: 'center', justifyContent: 'center', borderRadius: 12, borderWidth: 1, borderColor: studio.border },
  label: { color: studio.purple, fontSize: 12, fontWeight: '700' },
});
