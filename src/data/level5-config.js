export const D5_SUIT = 3;
export const D5_BOOKS = [
  { code: 'I', name: 'Chronique du Rhin', col: '#a8321f', trim: '#e0b04a', x: 32 },
  { code: 'II', name: 'Herbier d’Alsace', col: '#2c6b4f', trim: '#c9d89c', x: 96 },
  { code: '★ OR', name: 'Mulhouse en or', col: '#c48a1c', trim: '#fff1a8', x: 160, gold: true },
  { code: 'IV', name: 'Atlas des Vosges', col: '#3d5a96', trim: '#9fd3e6', x: 224 },
  { code: 'V', name: 'Codex du Bollwerk', col: '#6a3d7a', trim: '#d7c7e8', x: 288 }
];
export const D5_WAVES = [
  { title: 'Vague 1 · Spores d’ouverture', msg: 'Des moisissures descendent des combles : protégez les 5 ouvrages !', speed: 1.0, diveCd: 2.3, maxDivers: 1,
    rows: [['mold', 'mold', 'mold', 'mold', 'mold'], ['mold', 'mold', 'mold', 'mold', 'mold']] },
  { title: 'Vague 2 · Moisissures poudrées', msg: 'Les champignons violets lâchent des spores en vol !', speed: 1.12, diveCd: 1.85, maxDivers: 2,
    rows: [['puff', 'mold', 'puff', 'mold', 'puff'], ['mold', 'mold', 'mold', 'mold', 'mold', 'mold']] },
  { title: 'Vague 3 · Escadron fongique', msg: 'Attrapez les flacons bleus pour activer le Double-Jet !', speed: 1.24, diveCd: 1.55, maxDivers: 2, dropDouble: true,
    rows: [['amanita', 'puff', 'puff', 'amanita'], ['mold', 'puff', 'mold', 'puff', 'mold'], ['mold', 'mold', 'mold', 'mold', 'mold']] },
  { title: 'Vague 4 · Tempête de mycélium', msg: 'Les escadrons piquent à deux : utilisez le souffleur HEPA (S) !', speed: 1.36, diveCd: 1.25, maxDivers: 3,
    rows: [['amanita', 'puff', 'amanita', 'puff', 'amanita'], ['puff', 'mold', 'puff', 'mold', 'puff', 'mold'], ['mold', 'mold', 'mold', 'mold', 'mold']] },
  { title: 'Vague 5 · L’Amanite Impériale', msg: 'Vague finale : neutralisez la géante avant qu’elle n’atteigne les manuscrits !', speed: 1.44, diveCd: 1.1, maxDivers: 3, dropDouble: true,
    boss: true, rows: [['puff', 'amanita', 'puff', 'amanita', 'puff'], ['mold', 'mold', 'puff', 'mold', 'mold']] }
];
export const D5_TORCHES = [
  { x: 20, y: 66, ph: 0.2 },
  { x: 100, y: 58, ph: 1.9 },
  { x: 220, y: 58, ph: 3.4 },
  { x: 300, y: 66, ph: 5.1 }
];
export const D5_DRIPS = [
  { x: 42, y0: 19, spd: 3.1, ph: 0.0 },
  { x: 132, y0: 15, spd: 3.7, ph: 1.4 },
  { x: 192, y0: 16, spd: 3.4, ph: 2.3 },
  { x: 274, y0: 18, spd: 2.9, ph: 0.7 }
];
