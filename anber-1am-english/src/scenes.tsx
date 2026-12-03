import React from 'react';
import { INK, STICKY, W } from './theme';
import { WriteOn } from './board/WriteOn';
import { Draw, paths } from './board/Stroke';
import { Bubble, Pop, Sticky } from './board/Pop';
import { Pinned } from './board/Pinned';
import { Eraser, ERASE_FRAMES } from './board/Eraser';
import { LogoPlate, Plate } from './board/Plate';

// card for a 9:16 clip: inner width `inner`, 12 px white border
const clipCard = (inner: number) => ({ w: inner + 24, h: Math.round((inner * 16) / 9) + 24 });

// ── scene lengths (frames @30): clips v1 190, v2 370, v3 169 ───────────────────────────────
export const SCENES = {
  intro: 120 + ERASE_FRAMES,
  revision: 200 + ERASE_FRAMES,
  present: 382 + ERASE_FRAMES,
  adverbs: 180 + ERASE_FRAMES,
  photos: 180 + ERASE_FRAMES,
  outro: 250,
};

// Intro: the school plate, the lesson, the level, «Hello!»
export const Intro: React.FC = () => (
  <>
    <Plate at={0} y={110} />
    <WriteOn text="حصة اللغة الإنجليزية" font="ar" size={104} color={INK.blue} at={22} dur={30} y={360} align="center"
      underline={{ color: INK.red, at: 52 }} />
    <WriteOn text="السنة الأولى متوسط" font="ar" size={86} color={INK.black} at={60} dur={24} y={570} align="center" />
    <Draw d={paths.star(230, 790, 46, 5)} color={INK.red} width={7} at={88} dur={12} />
    <Pop at={82} x={720} y={840} rot={-6}><Bubble text="Hello!" color={INK.blue} w={340} h={170} tail="left" /></Pop>
    <Pop at={94} x={360} y={1040} rot={5}><Bubble text="Let's learn!" color={INK.green} w={430} h={170} tail="right" size={78} /></Pop>
    <Draw d={paths.star(880, 1110, 32, 9)} color={INK.blue} width={6} at={100} dur={10} />
    <WriteOn text="Tuesday, December 1st" font="en" size={66} color={INK.grey} at={104} dur={16} y={1260} align="center" />
    <Eraser at={120} />
  </>
);

// Revision for Exam — clip 1 (board → pupils solving in their notebooks)
export const Revision: React.FC = () => {
  const c = clipCard(600);
  return (
    <>
      <WriteOn text="Revision for Exam" font="en" size={124} color={INK.red} at={0} dur={26} y={110} align="center"
        circle={{ word: 'Exam', color: INK.blue, at: 28 }} />
      <WriteOn text="مراجعة للاختبارات" font="ar" size={66} color={INK.blue} at={34} dur={20} y={268} align="center" />
      <Pinned at={8} video="clips/v1.mp4" x={(W - c.w) / 2} y={388} w={c.w} h={c.h} rot={-1.5} magnet={INK.red} />
      <Eraser at={200} />
    </>
  );
};

// Present Simple — clip 2 (the whole class at work), two worked examples from the board
export const Present: React.FC = () => {
  const c = clipCard(536);
  return (
    <>
      <WriteOn text="Present Simple" font="en" size={120} color={INK.blue} at={0} dur={24} y={84} align="center" box={{ color: INK.green, at: 26 }} />
      <WriteOn parts={[{ t: 'I ' }, { t: 'get up', color: INK.green }, { t: " at 7 o'clock." }]} font="en" size={72} color={INK.black}
        at={40} dur={30} y={258} align="center" tick={{ color: INK.green, at: 72 }} />
      <WriteOn parts={[{ t: 'She ' }, { t: "doesn't like", color: INK.green }, { t: ' fast food.' }]} font="en" size={72} color={INK.black}
        at={80} dur={34} y={352} align="center" tick={{ color: INK.green, at: 116 }} />
      <Pinned at={10} video="clips/v2.mp4" x={(W - c.w) / 2} y={498} w={c.w} h={c.h} rot={1.5} magnet={INK.blue} />
      <Eraser at={382} />
    </>
  );
};

