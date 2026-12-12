import { useLanguage } from '@/providers/LanguageProvider';
import { Link } from 'expo-router';
import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import AccountBanner from '@/components/AccountBanner';
import LanguageSwitch from '@/components/LanguageSwitch';
import DataState from '@/components/DataState';
import Karta from '@/components/Karta';
import BrandMark from '@/components/studio/BrandMark';
import StudioIcon from '@/components/studio/StudioIcon';
import WaveGraph from '@/components/studio/WaveGraph';
import { studio } from '@/constants/studio-theme';
import { listLessons } from '@/data/lessons';
import { useRemoteData } from '@/hooks/use-remote-data';
import { useAuth } from '@/providers/AuthProvider';

export default function HomeScreen() {
  const { t } = useLanguage();
  const [calculusOnly, setCalculusOnly] = useState(false);
  const { user } = useAuth();
  const { data: lessons, loading, error, retry } = useRemoteData(listLessons);
  const visibleLessons = calculusOnly ? lessons?.filter((item) => item.category === 'Calculus') : lessons;
  return <SafeAreaView style={styles.page} edges={['top', 'left', 'right']}>
    <FlatList data={visibleLessons ?? []} keyExtractor={(item) => item.id}
      contentContainerStyle={styles.content} refreshing={loading} onRefresh={retry}
      ListHeaderComponent={<>
        <View style={styles.navigation}><BrandMark /><View style={styles.headerActions}><LanguageSwitch /><Link href="/account" asChild><Pressable accessibilityRole="link" style={styles.account}><Text style={styles.accountText}>{user && !user.is_anonymous ? t("Account") : t("Sign in")}</Text></Pressable></Link></View></View>
        <View style={styles.intro}>
          <Text style={styles.kicker}>{t("A LITTLE NOISE. A LOT OF CLARITY.")}</Text>
          <Text style={styles.title}>{t("Mathematics,")}{'\n'}<Text style={styles.titleAccent}>{t("but louder.")}</Text></Text>
          <Text style={styles.subtitle}>{t("Give a graph your voice.")}{'\n'}{t("Discover the math behind its shape.")}</Text>
        </View>
        <View style={styles.hero}>
          <View style={styles.heroTop}><Text style={styles.heroTag}>SCREAM STUDIO</Text><View style={styles.newTag}><View style={styles.newDot} /><Text style={styles.newText}>{t("READY TO TRY")}</Text></View></View>
          <WaveGraph amplitude={1.85} compact />
          <View style={styles.heroText}><Text style={styles.heroTitle}>{t("Speak. Tilt. Understand.")}</Text><Text style={styles.heroDescription}>{t("Explore sine, cosine, tangent and their reciprocals. Match a target graph and hold it for three seconds.")}</Text></View>
          <Link href="/studio" asChild><Pressable accessibilityRole="link" style={styles.primary}><Text style={styles.primaryText}>{t("Enter Scream Studio")}</Text><StudioIcon kind="arrow" size={21} /></Pressable></Link>
          <Text style={styles.heroFoot}>{t('TRIG LAB  /  VOICE + TILT + TARGETS')}</Text>
        </View>
        <Link href="/unit-circle" asChild><Pressable accessibilityRole="link" accessibilityLabel={t('Explore the trigonometric circle')} style={styles.notebookStrip}>
          <View style={styles.notebookIcon}><Text style={styles.circleIcon}>◯</Text></View>
          <Text style={styles.notebookText}>{t('The trigonometric circle')}{'\n'}<Text style={styles.notebookMuted}>{t('Explore the circle')}</Text></Text>
          <StudioIcon kind="arrow" size={18} color={studio.purple} />
        </Pressable></Link>
        <View style={styles.libraryHeading}><View style={{ flex: 1 }}><Text style={styles.kicker}>{t("THE IDEAS BEHIND THE WAVES")}</Text><Text style={styles.libraryTitle}>{t("Explore the lessons")}</Text></View>{lessons ? <Text style={styles.count}>{t('{count} lessons', { count: lessons.length })}</Text> : null}</View>
        <View style={styles.filters}>
          <Pressable accessibilityRole="button" aria-pressed={!calculusOnly} accessibilityState={{ selected: !calculusOnly }} onPress={() => setCalculusOnly(false)} style={[styles.filter, !calculusOnly && styles.filterActive]}><Text style={[styles.filterText, !calculusOnly && styles.filterTextActive]}>{t("All lessons")}</Text></Pressable>
          <Pressable accessibilityRole="button" aria-pressed={calculusOnly} accessibilityState={{ selected: calculusOnly }} onPress={() => setCalculusOnly(true)} style={[styles.filter, calculusOnly && styles.filterActive]}><Text style={[styles.filterText, calculusOnly && styles.filterTextActive]}>{t("Calculus")}</Text></Pressable>
        </View>
      </>}
      ListEmptyComponent={<DataState title={loading ? t("Loading lessons…") : error ? t("Lessons unavailable") : t("No lessons yet")} message={error ?? (!loading ? t("Try another filter or refresh the list.") : undefined)} loading={loading} onRetry={loading ? undefined : retry} />}
      ListFooterComponent={<View style={styles.footer}><AccountBanner /><Text style={styles.footerText}>{t("MAKE A LITTLE NOISE. LEARN SOMETHING REAL.")}</Text></View>}
      renderItem={({ item, index }) => <Link href={{ pathname: '/artikull/[id]', params: { id: item.id } }} asChild><Pressable accessibilityRole="link"><Karta title={item.title} category={item.category} summary={item.summary} order={index + 1} /></Pressable></Link>} />
  </SafeAreaView>;
}

