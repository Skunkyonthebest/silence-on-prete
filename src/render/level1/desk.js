import { CAP, CART_X, W } from '../../data/level1-config.js';
import { CART_COLORS } from '../../data/palette.js';
import { clamp, shade } from '../../engine/utils.js';
import { borisPhase } from '../../entities/level1-desk.js';
import { G } from '../../entities/state.js';
import { R, T, ctx, mdDither } from '../canvas.js';
import { drawCat, drawItem } from './haunted.js';

export function drawDesk(g){
  // Ombre portée de la banque d'accueil sur le parquet
  R(g, 'rgba(18,6,4,.42)', 199, 141, 88, 3);
  mdDither(g, 'rgba(18,6,4,.26)', 198, 143, 90, 3);
  // Plateau marbre-chêne 5 tons avec arête spéculaire & liseré laiton
  R(g, '#200e07', 200, 116, 86, 7);
  R(g, '#fff6df', 201, 117, 84, 1);
  R(g, '#e8ce9e', 201, 118, 84, 2);
  R(g, '#cca268', 201, 120, 84, 1);
  R(g, '#966834', 201, 121, 84, 1);
  // Légère texture bois sur le rebord
  for (let x = 205; x < 282; x += 14) R(g, 'rgba(120,72,30,.14)', x, 119, 8, 1);

  // Façade en acajou 5 tons + pilastres verticaux + panneaux moulurés + repose-pieds laiton
  R(g, '#1e0c06', 202, 122, 82, 20);
  R(g, '#744022', 203, 122, 80, 17);
  R(g, '#462210', 203, 122, 80, 2); // ombre sous le plateau débordant
  mdDither(g, '#582d16', 203, 133, 80, 6);
  // Pilastres verticaux entre les panneaux
  for (const px of [203, 229, 255, 281]){
    R(g, '#8c522c', px, 124, 2, 15);
    R(g, '#b87c42', px, 124, 1, 14);
    R(g, '#36180a', px + 1, 124, 1, 15);
  }
  for (const [x, y, w, h] of [[206, 125, 22, 12], [232, 125, 22, 12], [258, 125, 22, 12]]){
    R(g, '#241008', x, y, w, 1); R(g, '#241008', x, y, 1, h);
    R(g, '#62331a', x + 1, y + 1, w - 2, h - 2);
    R(g, '#7a4424', x + 2, y + 2, w - 4, h - 4);
    R(g, '#945630', x + 2, y + 2, w - 4, 1);
    R(g, '#4c2612', x + 2, y + h - 3, w - 4, 1);
    R(g, '#c4884c', x, y + h - 1, w, 1); R(g, '#c4884c', x + w - 1, y, 1, h);
    // Rivets d'angle en laiton
    for (const [rx, ry] of [[2, 2], [w - 3, 2], [2, h - 3], [w - 3, h - 3]]) R(g, '#f4d270', x + rx, y + ry, 1, 1);
  }
  // Écusson central doré avec motif de livre ouvert gravé
  R(g, '#341d06', 235, 127, 16, 8);
  R(g, '#b47e1e', 236, 128, 14, 6);
  R(g, '#f4cf6a', 237, 129, 12, 4);
  R(g, '#fff6c4', 237, 129, 11, 1);
  // Petit livre ouvert gravé au centre de l'écusson
  R(g, '#5e380c', 239, 130, 3, 2); R(g, '#5e380c', 244, 130, 3, 2);
  R(g, '#341d06', 242, 130, 2, 3);
  R(g, '#fff6c4', 240, 130, 2, 1); R(g, '#fff6c4', 244, 130, 2, 1);

  // Plinthe sombre + barre repose-pieds tubulaire en laiton
  R(g, '#261008', 203, 139, 80, 3); R(g, '#4a2412', 203, 139, 80, 1);
  R(g, '#8c5e18', 208, 140, 70, 2); R(g, '#f4d270', 208, 140, 70, 1);
  for (const bx of [212, 242, 273]){ R(g, '#5a3810', bx, 139, 2, 3); R(g, '#fff2b0', bx, 140, 1, 1); }

  // Lampe verte de banquier en laiton & verre émeraude (dégagée à gauche de la bibliothécaire)
  R(g, '#4a2e0a', 217, 115, 5, 2); R(g, '#d8a63c', 218, 115, 3, 1); R(g, '#fff2b0', 218, 115, 1, 1);
  R(g, '#8c5e18', 219, 108, 1, 7); R(g, '#f4d270', 219, 109, 1, 4);
  R(g, '#0d261a', 216, 105, 7, 3); R(g, '#1c6644', 217, 105, 5, 2);
  R(g, '#48b878', 217, 106, 4, 1); R(g, '#c8f8dc', 218, 106, 2, 1);
  R(g, '#fff2a4', 218, 108, 3, 1); // lueur chaude sous l'abat-jour

  // Pile de grimoires reliés avec pages crème et signet rouge
  R(g, '#1f4278', 224, 115, 10, 2); R(g, '#568ad2', 224, 115, 8, 1);
  R(g, '#a4721e', 225, 113, 9, 2); R(g, '#f4cc62', 225, 113, 7, 1);
  R(g, '#962622', 224, 111, 10, 2); R(g, '#e65a4a', 224, 111, 8, 1);
  R(g, '#fff8e2', 233, 111, 1, 6); R(g, '#d8c498', 232, 111, 1, 6);
  R(g, '#d93c2e', 229, 112, 1, 3); // signet rouge qui pend

  // Petit pot à crayons près du clavier
  R(g, '#3a2214', 236, 113, 3, 4); R(g, '#8a5430', 236, 113, 2, 4); R(g, '#f0c864', 236, 114, 3, 1);
  R(g, '#e45848', 236, 111, 1, 2); R(g, '#5286cc', 238, 110, 1, 3);

  // Clavier rétro beige devant le poste SIGB
  R(g, '#383430', 240, 116, 10, 2); R(g, '#d8cfb8', 241, 116, 8, 1);
  for (let kx = 241; kx < 249; kx += 2) R(g, '#8a8274', kx, 116, 1, 1);

  // Poste SIGB CRT 16-bit (boîtier gris-beige biseauté, aérations, pied pivotant, reflet)
  R(g, '#282a34', 255, 114, 4, 3); R(g, '#4e5262', 256, 114, 2, 3);
  R(g, '#20222a', 249, 116, 16, 2); R(g, '#747a8e', 250, 116, 14, 1);
  R(g, '#14161e', 246, 101, 22, 15);
  R(g, '#4c5262', 247, 102, 20, 13);
  R(g, '#8690a6', 247, 102, 20, 1); R(g, '#8690a6', 247, 102, 1, 12);
  R(g, '#2a2e3a', 247, 114, 20, 1); R(g, '#2a2e3a', 266, 102, 1, 13);
  // Micro-aérations sur le côté droit du moniteur
  R(g, '#20222c', 265, 104, 1, 1); R(g, '#20222c', 265, 106, 1, 1); R(g, '#20222c', 265, 108, 1, 1);
  // Écran CRT ambre encastré
  R(g, '#140a04', 248, 103, 18, 10);
  R(g, '#2a1608', 249, 104, 16, 8);
  R(g, '#ffce62', 250, 105, 9, 1); R(g, '#d89038', 250, 107, 12, 1);
  R(g, '#d89038', 250, 109, 7, 1); R(g, '#ffce62', 250, 111, 4, 1);
  R(g, 'rgba(255,248,212,.26)', 249, 104, 3, 2);
  R(g, '#52e870', 264, 113, 1, 1);
}

