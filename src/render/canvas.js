import { H, W } from '../data/level1-config.js';
import { S } from '../engine/runtime.js';
import { $ } from '../engine/utils.js';
import { drawBG } from './level1/bg-props.js';
import { drawDesk } from './level1/desk.js';
import { drawBG2 } from './level2/bg-floor.js';
import { drawBG3 } from './level3/bg-cellar.js';
import { drawBG4 } from './level4/bg-meeting.js';
import { drawBG5 } from './level5/bg-crypt.js';
import { drawBG6 } from './level6/bg-commission.js';
import { rows } from './ui/hud-l1.js';

export const cv = $('cv'), ctx = cv.getContext('2d');
export const bgC = document.createElement('canvas'), dkC = document.createElement('canvas');
export const bg2C = document.createElement('canvas');
export const bg3C = document.createElement('canvas'), lightC = document.createElement('canvas');
lightC.width = W; lightC.height = H;
export const lg = lightC.getContext('2d');
export const bg4C = document.createElement('canvas');
export const bg5C = document.createElement('canvas');
export const bg6C = document.createElement('canvas');
export function R(g, c, x, y, w, h){ g.fillStyle = c; g.fillRect(Math.round(x) * S, Math.round(y) * S, Math.round(w) * S, Math.round(h) * S); }
export function R2(g, c, x, y, w, h){ const hS = S * .5; g.fillStyle = c; g.fillRect(Math.round(x * 2) * hS, Math.round(y * 2) * hS, Math.round(w * 2) * hS, Math.round(h * 2) * hS); }
export function T(g, txt, x, y, size, color, align = 'center', outline = null, weight = '500'){
  g.font = `${weight} ${size * S}px "Pixelify Sans", ui-monospace, monospace`;
  g.textAlign = align; g.textBaseline = 'middle';
  if (outline){ g.lineJoin = 'round'; g.lineWidth = S * 1.4; g.strokeStyle = outline; g.strokeText(txt, x * S, y * S); }
  g.fillStyle = color; g.fillText(txt, x * S, y * S);
}

/* ---------- Décor fixe ---------- */
export const KX = 232, KY = 33;                       // casiers de réservation
export function casierPos(code){
  if (typeof code !== 'string' || code.length < 2) return null;
  const c = 'ABCDE'.indexOf(code[0]), r = +code[1] - 1;
  if (c < 0 || Number.isNaN(r) || r < 0) return null;
  return { x: KX + 2 + c * 14 + 6, y: KY + 2 + r * 19 + 12 };
}
export function web(g, cx, cy, dir, size){
  const c = 'rgba(236,236,228,.5)';
  for (let a = 0; a <= 3; a++){ const ang = a / 3 * Math.PI / 2; for (let r = 1; r < size; r++) R(g, c, cx + dir * Math.round(Math.cos(ang) * r), cy + Math.round(Math.sin(ang) * r), 1, 1); }
  for (const rr of [5, 9, 13]) if (rr < size) for (let t = 0; t <= 12; t++){ const ang = t / 12 * Math.PI / 2, k = rr * (1 - .1 * Math.sin(ang * 2)); R(g, c, cx + dir * Math.round(Math.cos(ang) * k), cy + Math.round(Math.sin(ang) * k), 1, 1); }
}
export function drawPattern(g, rows, x, y, map){ rows.forEach((r, j) => { for (let i = 0; i < r.length; i++){ const c = map[r[i]]; if (c) R(g, c, x + i, y + j, 1, 1); } }); }
export function drawPattern2(g, rows, x, y, map){ rows.forEach((r, j) => { for (let i = 0; i < r.length; i++){ const c = map[r[i]]; if (c) R2(g, c, x + i * .5, y + j * .5, .5, .5); } }); }
export const IDOL = ['..ggg..', '.ggggg.', '.gegeg.', '.ggggg.', 'wdgdgdw', 'w.dgd.w', '..ggg..', '..g.g..', '.bbbbb.', '.bbbbb.'];

export function mdDither(g, c, x, y, w, h, step = 2){
  g.fillStyle = c;
  const x0 = Math.round(x), y0 = Math.round(y), x1 = x0 + Math.round(w), y1 = y0 + Math.round(h);
  for (let py = y0; py < y1; py++){
    for (let px = x0 + ((py & 1) ? 1 : 0); px < x1; px += step){
      g.fillRect(px * S, py * S, S, S);
    }
  }
}
export function drawLayers(){
  const g = bgC.getContext('2d'); g.clearRect(0, 0, bgC.width, bgC.height); drawBG(g);
  const d = dkC.getContext('2d'); d.clearRect(0, 0, dkC.width, dkC.height); drawDesk(d);
  const g2 = bg2C.getContext('2d'); g2.clearRect(0, 0, bg2C.width, bg2C.height); drawBG2(g2);
  const g3 = bg3C.getContext('2d'); g3.clearRect(0, 0, bg3C.width, bg3C.height); drawBG3(g3);
  const g4 = bg4C.getContext('2d'); g4.clearRect(0, 0, bg4C.width, bg4C.height); drawBG4(g4);
  const g5 = bg5C.getContext('2d'); g5.clearRect(0, 0, bg5C.width, bg5C.height); drawBG5(g5);
  const g6 = bg6C.getContext('2d'); g6.clearRect(0, 0, bg6C.width, bg6C.height); drawBG6(g6);
}
// Ajuste la taille de la scène pour que la scène ET les commandes tiennent dans la fenêtre, sans défiler.
