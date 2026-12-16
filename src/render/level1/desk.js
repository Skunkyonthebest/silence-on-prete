import { CAP, CART_X, W } from '../../data/level1-config.js';
import { CART_COLORS } from '../../data/palette.js';
import { clamp, shade } from '../../engine/utils.js';
import { borisPhase } from '../../entities/level1-desk.js';
import { G } from '../../entities/state.js';
import { R, R2, T, ctx, mdDither } from '../canvas.js';
import { drawCat, drawItem } from './haunted.js';

export function drawDesk(g){
  // Ombre portée douce de la banque d'accueil sur le parquet
  R2(g, 'rgba(14,6,4,.46)', 199, 141.5, 88, 2.5);
  R2(g, 'rgba(14,6,4,.22)', 197.5, 143.5, 91, 2);
  // Plateau chêne-acajou verni 2× avec moulure fine et filet laiton
  R2(g, '#180904', 199.5, 115.5, 87, 7);
  R2(g, '#fff5db', 200, 116, 86, .5);
  R2(g, '#e4c28a', 200, 116.5, 86, 1.5);
  R2(g, '#be8c52', 200, 118, 86, 1.5);
  R2(g, '#88582a', 200, 119.5, 86, 1.5);
  R2(g, '#4a2610', 200, 121, 86, 1);
  for (let x = 204; x < 282; x += 11) R2(g, 'rgba(92,46,16,.20)', x, 118, 6.5, .5);
  R2(g, '#e8bc54', 201, 121, 84, .5);

  // Façade sculptée 2× façon Monkey Island : boiseries acajou + pilastres cannelés + moulures
  R2(g, '#180904', 201.5, 122, 83, 20);
  R2(g, '#66341a', 202, 122, 82, 17.5);
  R2(g, '#3d1c0c', 202, 122, 82, 1.5);
  mdDither(g, '#522813', 202, 134, 82, 5);
  for (const px of [202.5, 228.5, 254.5, 280.5]){
    R2(g, '#220e06', px - .5, 123.5, 3.5, 15.5);
    R2(g, '#7c4422', px, 124, 2.5, 14.5);
    R2(g, '#c2864a', px, 124, .5, 14);
    R2(g, '#46200e', px + 1, 124.5, .5, 13.5);
    R2(g, '#f0c862', px + .5, 124.5, 1.5, .5);
    R2(g, '#f0c862', px + .5, 137.5, 1.5, .5);
  }
  for (const [x, y, w, h] of [[206, 125, 21.5, 12.5], [232, 125, 21.5, 12.5], [258, 125, 21.5, 12.5]]){
    R2(g, '#200c06', x, y, w, h);
    R2(g, '#884e2a', x + .5, y + .5, w - 1, h - 1);
    R2(g, '#c4864c', x + .5, y + .5, w - 1, .5); R2(g, '#c4864c', x + .5, y + .5, .5, h - 1);
    R2(g, '#3a1a0c', x + 1.5, y + 1.5, w - 3, h - 3);
    R2(g, '#5c2e16', x + 2, y + 2, w - 4, h - 4);
    R2(g, '#784122', x + 2.5, y + 2.5, w - 5, h - 5);
    R2(g, '#a46438', x + 2.5, y + 2.5, w - 5, .5);
    R2(g, '#421e0e', x + 2.5, y + h - 3, w - 5, .5);
    for (const [rx, ry] of [[1.5, 1.5], [w - 2.5, 1.5], [1.5, h - 2.5], [w - 2.5, h - 2.5]]){
      R2(g, '#f4d270', x + rx, y + ry, 1, 1); R2(g, '#fff8c8', x + rx, y + ry, .5, .5);
    }
  }
  // Écusson central laiton sculpté avec livre ouvert gravé 2×
  R2(g, '#281404', 235, 127, 15.5, 8.5);
  R2(g, '#a67218', 235.5, 127.5, 14.5, 7.5);
  R2(g, '#ecc258', 236, 128, 13.5, 6.5);
  R2(g, '#fff6c0', 236.5, 128.5, 12.5, .5);
  R2(g, '#482808', 238, 129.5, 4, 3.5); R2(g, '#482808', 243.5, 129.5, 4, 3.5);
  R2(g, '#fff6c4', 238.5, 130, 3, 2); R2(g, '#fff6c4', 244, 130, 3, 2);
  R2(g, '#281404', 242, 129.5, 1.5, 4);

  // Plinthe + barre repose-pieds tubulaire en laiton 2×
  R2(g, '#220e06', 202, 139, 82, 3); R2(g, '#482210', 202, 139, 82, 1);
  R2(g, '#7a5014', 207, 139.5, 72, 2); R2(g, '#e4b84c', 207, 139.5, 72, 1); R2(g, '#fff4b4', 208, 139.5, 70, .5);
  for (const bx of [211.5, 242, 273]){ R2(g, '#4a2c0c', bx, 138.5, 2, 3); R2(g, '#fff2b0', bx + .5, 139.5, .5, 1); }

  // Lampe verte de banquier 2× (socle laiton, tige courbée, abat-jour verre émeraude)
  R2(g, '#2c1804', 216.5, 114.5, 6, 2); R2(g, '#c8922c', 217, 115, 5, 1); R2(g, '#fff2b0', 217.5, 115, 2, .5);
  R2(g, '#7a5014', 219, 107.5, 1, 7.5); R2(g, '#f4d270', 219, 108, .5, 6);
  R2(g, '#091e14', 215.5, 104.5, 8, 3.5); R2(g, '#185e3e', 216, 105, 7, 2.5);
  R2(g, '#48b878', 216.5, 105.5, 5, 1.5); R2(g, '#ccf8e0', 217, 105.5, 2.5, .5);
  R2(g, '#fff2a4', 217, 107.5, 5, .5);

  // Pile de livres reliés 2× avec dorures & signet rouge
  R2(g, '#162e58', 223.5, 114.5, 10.5, 2); R2(g, '#487ec8', 224, 114.5, 8.5, 1);
  R2(g, '#8a5c14', 224.5, 112.5, 9.5, 2); R2(g, '#f0c658', 225, 112.5, 7.5, 1);
  R2(g, '#7a1c1a', 223.5, 110.5, 10.5, 2); R2(g, '#df5244', 224, 110.5, 8.5, 1);
  R2(g, '#fff8e2', 232.5, 110.5, 1.5, 6); R2(g, '#cbb68a', 232, 110.5, .5, 6);
  R2(g, '#d92b3a', 229, 111.5, 1, 3.5);

  // Pot à crayons + clavier mécanique rétro 2×
  R2(g, '#26140a', 235.5, 112.5, 3.5, 4); R2(g, '#8a5430', 236, 113, 2.5, 3.5); R2(g, '#f0c864', 236, 114, 2.5, .5);
  R2(g, '#e45848', 236, 110.5, .5, 2.5); R2(g, '#5286cc', 237.5, 110, .5, 3);
  R2(g, '#282420', 239.5, 115, 11, 2); R2(g, '#dfd6be', 240, 115.5, 10, 1);
  for (let kx = 240.5; kx < 249.5; kx += 1.5) R2(g, '#8a8274', kx, 115.5, 1, .5);

  // Moniteur CRT rétro SIGB 2× (façon LucasArts : coque beige-gris biseautée + écran ambre net)
  R2(g, '#24262e', 254.5, 113.5, 5, 3); R2(g, '#585c6c', 255.5, 113.5, 3, 2.5);
  R2(g, '#1e2028', 248.5, 115.5, 17, 1.5); R2(g, '#9a9484', 249, 115.5, 16, 1);
  R2(g, '#16141a', 245.5, 100.5, 23, 15);
  R2(g, '#c8bfa8', 246, 101, 22, 14);
  R2(g, '#ece4ce', 246, 101, 21.5, 1); R2(g, '#ece4ce', 246, 101, 1, 13);
  R2(g, '#8e8674', 246.5, 114, 21.5, 1); R2(g, '#8e8674', 267, 101.5, 1, 13.5);
  for (let vy = 103; vy <= 109; vy += 1.5) R2(g, '#6a6456', 266, vy, 1, .5);
  R2(g, '#140c06', 247.5, 102.5, 18, 10.5);
  R2(g, '#261408', 248.5, 103.5, 16, 8.5);
  R2(g, '#ffce62', 249.5, 104.5, 9, .5); R2(g, '#d89038', 249.5, 106.5, 12, .5);
  R2(g, '#d89038', 249.5, 108.5, 7, .5); R2(g, '#ffce62', 249.5, 110.5, 4.5, .5);
  R2(g, 'rgba(255,248,212,.22)', 248.5, 103.5, 3, 2);
  R2(g, '#52e870', 264, 113, 1, 1);
}

