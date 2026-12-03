import { continueRender, delayRender } from 'remotion';
import '@fontsource/baloo-bhaijaan-2/700.css';
import '@fontsource/baloo-bhaijaan-2/800.css';
import '@fontsource/caveat/700.css';
import '@fontsource/baloo-2/800.css';
import '@fontsource/cinzel/700.css';

const handle = delayRender('fonts');
Promise.all([
  document.fonts.load('800 100px "Baloo Bhaijaan 2"', 'حصة اللغة'),
  document.fonts.load('800 100px "Baloo Bhaijaan 2"', 'abc 123'),
  document.fonts.load('700 100px "Caveat"', 'Hello'),
  document.fonts.load('800 100px "Baloo 2"', '0792'),
  document.fonts.load('700 100px "Cinzel"', 'ANBER'),
])
  .then(() => document.fonts.ready)
  .then(() => continueRender(handle))
  .catch(() => continueRender(handle));