const styles = StyleSheet.create({
  headerActions: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  page: { flex: 1, backgroundColor: studio.background },
  content: { padding: 20, paddingTop: 26, paddingBottom: 45, maxWidth: 720, width: '100%', alignSelf: 'center' },
  navigation: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12, paddingBottom: 30 },
  account: { borderWidth: 1, borderColor: studio.border, borderRadius: 20, paddingHorizontal: 16, paddingVertical: 12 },
  accountText: { color: studio.muted, fontSize: 11, fontWeight: '600' },
  intro: { paddingTop: 12, marginBottom: 28 },
  kicker: { color: studio.faint, fontSize: 9, fontWeight: '700', letterSpacing: 1.6, lineHeight: 16 },
  title: { color: studio.text, fontSize: 43, fontWeight: '800', lineHeight: 49, letterSpacing: -1.5, marginTop: 13, marginBottom: 14 },
  titleAccent: { color: studio.purple },
  subtitle: { color: studio.muted, fontSize: 15, lineHeight: 24 },
  hero: { backgroundColor: studio.panel, borderColor: '#3B3B5E', borderWidth: 1, borderRadius: 24, padding: 20, overflow: 'hidden' },
  heroTop: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  heroTag: { color: studio.purple, fontSize: 10, fontWeight: '800', letterSpacing: 2 },
  newTag: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  newDot: { width: 4, height: 4, backgroundColor: studio.cyan, borderRadius: 3 },
  newText: { color: studio.cyan, fontSize: 8, letterSpacing: 1 },
  heroText: { gap: 9, marginBottom: 21 },
  heroTitle: { color: studio.text, fontSize: 23, lineHeight: 29, fontWeight: '700', letterSpacing: -0.5 },
  heroDescription: { color: studio.muted, fontSize: 13, lineHeight: 21, maxWidth: 360 },
  primary: { borderRadius: 14, backgroundColor: studio.cyan, padding: 16, minHeight: 53, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  primaryText: { color: studio.background, fontSize: 14, fontWeight: '800', flexShrink: 1 },
  heroFoot: { color: studio.faint, fontSize: 7, lineHeight: 13, letterSpacing: 1.3, textAlign: 'center', marginTop: 14 },
  notebookStrip: { flexDirection: 'row', alignItems: 'center', gap: 13, paddingVertical: 27 },
  notebookIcon: { width: 42, height: 42, alignItems: 'center', justifyContent: 'center', borderRadius: 14, backgroundColor: '#1B2036' },
  circleIcon: { color: studio.purple, fontSize: 23 },
  notebookText: { color: studio.text, fontSize: 12, lineHeight: 21, flex: 1 },
  notebookMuted: { color: studio.faint, fontSize: 11 },
  libraryHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10, paddingTop: 15, borderTopWidth: 1, borderTopColor: studio.border },
  libraryTitle: { color: studio.text, fontSize: 23, lineHeight: 31, fontWeight: '700', marginTop: 6, letterSpacing: -0.5 },
  count: { color: studio.faint, fontSize: 11 },
  filters: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 20, marginBottom: 20 },
  filter: { paddingVertical: 13, paddingHorizontal: 17, borderWidth: 1, borderColor: studio.border, borderRadius: 22 },
  filterActive: { borderColor: '#6D5B9D', backgroundColor: '#26213C' },
  filterText: { color: studio.muted, fontSize: 11, fontWeight: '600' },
  filterTextActive: { color: studio.purple },
  footer: { paddingTop: 24 },
  footerText: { color: studio.faint, fontSize: 7, letterSpacing: 1.5, textAlign: 'center', marginTop: 10 },
});
