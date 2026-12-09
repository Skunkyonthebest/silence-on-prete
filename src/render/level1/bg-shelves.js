import { IDOL_X, IDOL_Y, PORTRAIT_X, PORTRAIT_Y } from '../../data/level1-config.js';
import { P } from '../../data/palette.js';
import { S, WIN_ROWS, setWinRows } from '../../engine/runtime.js';
import { shade } from '../../engine/utils.js';
import { IDOL, R, T, drawPattern, mdDither } from '../canvas.js';
import { rows } from '../ui/hud-l1.js';

export function drawBG1Shelves(g, r, rp) {
  // 9. Grande bibliothèque 16-bit (pilastres cannelés, fronton sculpté, livres variés & penchés)
  const BX = 70, BW = 80, BT = 26;
  R(g, 'rgba(8,16,14,.44)', BX + 2, BT, BW + 2, 96);
  R(g, '#1c0c06', BX - 1, BT - 1, BW + 2, 96);
  R(g, '#4c2613', BX, BT, BW, 94);
  R(g, '#1a0e08', BX + 3, BT + 2, BW - 6, 90);
  mdDither(g, '#28160c', BX + 3, BT + 2, BW - 6, 90);
  let top = BT + 2;
  const shelves = [45, 63, 81, 99, 117];
  shelves.forEach((sy, si) => {
    // Fond de rayon + ombre douce sous la planche supérieure
    R(g, 'rgba(0,0,0,.44)', BX + 3, top, BW - 6, 3);
    let x = BX + 4; const avail = sy - top - 1;
    while (x < BX + BW - 5){
      const roll = r();
      // Petite pile horizontale de livres occasionnelle pour un look vivant
      if (roll < .08 && x < BX + BW - 16){
        const sw = 9 + Math.floor(r() * 3);
        for (let k = 0; k < 3; k++){
          const c = rp(P.spines), by = sy - 2 - k * 2;
          R(g, c, x + (k === 1 ? 1 : 0), by, sw - (k === 2 ? 1 : 0), 2);
          R(g, shade(c, .26), x + (k === 1 ? 1 : 0), by, sw - (k === 2 ? 1 : 0), 1);
          R(g, '#fff6dc', x + sw - 2, by, 1, 2);
        }
        x += sw + 2;
        continue;
      }
      // Petit livre penché appuyé contre son voisin
      if (roll < .15 && x < BX + BW - 12 && x > BX + 8){
        const c = rp(P.spines), h = Math.min(avail - 1, 10 + Math.floor(r() * 3));
        for (let j = 0; j < h; j++){
          const ox = Math.floor(j / 4);
          R(g, c, x + ox, sy - 1 - j, 2, 1);
          R(g, shade(c, .22), x + ox, sy - 1 - j, 1, 1);
        }
        R(g, '#f0c864', x + 1, sy - h + 2, 2, 1);
        x += 6;
        continue;
      }
      if (roll < .20){ x += 3; continue; }
      const w = 2 + Math.floor(r() * 3); if (x + w > BX + BW - 4) break;
      const h = Math.min(avail, 9 + Math.floor(r() * 6)); const c = rp(P.spines);
      R(g, c, x, sy - h, w, h);
      R(g, shade(c, .24), x, sy - h, 1, h);
      if (w >= 3) R(g, shade(c, -.30), x + w - 1, sy - h, 1, h);
      R(g, 'rgba(0,0,0,.35)', x, sy - 1, w, 1);
      R(g, 'rgba(255,250,235,.22)', x, sy - h, w, 1);
      if (r() < .55) R(g, '#f0c864', x, sy - h + 2, w, 1);
      if (r() < .25 && h > 11) R(g, '#f0c864', x, sy - h + 4, w, 1);
      if (r() < .40) R(g, 'rgba(255,248,224,.78)', x, sy - 4, w, 2); // étiquette de cote
      x += w;
    }
    // Planche d'étagère biseautée 3 tons
    R(g, '#200f07', BX + 3, sy + 2, BW - 6, 1);
    R(g, '#7c4726', BX + 3, sy, BW - 6, 2);
    R(g, '#c88c4e', BX + 3, sy, BW - 6, 1);
    top = sy + 2;
  });
  // Pilastres cannelés latéraux 4 tons & socle
  for (const px of [BX, BX + BW - 3]){
    R(g, '#6a3a1e', px, BT, 3, 94);
    R(g, '#bd8046', px, BT, 1, 94);
    R(g, '#34180b', px + 2, BT, 1, 94);
    for (let cy = BT + 6; cy < BT + 88; cy += 18) R(g, '#e4b858', px + 1, cy, 1, 2);
  }
  // Corniche supérieure de bibliothèque à double moulure
  R(g, '#200e07', BX - 3, BT - 4, BW + 6, 6);
  R(g, '#7e4826', BX - 2, BT - 3, BW + 4, 4);
  R(g, '#d29656', BX - 2, BT - 3, BW + 4, 1);
  R(g, '#f0c864', BX, BT - 1, BW, 1);
  R(g, '#401e0e', BX - 2, BT + 1, BW + 4, 1);
  // Enseigne « NOUVEAUTÉS » biseautée & rivée laiton
  R(g, 'rgba(8,14,14,.35)', 89, 12, 46, 12);
  R(g, '#2a160c', 94, 21, 1, 3); R(g, '#2a160c', 125, 21, 1, 3);
  R(g, '#221008', 87, 10, 46, 13); R(g, '#9a5e2c', 88, 11, 44, 11); R(g, '#f8eed4', 89, 12, 42, 9);
  R(g, '#fffaf0', 89, 12, 42, 1); R(g, '#dfca9c', 89, 20, 42, 1);
  for (const [rx, ry] of [[89, 12], [130, 12], [89, 20], [130, 20]]) R(g, '#d8a43e', rx, ry, 1, 1);
  T(g, 'NOUVEAUTÉS', 110, 16.8, 5, '#26140c', 'center', null, '700');
  // Buste de Pallas en marbre 5 tons (socle acajou + draperie sculptée ; le corbeau se pose dessus)
  const bmH = '#faf7f0', bm = '#dfd9cc', bmS = '#a8a192', bmD = '#706a60';
  R(g, '#2c150c', 71, 21, 10, 2); R(g, '#c8922c', 72, 21, 8, 1);
  R(g, bmD, 71, 19, 10, 2); R(g, bmS, 71, 19, 9, 1); R(g, bmH, 72, 19, 5, 1);
  R(g, bm, 70, 16, 12, 3); R(g, bmH, 70, 16, 6, 1); R(g, bmS, 70, 18, 12, 1); R(g, bmD, 79, 16, 3, 3);
  R(g, bm, 74, 14, 4, 2); R(g, bmS, 77, 14, 1, 2);
  R(g, bm, 73, 10, 6, 5); R(g, bmH, 73, 10, 2, 4); R(g, bmS, 77, 11, 2, 4);
  R(g, bmS, 72, 9, 8, 2); R(g, bmH, 73, 9, 5, 1); R(g, bmD, 78, 9, 2, 2);
  // Globe terrestre vintage (arc méridien laiton + océan ombré + continents)
  R(g, '#5a3810', 139, 21, 8, 1); R(g, '#f0c864', 140, 20, 6, 1); R(g, '#a87624', 142, 18, 2, 2);
  R(g, '#183a6c', 140, 9, 6, 1); R(g, '#285696', 139, 10, 8, 6); R(g, '#183a6c', 140, 16, 6, 1);
  R(g, '#4b86cc', 139, 10, 4, 4); R(g, '#e0f4ff', 140, 10, 1, 1);
  R(g, '#4eb45e', 140, 11, 2, 2); R(g, '#74dc7e', 143, 12, 3, 3); R(g, '#368444', 141, 14, 2, 1);
  R(g, '#f4d06e', 138, 10, 1, 6); R(g, '#f4d06e', 139, 9, 1, 1); R(g, '#c8922c', 139, 16, 1, 1); R(g, '#a87624', 140, 17, 6, 1);

  // 10. Fenêtre cintrée gothique (voussoirs de pierre taillée, embrasure, ciel d'orage profond)
  const WX = 176, WT = 26, WR = 18, WB = 94;
  const arch = pad => { const rows = []; const cy = WT + WR; const rr = WR + pad;
    for (let y = WT - pad; y < WB; y++){ const dy = cy - y; let hw = dy > 0 ? (dy >= rr ? 0 : Math.floor(Math.sqrt(rr * rr - dy * dy))) : rr; if (hw > 0) rows.push([WX - hw, y, hw * 2]); } return rows; };
  // Ombre portée autour de la maçonnerie de la fenêtre
  for (const [x, y, w] of arch(5)) R(g, 'rgba(8,14,14,.32)', x + 1, y + 1, w, 1);
  for (const [x, y, w] of arch(4)) R(g, '#2a2018', x, y, w, 1);
  for (const [x, y, w] of arch(3)) R(g, '#cfc0a4', x, y, w, 1);
  for (const [x, y, w] of arch(2)) R(g, '#f4ebd4', x, y, w, 1);
  for (const [x, y, w] of arch(1)) R(g, '#968870', x, y, w, 1);
  // Joints de voussoirs taillés autour de l'arche & des montants
  for (let y = WT + WR; y < WB; y += 7){
    R(g, '#786a56', WX - WR - 3, y, 3, 1); R(g, '#786a56', WX + WR, y, 3, 1);
    R(g, '#fff6e2', WX - WR - 3, y + 1, 2, 1); R(g, '#fff6e2', WX + WR + 1, y + 1, 2, 1);
  }
  for (let a = 1; a <= 5; a++){
    const ang = Math.PI * (a / 6);
    const vx1 = WX + Math.round(Math.cos(ang) * (WR + 1)), vy1 = (WT + WR) - Math.round(Math.sin(ang) * (WR + 1));
    const vx2 = WX + Math.round(Math.cos(ang) * (WR + 3)), vy2 = (WT + WR) - Math.round(Math.sin(ang) * (WR + 3));
    R(g, '#786a56', vx1, vy1, 1, 1); R(g, '#786a56', vx2, vy2, 1, 1);
  }
  // Clé de voûte sculptée au sommet de l'arche
  R(g, '#2a2018', WX - 3, WT - 5, 6, 5);
  R(g, '#efe4cc', WX - 2, WT - 4, 4, 3); R(g, '#fff9ec', WX - 2, WT - 4, 4, 1); R(g, '#a4947a', WX - 2, WT - 2, 4, 1);

  setWinRows(arch(0));
  g.save(); g.beginPath(); for (const [x, y, w] of WIN_ROWS) g.rect(x * S, y * S, w * S, S); g.clip();
  // Ciel d'orage profond 16-bit dégradé & nuages multicouches
  R(g, '#1f2840', WX - WR, WT, WR * 2, 14);
  mdDither(g, '#313f5e', WX - WR, WT + 8, WR * 2, 8);
  R(g, '#313f5e', WX - WR, WT + 14, WR * 2, 16);
  mdDither(g, '#48587a', WX - WR, WT + 26, WR * 2, 8);
  R(g, '#48587a', WX - WR, WT + 32, WR * 2, 18);
  mdDither(g, '#647698', WX - WR, WT + 46, WR * 2, 10);
  R(g, '#647698', WX - WR, WT + 52, WR * 2, 18);
  // Nuages sombres argentés
  R(g, '#7e90b0', WX - 16, 30, 14, 3); R(g, '#a8b8d4', WX - 14, 30, 9, 1);
  R(g, '#7082a4', WX + 1, 35, 15, 3); R(g, '#9eb0ce', WX + 3, 35, 9, 1);
  R(g, '#3b4868', WX - 10, 27, 18, 2);
  // Silhouettes de toits lointains de Mulhouse dans la brume pluvieuse
  R(g, '#43526e', WX - 18, 82, 10, 12); R(g, '#384660', WX - 17, 79, 8, 3);
  R(g, '#4c5b78', WX + 6, 80, 12, 14); R(g, '#3c4a64', WX + 8, 77, 9, 3);
  R(g, '#ffda80', WX - 14, 85, 1, 2); R(g, '#ffda80', WX + 11, 84, 1, 2); R(g, '#ffda80', WX + 14, 87, 1, 1);
  g.restore();
  // Traverse horizontale + meneaux fins en plomb & reflets vitrés
  R(g, '#8c7e68', WX - WR, 61, WR * 2, 1); R(g, '#f2e8d2', WX - WR, 62, WR * 2, 2);
  R(g, 'rgba(235,248,255,.45)', WX - 12, 66, 1, 8); R(g, 'rgba(235,248,255,.45)', WX - 11, 64, 1, 2);
  R(g, 'rgba(235,248,255,.38)', WX + 7, 70, 1, 6); R(g, 'rgba(235,248,255,.32)', WX - 10, 42, 1, 5);
  // Rebord de pierre mouluré + pot terre cuite + plante luxuriante + idole de jade
  R(g, 'rgba(10,16,14,.38)', WX - WR - 5, WB + 4, WR * 2 + 10, 2);
  R(g, '#2e2218', WX - WR - 6, WB - 1, WR * 2 + 12, 5);
  R(g, '#f6eedc', WX - WR - 5, WB, WR * 2 + 10, 2);
  R(g, '#c4b698', WX - WR - 5, WB + 2, WR * 2 + 10, 1);
  R(g, '#887a62', WX - WR - 4, WB + 3, WR * 2 + 8, 1);
  // Pot en terre cuite + feuillage 4 tons + petite fleur
  R(g, '#6a2812', WX + 8, WB - 5, 6, 5); R(g, '#c25a30', WX + 8, WB - 5, 4, 4); R(g, '#e88856', WX + 7, WB - 6, 8, 1); R(g, '#a44420', WX + 7, WB - 5, 8, 1);
  R(g, '#1f562c', WX + 6, WB - 10, 3, 4); R(g, '#3e9248', WX + 8, WB - 12, 4, 6);
  R(g, '#78d86e', WX + 9, WB - 12, 2, 4); R(g, '#286634', WX + 12, WB - 10, 3, 4);
  R(g, '#ffe26a', WX + 10, WB - 13, 1, 1);
  drawPattern(g, IDOL, IDOL_X, IDOL_Y, { g: '#4c8862', d: '#244d38', w: '#34664a', e: '#102418', b: '#585a5e' });
  R(g, '#8ce0a2', IDOL_X + 2, IDOL_Y, 2, 1);

  // 11. Portrait d'Edgar Allan Poe dans un cadre baroque doré ouvragé
  { const PX = PORTRAIT_X, PY = PORTRAIT_Y;
    R(g, 'rgba(8,14,14,.45)', PX + 2, PY + 2, 24, 32);
    R(g, '#2e1a06', PX - 1, PY - 1, 26, 34);
    R(g, '#8e5c14', PX, PY, 24, 32);
    R(g, '#f0c85c', PX + 1, PY + 1, 22, 30);
    R(g, '#fff2b0', PX + 1, PY + 1, 20, 1); R(g, '#fff2b0', PX + 1, PY + 1, 1, 28);
    R(g, '#5e3a0c', PX + 2, PY + 2, 20, 28);
    // Volutes dorées aux 4 coins + sommet
    for (const [rx, ry] of [[-1, -1], [23, -1], [-1, 31], [23, 31]]) R(g, '#e4b858', PX + rx, PY + ry, 2, 2);
    for (const [rx, ry] of [[0, 0], [22, 0], [0, 30], [22, 30]]) R(g, '#fff6c4', PX + rx, PY + ry, 2, 2);
    R(g, '#f0c85c', PX + 10, PY - 2, 4, 2); R(g, '#fff6c4', PX + 11, PY - 2, 2, 1);
    const ox = PX + 3, oy = PY + 3, rows = [];
    for (let dy = 0; dy < 26; dy++){ const t = (dy - 12.5) / 13, hw = Math.round(9 * Math.sqrt(Math.max(0, 1 - t * t))); if (hw > 0) rows.push([ox + 9 - hw, oy + dy, hw * 2]); }
    g.save(); g.beginPath(); for (const [x, y, w] of rows) g.rect(x * S, y * S, w * S, S); g.clip();
    R(g, '#162328', ox, oy, 18, 26);
    mdDither(g, '#283e44', ox + 2, oy + 2, 14, 18);
    const sk = '#efd8be', skH = '#fff0da', sh = '#bc9a7e', hr = '#1a1218';
    R(g, '#100e16', ox + 1, oy + 19, 16, 7); R(g, '#282436', ox + 2, oy + 20, 4, 5);
    R(g, '#f4eee0', ox + 7, oy + 19, 4, 3); R(g, '#0e0a12', ox + 8, oy + 19, 2, 2);
    R(g, sk, ox + 7, oy + 16, 4, 3); R(g, sh, ox + 10, oy + 16, 1, 3);
    R(g, hr, ox + 3, oy + 3, 12, 3); R(g, hr, ox + 2, oy + 5, 3, 9); R(g, hr, ox + 13, oy + 5, 3, 9); R(g, '#423650', ox + 4, oy + 4, 4, 1);
    R(g, sk, ox + 4, oy + 5, 10, 5); R(g, skH, ox + 6, oy + 4, 6, 2); R(g, sk, ox + 5, oy + 10, 8, 6); R(g, sk, ox + 6, oy + 16, 6, 1);
    R(g, sh, ox + 12, oy + 7, 1, 7);
    R(g, hr, ox + 5, oy + 9, 3, 1); R(g, hr, ox + 10, oy + 9, 3, 1);
    R(g, '#2a1c1c', ox + 6, oy + 10, 2, 1); R(g, '#2a1c1c', ox + 10, oy + 10, 2, 1);
    R(g, sh, ox + 6, oy + 11, 2, 1); R(g, sh, ox + 10, oy + 11, 2, 1); R(g, sh, ox + 9, oy + 11, 1, 3);
    R(g, hr, ox + 7, oy + 14, 5, 1); R(g, hr, ox + 6, oy + 15, 1, 1); R(g, hr, ox + 12, oy + 15, 1, 1); R(g, '#8a5648', ox + 8, oy + 15, 3, 1);
    // Reflet discret sur la vitre du tableau
    R(g, 'rgba(255,250,235,.16)', ox + 3, oy + 3, 1, 4); R(g, 'rgba(255,250,235,.12)', ox + 4, oy + 2, 2, 1);
    g.restore();
    R(g, '#341e06', PX + 3, PY + 32, 18, 7); R(g, '#c48e24', PX + 4, PY + 33, 16, 5); R(g, '#f6d46e', PX + 4, PY + 33, 16, 1);
    T(g, 'E. A. POE', PX + 12, PY + 35.8, 3.6, '#fff8de', 'center', '#341e06', '700');
  }
}
