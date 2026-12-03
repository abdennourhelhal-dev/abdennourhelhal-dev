import React from 'react';
import { useCurrentFrame } from 'remotion';
import { W, H } from '../theme';
import { clamp01, easeOut, rng } from '../anim';

/** A hand-drawn marker stroke that draws itself on (stroke-dashoffset). */
export const Draw: React.FC<{ d: string; color: string; width?: number; at: number; dur?: number }> = ({ d, color, width = 8, at, dur = 14 }) => {
  const t = useCurrentFrame() - at;
  if (t < 0) return null;
  const p = easeOut(clamp01(t / dur));
  return (
    <svg style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none' }} width={W} height={H}>
      <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round"
        pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />
    </svg>
  );
};

const j = (r: () => number, a: number) => (r() - 0.5) * a;

/** Procedural, slightly wobbly paths (deterministic per seed). */
export const paths = {
  underline(x0: number, x1: number, y: number, seed = 1) {
    const r = rng(seed);
    return `M ${x0} ${y + j(r, 6)} Q ${(x0 + x1) / 2} ${y + j(r, 16)} ${x1} ${y + j(r, 6)}`;
  },
  doubleUnderline(x0: number, x1: number, y: number, seed = 1) {
    return `${paths.underline(x0, x1, y, seed)} M ${x0 + 30} ${y + 18} Q ${(x0 + x1) / 2} ${y + 22} ${x1 - 20} ${y + 16}`;
  },
  ellipse(cx: number, cy: number, rx: number, ry: number, seed = 1) {
    const r = rng(seed);
    const n = 48, a0 = -2.2, span = Math.PI * 2 * 1.1;
    let d = '';
    for (let i = 0; i <= n; i++) {
      const a = a0 + (span * i) / n;
      const k = 1 + j(r, 0.06) + (i / n) * 0.05;
      d += `${i ? 'L' : 'M'} ${(cx + Math.cos(a) * rx * k).toFixed(1)} ${(cy + Math.sin(a) * ry * k).toFixed(1)} `;
    }
    return d;
  },
  box(x: number, y: number, w: number, h: number, seed = 1) {
    const r = rng(seed);
    return `M ${x - 10} ${y + j(r, 8)} L ${x + w + 14} ${y + j(r, 8)} M ${x + w + j(r, 8)} ${y - 10} L ${x + w + j(r, 8)} ${y + h + 12} `
      + `M ${x + w + 12} ${y + h + j(r, 8)} L ${x - 14} ${y + h + j(r, 8)} M ${x + j(r, 8)} ${y + h + 10} L ${x + j(r, 8)} ${y - 12}`;
  },
  arrow(x0: number, y0: number, x1: number, y1: number, bend = 0, seed = 1) {
    const r = rng(seed);
    const mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
    const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy) || 1;
    const cx = mx - (dy / len) * bend, cy = my + (dx / len) * bend;
    const ang = Math.atan2(y1 - cy, x1 - cx), hl = 36;
    const h1 = `${x1 - hl * Math.cos(ang - 0.45)} ${y1 - hl * Math.sin(ang - 0.45)}`;
    const h2 = `${x1 - hl * Math.cos(ang + 0.45)} ${y1 - hl * Math.sin(ang + 0.45)}`;
    return `M ${x0} ${y0 + j(r, 4)} Q ${cx} ${cy} ${x1} ${y1} M ${h1} L ${x1} ${y1} L ${h2}`;
  },
  tick(x: number, y: number, s: number) {
    return `M ${x} ${y} L ${x + s * 0.36} ${y + s * 0.42} L ${x + s} ${y - s * 0.55}`;
  },
  star(cx: number, cy: number, rr: number, seed = 1) {
    const r = rng(seed);
    let d = '';
    for (let i = 0; i <= 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const k = (i % 2 === 0 ? 1 : 0.45) * (1 + j(r, 0.08));
      d += `${i ? 'L' : 'M'} ${(cx + Math.cos(a) * rr * k).toFixed(1)} ${(cy + Math.sin(a) * rr * k).toFixed(1)} `;
    }
    return d;
  },
};
