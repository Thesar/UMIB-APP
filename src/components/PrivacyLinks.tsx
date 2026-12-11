import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { useLanguage } from '@/providers/LanguageProvider';

type Props = { showDeletion?: boolean; guestReference?: string };
const site = 'https://screamulus-privacy.vercel.app';

export default function PrivacyLinks({ showDeletion, guestReference }: Props) {
  const { language, t } = useLanguage();
  const section = language === 'sq' ? '#shqip' : '#english';

  return (
    <View style={styles.links}>
      <Link href={`${site}/privacy${section}`} target="_blank" style={styles.link}>
        {t('Privacy policy')}
      </Link>
      {showDeletion ? (
        <>
          <Text style={styles.heading}>{t('Privacy & data')}</Text>
          <Link href={`${site}/delete-account${section}`} target="_blank" style={styles.link}>
            {t('Request account or data deletion')}
          </Link>
          {guestReference ? (
            <View style={styles.reference}>
              <Text style={styles.help}>{t('Guest account reference for support')}</Text>
              <Text selectable style={styles.id}>{guestReference}</Text>
              <Text style={styles.help}>{t('Keep access to this guest session while your request is being verified.')}</Text>
            </View>
          ) : null}
        </>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  links: { gap: 8, marginTop: 12 },
  link: { color: '#c4b5fd', fontSize: 14, paddingVertical: 8, textDecorationLine: 'underline' },
  heading: { color: '#f4f6ff', fontSize: 16, fontWeight: '700', marginTop: 4 },
  reference: { gap: 6 },
  help: { color: '#b9c5d8', fontSize: 13, lineHeight: 20 },
  id: { color: '#f4f6ff', fontSize: 13 },
});
