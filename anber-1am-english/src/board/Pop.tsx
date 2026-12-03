import React from 'react';
import { useCurrentFrame } from 'remotion';
import { FONT, INK } from '../theme';
import { osc } from '../anim';

/** Springs its children in (scale 0 → ~1.1 → 1 with a small rotation wobble), centred on (x, y). */
export const Pop: React.FC<{ at: number; x: number; y: number; rot?: number; children: React.ReactNode }> = ({ at, x, y, rot = 0, children }) => {
  const t = useCurrentFrame() - at;
  if (t < 0) return null;
  const s = osc(t, 0.5, 0.36);
  const r = rot - 12 * (1 - osc(t, 0.42, 0.3));
  return (
    <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${s}) rotate(${r}deg)` }}>{children}</div>
  );
};

/** Hand-drawn speech bubble with marker outline. */
export const Bubble: React.FC<{ text: string; color: string; w: number; h: number; tail?: 'left' | 'right'; size?: number }> = ({ text, color, w, h, tail = 'left', size = 84 }) => {
  const r = h * 0.42, tx = tail === 'left' ? w * 0.22 : w * 0.78, td = tail === 'left' ? -1 : 1;
  const d = `M ${r} 6 L ${w - r} 6 Q ${w - 6} 6 ${w - 6} ${r} L ${w - 6} ${h - r} Q ${w - 6} ${h - 6} ${w - r} ${h - 6} `
    + `L ${tx + 26} ${h - 6} L ${tx + td * 46} ${h + 54} L ${tx - 18} ${h - 6} L ${r} ${h - 6} Q 6 ${h - 6} 6 ${h - r} L 6 ${r} Q 6 6 ${r} 6 Z`;
  return (
    <div style={{ position: 'relative', width: w, height: h + 60 }}>
      <svg width={w} height={h + 60} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
        <path d={d} fill="#FFFFFF" stroke={color} strokeWidth={7} strokeLinejoin="round" />
      </svg>
      <div style={{ position: 'absolute', left: 0, top: 0, width: w, height: h, display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: FONT.en.family, fontWeight: FONT.en.weight, fontSize: size, color }}>{text}</div>
    </div>
  );
};

/** Sticky note with a strip of tape. */
export const Sticky: React.FC<{ text: string; bg: string; w?: number; h?: number; size?: number; color?: string }> = ({ text, bg, w = 200, h = 120, size = 56, color = INK.black }) => (
  <div style={{ position: 'relative', width: w, height: h, background: bg, boxShadow: '0 8px 16px rgba(0,0,0,0.16)', borderRadius: 4,
    display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT.en.family, fontWeight: FONT.en.weight, fontSize: size, color }}>
    <div style={{ position: 'absolute', top: -14, left: '50%', width: 70, height: 26, marginLeft: -35, background: 'rgba(255,255,255,0.55)', transform: 'rotate(-4deg)' }} />
    {text}
  </div>
);
