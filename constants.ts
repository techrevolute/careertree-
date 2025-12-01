import { RIASEC } from './types';

// New Pastel chart colors as per design spec
const mint = '#A8E6CF';
const lavender = '#D6A4E6';
const blush = '#FFB6B9';
const skyBlue = '#a7c7e7';
const yellow = '#fdfd96';
const grey = '#dcdcdc';


export const RIASEC_COLORS: { [key in RIASEC]: string } = {
  R: 'bg-[#A8E6CF]', // Mint
  I: 'bg-[#a7c7e7]', // Sky Blue
  A: 'bg-[#D6A4E6]', // Lavender
  S: 'bg-[#FFB6B9]', // Blush
  E: 'bg-[#fdfd96]', // Yellow
  C: 'bg-[#dcdcdc]', // Grey
};

export const RIASEC_TEXT_COLORS: { [key in RIASEC]: string } = {
    R: 'text-emerald-800', // Keeping darker text for readability
    I: 'text-sky-800',
    A: 'text-violet-800',
    S: 'text-rose-800',
    E: 'text-yellow-800',
    C: 'text-slate-800',
  };

export const RIASEC_CHART_COLORS: { [key in RIASEC]: string } = {
  R: mint,
  I: skyBlue,
  A: lavender,
  S: blush,
  E: yellow,
  C: grey,
};
