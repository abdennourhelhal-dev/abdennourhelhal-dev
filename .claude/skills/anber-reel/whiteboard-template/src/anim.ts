import { Easing } from 'remotion';

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
/** damped spring 0 → 1 with overshoot (w: rad/frame, z: damping ratio) */
export const osc = (f: number, w = 0.5, z = 0.38) => {
  if (f <= 0) return 0;
  const wd = w * Math.sqrt(1 - z * z);
  return 1 - Math.exp(-z * w * f) * (Math.cos(wd * f) + ((z * w) / wd) * Math.sin(wd * f));
};
export const easeOut = Easing.bezier(0.22, 1, 0.36, 1);
export const easeInOut = Easing.bezier(0.65, 0, 0.35, 1);
export const writeEase = Easing.bezier(0.4, 0.1, 0.4, 1); // steady hand, gentle start/stop

/** deterministic random (mulberry32) for hand-drawn jitter */
export const rng = (seed: number) => () => {
  seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
