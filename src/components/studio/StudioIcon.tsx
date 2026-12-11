import Svg, { Circle, Path, Rect } from 'react-native-svg';

type Kind = 'mic' | 'arrow' | 'stop' | 'record' | 'play' | 'check' | 'cross' | 'wave';
export default function StudioIcon({ kind, color = '#090E1B', size = 24 }: { kind: Kind; color?: string; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden={true}>
      {kind === 'mic' ? <>
        <Rect x="8" y="2" width="8" height="13" rx="4" stroke={color} strokeWidth="1.8" />
        <Path d="M5 10V11A7 7 0 0019 11V10M12 18V22M8 22H16" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      </> : null}
      {kind === 'arrow' ? <Path d="M4 12H20M14 6L20 12L14 18" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /> : null}
      {kind === 'stop' ? <Rect x="6" y="6" width="12" height="12" rx="3" fill={color} /> : null}
      {kind === 'record' ? <Circle cx="12" cy="12" r="8" fill={color} /> : null}
      {kind === 'play' ? <Path d="M8 4L20 12L8 20Z" fill={color} /> : null}
      {kind === 'check' ? <Path d="M5 12L10 17L20 6" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /> : null}
      {kind === 'cross' ? <Path d="M6 6L18 18M18 6L6 18" stroke={color} strokeWidth="2" strokeLinecap="round" /> : null}
      {kind === 'wave' ? <><Path d="M2 12C5 12 5 4 8 4S11 20 14 20S17 12 22 12" stroke={color} strokeWidth="2" strokeLinecap="round" /><Circle cx="22" cy="12" r="1.5" fill={color} /></> : null}
    </Svg>
  );
}
