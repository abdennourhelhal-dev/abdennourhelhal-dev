import React from 'react';
import { Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { INK } from '../theme';
import { osc } from '../anim';

const Magnet: React.FC<{ color: string; s: number }> = ({ color, s }) => (
  <div style={{ position: 'absolute', left: '50%', top: -24, width: 54, height: 54, marginLeft: -27, borderRadius: '50%',
    background: `radial-gradient(circle at 34% 30%, rgba(255,255,255,0.75) 0 16%, ${color} 42%, rgba(0,0,0,0.35) 120%), ${color}`,
    boxShadow: '0 6px 10px rgba(0,0,0,0.28)', transform: `scale(${s})` }} />
);

/**
 * A photo or a (muted) video clip pinned on the board: drops in with a small swing,
 * then a coloured magnet pops on. Video starts playing when the card appears.
 */
export const Pinned: React.FC<{
  at: number; x: number; y: number; w: number; h: number; rot?: number; magnet?: string;
  video?: string; photo?: string; pos?: string; border?: number;
}> = (p) => {
  const t = useCurrentFrame() - p.at;
  if (t < 0) return null;
  const k = 1 - osc(t, 0.42, 0.62); // little overshoot: cards never dip into the bottom fifth
  const dy = -340 * k;
  const r = (p.rot ?? 0) + 9 * k;
  const b = p.border ?? 12;
  const m = t >= 12 ? osc(t - 12, 0.6, 0.35) : 0;
  return (
    <div style={{ position: 'absolute', left: p.x, top: p.y, width: p.w, height: p.h, transform: `translateY(${dy}px) rotate(${r}deg)`, transformOrigin: '50% 0%' }}>
      <div style={{ position: 'absolute', inset: 0, background: '#FFFFFF', boxShadow: '0 8px 16px rgba(0,0,0,0.18)', borderRadius: 6 }}>
        <div style={{ position: 'absolute', left: b, top: b, right: b, bottom: b, overflow: 'hidden', background: '#D9DCDF' }}>
          {p.video && (
            <Sequence from={p.at} layout="none">
              <OffthreadVideo src={staticFile(p.video)} muted style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            </Sequence>
          )}
          {p.photo && <Img src={staticFile(p.photo)} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: p.pos ?? '50% 50%', display: 'block' }} />}
        </div>
      </div>
      {m > 0 && <Magnet color={p.magnet ?? INK.red} s={m} />}
    </div>
  );
};
