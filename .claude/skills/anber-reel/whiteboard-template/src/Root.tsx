import React from 'react';
import { Composition } from 'remotion';
import './fonts';
import { FPS, H, W } from './theme';
import { Reel, TOTAL } from './Reel';

export const Root: React.FC = () => <Composition id="Reel" component={Reel} durationInFrames={TOTAL} fps={FPS} width={W} height={H} />;
