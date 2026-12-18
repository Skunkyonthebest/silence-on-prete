export const D5_SUIT = 3;
export const D5_BOOK_HP = 3;
export const D5_BOOK_Y = 248;
export const D5_PLAYER_Y = 304;
export const D5_BOOKS = [
  { code: 'I', name: 'Chronique du Rhin', col: '#a8321f', trim: '#e0b04a', x: 57 },
  { code: 'II', name: 'Herbier d’Alsace', col: '#2c6b4f', trim: '#c9d89c', x: 156 },
  { code: '★ OR', name: 'Mulhouse en or', col: '#c48a1c', trim: '#fff1a8', x: 256, gold: true },
  { code: 'IV', name: 'Atlas des Vosges', col: '#3d5a96', trim: '#9fd3e6', x: 356 },
  { code: 'V', name: 'Codex du Bollwerk', col: '#6a3d7a', trim: '#d7c7e8', x: 455 }
];
export const D5_BONUS_KINDS = ['double', 'laser', 'bomb'];
export const D5_WEAPONS = {
  single: { label: 'Spray simple', cd: .21, col: '#58c8a2' },
  double: { label: 'Double tir', cd: .17, col: '#2ea67a' },
  laser: { label: 'Laser (colonne)', cd: .45, col: '#d82b78', hw: 13, bossDmg: 2 },
  bomb: { label: 'Bombe (zone)', cd: .38, col: '#d97316', radius: 66, bossDmg: 3 }
};
export const D5_DROP = { maxPerWave: 3, guaranteedKill: 2, chance: .22, sameBonusPts: 100 };
export const D5_WAVES = [
  { title: 'Vague 1 · Mérule des combles', msg: 'La mérule pleureuse descend des poutres : protégez les 5 ouvrages !', speed: 1.0, diveCd: 2.3, maxDivers: 1,
    rows: [['merule', 'merule', 'merule', 'merule', 'merule'], ['merule', 'merule', 'merule', 'merule', 'merule']] },
  { title: 'Vague 2 · Psilocybes violets', msg: 'Les psilocybes lâchent des spores luminescentes en vol !', speed: 1.1, diveCd: 1.9, maxDivers: 2,
    rows: [['psilocybe', 'merule', 'psilocybe', 'merule', 'psilocybe'], ['merule', 'merule', 'merule', 'merule', 'merule', 'merule']] },
  { title: 'Vague 3 · Amanites tue-mouches', msg: 'Attrapez les capsules bonus (Double tir, Laser, Bombe) : votre arme reste active !', speed: 1.2, diveCd: 1.6, maxDivers: 2,
    rows: [['amanita', 'psilocybe', 'psilocybe', 'amanita'], ['merule', 'psilocybe', 'merule', 'psilocybe', 'merule'], ['merule', 'merule', 'merule', 'merule', 'merule']] },
  { title: 'Vague 4 · Champignons mexicains', msg: 'Les mexicains piquent en zigzag : ajustez vos tirs entre les ouvrages !', speed: 1.3, diveCd: 1.35, maxDivers: 3,
    rows: [['mexican', 'amanita', 'mexican', 'amanita', 'mexican'], ['psilocybe', 'merule', 'psilocybe', 'merule', 'psilocybe', 'merule'], ['merule', 'merule', 'merule', 'merule', 'merule']] },
  { title: 'Vague 5 · Spores LSD', msg: 'Alerte psychédélique ! Les murs vibrent sous l’effet des spores LSD !', speed: 1.38, diveCd: 1.2, maxDivers: 3, psyche: true,
    rows: [['lsd', 'mexican', 'lsd', 'mexican', 'lsd'], ['amanita', 'psilocybe', 'lsd', 'psilocybe', 'amanita'], ['merule', 'psilocybe', 'merule', 'psilocybe', 'merule']] },
  { title: 'Vague 6 · Le Grand Mycelium', msg: 'Boss final : neutralisez le Grand Mycelium avant qu’il n’atteigne les manuscrits !', speed: 1.44, diveCd: 1.1, maxDivers: 3,
    boss: true, rows: [['lsd', 'amanita', 'mexican', 'amanita', 'lsd'], ['psilocybe', 'merule', 'psilocybe', 'merule', 'psilocybe']] }
];
export const D5_TORCHES = [
  { x: 10, y: 66, ph: 0.2 },
  { x: 106, y: 60, ph: 1.1 },
  { x: 204, y: 58, ph: 1.9 },
  { x: 308, y: 58, ph: 3.4 },
  { x: 406, y: 60, ph: 4.3 },
  { x: 502, y: 66, ph: 5.1 }
];
export const D5_DRIPS = [
  { x: 58, y0: 19, spd: 3.1, ph: 0.0 },
  { x: 162, y0: 16, spd: 3.5, ph: 0.9 },
  { x: 256, y0: 15, spd: 3.7, ph: 1.8 },
  { x: 350, y0: 16, spd: 3.3, ph: 2.5 },
  { x: 454, y0: 19, spd: 2.9, ph: 0.6 }
];
