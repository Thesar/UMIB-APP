// Screen-relative roll from gravity works with an upright phone, without
// relying on web's missing rotation object. Flat phones have no reliable roll.
export function tiltAngle(x: number, y: number, z: number, orientation = 0): number | null {
  if (![x, y, z, orientation].every(Number.isFinite)) return null;
  const magnitude = Math.hypot(x, y, z);
  if (magnitude < 6 || magnitude > 14 || Math.hypot(x, y) < 3.5) return null;
  return Math.atan2(x, -y) - orientation * Math.PI / 180;
}

export function androidTiltAngle(x: number, y: number, z: number): number | null {
  // Convert Android accelerometer readings from g to the signed gravity
  // convention used for the portrait graph on both platforms.
  const gravity = -9.80665;
  return tiltAngle(x * gravity, y * gravity, z * gravity);
}

export function amplitudeFromTilt(angle: number, neutral: number) {
  // Wrap across -π/π before mapping ±35 degrees around the calibrated center.
  const delta = Math.atan2(Math.sin(angle - neutral), Math.cos(angle - neutral));
  const amplitude = 1.5 + delta / (35 * Math.PI / 180) * 1.5;
  return Number.isFinite(amplitude) ? Math.max(0, Math.min(3, amplitude)) : 0;
}

export function smoothTilt(current: number, target: number, elapsedMs: number) {
  const delta = target - current;
  if (Math.abs(delta) <= 0.015) return current;
  const dt = Math.max(0, Math.min(150, elapsedMs));
  return current + delta * (1 - Math.exp(-dt / 65));
}