export function drawCounter(){
  const b = G.bell > 0 ? 1 : 0;
  // Sonnette en laiton 4 tons + éclat doré si on sonne
  R(ctx, '#382208', 206, 117, 7, 1);
  R(ctx, '#b88222', 207, 114 - b, 5, 3);
  R(ctx, '#f4cf6a', 207, 114 - b, 3, 2);
  R(ctx, '#fff8d0', 208, 114 - b, 1, 1);
  R(ctx, '#885814', 209, 113 - b, 1, 1);
  if (b){ R(ctx, '#fff6b0', 205, 112, 1, 1); R(ctx, '#fff6b0', 213, 112, 1, 1); }
  // Curseur ambre clignotant sur le moniteur SIGB quand le réseau fonctionne
  if (!G.netDown && Math.floor(G.clk * 2.4) % 2){
    R(ctx, '#ffe280', 255, 111, 2, 1);
  }
  // Douchette code-barres 16-bit & laser rouge vibrant
  R(ctx, '#242630', 214, 114, 4, 3); R(ctx, '#7a8498', 215, 114, 2, 1); R(ctx, '#242630', 216, 116, 3, 1);
  const scanning = G.busy > 0 && (G.busyKind === 'PRET' || G.busyKind === 'RETOUR');
  const laser = scanning && ((G.busyMax - G.busy) % .28) < .12;
  R(ctx, laser ? '#ff5242' : '#7a2a22', 214, 115, 1, 1);
  if (laser){
    for (let i = 0; i < 5; i++){
      R(ctx, 'rgba(255,60,40,.35)', 210 - i * 3, 115 + i * 2, 4, 3);
      R(ctx, '#ff9c8a', 211 - i * 3, 116 + i * 2, 2, 1);
    }
  }
  drawCat();
  if (G.counterArm) drawItem('arm', 208, 119);
}
export function drawCart(off){
  const X = CART_X + Math.round(off);
  if (X > W + 2) return;
  // Ombre de contact douce au sol
  R(ctx, 'rgba(18,6,4,.38)', X, 145, 27, 2);
  R(ctx, 'rgba(18,6,4,.2)', X + 2, 147, 23, 1);
  // Armature acier chromé 4 tons
  R(ctx, '#2c3540', X, 110, 2, 33); R(ctx, '#bccad8', X, 110, 1, 32);
  R(ctx, '#3a4654', X - 2, 109, 5, 2); R(ctx, '#eef4fa', X - 2, 109, 5, 1);
  R(ctx, '#2c3540', X + 25, 115, 2, 28); R(ctx, '#bccad8', X + 25, 115, 1, 27);
  const n = clamp(G.chariot - G.inFlight, 0, CAP);
  for (let i = 0; i < n; i++){
    const j = i % 5, base = i < 5 ? 124 : 136, h = 7 + ((i * 7) % 3);
    const col = CART_COLORS[i];
    R(ctx, col, X + 2 + j * 5, base - h, 4, h);
    R(ctx, shade(col, .26), X + 2 + j * 5, base - h, 1, h);
    R(ctx, shade(col, -.30), X + 5 + j * 5, base - h, 1, h);
    R(ctx, '#fff6dc', X + 3 + j * 5, base - h, 2, 1);
    R(ctx, '#f0c864', X + 2 + j * 5, base - h + 2, 4, 1);
  }
  R(ctx, '#5c3016', X, 124, 27, 2); R(ctx, '#d09454', X, 124, 27, 1);
  R(ctx, '#5c3016', X, 136, 27, 2); R(ctx, '#d09454', X, 136, 27, 1);
  R(ctx, '#30160a', X, 140, 27, 2); R(ctx, '#6c3b1e', X, 140, 27, 1);
  // Roulettes pivotantes + moyeux brillants
  R(ctx, '#141018', X + 2, 142, 4, 4); R(ctx, '#141018', X + 21, 142, 4, 4);
  R(ctx, '#c6d4e2', X + 3, 143, 2, 2); R(ctx, '#c6d4e2', X + 22, 143, 2, 2);
  R(ctx, '#ffffff', X + 3, 143, 1, 1); R(ctx, '#ffffff', X + 22, 143, 1, 1);
  if (G.chariot >= CAP && off === 0 && Math.floor(G.clk * 3) % 2){
    R(ctx, '#20080a', X, 98, 27, 11); R(ctx, '#d93c2e', X + 1, 99, 25, 9); R(ctx, '#ff8e7a', X + 1, 99, 25, 1);
    T(ctx, 'PLEIN', X + 13.5, 103.8, 5, '#fffdf5', 'center', '#380a08', '700');
  }
}

export function drawNetScreen(){
  if (!G.netDown) return;
  if (borisPhase() === 'fix'){
    R(ctx, Math.floor(G.clk * 14) % 3 ? '#1a4a24' : '#0e2a14', 248, 103, 18, 10);
    for (let i = 0; i < 4; i++){ const w = 3 + ((Math.floor(G.clk * 9) + i * 4) % 12); R(ctx, '#7dff8a', 250, 104 + i * 2, w, 1); }
  } else {
    const on = Math.floor(G.clk * 3) % 2;
    R(ctx, on ? '#5a0e0e' : '#2a0808', 248, 103, 18, 10);
    T(ctx, 'ERR', 257, 108.4, 4.4, on ? '#ff7a55' : '#b04a3a', 'center', null, '700');
  }
}
