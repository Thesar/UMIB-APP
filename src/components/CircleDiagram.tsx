import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Line, Path, Text } from 'react-native-svg';

import { studio } from '@/constants/studio-theme';
import { circlePoint, degreesAtPoint } from '@/lib/unit-circle';

const size = 256;
const center = size / 2;
const radius = 96;
const degreesToRadians = Math.PI / 180;
const cosColor = studio.cyan;
const sinColor = studio.purple;
const ticks = Array.from({ length: 24 }, (_, index) => index * 15 * degreesToRadians);
const wavePath = (fn: (angle: number) => number) =>
  Array.from({ length: 91 }, (_, index) => {
    const x = 18 + index / 90 * 220;
    const y = 58 - fn(index * Math.PI * 2 / 90) * 37;
    return `${index === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)}`;
  }).join(' ');
const sinePath = wavePath(Math.sin);
const cosinePath = wavePath(Math.cos);

export function CircleDiagram({ degrees, onAngle }: { degrees: number; onAngle: (value: number) => void }) {
  const [width, setWidth] = useState(size);
  const point = circlePoint(degrees);
  const x = center + radius * point.x;
  const y = center - radius * point.y;
  const arcRadius = 28;
  const arcPointX = center + arcRadius * point.x;
  const arcPointY = center - arcRadius * point.y;
  const arcAngle = degrees < 0 ? degrees % 360 : point.normalized;
  const absArc = Math.abs(arcAngle);
  const fullTurn = degrees !== 0 && point.normalized === 0;
  const arc = absArc === 0 ? null :
    `M${center + arcRadius},${center} A${arcRadius},${arcRadius} 0 ${absArc > 180 ? 1 : 0} ${arcAngle < 0 ? 1 : 0} ${arcPointX},${arcPointY}`;
  function move(locationX: number, locationY: number) {
    const angle = degreesAtPoint(locationX, locationY, width);
    if (angle !== null) onAngle(angle);
  }

  return <View style={styles.circle} onLayout={({ nativeEvent }) => setWidth(nativeEvent.layout.width)}>
    <View style={StyleSheet.absoluteFill} pointerEvents="none" accessible={false}>
      <Svg width="100%" height="100%" viewBox="0 0 256 256">
        <Circle cx={center} cy={center} r={radius} fill={studio.panelRaised} stroke={studio.faint} strokeWidth={1.5} />
        <Line x1="17" x2="239" y1={center} y2={center} stroke={studio.faint} />
        <Line x1={center} x2={center} y1="17" y2="239" stroke={studio.faint} />
        {ticks.map((angle) => <Circle key={angle} cx={center + radius * Math.cos(angle)} cy={center - radius * Math.sin(angle)} r={1.6} fill={studio.muted} />)}
        <Text x="248" y="132" textAnchor="end" fill={cosColor} fontSize="12">x</Text>
        <Text x="133" y="16" fill={sinColor} fontSize="12">y</Text>
        <Line x1={x} x2={x} y1={y} y2={center} stroke={cosColor} strokeDasharray="4 4" />
        <Line x1={x} x2={center} y1={y} y2={y} stroke={sinColor} strokeDasharray="4 4" />
        <Line x1={center} x2={x} y1={center} y2={center} stroke={cosColor} strokeWidth={3} />
        <Line x1={center} x2={center} y1={center} y2={y} stroke={sinColor} strokeWidth={3} />
        <Line x1={center} x2={x} y1={center} y2={y} stroke={studio.text} strokeWidth={1.5} />
        {fullTurn ? <Circle cx={center} cy={center} r={arcRadius} fill="none" stroke={studio.lime} strokeWidth={2} />
          : arc && <Path d={arc} fill="none" stroke={studio.lime} strokeWidth={2} />}
        <Circle cx={x} cy={y} r={7} fill={studio.lime} stroke={studio.panel} strokeWidth={2} />
      </Svg>
    </View>
    <View style={StyleSheet.absoluteFill} accessible={false}
      testID="circle-angle-surface"
      onStartShouldSetResponder={() => true}
      onResponderTerminationRequest={() => false}
      onResponderGrant={({ nativeEvent }) => move(nativeEvent.locationX, nativeEvent.locationY)}
      onResponderMove={({ nativeEvent }) => move(nativeEvent.locationX, nativeEvent.locationY)} />
  </View>;
}

export function CircleWaves({ degrees }: { degrees: number }) {
  const point = circlePoint(degrees);
  const x = 18 + (degrees === 360 ? 360 : point.normalized) / 360 * 220;
  return <Svg width="100%" height={128} viewBox="0 0 256 116" accessible={false}>
    <Line x1="18" x2="238" y1="58" y2="58" stroke={studio.faint} />
    {[['0', 18], ['π/2', 73], ['π', 128], ['3π/2', 183], ['2π', 238]].map(([label, tick]) =>
      <Text key={label} x={tick} y="112" textAnchor="middle" fill={studio.muted} fontSize="11">{label}</Text>)}
    <Path d={cosinePath} fill="none" stroke={cosColor} strokeWidth={2} />
    <Path d={sinePath} fill="none" stroke={sinColor} strokeWidth={2} />
    <Line x1={x} x2={x} y1="16" y2="98" stroke={studio.text} strokeDasharray="3 4" />
    <Circle cx={x} cy={58 - point.x * 37} r={4} fill={cosColor} />
    <Circle cx={x} cy={58 - point.y * 37} r={4} fill={sinColor} />
  </Svg>;
}

const styles = StyleSheet.create({
  circle: { width: '100%', maxWidth: 370, aspectRatio: 1, alignSelf: 'center' },
});
