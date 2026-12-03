import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import { BOARD } from './theme';
import { Frame, Ghosts } from './board/Board';
import { Adverbs, Intro, Outro, Photos, Present, Revision, SCENES } from './scenes';

const ORDER: [keyof typeof SCENES, React.FC][] = [
  ['intro', Intro], ['revision', Revision], ['present', Present], ['adverbs', Adverbs], ['photos', Photos], ['outro', Outro],
];
export const START: Record<keyof typeof SCENES, number> = {} as Record<keyof typeof SCENES, number>;
let acc = 0;
for (const [k] of ORDER) { START[k] = acc; acc += SCENES[k]; }
export const TOTAL = acc;

const S = START;
// playful SFX (no music; clips muted): [frame, public/sfx/<name>.wav, volume]
export const CUES: [number, string, number][] = [
  // intro
  [6, 'tap', 0.3], [22, 'marker_m', 0.4], [52, 'marker_xs', 0.34], [60, 'marker_m', 0.38], [82, 'pop', 0.45], [88, 'marker_xs', 0.3],
  [94, 'pop', 0.45], [100, 'marker_xs', 0.28], [104, 'marker_s', 0.32], [120, 'eraser', 0.4],
  // revision
  [S.revision, 'marker_m', 0.4], [S.revision + 8, 'swoosh_s', 0.22], [S.revision + 20, 'magnet', 0.45], [S.revision + 28, 'marker_s', 0.34],
  [S.revision + 34, 'marker_s', 0.32], [S.revision + 200, 'eraser', 0.4],
  // present simple
  [S.present, 'marker_m', 0.4], [S.present + 10, 'swoosh_s', 0.22], [S.present + 22, 'magnet', 0.45], [S.present + 26, 'marker_s', 0.32],
  [S.present + 40, 'marker_m', 0.36], [S.present + 72, 'marker_xs', 0.32], [S.present + 80, 'marker_l', 0.36], [S.present + 116, 'marker_xs', 0.32],
  [S.present + 382, 'eraser', 0.4],
  // frequency adverbs
  [S.adverbs, 'marker_m', 0.4], [S.adverbs + 8, 'swoosh_s', 0.22], [S.adverbs + 20, 'magnet', 0.45], [S.adverbs + 24, 'marker_s', 0.3],
  [S.adverbs + 40, 'pop', 0.42], [S.adverbs + 48, 'pop', 0.42], [S.adverbs + 56, 'pop', 0.42], [S.adverbs + 64, 'pop', 0.42],
  [S.adverbs + 70, 'marker_xs', 0.25], [S.adverbs + 180, 'eraser', 0.4],
  // photos
  [S.photos, 'marker_m', 0.4], [S.photos + 18, 'swoosh_s', 0.2], [S.photos + 30, 'magnet', 0.4], [S.photos + 31, 'marker_xs', 0.3],
  [S.photos + 44, 'magnet', 0.4], [S.photos + 58, 'magnet', 0.4], [S.photos + 72, 'magnet', 0.4], [S.photos + 84, 'marker_s', 0.3],
  [S.photos + 96, 'pop', 0.45], [S.photos + 180, 'eraser', 0.4],
  // outro
  [S.outro, 'marker_m', 0.42], [S.outro + 24, 'marker_xs', 0.32], [S.outro + 30, 'marker_m', 0.36], [S.outro + 56, 'marker_s', 0.32],
  [S.outro + 70, 'marker_s', 0.32], [S.outro + 86, 'marker_s', 0.34], [S.outro + 106, 'marker_s', 0.32], [S.outro + 120, 'marker_m', 0.34],
  [S.outro + 146, 'tap', 0.32], [S.outro + 152, 'chime', 0.32], [S.outro + 176, 'marker_m', 0.34],
];

export const Reel: React.FC = () => (
  <AbsoluteFill style={{ background: BOARD }}>
    {ORDER.map(([k, C]) => (
      <Sequence key={k} from={START[k]} durationInFrames={SCENES[k]}>
        <C />
      </Sequence>
    ))}
    <Ghosts />
    <Frame />
    {CUES.map(([f, n, v], i) => (
      <Sequence key={`sfx-${i}`} from={f} layout="none">
        <Audio src={staticFile(`sfx/${n}.wav`)} volume={v} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
