import { useId } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Path, Rect, Stop } from 'react-native-svg';

import { studio } from '@/constants/studio-theme';

export default function BrandMark({ compact = false }: { compact?: boolean }) {
  const gradient = `brand${useId().replace(/:/g, '')}`;
  return (
    <View style={styles.row} accessibilityLabel="Screamulus">
      <Svg width={compact ? 32 : 42} height={compact ? 32 : 42} viewBox="0 0 72 72" aria-hidden={true}>
        <Defs><LinearGradient id={gradient} x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor={studio.purple} /><Stop offset="1" stopColor={studio.cyan} />
        </LinearGradient></Defs>
        <Rect x="1" y="1" width="70" height="70" rx="22" fill="#1B2340" stroke="#384260" />
        <Path d="M10 36H62" stroke="#39445E" strokeDasharray="3 4" />
        <Path d="M50 17C43 7 20 7 15 20C10 36 54 26 53 44C52 60 27 65 16 52"
          stroke={`url(#${gradient})`} strokeWidth="6" strokeLinecap="round" fill="none" />
        <Circle cx="50" cy="17" r="3" fill={studio.purple} /><Circle cx="16" cy="52" r="3" fill={studio.cyan} />
      </Svg>
      {!compact ? <Text style={styles.wordmark}>SCREAMULUS</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  wordmark: { color: studio.text, fontSize: 13, fontWeight: '800', letterSpacing: 2.5 },
});
