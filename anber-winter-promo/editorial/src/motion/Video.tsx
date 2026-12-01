import React from 'react';
import { OffthreadVideo, Sequence, staticFile } from 'remotion';
import { ROLE } from '../theme';
import { usePalette } from '../palette';
import type { VideoEl } from '../types';
import { calmEase, clamp01, easeIn } from './helpers';
import { useSceneFrom } from './scene';

/**
 * A real video clip shown as a printed card on the page: white border, hairline frame,
 * slight resting rotation, optional tag chip. Slides in smoothly (no blur, so the clip is
 * decoded once per frame) and slides away on exit. The clip is always muted.
 */
export const VideoElement: React.FC<{ el: VideoEl; f: number; exit: number }> = ({ el, f, exit }) => {
  const pal = usePalette();
  const sceneFrom = useSceneFrom();
  const from = el.from ?? 'right';
  const k = 1 - calmEase(clamp01(f / 18));
  const out = easeIn(exit);
  const side = from === 'left' ? -1 : 1;
  const dx = from === 'bottom' ? 0 : side * 1150 * k - side * 1150 * out;
  const dy = from === 'bottom' ? 1400 * k : 0;
  const rot = (el.rot ?? 0) + side * 6 * k;
  const b = el.border ?? 10;
  return (
    <div style={{ position: 'absolute', left: el.x, top: el.y, width: el.w, height: el.h,
      transform: `translate(${dx}px, ${dy}px) rotate(${rot}deg)`, transformOrigin: '50% 50%' }}>
      <div style={{ position: 'absolute', inset: 0, background: '#FFFFFF', outline: `2px solid ${pal.rule}` }}>
        <div style={{ position: 'absolute', left: b, top: b, right: b, bottom: b, overflow: 'hidden', background: '#000' }}>
          <Sequence from={sceneFrom + el.at} layout="none">
            <OffthreadVideo src={staticFile(el.src)} muted trimBefore={el.trimBefore}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          </Sequence>
        </div>
      </div>
      {el.tag && f > 14 && (
        <div dir="auto" style={{ position: 'absolute', ...(el.tagSide === 'left' ? { left: -10 } : { right: -10 }), top: -30,
          background: pal.small, color: pal.bg, padding: '3px 14px 7px', fontFamily: ROLE.small.family, fontWeight: 900,
          fontSize: 26, whiteSpace: 'nowrap' }}>
          {el.tag}
        </div>
      )}
    </div>
  );
};
