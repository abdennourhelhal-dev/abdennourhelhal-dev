import { FONT, FontKey } from './theme';

let ctx: CanvasRenderingContext2D | null = null;
const cache = new Map<string, number>();
export const isArabic = (s: string) => /[؀-ۿ]/.test(s);

/** rendered width (px) of `text` in a font role at `size` — canvas, shaping-aware */
export const measure = (text: string, font: FontKey, size: number) => {
  const f = FONT[font];
  const key = `${font}|${size}|${text}`;
  const hit = cache.get(key);
  if (hit !== undefined) return hit;
  if (!ctx) ctx = document.createElement('canvas').getContext('2d');
  const c = ctx!;
  c.font = `${f.weight} ${size}px ${f.family}`;
  c.direction = isArabic(text) ? 'rtl' : 'ltr';
  const w = c.measureText(text).width;
  if (document.fonts.check(c.font, text)) cache.set(key, w);
  return w;
};