export function drawCounter(){
  const b = G.bell > 0 ? .5 : 0;
  // Sonnette en laiton 2×
  R2(ctx, '#281604', 205.5, 116.5, 8, 1.5);
  R2(ctx, '#9c6c18', 206.5, 114 - b, 6, 2.5);
  R2(ctx, '#f4cf6a', 207, 113.5 - b, 4.5, 2);
  R2(ctx, '#fff8d4', 207.5, 113.5 - b, 2, 1);
  R2(ctx, '#7a4c10', 209, 112.5 - b, 1, 1);
  if (b){ R2(ctx, '#fff6b0', 204.5, 112, 1, 1); R2(ctx, '#fff6b0', 213.5, 112, 1, 1); }
  if (!G.netDown && Math.floor(G.clk * 2.4) % 2) R2(ctx, '#ffe280', 255, 110.5, 2, .5);
  // Douchette code-barres 2× & laser rouge
  R2(ctx, '#1e2028', 213.5, 113.5, 4.5, 3); R2(ctx, '#7a8498', 214.5, 114, 2.5, 1); R2(ctx, '#1e2028', 216, 116, 2.5, 1);
  const scanning = G.busy > 0 && (G.busyKind === 'PRET' || G.busyKind === 'RETOUR');
  const laser = scanning && ((G.busyMax - G.busy) % .28) < .12;
  R2(ctx, laser ? '#ff5242' : '#7a2a22', 213.5, 114.5, 1, 1);
  if (laser){
    for (let i = 0; i < 6; i++){
      R2(ctx, 'rgba(255,60,40,.35)', 210 - i * 2.5, 115 + i * 1.5, 3.5, 2);
      R2(ctx, '#ff9c8a', 210.5 - i * 2.5, 115.5 + i * 1.5, 2, .5);
    }
  }
  drawCat();
  if (G.counterArm) drawItem('arm', 208, 119);
}
export function drawCart(off){
  const X = CART_X + Math.round(off);
  if (X > W + 2) return;
  R2(ctx, 'rgba(14,6,4,.42)', X - .5, 145, 28, 2);
  R2(ctx, 'rgba(14,6,4,.20)', X + 1.5, 146.5, 24, 1.5);
  // Armature acier chromé 2×
  R2(ctx, '#1e2630', X - .5, 109.5, 2.5, 34); R2(ctx, '#c6d4e2', X, 110, 1, 32.5); R2(ctx, '#ffffff', X, 110, .5, 31);
  R2(ctx, '#26303c', X - 2.5, 108.5, 6, 2); R2(ctx, '#eef4fa', X - 2, 109, 5, 1);
  R2(ctx, '#1e2630', X + 24.5, 114.5, 2.5, 29); R2(ctx, '#c6d4e2', X + 25, 115, 1, 27.5);
  const n = clamp(G.chariot - G.inFlight, 0, CAP);
  for (let i = 0; i < n; i++){
    const j = i % 5, base = i < 5 ? 124 : 136, h = 7 + ((i * 7) % 3), col = CART_COLORS[i], bx = X + 2 + j * 4.5;
    R2(ctx, '#180c08', bx - .5, base - h - .5, 4.5, h + .5);
    R2(ctx, col, bx, base - h, 3.5, h);
    R2(ctx, shade(col, .28), bx, base - h, 1, h);
    R2(ctx, shade(col, -.30), bx + 2.5, base - h, 1, h);
    R2(ctx, '#fff6dc', bx + .5, base - h, 2.5, .5);
    R2(ctx, '#f0c864', bx, base - h + 2, 3.5, .5);
  }
  for (const sy of [124, 136]){ R2(ctx, '#261208', X, sy, 27, 2); R2(ctx, '#884e26', X + .5, sy + .5, 26, 1); R2(ctx, '#d49a5a', X + .5, sy, 26, .5); }
  R2(ctx, '#261208', X, 140, 27, 2); R2(ctx, '#6c3b1e', X + .5, 140, 26, 1);
  for (const wx of [X + 2, X + 21]){
    R2(ctx, '#141018', wx, 142, 4, 4); R2(ctx, '#b8c8d8', wx + 1, 143, 2, 2); R2(ctx, '#ffffff', wx + 1, 143, .5, .5);
  }
  if (G.chariot >= CAP && off === 0 && Math.floor(G.clk * 3) % 2){
    R2(ctx, '#20080a', X, 98, 27, 11); R2(ctx, '#d93c2e', X + .5, 98.5, 26, 10); R2(ctx, '#ff8e7a', X + .5, 98.5, 26, 1);
    T(ctx, 'PLEIN', X + 13.5, 103.8, 5, '#fffdf5', 'center', '#380a08', '700');
  }
}

export function drawNetScreen(){
  if (!G.netDown) return;
  if (borisPhase() === 'fix'){
    R2(ctx, Math.floor(G.clk * 14) % 3 ? '#1a4a24' : '#0e2a14', 248.5, 103.5, 16, 8.5);
    for (let i = 0; i < 4; i++){ const w = 3 + ((Math.floor(G.clk * 9) + i * 4) % 11); R2(ctx, '#7dff8a', 249.5, 104.5 + i * 2, w, .5); }
  } else {
    const on = Math.floor(G.clk * 3) % 2;
    R2(ctx, on ? '#5a0e0e' : '#2a0808', 248.5, 103.5, 16, 8.5);
    T(ctx, 'ERR', 256.5, 108.0, 4.4, on ? '#ff7a55' : '#b04a3a', 'center', null, '700');
  }
}
