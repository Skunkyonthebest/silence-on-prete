// Tileset 2× HD (16×16 sous-pixels par case) du 8e sous-sol (Niveau 3)
import { W } from '../../data/level1-config.js';
import { MAP3, Q_COLS, Q_ROWS } from '../../data/level3-config.js';
import { P } from '../../data/palette.js';
import { q3tile, wallish } from '../../engine/collisions-l3.js';
import { Q_DIST, Q_HOLES, Q_PUDDLES, setQPuddles } from '../../engine/runtime.js';
import { mulberry32, shade } from '../../engine/utils.js';
import { R2, web } from '../canvas.js';

export function drawBG3(g){
  const r = mulberry32(1869), rp = a => a[Math.floor(r() * a.length)];
  const spines = ['#84502e', '#6c3828', '#46683c', '#927a50', '#38546e', '#7e3638', '#9c865a', '#56483e', '#623c70'];
  setQPuddles([]);
  for (let y = 0; y < Q_ROWS; y++) for (let x = 0; x < Q_COLS; x++){
    const c = MAP3[y][x], px = x * 8, py = y * 8;
    if (!wallish(c)){
      if ('oSK'.includes(c)){
        // Tapis persan 16×16 du bureau du conservateur
        R2(g, '#4a2026', px, py, 8, 8);
        R2(g, (x + y) % 2 ? '#5e2c32' : '#4e242a', px + 0.5, py + 0.5, 7, 7);
        R2(g, '#76383e', px + 2, py + 2, 4, 4);
        R2(g, (x + y) % 2 ? '#985c42' : '#3a181e', px + 3, py + 3, 2, 2);
        if ((x + y) % 2) R2(g, '#dfb252', px + 3.5, py + 3.5, 1, 1);
        if (!'oSKC'.includes(q3tile(x, y - 1))){ R2(g, '#cfa042', px, py, 8, 1); R2(g, '#ffe694', px, py, 8, 0.5); }
        if (!'oSKC'.includes(q3tile(x, y + 1))){ R2(g, '#8a642c', px, py + 7, 8, 1); R2(g, '#cfa042', px, py + 6.5, 8, 0.5); }
        if (!'oSKC'.includes(q3tile(x - 1, y))){ R2(g, '#cfa042', px, py, 1, 8); R2(g, '#ffe694', px, py, 0.5, 8); }
        if (!'oSKC'.includes(q3tile(x + 1, y))){ R2(g, '#8a642c', px + 7, py, 1, 8); }
      } else if (c === 'h'){
        // Dalles runiques 16×16 de la crypte
        R2(g, '#14221c', px, py, 8, 8);
        R2(g, '#21362c', px + 0.5, py + 0.5, 7, 7);
        R2(g, '#365846', px + 0.5, py + 0.5, 6.5, 0.5); R2(g, '#2b483a', px + 0.5, py + 1, 0.5, 6);
        R2(g, '#0e1814', px, py + 7.5, 8, 0.5); R2(g, '#0e1814', px + 7.5, py, 0.5, 8);
        R2(g, 'rgba(126,250,186,.28)', px + 2, py + 3.5, 4, 0.5);
        R2(g, 'rgba(126,250,186,.22)', px + 3.5 + (x % 2) * .5, py + 2, 0.5, 3.5);
        R2(g, 'rgba(200,255,224,.20)', px + 2, py + 2, 1, 0.5);
      } else {
        // Dalles de pierre 16×16 biseautées + fissures + mousse
        const base = rp(['#444e46', '#3f4941', '#4a544c', '#424c44']);
        R2(g, base, px, py, 8, 8);
        R2(g, shade(base, .18), px, py, 7.5, 0.5); R2(g, shade(base, .12), px, py + 0.5, 0.5, 7);
        R2(g, shade(base, -.20), px, py + 7, 7.5, 0.5);
        R2(g, '#1c221d', px, py + 7.5, 8, 0.5); R2(g, '#1c221d', px + 7.5, py, 0.5, 8);
        if (r() < .28){
          const cx = px + 1 + Math.floor(r() * 4), cy = py + 1.5 + Math.floor(r() * 4);
          R2(g, '#252c26', cx, cy, 1, 0.5); R2(g, '#252c26', cx + 0.5, cy + 0.5, 1.5, 0.5); R2(g, '#252c26', cx + 1.5, cy + 1, 1, 0.5);
        }
        if (r() < .18){ R2(g, 'rgba(64,114,68,.32)', px + 1 + Math.floor(r() * 5), py + 1 + Math.floor(r() * 5), 2, 1); }
        if (r() < .18){ R2(g, 'rgba(202,232,238,.16)', px + 2 + Math.floor(r() * 4), py + 2 + Math.floor(r() * 3), 1.5, 0.5); }
      }
      if (wallish(q3tile(x, y - 1))){
        R2(g, 'rgba(6,10,14,.56)', px, py, 8, 1); R2(g, 'rgba(6,10,14,.28)', px, py + 1, 8, 1); R2(g, 'rgba(6,10,14,.10)', px, py + 2, 8, 0.5);
      }
      if (wallish(q3tile(x - 1, y))){ R2(g, 'rgba(6,10,14,.32)', px, py, 1, 8); R2(g, 'rgba(6,10,14,.12)', px + 1, py, 0.5, 8); }
      continue;
    }
    const front = !wallish(q3tile(x, y + 1)), border = x === 0 || y === 0 || x === Q_COLS - 1 || y === Q_ROWS - 1;
    if (c === '#' && border){
      // Murs en pierre taillée 16×16 (assises biseautées + joints)
      R2(g, '#181d18', px, py, 8, 8);
      for (let row = 0; row < 2; row++){
        const ox = ((y + row) % 2) * 4, sy = py + 0.5 + row * 3.5;
        R2(g, '#2a3229', px + ox, sy, 3.5, 3); R2(g, '#3e483c', px + ox, sy, 3.5, 0.5);
        R2(g, '#252c24', px + ((ox + 4) % 8), sy, 3.5, 3); R2(g, '#353e33', px + ((ox + 4) % 8), sy, 3.5, 0.5);
      }
      if (front){
        R2(g, '#2a3229', px, py + 3, 8, 5);
        R2(g, '#3e483c', px + (x % 2) * 4, py + 3, 4, 2); R2(g, '#546251', px + (x % 2) * 4, py + 3, 4, 0.5);
        R2(g, '#1c221b', px, py + 5, 8, 0.5); R2(g, '#121611', px, py + 7.5, 8, 0.5);
        if (r() < .26){ R2(g, '#2e5434', px + 1 + Math.floor(r() * 5), py + 3, 2, 2); R2(g, '#4a7c4e', px + 1.5 + Math.floor(r() * 4), py + 3, 1, 1); }
      }
      continue;
    }
    if (c === 'C'){
      // Bureau acajou 16×16 du conservateur
      R2(g, '#2c170c', px, py, 8, 8); R2(g, '#744c2b', px, py + 0.5, 8, 3.5); R2(g, '#9a6a40', px, py + 0.5, 8, 1);
      R2(g, '#3a2012', px, py + 4, 8, 0.5); R2(g, '#5a361e', px + 0.5, py + 4.5, 7, 3); R2(g, '#dfb250', px + 3, py + 5.5, 2, 1);
      if (x === 2){
        R2(g, '#184428', px, py, 2.5, 2.5); R2(g, '#2d8a50', px + 0.5, py + 0.5, 1.5, 1.5); R2(g, '#7ce89e', px + 0.5, py + 0.5, 1.5, 0.5);
        R2(g, '#cfa042', px + 1, py + 2.5, 0.5, 1);
        R2(g, '#efe6ce', px + 3, py + 1, 3, 2.5); R2(g, '#dfd4b6', px + 4, py + 0.5, 3, 2); R2(g, '#c82820', px + 5.5, py + 2, 1, 1);
      }
      if (x === 3){
        R2(g, '#4e2c14', px + 1, py + 0.5, 6, 3); R2(g, '#f0d89e', px + 1.5, py + 1, 5, 2); R2(g, '#7a5228', px + 3.8, py + 1, 0.5, 2);
        R2(g, 'rgba(90,70,50,.5)', px + 2, py + 1.5, 1.5, 0.5); R2(g, 'rgba(90,70,50,.5)', px + 4.5, py + 2, 1.5, 0.5);
      }
      if (x === 4){
        R2(g, '#4e2048', px + 1, py + 1, 4, 2.5); R2(g, '#f0c456', px + 2, py + 1, 1, 2.5);
        R2(g, '#181828', px + 6, py + 2, 1, 1.5); R2(g, '#f8f3e6', px + 6, py - 1, 0.8, 3); R2(g, '#e0d6c0', px + 6.5, py - 1, 1, 1);
      }
      continue;
    }
    if (c === 'c'){
      // Malles anciennes 16×16 cerclées de laiton
      R2(g, '#26180c', px, py + 0.5, 8, 7.5); R2(g, '#6c4e2c', px + 0.5, py + 1, 7, 6.5);
      R2(g, '#8e6a40', px + 0.5, py + 1, 7, 1); R2(g, '#4a341c', px + 0.5, py + 4, 7, 0.5);
      R2(g, '#362414', px + 1.5, py + 1.5, 1, 5.5); R2(g, '#362414', px + 5.5, py + 1.5, 1, 5.5);
      R2(g, '#dfb048', px + 1.5, py + 1, 1, 1); R2(g, '#dfb048', px + 5.5, py + 1, 1, 1);
      R2(g, '#f2ca66', px + 3, py + 3, 2, 2); R2(g, '#2a1d10', px + 3.5, py + 4, 1, 1);
      if (r() < .6){ R2(g, '#8c6a42', px, py, 5.5, 1); R2(g, '#4b306e', px + 2, py + 2, 3, 2); R2(g, '#f0c85e', px + 3, py + 2, 1, 2); }
      continue;
    }
    const dmg = c === 'g', leftW = wallish(q3tile(x - 1, y)), rightW = wallish(q3tile(x + 1, y));
    R2(g, dmg ? '#22322b' : '#362216', px, py, 8, 8);
    R2(g, dmg ? '#4e7260' : '#78563a', px, py, 8, 1); R2(g, dmg ? '#70a088' : '#9c7450', px, py, 8, 0.5);
    R2(g, dmg ? '#1a2822' : '#24160e', px, py + 2, 8, 0.5);
    if (!leftW) R2(g, dmg ? '#4e725e' : '#64462e', px, py, 0.8, 8);
    if (!rightW) R2(g, dmg ? '#18221e' : '#1e120a', px + 7.2, py, 0.8, 8);
    if (dmg){
      R2(g, '#0e1814', px + 2, py, 4, 2.5);
      R2(g, '#527864', px + 1, py + 1, 1, 1.5); R2(g, '#527864', px + 6, py + 1, 1, 1.5);
      R2(g, '#70f2b0', px + 3, py + 1, 2, 0.8); R2(g, 'rgba(116,255,184,.45)', px + 2, py + 1.8, 4, 0.8);
    }
    if (front){
      R2(g, dmg ? '#0e1814' : '#140c08', px, py + 2.5, 8, 4.5);
      let bx = px + (leftW ? 0 : 0.8), endX = px + (rightW ? 8 : 7.2);
      while (bx < endX){
        const w = 1 + (r() < .55 ? 0.5 : 1);
        if (dmg && (bx >= px + 2 && bx <= px + 5 || r() < .52)){ bx += w; continue; }
        const h = 3 + Math.floor(r() * 3) * .5, bw = Math.min(w, endX - bx), col = rp(spines);
        R2(g, col, bx, py + 7 - h, bw, h);
        R2(g, shade(col, .24), bx, py + 7 - h, 0.5, h);
        if (bw >= 1.5) R2(g, shade(col, -.28), bx + bw - 0.5, py + 7 - h, 0.5, h);
        if (r() < .4) R2(g, '#e8c468', bx, py + 7.8 - h, Math.max(0.5, bw - 0.5), 0.5);
        bx += w;
      }
      R2(g, dmg ? '#426052' : '#78563c', px, py + 7, 8, 1); R2(g, dmg ? '#5c8270' : '#9c7452', px, py + 7, 8, 0.5);
      if (!dmg && (x * 7 + y * 3) % 11 === 0) R2(g, '#e4b84c', px + 3, py + 7, 2, 0.8);
      if (dmg){
        R2(g, '#0e1814', px + 3, py + 2.5, 2, 5.5);
        R2(g, 'rgba(116,255,186,.56)', px + 3, py + 3.5, 2, 2.5);
        R2(g, 'rgba(220,255,238,.60)', px + 2, py + 3, 1, 0.8);
      }
    } else R2(g, dmg ? '#1c2b24' : '#261910', px, py + 4, 8, 0.8);
    if (dmg) R2(g, 'rgba(116,255,186,.16)', px, py, 8, 8);
  }
  for (const h of Q_HOLES){
    const px = h.x * 8, py = h.y * 8, k = '#080808', rim = '#4c4438';
    if (wallish(q3tile(h.x, h.y - 1))){ R2(g, rim, px + 1.5, py - 3, 5, 3); R2(g, k, px + 2, py - 2, 4, 2); R2(g, k, px + 3, py - 2.5, 2, 1); }
    else if (wallish(q3tile(h.x - 1, h.y))){ R2(g, rim, px - 2, py + 1.5, 2, 5); R2(g, k, px - 2, py + 2, 2, 4); }
    else if (wallish(q3tile(h.x + 1, h.y))){ R2(g, rim, px + 8, py + 1.5, 2, 5); R2(g, k, px + 8, py + 2, 2, 4); }
    else { R2(g, rim, px + 1.5, py + 8, 5, 2); R2(g, k, px + 2, py + 8, 4, 2); }
  }
  for (let x = 1; x < Q_COLS - 1; x++){
    const cy = 7 - (x % 3 === 0 ? 0.5 : 0);
    R2(g, '#14130e', x * 8, cy, 8, 0.8);
    if (x % 3 === 0) R2(g, '#524e40', x * 8 + 3, cy - 0.8, 1.5, 1.8);
  }
  for (const x of [6, 14, 26, 34]){
    const px = x * 8;
    R2(g, '#1a120a', px + 0.5, 0.5, 7, 7); R2(g, '#b08638', px + 1, 1, 6, 6); R2(g, '#ecd078', px + 1, 1, 6, 0.8);
    R2(g, '#1a1816', px + 2, 2, 4, 4); R2(g, '#b4a084', px + 2.5, 2.8, 3, 2); R2(g, '#2b2520', px + 2.5, 2, 3, 1);
    R2(g, '#dcd6c6', px + 2, 4.8, 4, 1.2);
  }
  { const px = 20 * 8; R2(g, '#b08638', px + 1, 1, 6, 6); R2(g, '#f0d47a', px + 1.5, 1, 5, 0.8); R2(g, '#f4ecda', px + 2, 2, 4, 4); R2(g, P.ink, px + 3.8, 2.2, 0.6, 1.8); R2(g, P.ink, px + 3, 3.8, 1, 1.8); R2(g, '#b83224', px + 3.8, 3.8, 0.8, 0.8); }
  { const px = 8, py = 13 * 8; R2(g, '#4e331e', px + 1, py + 1, 6, 6); R2(g, '#f2ead4', px + 1.5, py + 2, 5, 4.5); R2(g, '#b83224', px + 1.5, py + 2, 5, 1); R2(g, '#7c7262', px + 2, py + 3.8, 4, 0.6); R2(g, '#7c7262', px + 2, py + 5, 3, 0.6); }
  const floors = [];
  for (let y = 1; y < Q_ROWS - 1; y++) for (let x = 1; x < Q_COLS - 1; x++) if (MAP3[y][x] === '.' && Q_DIST[y][x] >= 4) floors.push([x, y]);
  const take = () => floors.splice(Math.floor(r() * floors.length), 1)[0];
  for (let i = 0; i < 7; i++){ const [x, y] = take(), px = x * 8, py = y * 8, c1 = rp(spines), c2 = rp(spines); R2(g, 'rgba(0,0,0,.28)', px + 1, py + 6, 5, 1); R2(g, c1, px + 1, py + 3, 4, 3); R2(g, '#ebe2ca', px + 1.8, py + 4, 3, 0.8); R2(g, c2, px + 5, py + 1, 2, 4); R2(g, '#dfb85c', px + 5, py + 2, 1.2, 0.8); }
  for (let i = 0; i < 6; i++){ const [x, y] = take(), px = x * 8, py = y * 8; R2(g, '#b6ae96', px + 1, py + 2, 2, 1); R2(g, '#ece4ce', px + 1, py + 2, 1.2, 0.6); R2(g, '#b6ae96', px + 4, py + 5, 2, 1); }
  for (let i = 0; i < 4; i++){
    const [x, y] = take(), px = x * 8, py = y * 8;
    Q_PUDDLES.push({ x: px + 4, y: py + 4, ph: i * 1.7 });
    R2(g, '#1c2a30', px + 1, py + 3, 6, 3); R2(g, '#283d46', px + 2, py + 2, 4, 5);
    R2(g, '#3e5e6c', px + 2, py + 3, 4, 2); R2(g, '#88b6c6', px + 2.2, py + 3, 2, 0.8);
  }
  { const [x, y] = take(), px = x * 8, py = y * 8; R2(g, 'rgba(0,0,0,.3)', px + 1, py + 6, 6, 1); R2(g, '#6c462a', px + 1, py + 3, 5, 2); R2(g, '#4e311c', px + 1, py + 1, 1, 2); R2(g, '#4e311c', px + 5, py + 1, 1, 2); R2(g, '#825636', px + 6, py + 2, 1, 5); }
  { const [x, y] = take(), px = x * 8, py = y * 8; R2(g, 'rgba(0,0,0,.32)', px + 1, py + 6, 6, 1); R2(g, '#5a6874', px, py + 2, 8, 4); R2(g, '#a4b4c0', px, py + 2, 8, 0.8); R2(g, '#7a2c2c', px + 1, py + 3, 2, 2); R2(g, '#3a546e', px + 4, py + 3, 2, 2); R2(g, '#e4be62', px + 1, py + 3, 1, 0.8); R2(g, P.ink, px + 1, py + 6, 1, 1); R2(g, P.ink, px + 6, py + 6, 1, 1); }
  web(g, 8, 8, 1, 7); web(g, W - 9, 8, -1, 7); web(g, 8, 80, 1, 6); web(g, W - 9, 112, -1, 6); web(g, 136, 136, 1, 5); web(g, 144, 64, 1, 5);
}
