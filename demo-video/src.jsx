import React from 'react';
import { AbsoluteFill, Composition, Img, Sequence, interpolate, registerRoot, staticFile, useCurrentFrame } from 'remotion';

const fps = 30;
const colors = { bg: '#090e1b', text: '#f4f6ff', muted: '#b8c3d9', cyan: '#78efdf', purple: '#b5a0ff' };

const scenes = [
  { seconds: 9, label: 'Screamulus', title: 'Kur formula merr jetë.', detail: 'Matematikë interaktive për nxënës që duan ta kuptojnë grafikun.', picture: 'home' },
  { seconds: 12, label: 'Rrethi trigonometrik', title: 'Një pikë. Dy koordinata.', detail: 'Lëvize pikën. Te 90°, sin θ = 1. Shiko lidhjen me valën.', picture: 'circle' },
  { seconds: 14, label: 'Scream Studio', title: 'Bëje grafikun të lëvizë.', detail: 'Përdor zërin, animin e telefonit ose kontrollet manuale.', picture: 'studio1' },
  { seconds: 13, label: 'Eksperimenti', title: 'y = A sin(x)', detail: 'Kur A ndryshon nga 1 në 2, lartësia dyfishohet. Perioda mbetet 2π.', picture: 'studio2' },
  { seconds: 15, label: 'Udhëzuesi i grafikut', title: 'Shpjegoje me fjalët e tua.', detail: 'Ngrije grafikun, provo pyetjen dhe kërko shpjegim me AI. Udhëzuesi lokal punon edhe pa rrjet.', picture: 'coach' },
  { seconds: 12, label: 'Screamulus', title: 'Mëso duke provuar.', detail: 'Falas, në shqip dhe anglisht. Me llogari ose si vizitor.', picture: 'home' },
];

function WaveAccent() {
  const frame = useCurrentFrame();
  const points = Array.from({ length: 101 }, (_, index) => {
    const x = index * 10;
    const y = 150 + 85 * Math.sin(index / 12 + frame / 55);
    return `${x},${y}`;
  }).join(' ');
  return <svg width="1000" height="300" viewBox="0 0 1000 300" style={{ position: 'absolute', bottom: 0, left: 0, opacity: 0.13 }}><polyline points={points} fill="none" stroke={colors.cyan} strokeWidth="4" /></svg>;
}

function Shot({ scene }) {
  const frame = useCurrentFrame();
  const fade = interpolate(frame, [0, 14, scene.seconds * fps - 15, scene.seconds * fps - 1], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const slide = interpolate(frame, [0, 28], [22, 0], { extrapolateRight: 'clamp' });
  return <AbsoluteFill style={{ background: colors.bg, color: colors.text, fontFamily: 'Arial, sans-serif', padding: 56 }}>
    <WaveAccent />
    <div style={{ position: 'absolute', inset: 56, display: 'flex', alignItems: 'center', gap: 64, opacity: fade, transform: `translateY(${slide}px)` }}>
      <div style={{ width: 635, display: 'flex', flexDirection: 'column', gap: 23 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}><Img src={staticFile('icon.png')} style={{ width: 54, height: 54, borderRadius: 14 }} /><span style={{ color: colors.cyan, fontSize: 27, fontWeight: 700 }}>{scene.label}</span></div>
        <div style={{ fontSize: 68, lineHeight: 1.06, fontWeight: 800, letterSpacing: -2 }}>{scene.title}</div>
        <div style={{ fontSize: 31, lineHeight: 1.35, color: colors.muted }}>{scene.detail}</div>
        <div style={{ fontSize: 18, color: colors.purple, marginTop: 8 }}>Pamje nga aplikacioni në shfletues</div>
      </div>
      <div style={{ width: 380, height: 608, borderRadius: 22, border: '2px solid #394860', overflow: 'hidden', background: colors.bg, boxShadow: '0 20px 50px #0009', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Img src={staticFile(`screens/${scene.picture}.png`)} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
      </div>
    </div>
  </AbsoluteFill>;
}

function Demo() {
  let start = 0;
  return <AbsoluteFill style={{ background: colors.bg }}>{scenes.map(scene => {
    const from = start;
    const duration = scene.seconds * fps;
    start += duration;
    return <Sequence key={scene.title} from={from} durationInFrames={duration}><Shot scene={scene} /></Sequence>;
  })}</AbsoluteFill>;
}

function Root() {
  return <Composition id="ScreamulusDemo" component={Demo} durationInFrames={scenes.reduce((sum, scene) => sum + scene.seconds * fps, 0)} fps={fps} width={1280} height={720} />;
}

registerRoot(Root);
