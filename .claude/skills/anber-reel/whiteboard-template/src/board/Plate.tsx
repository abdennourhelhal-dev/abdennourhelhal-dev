import React from 'react';
import { Img, staticFile, useCurrentFrame } from 'remotion';
import { FONT, GOLD, GOLD_TEXT, NAVY, W } from '../theme';
import { osc } from '../anim';
import { WriteOn } from './WriteOn';

const goldText: React.CSSProperties = { background: GOLD_TEXT, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' };

/** Drop in from above and swing on its hook like a hanging sign, then settle. */
const hang = (t: number) => ({
  dy: -280 * (1 - osc(t, 0.4, 0.5)),
  rot: 7 * Math.exp(-t / 13) * Math.cos(t * 0.42),
});

/** The navy «ANBER SCHOOL · OF EXCELLENCE» plate, like the sign above the classroom board. */
export const Plate: React.FC<{ at: number; y: number; w?: number; h?: number }> = ({ at, y, w = 640, h = 170 }) => {
  const t = useCurrentFrame() - at;
  if (t < 0) return null;
  const { dy, rot } = hang(t);
  return (
    <div style={{ position: 'absolute', left: (W - w) / 2, top: y, width: w, height: h, transform: `translateY(${dy}px) rotate(${rot}deg)`,
      transformOrigin: '50% -60px', background: NAVY, borderRadius: 10, boxShadow: '0 14px 26px rgba(0,0,0,0.28)' }}>
      <div style={{ position: 'absolute', inset: 10, border: `2px solid ${GOLD}`, borderRadius: 6, opacity: 0.75 }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: h * 0.14, textAlign: 'center', fontFamily: FONT.plate.family, fontWeight: 700, fontSize: h * 0.4, letterSpacing: 2, ...goldText }}>ANBER SCHOOL</div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: h * 0.62, textAlign: 'center', fontFamily: FONT.plate.family, fontWeight: 700, fontSize: h * 0.17, letterSpacing: 3, ...goldText }}>— OF EXCELLENCE —</div>
    </div>
  );
};

/** Outro plate: the gold school logo on navy, then the slogan writes itself in gold. */
export const LogoPlate: React.FC<{ at: number; y: number; w: number; h: number; sloganAt: number }> = ({ at, y, w, h, sloganAt }) => {
  const t = useCurrentFrame() - at;
  if (t < 0) return null;
  const { dy, rot } = hang(t);
  return (
    <div style={{ position: 'absolute', left: (W - w) / 2, top: y, width: w, height: h, transform: `translateY(${dy}px) rotate(${rot}deg)`,
      transformOrigin: '50% -60px', background: NAVY, borderRadius: 16, boxShadow: '0 16px 30px rgba(0,0,0,0.3)' }}>
      <div style={{ position: 'absolute', inset: 12, border: `2px solid ${GOLD}`, borderRadius: 10, opacity: 0.7 }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 34, display: 'flex', justifyContent: 'center' }}>
        <Img src={staticFile('anber-logo-gold.png')} style={{ height: h * 0.6 }} />
      </div>
      <WriteOn text="اصنع المجد لنفسك وتميز" font="ar" size={58} color="#E6BC55" at={sloganAt} y={h * 0.7} areaW={w} nib={false} />
    </div>
  );
};
