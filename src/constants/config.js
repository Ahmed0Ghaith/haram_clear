export const DEFAULT_CONFIG = {
  modestThreshold: 15,
  normalThreshold: 30,
  immodestThreshold: 50,
  blurModest: false,
  blurNormal: false,
  blurImmodest: true,
  blurImmodestWomen: true,
  blurImmodestMen: true,
  blurAmount: 25,
  minImageSize: 120,
  scanDelay: 100,
};

export const MODESTY_LEVELS = [
  { key: 'modestThreshold', label: 'Modest', desc: 'Face & hands only', color: 'green' },
  { key: 'normalThreshold', label: 'Normal', desc: 'Casual clothing', color: 'yellow' },
  { key: 'immodestThreshold', label: 'Immodest', desc: 'Revealing clothing', color: 'red' },
];

export const BLUR_OPTIONS = [
  { key: 'blurModest', label: 'Blur modest images', desc: 'Face and hands only' },
  { key: 'blurNormal', label: 'Blur normal images', desc: 'Casual clothing' },
  { key: 'blurImmodest', label: 'Blur immodest images', desc: 'Revealing clothing' },
];

export const SLIDER_CONFIGS = {
  modestThreshold: { min: 5, max: 80, step: 5 },
  normalThreshold: { min: 5, max: 80, step: 5 },
  immodestThreshold: { min: 5, max: 80, step: 5 },
  blurAmount: { min: 5, max: 50, step: 5 },
  minImageSize: { min: 50, max: 300, step: 10 },
  scanDelay: { min: 50, max: 500, step: 50 },
};