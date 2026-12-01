import { W } from './theme';
import type { CoverConfig, El, VideoEl } from './types';

// Anber School — 2nd-year middle (2AM) Arabic: four real lesson clips (whiteboards), muted,
// merged in the school style. Navy cover intro / outro, cream "inside pages" with the clips as
// printed cards, calm tempo, soft SFX, no voice, no schedule, no teacher names.
// Captions are the lesson titles written on each board. Every row ends above y = 1536.

const NAVY = '#0F1421'; // logo card navy
const GOLD = '#D4A23A'; // logo gold
const CREAM = '#F4EEE1';

// clips: public/clips/clip1..4.mp4 — 720×1280, 30 fps, no audio (547, 247, 271, 185 frames)
const CLIP = { c1: 547, c2: 247, c3: 271, c4: 185 };

// 9:16 card with a 10 px white border, ends above the bottom fifth
const CARD_W = 630;
const CARD_H = Math.round(((CARD_W - 20) * 16) / 9) + 20; // 1104
const CARD_Y = 372;
const card = (src: string, rot: number, from: 'left' | 'right'): VideoEl => ({
  kind: 'video', src, at: 0, x: (W - CARD_W) / 2, y: CARD_Y, w: CARD_W, h: CARD_H, rot, from,
});

const TITLE = 140, TITLE_Y = 178;
const page = (kicker: string, title: string, titleOut?: number): El[] => [
  { text: kicker, role: 'small', at: 8, y: 80, align: 'right' },
  { text: 'السنة الثانية متوسط', role: 'small', at: 10, y: 80, align: 'left' },
  { kind: 'rule', y: 172, at: 6, from: 'right' },
  { text: title, role: 'huge', at: 12, out: titleOut, y: TITLE_Y, max: TITLE, align: 'right' },
  { kind: 'rule', y: TITLE_Y + Math.round(TITLE * 1.12 * 0.82), at: 18, from: 'left' }, // crosses the title
];

const S2 = 105, S3 = S2 + CLIP.c1, S4 = S3 + CLIP.c2, S5 = S4 + CLIP.c3, S6 = S5 + CLIP.c4;