// Frequency adverbs — clip 3 (ends on the pupil writing at the board)
export const Adverbs: React.FC = () => {
  const c = clipCard(516);
  return (
    <>
      <WriteOn text="Frequency adverbs" font="en" size={116} color={INK.red} at={0} dur={26} y={86} align="center" />
      <Draw d={paths.arrow(110, 330, 970, 330, 0, 4)} color={INK.black} width={7} at={24} dur={16} />
      <WriteOn text="100%" font="num" size={40} color={INK.grey} at={70} dur={8} x={80} y={262} nib={false} />
      <WriteOn text="0%" font="num" size={40} color={INK.grey} at={74} dur={6} x={930} y={262} nib={false} />
      <Pop at={40} x={200} y={420} rot={-4}><Sticky text="always" bg={STICKY.yellow} w={190} /></Pop>
      <Pop at={48} x={420} y={420} rot={3}><Sticky text="usually" bg={STICKY.pink} w={200} /></Pop>
      <Pop at={56} x={655} y={420} rot={-3}><Sticky text="sometimes" bg={STICKY.mint} w={240} /></Pop>
      <Pop at={64} x={885} y={420} rot={4}><Sticky text="never" bg={STICKY.sky} w={170} /></Pop>
      <Pinned at={8} video="clips/v3.mp4" x={(W - c.w) / 2} y={526} w={c.w} h={c.h} rot={-1.2} magnet={INK.green} />
      <Eraser at={180} />
    </>
  );
};

// Class photos — four real moments, pinned one by one
export const Photos: React.FC = () => {
  const cw = 430, ch = 573;
  return (
    <>
      <WriteOn text="مشاركة وتفاعل داخل القسم" font="ar" size={80} color={INK.blue} at={0} dur={28} y={96} align="center" underline={{ color: INK.red, at: 30 }} />
      <Pinned at={18} photo="photos/p4.jpg" pos="50% 38%" x={85} y={300} w={cw} h={ch} rot={-3} magnet={INK.red} />
      <Pinned at={32} photo="photos/p1.jpg" pos="58% 30%" x={565} y={322} w={cw} h={ch} rot={2.5} magnet={INK.blue} />
      <Pinned at={46} photo="photos/p3.jpg" pos="50% 42%" x={95} y={892} w={cw} h={ch} rot={2} magnet={INK.green} />
      <Pinned at={60} photo="photos/p2.jpg" pos="50% 40%" x={555} y={906} w={cw} h={ch} rot={-2.5} magnet={INK.red} />
      <Draw d={paths.arrow(470, 884, 640, 690, -60, 11)} color={INK.red} width={7} at={84} dur={14} />
      <Pop at={96} x={360} y={884} rot={-8}><Sticky text="Well done!" bg={STICKY.yellow} w={250} h={110} size={58} color={INK.red} /></Pop>
      <Eraser at={180} />
    </>
  );
};

// Outro — registration, price, both centres, the logo plate and the slogan
export const Outro: React.FC = () => (
  <>
    <WriteOn text="سجّل الآن!" font="ar" size={150} color={INK.red} at={0} dur={22} y={80} align="center" underline={{ color: INK.blue, at: 24, double: true }} />
    <WriteOn text="التسجيل حضوريًا أو عبر الهاتف" font="ar" size={62} color={INK.blue} at={30} dur={26} y={330} align="center" />
    <WriteOn text="0792 19 94 29" font="num" size={78} color={INK.black} at={56} dur={18} y={430} align="center" />
    <WriteOn text="0772 07 80 41" font="num" size={78} color={INK.black} at={70} dur={18} y={530} align="center" />
    <WriteOn text="1200 دج شهريًا" font="ar" size={80} color={INK.green} at={86} dur={20} y={650} align="center" circle={{ color: INK.red, at: 106 }} />
    <WriteOn text="مراكزنا: سيدي محمد بن علي · مديونة" font="ar" size={54} color={INK.black} at={120} dur={24} y={810} align="center" />
    <LogoPlate at={146} y={930} w={720} h={500} sloganAt={176} />
  </>
);
