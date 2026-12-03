// Whiteboard & markers style — Anber School class showcases.
export const W = 1080;
export const H = 1920;
export const FPS = 30;
export const SAFE_BOTTOM = 1536; // keep text and cards above (Reels UI)

export const BOARD = '#F7F8F5';
export const FRAME = '#CFD3D6';
export const INK = {
  blue: '#1F4FBF',
  red: '#D7263D',
  green: '#12924F',
  black: '#1E1E1E',
  grey: '#5B6470',
};
export const NAVY = '#0F1421';
export const GOLD = '#D4A23A';
export const GOLD_TEXT = 'linear-gradient(180deg,#FFF1B8 0%,#F2C24E 40%,#C08A1B 75%,#F6D77A 100%)';
export const STICKY = { yellow: '#FFE57A', pink: '#FFB3C7', mint: '#A8E8C9', sky: '#A9D8FF' };

export type FontKey = 'ar' | 'en' | 'num' | 'plate';
export const FONT: Record<FontKey, { family: string; weight: number }> = {
  ar: { family: '"Baloo Bhaijaan 2", sans-serif', weight: 800 }, // rounded, friendly Arabic
  en: { family: '"Caveat", cursive', weight: 700 }, // marker handwriting
  num: { family: '"Baloo 2", sans-serif', weight: 800 }, // numbers, labels
  plate: { family: '"Cinzel", serif', weight: 700 }, // the classroom sign
};
