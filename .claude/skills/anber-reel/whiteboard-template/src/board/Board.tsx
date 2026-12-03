import React from 'react';
import { AbsoluteFill } from 'remotion';
import { FRAME, W, H } from '../theme';

/** Faint ghosts of old marker on the board (drawn above the scenes so they stay put). */
export const Ghosts: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: 'none' }}>
    <svg width={W} height={H}>
      <g fill="none" strokeLinecap="round" strokeWidth={22}>
        <path d="M 120 1630 Q 420 1580 760 1650" stroke="rgba(31,79,191,0.035)" />
        <path d="M 680 240 Q 860 200 1000 260" stroke="rgba(215,38,61,0.03)" />
        <path d="M 90 980 Q 200 940 300 1000" stroke="rgba(30,30,30,0.025)" />
        <path d="M 820 1720 Q 900 1690 1010 1730" stroke="rgba(18,146,79,0.03)" />
      </g>
    </svg>
  </AbsoluteFill>
);

/** Aluminium whiteboard frame around the whole canvas. */
export const Frame: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: 'none', border: `18px solid ${FRAME}`, boxShadow: 'inset 0 0 0 2px #B3B8BD, inset 0 8px 16px rgba(0,0,0,0.06)' }} />
);
