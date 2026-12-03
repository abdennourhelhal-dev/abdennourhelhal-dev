import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { BOARD, NAVY, W } from '../theme';
import { clamp01, easeInOut } from '../anim';

const PASS = 6, ROWS = 3, ROW_H = 640;
export const ERASE_FRAMES = PASS * ROWS;

/** A board eraser sweeps the board in three passes, covering everything with clean board. */
export const Eraser: React.FC<{ at: number }> = ({ at }) => {
  const t = useCurrentFrame() - at;
  if (t < 0) return null;
  const cover: React.ReactNode[] = [];
  let pos: { x: number; y: number; ltr: boolean } | null = null;
  for (let k = 0; k < ROWS; k++) {
    const p = clamp01((t - k * PASS) / PASS);
    if (p <= 0) break;
    const ltr = k % 2 === 0;
    const y0 = k * ROW_H - 40, y1 = (k + 1) * ROW_H + 40;
    const e = easeInOut(p);
    const x = ltr ? -280 + (W + 560) * e : W + 280 - (W + 560) * e;
    const xa = ltr ? -60 : x, xb = ltr ? x : W + 60;
    cover.push(<div key={k} style={{ position: 'absolute', left: xa, top: y0, width: Math.max(0, xb - xa), height: y1 - y0, background: BOARD }} />);
    if (p < 1) pos = { x, y: (y0 + y1) / 2, ltr };
  }
  return (
    <AbsoluteFill>
      {cover}
      {pos && (
        <div style={{ position: 'absolute', left: pos.x - 170, top: pos.y - 70, width: 340, height: 140, transform: `rotate(${pos.ltr ? -6 : 6}deg)` }}>
          <div style={{ position: 'absolute', left: 0, top: 0, width: 340, height: 96, background: NAVY, borderRadius: '18px 18px 6px 6px',
            boxShadow: '0 10px 18px rgba(0,0,0,0.25)' }} />
          <div style={{ position: 'absolute', left: 8, top: 96, width: 324, height: 40, background: '#5B5F66', borderRadius: '0 0 8px 8px' }} />
          <div style={{ position: 'absolute', left: 0, top: 26, width: 340, textAlign: 'center', color: '#D4A23A', fontFamily: '"Cinzel", serif', fontWeight: 700, fontSize: 34, letterSpacing: 2 }}>ANBER</div>
        </div>
      )}
    </AbsoluteFill>
  );
};
