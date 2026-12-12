export const firstQuadrantAngles = [0, 30, 45, 60, 90] as const;
const exact = ['0', '1/2', '√2/2', '√3/2', '1'] as const;

export function circlePoint(degrees: number) {
  const normalized = ((degrees % 360) + 360) % 360;
  const angle = normalized * Math.PI / 180;
  const clean = (value: number) => Math.abs(value) < 1e-12 ? 0 : value;
  const x = clean(Math.cos(angle));
  const y = clean(Math.sin(angle));
  const quadrant = normalized % 90 === 0 ? null : Math.floor(normalized / 90) + 1;
  const reference = normalized <= 90 ? normalized : normalized <= 180 ? 180 - normalized
    : normalized <= 270 ? normalized - 180 : 360 - normalized;
  const index = firstQuadrantAngles.findIndex((value) => value === reference);
  const signed = (label: string, value: number) => value < 0 ? '−' + label : label;
  return {
    normalized, x, y, quadrant, reference,
    tan: x === 0 ? null : clean(y / x),
    cot: y === 0 ? null : clean(x / y),
    sec: x === 0 ? null : 1 / x,
    csc: y === 0 ? null : 1 / y,
    exactX: index === -1 ? null : signed(exact[4 - index], x),
    exactY: index === -1 ? null : signed(exact[index], y),
  };
}

export function radianLabel(degrees: number) {
  if (degrees === 0) return '0';
  if (!Number.isInteger(degrees) || degrees % 5 !== 0) return null;
  let a = Math.abs(degrees);
  let b = 180;
  while (b) [a, b] = [b, a % b];
  const numerator = Math.abs(degrees) / a;
  const denominator = 180 / a;
  return (degrees < 0 ? '−' : '') + (numerator === 1 ? '' : numerator) + 'π'
    + (denominator === 1 ? '' : '/' + denominator);
}

export function degreesAtPoint(x: number, y: number, size: number) {
  const dx = x - size / 2;
  const dy = size / 2 - y;
  if (Math.hypot(dx, dy) < size / 12) return null;
  const degrees = Math.round(Math.atan2(dy, dx) * 180 / Math.PI);
  return (degrees + 360) % 360;
}
