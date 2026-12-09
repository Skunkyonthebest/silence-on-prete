import { W } from '../../data/level1-config.js';
import { P } from '../../data/palette.js';
import { S } from '../../engine/runtime.js';
import { mulberry32, shade } from '../../engine/utils.js';
import { KX, KY, R, T, drawPattern, mdDither, web } from '../canvas.js';
import { drawBG1Room } from './bg-room.js';
import { drawBG1Shelves } from './bg-shelves.js';
import { drawBG1Walls } from './bg-walls.js';

export function drawBG1Props(g, r, rp) {
  // 12. Horloge murale ancienne (boîtier acajou + lunette dorée + index + culot sculpté)
  R(g, 'rgba(8,14,14,.32)', 170, 5, 15, 15);
  for (let dy = -8; dy <= 8; dy++){ const w = Math.floor(Math.sqrt(64.5 - dy * dy)); R(g, '#261108', 176 - w, 11 + dy, w * 2 + 1, 1); }
  for (let dy = -7; dy <= 7; dy++){ const w = Math.floor(Math.sqrt(49.5 - dy * dy)); R(g, dy < -1 ? '#ecc258' : '#b47e20', 176 - w, 11 + dy, w * 2 + 1, 1); }
  for (let dy = -6; dy <= 6; dy++){ const w = Math.floor(Math.sqrt(36.5 - dy * dy)); R(g, '#fcf5e0', 176 - w, 11 + dy, w * 2 + 1, 1); }
  R(g, 'rgba(120,90,50,.22)', 171, 6, 10, 2);
  R(g, '#231610', 176, 6, 1, 1); R(g, '#231610', 176, 16, 1, 1); R(g, '#231610', 171, 11, 1, 1); R(g, '#231610', 181, 11, 1, 1);
  R(g, '#8a6a42', 173, 7, 1, 1); R(g, '#8a6a42', 179, 7, 1, 1); R(g, '#8a6a42', 173, 15, 1, 1); R(g, '#8a6a42', 179, 15, 1, 1);
  // Petit fleuron laiton au sommet de l'horloge
  R(g, '#f4d270', 175, 2, 3, 1); R(g, '#a87420', 176, 1, 1, 1);

  // 13. Enseigne suspendue « ACCUEIL » en émail vert & laiton biseauté
  R(g, '#140d12', 220, 0, 1, 6); R(g, '#140d12', 266, 0, 1, 6);
  R(g, '#9aa6b8', 220, 2, 1, 1); R(g, '#9aa6b8', 266, 2, 1, 1);
  R(g, '#f0c864', 219, 4, 3, 1); R(g, '#f0c864', 265, 4, 3, 1); // anneaux de suspension
  R(g, 'rgba(8,14,14,.44)', 211, 8, 67, 14);
  R(g, '#200e07', 209, 5, 68, 15);
  R(g, '#c8922c', 210, 6, 66, 13);
  R(g, '#f8dc82', 210, 6, 66, 1); R(g, '#8e5e14', 210, 18, 66, 1);
  R(g, '#183f30', 211, 7, 64, 11);
  R(g, '#27614a', 211, 7, 64, 5);
  mdDither(g, '#1f503d', 211, 11, 64, 3);
  R(g, 'rgba(255,250,220,.14)', 212, 7, 62, 1);
  for (const [rx, ry] of [[212, 8], [273, 8], [212, 16], [273, 16]]) R(g, '#fff0a6', rx, ry, 1, 1);
  T(g, 'ACCUEIL', 243, 12.9, 7.5, '#fae078', 'center', '#0d2219', '700');

  // 14. Casiers de réservation 3D avec repères A-E / 1-3 & fiches papier
  R(g, 'rgba(8,14,14,.44)', KX + 2, KY + 1, 75, 60);
  R(g, '#200e07', 236, 21, 66, 11); R(g, '#6a381c', 237, 22, 64, 9); R(g, '#cc8e4a', 237, 22, 64, 1);
  R(g, '#f4d270', 238, 23, 1, 1); R(g, '#f4d270', 299, 23, 1, 1);
  T(g, 'RÉSERVATIONS', 269, 26.8, 4.6, '#fff6dc', 'center', '#200e07', '700');
  R(g, '#200e07', KX - 1, KY - 1, 76, 61);
  R(g, '#68381c', KX, KY, 74, 59);
  R(g, '#bc8044', KX, KY, 74, 1); R(g, '#bc8044', KX, KY, 1, 59);
  R(g, '#381a0c', KX, KY + 58, 74, 1); R(g, '#381a0c', KX + 73, KY, 1, 59);
  // Étiquettes pixel-art nettes A–E sur le bandeau supérieur des casiers
  const colGlyphs = [
    ['.#.', '#.#', '###', '#.#'],
    ['##.', '###', '#.#', '##.'],
    ['.##', '#..', '#..', '.##'],
    ['##.', '#.#', '#.#', '##.'],
    ['###', '##.', '#..', '###']
  ];
  for (let c = 0; c < 5; c++){
    const lx = KX + 6 + c * 14;
    R(g, '#1e0d06', lx - 1, KY - 2, 5, 6);
    R(g, '#8c5a18', lx, KY - 1, 3, 4);
    drawPattern(g, colGlyphs[c], lx, KY - 1, { '#': '#fff4cc' });
  }
  for (let c = 0; c < 5; c++) for (let rr = 0; rr < 3; rr++){
    const x = KX + 2 + c * 14, y = KY + 2 + rr * 19;
    // Intérieur de niche en perspective 3D (fond sombre + paroi droite légèrement éclairée)
    R(g, '#22110a', x, y, 12, 17);
    R(g, '#140905', x, y, 12, 3); R(g, '#140905', x, y, 2, 17);
    R(g, '#32190e', x + 2, y + 3, 10, 12);
    R(g, '#4b2816', x + 2, y + 14, 10, 3); // fond horizontal éclairé
    R(g, '#9a5b32', x, y + 17, 12, 1);
    R(g, '#d09454', x + 1, y + 17, 10, 1);
    if (c === 2 && rr === 1){   // casier C2 : le Necronomicon 16-bit
      R(g, 'rgba(110,240,120,.14)', x + 1, y + 4, 10, 13);
      R(g, '#1c0e2a', x + 2, y + 6, 8, 11); R(g, '#442464', x + 2, y + 6, 6, 10); R(g, '#7c4aa4', x + 2, y + 6, 1, 10);
      R(g, '#f0c864', x + 2, y + 6, 8, 1); R(g, '#f0c864', x + 2, y + 16, 8, 1);
      R(g, '#a67420', x + 9, y + 9, 1, 4); // fermoir doré
      R(g, '#a4fa82', x + 4, y + 10, 4, 2); R(g, '#140c18', x + 5, y + 10, 2, 2);
      continue;
    }
    if (r() < .78){
      const col = rp(P.spines), bw = 7 + Math.floor(r() * 3), bh = 4 + Math.floor(r() * 3);
      // Livre couché/posé avec pages crème visibles + fiche de réservation qui dépasse
      R(g, 'rgba(0,0,0,.35)', x + 2, y + 16, bw + 1, 1);
      R(g, col, x + 2, y + 16 - bh, bw, bh);
      R(g, shade(col, .28), x + 2, y + 16 - bh, bw, 1);
      R(g, shade(col, -.30), x + 2, y + 15, bw, 1);
      R(g, '#f4ebd4', x + 3, y + 16 - Math.floor(bh / 2), bw - 2, 1); // tranche des pages
      // Marque-page fiche de réservation crème avec une micro-ligne d'écriture
      const fx = x + 3 + Math.floor(r() * 3);
      R(g, '#fffaf0', fx, y + 12 - bh, 3, 5);
      R(g, '#d8c498', fx + 2, y + 12 - bh, 1, 5);
      R(g, '#6a5846', fx, y + 13 - bh, 2, 1);
    }
  }
  // Toiles d'araignée sur les meubles
  web(g, 147, 27, -1, 10); web(g, KX + 73, KY + 1, -1, 9);
  g.restore();

  // 15. Trois suspensions vertes de bibliothèque + halos radiaux doux (toutes les 3 allumées !)
  for (const lx of [46, 148, 296]){
    g.save();
    // Cône lumineux doux en dégradé radial (sans coupure nette !)
    const grad = g.createRadialGradient(lx * S, 15 * S, 2 * S, lx * S, 36 * S, 48 * S);
    grad.addColorStop(0, 'rgba(255,238,162,.28)');
    grad.addColorStop(.38, 'rgba(255,222,126,.14)');
    grad.addColorStop(.75, 'rgba(255,204,104,.05)');
    grad.addColorStop(1, 'rgba(255,204,104,0)');
    g.fillStyle = grad;
    g.beginPath();
    g.moveTo((lx - 5) * S, 13 * S);
    g.lineTo((lx + 6) * S, 13 * S);
    g.lineTo((lx + 42) * S, 92 * S);
    g.lineTo((lx - 41) * S, 92 * S);
    g.closePath();
    g.fill();
    g.restore();
    // Rosace de plafond + tige en laiton 3 tons
    R(g, '#4e2e0c', lx - 2, 4, 5, 1); R(g, '#f4d270', lx - 1, 5, 3, 1);
    R(g, '#8c5e18', lx, 5, 1, 4); R(g, '#f8dc82', lx, 6, 1, 2);
    R(g, '#f4d270', lx - 1, 9, 3, 1);
    // Abat-jour verre émeraude 5 tons avec reflet spéculaire
    R(g, '#0d241a', lx - 4, 10, 9, 3);
    R(g, '#164834', lx - 3, 10, 7, 1);
    R(g, '#267852', lx - 4, 11, 9, 2);
    R(g, '#54be84', lx - 3, 11, 4, 1);
    R(g, '#ccf8dc', lx - 2, 11, 2, 1);
    R(g, '#e8be5a', lx - 4, 13, 9, 1);
    // Ampoule incandescente chaude
    R(g, '#ffe082', lx - 1, 13, 3, 2);
    R(g, '#ffffff', lx, 13, 1, 1);
  }
  // Toiles d'araignée dans les coins du plafond
  web(g, 0, 6, 1, 17); web(g, W - 1, 6, -1, 17);
}
export function drawBG(g) {
  const r = mulberry32(1987);
  const rp = a => a[Math.floor(r() * a.length)];
  drawBG1Walls(g, r, rp);
  drawBG1Room(g, r, rp);
  drawBG1Shelves(g, r, rp);
  drawBG1Props(g, r, rp);
}
