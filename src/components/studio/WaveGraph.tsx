import { memo, useId } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Defs, LinearGradient, Line, Path, Stop, Text as SvgText } from 'react-native-svg';

import { studio } from '@/constants/studio-theme';
import { clampAmplitude, sinePath } from '@/lib/wave-math';

function WaveGraph({ amplitude = 1, reference = false, compact = false }: { amplitude?: number; reference?: boolean; compact?: boolean }) {
  const gradient = `wave${useId().replace(/:/g, '')}`;
  const path = sinePath(amplitude);
  return (
    <View style={[styles.graph, compact && styles.compact]} accessible
      accessibilityLabel={amplitude === 0 ? 'Flat graph: amplitude is zero.' : `Sine graph. Amplitude ${clampAmplitude(amplitude).toFixed(2)}. Period 2 pi.`}>
      <Svg width="100%" height="100%" viewBox="0 0 400 256" preserveAspectRatio={compact ? 'none' : 'xMidYMid meet'}>
        <Defs><LinearGradient id={gradient} x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor={studio.purple} /><Stop offset="0.55" stopColor="#9FD8F3" /><Stop offset="1" stopColor={studio.cyan} />
        </LinearGradient></Defs>
        {Array.from({ length: 17 }, (_, index) => <Line key={`x${index}`} x1={28 + index * 21.5} x2={28 + index * 21.5} y1="24" y2="232" stroke={studio.border} strokeWidth="0.6" opacity="0.7" />)}
        {Array.from({ length: 9 }, (_, index) => <Line key={`y${index}`} x1="28" x2="372" y1={24 + index * 26} y2={24 + index * 26} stroke={studio.border} strokeWidth="0.6" opacity="0.7" />)}
        <Line x1="28" x2="372" y1="128" y2="128" stroke="#5D6C85" strokeWidth="1" />
        <Line x1="200" x2="200" y1="24" y2="232" stroke="#5D6C85" strokeWidth="1" />
        {reference ? <Path d={sinePath(1)} fill="none" stroke={studio.purple} strokeWidth="1.5" strokeDasharray="5 6" opacity="0.65" /> : null}
        <Path d={path} fill="none" stroke={`url(#${gradient})`} strokeWidth="13" opacity="0.05" />
        <Path d={path} fill="none" stroke={`url(#${gradient})`} strokeWidth="7" opacity="0.13" />
        <Path d={path} fill="none" stroke={`url(#${gradient})`} strokeWidth="2.8" strokeLinecap="round" />
        {!compact ? <>
          {[['−2π', 28], ['−π', 114], ['0', 200], ['π', 286], ['2π', 372]].map(([label, x]) =>
            <SvgText key={label} x={x} y="250" fill={studio.faint} fontSize="10" textAnchor="middle">{label}</SvgText>)}
          <SvgText x="14" y="39" fill={studio.faint} fontSize="10" textAnchor="middle">3</SvgText>
          <SvgText x="14" y="225" fill={studio.faint} fontSize="10" textAnchor="middle">−3</SvgText>
        </> : null}
      </Svg>
    </View>
  );
}

export default memo(WaveGraph);
const styles = StyleSheet.create({
  graph: { width: '100%', aspectRatio: 400 / 256 },
  compact: { aspectRatio: 2.5 },
});
