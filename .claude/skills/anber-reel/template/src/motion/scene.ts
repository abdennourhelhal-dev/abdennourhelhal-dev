import React from 'react';

/** Absolute composition frame where the current scene starts (for media that must start in sync). */
export const SceneFromCtx = React.createContext(0);
export const useSceneFrom = () => React.useContext(SceneFromCtx);
