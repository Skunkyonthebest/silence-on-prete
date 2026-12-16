import { H, W } from '../../data/level1-config.js';
import { K_LANES } from '../../data/level2-config.js';
import { P } from '../../data/palette.js';
import { S } from '../../engine/runtime.js';
import { shade } from '../../engine/utils.js';
import { R, T, lg, mdDither, web } from '../canvas.js';
import { drawBG2Furniture } from './bg-furniture.js';
import { drawBG2Room } from './bg-room.js';

export function drawBG2Floor(g) {
  // 10. Affiche encadrée « HEURE DU CONTE · 16 h 30 »
  R(g, 'rgba(40,18,10,.28)', 292, 28, 26, 36);
  R(g, '#2a1610', 290, 26, 26, 36); R(g, '#fff9ea', 291, 27, 24, 34); R(g, '#e6d6b0', 291, 59, 24, 2);
  R(g, '#d9523f', 292, 28, 22, 1);
  T(g, 'HEURE', 303, 32, 3.8, P.red, 'center', null, '700'); T(g, 'DU CONTE', 303, 36.4, 3.6, P.red, 'center', null, '700');
  R(g, '#224684', 295, 40, 16, 10); R(g, '#3d6fb6', 296, 40, 14, 9);
  R(g, '#fffdf6', 297, 41, 5, 7); R(g, '#fffdf6', 304, 41, 5, 7);
  R(g, '#d8cfb8', 298, 43, 3, 1); R(g, '#d8cfb8', 298, 45, 3, 1); R(g, '#d8cfb8', 305, 43, 3, 1); R(g, '#d8cfb8', 305, 45, 3, 1);
  R(g, '#e4b858', 302, 41, 2, 7);
  T(g, '16 h 30', 303, 55.5, 4, '#241610', 'center', null, '700');

  // 11. Deux lanternes globes chaleureuses suspendues au plafond (dégagées de la guirlande et du corbeau)
  for (const [lx, shadeC, shadeHi] of [[60, '#e86852', '#ffaa8e'], [303, '#4c94d4', '#94ccf8']]){
    g.save();
    const lg = g.createRadialGradient(lx * S, 13 * S, 2 * S, lx * S, 28 * S, 36 * S);
    lg.addColorStop(0, 'rgba(255,244,188,.28)');
    lg.addColorStop(.5, 'rgba(255,228,146,.12)');
    lg.addColorStop(1, 'rgba(255,220,130,0)');
    g.fillStyle = lg; g.fillRect((lx - 36) * S, 4 * S, 72 * S, 64 * S);
    g.restore();
    R(g, '#6a4018', lx, 4, 1, 4); R(g, '#f0c864', lx - 1, 7, 3, 1);
    R(g, shadeC, lx - 3, 8, 7, 5); R(g, shadeC, lx - 2, 7, 5, 7);
    R(g, shadeHi, lx - 2, 8, 2, 3);
    R(g, '#fff6cc', lx - 1, 9, 3, 3); R(g, '#ffffff', lx, 10, 1, 1);
    R(g, '#d8a642', lx - 1, 14, 3, 1);
  }

  // 12. Sol parquet + tapis « circuit » riche : bordure tissée dorée, herbe, 3 routes, mini-mare, maisonnettes & coussins
  R(g, '#b8864c', 0, 112, W, 48);
  R(g, '#8c5e2e', 0, 112, W, 2);
  for (let y = 114; y < H; y += 6) R(g, 'rgba(72,40,14,.18)', 0, y, W, 1);
  // Bordure dorée biseautée & surpiquée du tapis
  R(g, '#7c5216', 1, 113, W - 2, 47);
  R(g, '#e6b648', 2, 113, W - 4, 46);
  R(g, '#fff09c', 2, 113, W - 4, 1);
  R(g, '#b07c20', 2, 158, W - 4, 1);
  // Tapis simple tissé sauge & bordure dorée avec 3 bandes claires de circulation
  R(g, '#7cb266', 3, 114, W - 6, 44);
  mdDither(g, '#6ea45a', 3, 114, W - 6, 44, 4);
  R(g, '#94cc7c', 3, 114, W - 6, 2);
  for (const ly of K_LANES){
    R(g, 'rgba(246,238,210,.55)', 4, ly - 5, W - 8, 6);
    R(g, 'rgba(255,250,232,.40)', 4, ly - 5, W - 8, 1);
  }

  // Coin lecture de la bibliothécaire (2 poufs capitonnés)
  for (const [px, py, c1, c2, c3] of [[268, 118, '#e8b444', '#ffe082', '#a8781e'], [269, 147, '#c85878', '#f08ca8', '#86304a']]){
    R(g, 'rgba(26,48,22,.34)', px, py + 5, 12, 2);
    R(g, c3, px, py + 1, 12, 5);
    R(g, c1, px + 1, py, 10, 5);
    R(g, c2, px + 2, py, 7, 2);
    R(g, '#fff6dc', px + 5, py + 2, 2, 1);
  }
  web(g, 0, 5, 1, 12); web(g, W - 1, 5, -1, 14);
}
export function drawBG2(g) {
  drawBG2Room(g);
  drawBG2Furniture(g);
  drawBG2Floor(g);
}
