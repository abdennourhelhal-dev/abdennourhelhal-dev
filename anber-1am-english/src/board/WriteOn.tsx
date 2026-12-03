import React from 'react';
import { useCurrentFrame } from 'remotion';
import { FONT, FontKey, W } from '../theme';
import { clamp01, writeEase } from '../anim';
import { isArabic, measure } from '../measure';
import { Draw, paths } from './Stroke';

type Part = { t: string; color?: string };
type Deco = { color: string; at: number; dur?: number };

/** The marker pen that leads the writing edge. */
const Nib: React.FC<{ x: number; y: number; color: string }> = ({ x, y, color }) => (
  <svg style={{ position: 'absolute', left: x - 12, top: y - 160, overflow: 'visible' }} width={160} height={170}>
    <g transform="translate(12,160) rotate(-32)">
      <rect x={-11} y={-158} width={22} height={128} rx={7} fill="#F3F4F6" stroke="#9AA0A6" strokeWidth={2} />
      <rect x={-12} y={-40} width={24} height={24} rx={5} fill={color} />
      <path d="M -7 -16 L 7 -16 L 2.5 0 L -2.5 0 Z" fill={color} />
    </g>
  </svg>
);

/**
 * Text that writes itself on in reading direction (Arabic right→left, English left→right)
 * with a marker pen on the edge. Optional marker decorations drawn after it:
 * underline, box, circle (around the whole text or one word of an LTR line), tick.
 */
export const WriteOn: React.FC<{
  text?: string; parts?: Part[]; font: FontKey; size: number; color: string; at: number; dur?: number;
  y: number; align?: 'center' | 'left' | 'right'; x?: number; areaW?: number; nib?: boolean;
  underline?: Deco & { double?: boolean }; box?: Deco; circle?: Deco & { word?: string }; tick?: Deco;
}> = (p) => {
  const frame = useCurrentFrame();
  const parts = p.parts ?? [{ t: p.text ?? '' }];
  const full = parts.map((x) => x.t).join('');
  const rtl = isArabic(full);
  const areaW = p.areaW ?? W;
  const f = FONT[p.font];
  // auto-fit: never wider than the area minus margins
  let size = p.size;
  const w0 = measure(full, p.font, size);
  const maxW = areaW - 150;
  if (w0 > maxW) size = Math.floor((size * maxW) / w0);
  const w = measure(full, p.font, size);
  const padX = size * 0.2;
  const boxW = w + padX * 2;
  const lineH = Math.round(size * 1.35);
  const x0 = p.x !== undefined ? p.x : p.align === 'left' ? 75 : p.align === 'right' ? areaW - 75 - boxW : (areaW - boxW) / 2;
  const dur = p.dur ?? Math.max(12, Math.min(40, Math.round(full.length * 1.6)));
  const t = frame - p.at;
  if (t < 0) return null;
  const prog = writeEase(clamp01(t / dur));
  const clip = rtl ? `inset(-40% 0 -40% ${(1 - prog) * 100}%)` : `inset(-40% ${(1 - prog) * 100}% -40% 0)`;
  const edge = rtl ? boxW * (1 - prog) : boxW * prog;
  const nibY = lineH * 0.58 + Math.sin(t * 1.9) * size * 0.16;
  // decoration geometry (canvas coordinates)
  const tx0 = x0 + padX, tx1 = x0 + padX + w, ty = p.y, midY = p.y + lineH * 0.55;
  let circle: React.ReactNode = null;
  if (p.circle) {
    let cx = (tx0 + tx1) / 2, rx = w / 2 + size * 0.6;
    if (p.circle.word && !rtl) {
      const i = full.indexOf(p.circle.word);
      const before = measure(full.slice(0, i), p.font, size), ww = measure(p.circle.word, p.font, size);
      cx = tx0 + before + ww / 2 + size * 0.04; rx = ww / 2 + size * 0.16;
    }
    circle = <Draw d={paths.ellipse(cx, midY, rx, lineH * 0.48, 7)} color={p.circle.color} width={7} at={p.circle.at} dur={p.circle.dur ?? 14} />;
  }
  return (
    <>
      <div style={{ position: 'absolute', left: x0, top: p.y, width: boxW, height: lineH }}>
        <div dir={rtl ? 'rtl' : 'ltr'} style={{ position: 'absolute', inset: 0, clipPath: clip, fontFamily: f.family, fontWeight: f.weight,
          fontSize: size, lineHeight: `${lineH}px`, color: p.color, whiteSpace: 'pre', textAlign: 'center' }}>
          {parts.map((x, i) => <span key={i} style={{ color: x.color ?? p.color }}>{x.t}</span>)}
        </div>
        {p.nib !== false && prog > 0 && prog < 1 && <Nib x={edge} y={nibY} color={p.color} />}
      </div>
      {p.underline && (
        <Draw d={p.underline.double ? paths.doubleUnderline(tx0, tx1, ty + lineH * 0.92, 3) : paths.underline(tx0 - 10, tx1 + 10, ty + lineH * 0.92, 3)}
          color={p.underline.color} width={9} at={p.underline.at} dur={p.underline.dur ?? 12} />
      )}
      {p.box && <Draw d={paths.box(tx0 - size * 0.25, ty + lineH * 0.08, w + size * 0.5, lineH * 0.86, 5)} color={p.box.color} width={7} at={p.box.at} dur={p.box.dur ?? 16} />}
      {circle}
      {p.tick && <Draw d={paths.tick(rtl ? tx0 - size * 0.9 : tx1 + size * 0.25, midY, size * 0.55)} color={p.tick.color} width={8} at={p.tick.at} dur={p.tick.dur ?? 8} />}
    </>
  );
};