export const config: CoverConfig = {
  durationInFrames: S6 + 200, // ≈ 51.8 s
  tempo: 'calm',
  palettes: {
    cover: { bg: NAVY, huge: GOLD, small: '#FFFFFF', rule: 'rgba(212,162,58,0.55)', accent: GOLD, onAccent: NAVY, dim: 'rgba(255,255,255,0.55)' },
    inside: { bg: CREAM, huge: NAVY, small: NAVY, rule: 'rgba(15,20,33,0.55)', accent: GOLD, onAccent: NAVY, dim: 'rgba(15,20,33,0.5)' },
  },
  scenes: [
    // intro — cover
    {
      from: 0, duration: S2, theme: 'cover', drift: 14,
      els: [
        { text: 'السنة الثانية متوسط', role: 'small', motion: 'snap', at: 0, hold: 34, hugeY: 760, y: 200, align: 'right' },
        { kind: 'rule', y: 300, at: 36, from: 'right' },
        { text: 'anber school', role: 'small', at: 40, y: 200, align: 'left' },
        { text: 'اللغة', role: 'huge', motion: 'rise', at: 50, y: 320, max: 320, align: 'right' },
        { kind: 'rule', y: 600, at: 56, from: 'left' },
        { text: 'العربية', role: 'huge', motion: 'rise', at: 60, y: 610, max: 320, align: 'left' },
        { kind: 'rule', y: 900, at: 66, from: 'right' },
        { text: 'الدعم المدرسي', role: 'small', at: 70, y: 990, align: 'right' },
        { text: '2am · langue arabe', role: 'small', at: 72, y: 990, align: 'left' },
        { kind: 'rule', y: 1090, at: 76, from: 'left' },
      ],
    },
    // clip 1 — «أسلوب القسم» then «أركان القسم» (the board's two headings)
    {
      from: S2, duration: CLIP.c1, theme: 'inside', transitionIn: 'slideUp', drift: 6,
      els: [
        ...page('قواعد اللغة', 'أسلوب القسم', 262),
        { text: 'أركان القسم', role: 'huge', at: 276, y: TITLE_Y, max: TITLE, align: 'right' },
        card('clips/clip1.mp4', -1.2, 'right'),
      ],
    },
    // clip 2 — «التشبيه والاستعارة»
    {
      from: S3, duration: CLIP.c2, theme: 'inside', transitionIn: 'push', drift: 6,
      els: [...page('البلاغة', 'التشبيه والاستعارة'), card('clips/clip2.mp4', 1.2, 'left')],
    },
    // clip 3 — «الاسم الممدود»
    {
      from: S4, duration: CLIP.c3, theme: 'inside', transitionIn: 'push', drift: 6,
      els: [...page('قواعد اللغة', 'الاسم الممدود'), card('clips/clip3.mp4', -1, 'right')],
    },
    // clip 4 — «علامات النصب»
    {
      from: S5, duration: CLIP.c4, theme: 'inside', transitionIn: 'push', drift: 6,
      els: [...page('قواعد اللغة', 'علامات النصب'), card('clips/clip4.mp4', 1, 'left')],
    },
    // outro — back cover: registration, price, both centres, logo + slogan, hold
    {
      from: S6, duration: 200, theme: 'cover', transitionIn: 'diagonal',
      els: [
        { text: 'سجل الآن', role: 'huge', motion: 'rise', at: 14, y: 240, max: 330, align: 'center' },
        { text: 'الأماكن محدودة', role: 'small', size: 44, at: 16, y: 120, align: 'right' },
        { kind: 'rule', y: 220, at: 18, from: 'right' },
        { kind: 'rule', y: 550, at: 24, from: 'left' },
        { text: 'التسجيل حضوريًا أو عبر الهاتف', role: 'small', size: 44, at: 30, y: 648, align: 'center' },
        { text: '0792 19 94 29', role: 'small', at: 40, y: 716, align: 'left' },
        { text: '0772 07 80 41', role: 'small', at: 46, y: 716, align: 'right' },
        { text: '1200 دج شهريًا', role: 'small', size: 44, color: 'accent', at: 52, y: 120, align: 'left' },
        { text: 'مراكزنا: سيدي محمد بن علي · مديونة', role: 'small', size: 40, at: 60, y: 790, align: 'center' },
        { kind: 'rule', y: 860, at: 66, from: 'right' },
        { kind: 'image', src: 'anber-logo-gold.png', motion: 'rise', zoom: 1.08, dur: 30, at: 74, y: 885, height: 380, align: 'center' },
        { text: 'اصنع المجد لنفسك وتميز', role: 'huge', at: 108, y: 1300, max: 104, align: 'center' },
        // settles by ~132 → holds to 200
      ],
    },
  ],
  // soft sound effects only (clips are muted, no voice, no music)
  cues: [
    [34, 'swoosh_s', 0.3], [52, 'tap', 0.34],
    [S2, 'swoosh', 0.32], [S3, 'swoosh', 0.3], [S4, 'swoosh', 0.3], [S5, 'swoosh', 0.3], [S6, 'swoosh', 0.34],
    [S2 + 12, 'paper', 0.3], [S3 + 12, 'paper', 0.3], [S4 + 12, 'paper', 0.3], [S5 + 12, 'paper', 0.3],
    [S2 + 276, 'marker', 0.2],
    [S6 + 14, 'tap', 0.34], [S6 + 40, 'tick', 0.28], [S6 + 46, 'tick', 0.28], [S6 + 52, 'marker', 0.24],
    [S6 + 74, 'chime', 0.3], [S6 + 108, 'air', 0.2],
  ],
};
