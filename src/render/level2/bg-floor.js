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
  // Pelouse émeraude 3 tons tramée
  R(g, '#7cb266', 3, 114, W - 6, 44);
  mdDither(g, '#6ea45a', 3, 114, W - 6, 44, 4);
  R(g, '#94cc7c', 3, 114, W - 6, 2);
  // Trois routes asphaltées 4 tons avec bordures, pointillés et passages piétons
  for (const ly of K_LANES){
    R(g, '#ccc8b8', 3, ly - 7, W - 6, 1);
    R(g, '#666c78', 3, ly - 6, W - 6, 8);
    R(g, '#7c8290', 3, ly - 6, W - 6, 2);
    mdDither(g, '#565c68', 3, ly - 4, W - 6, 5, 3);
    R(g, '#464b56', 3, ly + 1, W - 6, 1);
    R(g, '#a4a296', 3, ly + 2, W - 6, 1);
    for (let x = 8; x < 244; x += 10){
      R(g, 'rgba(30,34,42,.35)', x, ly - 2, 5, 1);
      R(g, '#fff9de', x, ly - 3, 5, 1);
    }
    for (let y = ly - 6; y < ly + 2; y += 2){
      R(g, 'rgba(30,34,42,.25)', 248, y + 1, 9, 1);
      R(g, '#fffaf0', 248, y, 9, 1);
    }
  }
  // Mini-mare bleue & petites maisons illustrées sur les bandes d'herbe du tapis circuit
  R(g, '#528246', 129, 123, 15, 5); R(g, '#4a98cc', 130, 124, 13, 3); R(g, '#7ec6f2', 131, 124, 9, 2); R(g, '#ffffff', 133, 124, 2, 1);
  for (const [mx, my, roof] of [[14, 124, '#d9523f'], [216, 124, '#3d6fb6'], [104, 140, '#e09a3a']]){
    R(g, 'rgba(26,48,22,.3)', mx, my + 4, 8, 1);
    R(g, '#f4ebd4', mx + 1, my + 1, 6, 3); R(g, '#d6c8a8', mx + 5, my + 1, 2, 3);
    R(g, roof, mx, my, 8, 2); R(g, shade(roof, .26), mx + 1, my, 4, 1);
    R(g, '#5a361a', mx + 3, my + 2, 2, 2);
  }
  // Arbres & buissons miniatures sur le tapis
  for (const [x, y] of [[36, 124], [112, 125], [196, 124], [70, 140], [156, 141], [226, 140]]){
    R(g, 'rgba(26,48,22,.32)', x, y + 3, 6, 2);
    R(g, '#6e4624', x + 2, y + 2, 2, 2);
    R(g, '#2e6a3a', x, y, 6, 3);
    R(g, '#4ea058', x, y - 1, 5, 3);
    R(g, '#88da7c', x + 1, y - 1, 3, 1);
  }
  for (const [fx, fy, fc] of [[28, 125, '#ffe27a'], [92, 126, '#ff90b0'], [150, 125, '#fff8dc'], [50, 141, '#ffe27a'], [188, 140, '#ff90b0'], [208, 142, '#fff8dc']]){
    R(g, fc, fx, fy, 1, 1); R(g, '#ffffff', fx + 1, fy, 1, 1);
  }

  // Coin lecture de la bibliothécaire (tapis doux surpiqué + 2 coussins/poufs colorés)
  R(g, '#4c7a40', 263, 114, 54, 44);
  R(g, '#6ca05a', 264, 115, 52, 42);
  mdDither(g, '#5e904e', 264, 115, 52, 42, 4);
  R(g, 'rgba(250,238,196,.42)', 265, 116, 50, 1);
  R(g, 'rgba(250,238,196,.42)', 265, 155, 50, 1);
  R(g, 'rgba(250,238,196,.42)', 265, 116, 1, 40);
  // Poufs de lecture capitonnés (moutarde en haut, framboise en bas)
  for (const [px, py, c1, c2, c3] of [[268, 118, '#e8b444', '#ffe082', '#a8781e'], [269, 147, '#c85878', '#f08ca8', '#86304a']]){
    R(g, 'rgba(26,48,22,.34)', px, py + 5, 12, 2);
    R(g, c3, px, py + 1, 12, 5);
    R(g, c1, px + 1, py, 10, 5);
    R(g, c2, px + 2, py, 7, 2);
    R(g, '#fff6dc', px + 5, py + 2, 2, 1); // bouton central
  }
  web(g, 0, 5, 1, 12); web(g, W - 1, 5, -1, 14);
}
export function drawBG2(g) {
  drawBG2Room(g);
  drawBG2Furniture(g);
  drawBG2Floor(g);
}
