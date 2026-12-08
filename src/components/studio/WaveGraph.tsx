import { memo, useEffect, useId } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedProps, useSharedValue, withTiming } from 'react-native-reanimated';
import Svg, { Defs, LinearGradient, Line, Path, Stop, Text as SvgText } from 'react-native-svg';

import { studio } from '@/constants/studio-theme';
import { asymptotes, clampAmplitude, functionInfo, graphPath } from '@/lib/wave-math';
import type { TrigFunction } from '@/lib/wave-math';
import { useLanguage } from '@/providers/LanguageProvider';

const AnimatedPath = Animated.createAnimatedComponent(Path);

function WaveGraph({ amplitude = 1, reference = false, targetAmplitude, compact = false, animate = false, functionId = 'sin' }: { amplitude?: number; reference?: boolean; targetAmplitude?: number; compact?: boolean; animate?: boolean; functionId?: TrigFunction }) {
  const { t } = useLanguage();
  const info = functionInfo(functionId);
  const gradient = `wave${useId().replace(/:/g, '')}`;
  const displayed = useSharedValue(clampAmplitude(amplitude));
  useEffect(() => {
    displayed.set(animate ? withTiming(clampAmplitude(amplitude), { duration: 100, easing: Easing.linear }) : clampAmplitude(amplitude));
  }, [amplitude, animate, displayed]);
  // Interpolate the curve on the UI thread instead of rebuilding the screen
  // for every animation frame. Fixed sine coordinates are computed only once.
  const animatedProps = useAnimatedProps(() => ({ d: graphPath(displayed.get(), functionId) }));
  return (
    <View style={[styles.graph, compact && styles.compact]} accessible
      accessibilityLabel={t('{function} graph. {scale} {a}. Base period {period}.', { function: t(info.name), scale: t(info.bounded ? 'Amplitude' : 'Vertical scale'), a: clampAmplitude(amplitude).toFixed(2), period: info.period }) + (amplitude === 0 ? ' ' + t('Flat wherever the function is defined.') : '') + (targetAmplitude !== undefined ? ' ' + t('Target A {a} shown as a dashed graph.', { a: targetAmplitude.toFixed(2) }) : '')}>
      <Svg width="100%" height="100%" viewBox="0 0 400 256" preserveAspectRatio={compact ? 'none' : 'xMidYMid meet'}>
        <Defs><LinearGradient id={gradient} x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor={studio.purple} /><Stop offset="0.55" stopColor="#9FD8F3" /><Stop offset="1" stopColor={studio.cyan} />
        </LinearGradient></Defs>
        {Array.from({ length: 17 }, (_, index) => <Line key={`x${index}`} x1={28 + index * 21.5} x2={28 + index * 21.5} y1="24" y2="232" stroke={studio.border} strokeWidth="0.6" opacity="0.7" />)}
        {Array.from({ length: 9 }, (_, index) => <Line key={`y${index}`} x1="28" x2="372" y1={24 + index * 26} y2={24 + index * 26} stroke={studio.border} strokeWidth="0.6" opacity="0.7" />)}
        <Line x1="28" x2="372" y1="128" y2="128" stroke="#5D6C85" strokeWidth="1" />
        <Line x1="200" x2="200" y1="24" y2="232" stroke="#5D6C85" strokeWidth="1" />
        {asymptotes(functionId).map((x) => <Line key={x} x1={200 + x / (Math.PI * 2) * 172} x2={200 + x / (Math.PI * 2) * 172} y1="24" y2="232" stroke="#A9A0BD" strokeDasharray="2 5" strokeWidth="1" opacity="0.6" />)}
        {reference ? <Path d={graphPath(1, functionId)} fill="none" stroke={studio.purple} strokeWidth="1.5" strokeDasharray="5 6" opacity="0.65" /> : null}
        {targetAmplitude !== undefined ? <Path d={graphPath(targetAmplitude, functionId)} fill="none" stroke={studio.lime} strokeWidth="2.5" strokeDasharray="7 5" opacity="0.9" /> : null}
        <AnimatedPath animatedProps={animatedProps} fill="none" stroke={`url(#${gradient})`} strokeWidth="7" opacity="0.13" />
        <AnimatedPath animatedProps={animatedProps} fill="none" stroke={`url(#${gradient})`} strokeWidth="2.8" strokeLinecap="round" />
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
