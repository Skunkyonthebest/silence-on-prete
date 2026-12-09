import { W } from '../../data/level1-config.js';
import { R, T, mdDither } from '../canvas.js';

export function drawBG2Room(g) {
  // 1. Mur jaune beurre chaleureux : dégradé 4 tons tramé + rayures douces + étoiles dorées + ombres latérales
  R(g, '#f8ecc4', 0, 0, W, 30);
  R(g, '#f1dc9e', 0, 30, W, 34);
  R(g, '#e6c87e', 0, 64, W, 28);
  R(g, '#d6b164', 0, 92, W, 20);
  mdDither(g, '#f1dc9e', 0, 26, W, 4);
  mdDither(g, '#e6c87e', 0, 60, W, 4);
  mdDither(g, '#d6b164', 0, 88, W, 4);
  for (let x = 6; x < W; x += 14) R(g, 'rgba(255,252,232,.26)', x, 5, 4, 86);
  for (let y = 8; y < 88; y += 12) for (let x = (Math.floor(y / 12) % 2) * 8 + 4; x < W; x += 16){
    R(g, '#cf9f48', x + 1, y + 2, 1, 1);
    R(g, '#e0b254', x, y, 1, 3); R(g, '#e0b254', x - 1, y + 1, 3, 1);
    R(g, '#fff9e4', x, y + 1, 1, 1);
  }
  // Douce ombre sur les bords verticaux de la pièce
  for (let i = 0; i < 12; i++){
    const a = ((12 - i) / 12 * .14).toFixed(3);
    R(g, `rgba(60,34,12,${a})`, i, 5, 1, 86);
    R(g, `rgba(60,34,12,${a})`, W - 1 - i, 5, 1, 86);
  }

  // Corniche bois sculpté + frise laiton + corbeaux
  R(g, '#220f08', 0, 0, W, 1);
  R(g, '#5e3318', 0, 1, W, 2);
  R(g, '#9a5e32', 0, 1, W, 1);
  R(g, '#3a1d0e', 0, 3, W, 1);
  R(g, '#e4b054', 0, 4, W, 1);
  for (let x = 3; x < W; x += 8) R(g, '#4a2612', x, 3, 3, 1);
  for (const bx of [28, 92, 160, 232, 286]){
    R(g, '#381a0c', bx - 1, 5, 3, 3);
    R(g, '#8a5228', bx, 5, 1, 2);
  }
  mdDither(g, 'rgba(42,18,8,.24)', 0, 5, W, 3);

  // 2. Palissade blanche 3D biseautée + ombre portée murale + plinthe chêne
  R(g, '#b89456', 0, 91, W, 20);
  mdDither(g, 'rgba(72,42,16,.24)', 0, 91, W, 4);
  R(g, '#cfc6b4', 0, 96, W, 3); R(g, '#fffdf6', 0, 96, W, 1); R(g, '#9c9280', 0, 98, W, 1);
  R(g, '#cfc6b4', 0, 104, W, 3); R(g, '#fffdf6', 0, 104, W, 1); R(g, '#9c9280', 0, 106, W, 1);
  for (let x = 2; x < W; x += 7){
    R(g, 'rgba(58,36,18,.26)', x + 5, 92, 1, 18);
    R(g, '#fffef8', x + 1, 90, 3, 1);
    R(g, '#f5efe2', x, 91, 5, 19);
    R(g, '#ffffff', x, 91, 1, 19);
    R(g, '#cbc3b6', x + 4, 91, 1, 19);
    R(g, '#b2a898', x + 2, 97, 1, 1); R(g, '#b2a898', x + 2, 105, 1, 1);
  }
  R(g, '#d29e62', 0, 109, W, 1); R(g, '#9a6a3c', 0, 110, W, 1); R(g, '#5a361a', 0, 111, W, 1);

  // 3. Porte d'entrée des enfants (profondeur de couloir + chambranle mouluré + gonds laiton)
  R(g, 'rgba(42,20,10,.30)', 22, 47, 3, 64);
  R(g, '#5a3418', 0, 45, 23, 67);
  R(g, '#c89254', 0, 46, 22, 2); R(g, '#a6723c', 18, 46, 4, 65); R(g, '#e4b274', 18, 47, 1, 64);
  R(g, '#1c1016', 0, 49, 18, 63);
  R(g, '#2e1b22', 0, 49, 18, 18);
  mdDither(g, '#1c1016', 0, 62, 18, 6);
  // Lointaine lueur chaude du couloir + cadre discret au fond
  R(g, 'rgba(255,216,138,.09)', 3, 56, 11, 40);
  R(g, '#3e262c', 5, 62, 7, 10); R(g, '#6a4636', 6, 63, 5, 8);
  R(g, '#523220', 0, 49, 18, 2); R(g, '#7c5030', 0, 49, 18, 1);
  R(g, '#4a2e1e', 0, 108, 18, 4); mdDither(g, '#6c462c', 0, 108, 18, 3);
  for (const hy of [58, 96]){ R(g, '#e4b858', 0, hy, 2, 3); R(g, '#fff4bc', 0, hy, 1, 1); }

  // Panneau émaillé « ARKHAM » au-dessus de la porte
  R(g, 'rgba(36,18,8,.30)', 1, 45, 34, 2); R(g, 'rgba(36,18,8,.24)', 33, 30, 2, 16);
  R(g, '#26140a', 0, 28, 34, 17);
  R(g, '#244888', 1, 29, 32, 15);
  R(g, '#396ec0', 1, 29, 32, 12);
  R(g, '#6ea4f2', 1, 29, 32, 1);
  R(g, '#fffaf0', 3, 31, 28, 11);
  R(g, '#2d5aa4', 4, 32, 26, 9);
  R(g, '#3f76cc', 4, 32, 26, 4);
  for (const [rx, ry] of [[2, 30], [31, 30], [2, 42], [31, 42]]) R(g, '#f8d468', rx, ry, 1, 1);
  T(g, 'ARKHAM', 17, 37.6, 5.5, '#193260', 'center', null, '700');
  T(g, 'ARKHAM', 16.6, 37.2, 5.5, '#fffdf5', 'center', null, '700');

  // 4. Maison de poupée : la maison Usher (Poe) — tuiles, volets, porte gothique et fissure en relief
  R(g, 'rgba(36,18,10,.28)', 39, 109, 43, 2);
  R(g, '#4a2a14', 37, 96, 46, 3);
  R(g, '#d09858', 38, 96, 44, 1); R(g, '#966230', 38, 97, 44, 1);
  R(g, '#6a401e', 39, 98, 42, 6); R(g, '#4c2c14', 39, 103, 42, 1);
  R(g, '#523016', 40, 104, 3, 6); R(g, '#8c5a2c', 40, 104, 1, 6);
  R(g, '#523016', 77, 104, 3, 6); R(g, '#8c5a2c', 77, 104, 1, 6);
  R(g, '#2e164a', 44, 97, 32, 9); R(g, '#6a469c', 45, 98, 30, 7); R(g, '#fff4cc', 46, 99, 28, 5);
  R(g, '#e0b04a', 46, 99, 1, 1); R(g, '#e0b04a', 73, 99, 1, 1);
  T(g, 'USHER', 60, 102, 4.7, '#4e2e7c', 'center', null, '700');
  // Cheminée + toit en tuiles turquoise 4 tons
  R(g, '#1c4044', 58, 58, 4, 4); R(g, '#34686c', 59, 58, 2, 4); R(g, '#66a8ac', 58, 58, 4, 1);
  for (let j = 0; j < 14; j++){
    const half = Math.round(j * 1.15) + 1;
    const x0 = 60 - half, w = half * 2;
    R(g, '#184c50', x0 - 1, 62 + j, w + 2, 1);
    R(g, j % 3 === 2 ? '#29767a' : '#3a9a9c', x0, 62 + j, w, 1);
    R(g, j % 3 === 2 ? '#3e9698' : '#5ec6c4', x0, 62 + j, Math.max(1, Math.floor(w * .45)), 1);
    for (let sx = x0 + ((j % 2) * 2); sx < x0 + w - 1; sx += 4) R(g, 'rgba(18,52,56,.38)', sx, 62 + j, 1, 1);
  }
  R(g, '#e2d298', 44, 76, 32, 1); R(g, '#fff6d4', 45, 75, 30, 1);
  // Œil-de-bœuf (coordonnées exactes 57, 68, 6, 3 conservées pour kUsher)
  R(g, '#4e2e66', 55, 66, 10, 7); R(g, '#fff3c6', 56, 67, 8, 5); R(g, '#2e1a3c', 57, 68, 6, 3);
  // Façade lilas en clin 4 tons + ombre sous avant-toit
  R(g, '#6a4c8e', 45, 77, 30, 19);
  R(g, '#b99ad8', 46, 77, 28, 19);
  R(g, '#d0b4ee', 46, 77, 6, 19);
  R(g, '#9674be', 70, 77, 4, 19);
  R(g, '#7c5ca2', 73, 77, 1, 19);
  R(g, 'rgba(46,24,66,.35)', 46, 77, 28, 1);
  for (let y = 80; y < 96; y += 3){ R(g, '#9f7ec4', 46, y, 27, 1); R(g, 'rgba(255,244,255,.24)', 46, y - 1, 24, 1); }
  // Fenêtres-yeux + petits volets gothiques (coordonnées exactes wx=49,64 y=80 conservées pour kUsher)
  for (const wx of [49, 64]){
    R(g, '#4a2e68', wx - 2, 79, 1, 6); R(g, '#4a2e68', wx + 8, 79, 1, 6);
    R(g, '#d8c490', wx - 1, 79, 9, 6); R(g, '#fff6d0', wx - 1, 79, 9, 1);
    R(g, '#ffe47c', wx, 80, 7, 4); R(g, '#fff6b8', wx + 1, 80, 5, 1);
    R(g, '#fff1c0', wx, 80, 1, 1); R(g, '#fff1c0', wx + 6, 80, 1, 1);
    R(g, '#fff1c0', wx, 83, 1, 1); R(g, '#fff1c0', wx + 6, 83, 1, 1);
  }
  // Porte gothique moulurée
  R(g, '#fff4cc', 56, 86, 9, 10); R(g, '#d8c490', 56, 87, 1, 9); R(g, '#d8c490', 64, 87, 1, 9);
  R(g, '#2a160c', 57, 87, 7, 9); R(g, '#4e2c18', 58, 88, 5, 8); R(g, '#6a3e22', 59, 89, 3, 3); R(g, '#e4b858', 62, 92, 1, 1);
  // Fissure Usher en relief
  {
    const crack = [[60, 62], [58, 66], [61, 70], [58, 74], [60, 78], [57, 82], [59, 86], [56, 90], [57, 96]];
    for (let i = 1; i < crack.length; i++){
      const [x0, y0] = crack[i - 1], [x1, y1] = crack[i];
      for (let y = y0; y < y1; y++){
        const x = Math.round(x0 + (x1 - x0) * (y - y0) / (y1 - y0));
        R(g, 'rgba(232,212,252,.55)', x + 1, y, 1, 1);
        R(g, '#241230', x, y, 1, 1);
      }
    }
  }

  // 5. Guirlande « BIENVENUE » (corde galbée, fanions 3 tons + ombre portée)
  for (let x = 99; x < 227; x++){
    const sag = Math.round(Math.sin(((x - 99) / 128) * Math.PI) * 1.4);
    R(g, 'rgba(54,28,12,.22)', x, 6 + sag, 1, 1);
    R(g, x % 4 < 2 ? '#784a20' : '#b27c40', x, 5 + sag, 1, 1);
  }
  const flagC = [
    ['#e4503c', '#f8866c', '#a82c20'],
    ['#3c74c8', '#6ca4f2', '#264d8c'],
    ['#e8b43e', '#ffe07c', '#b4801e'],
    ['#46a458', '#7cd486', '#2c723a'],
    ['#8e58b8', '#be8ae6', '#603482'],
  ];
  'BIENVENUE'.split('').forEach((ch, i) => {
    const x = 104 + i * 13, [mid, hi, sh] = flagC[i % flagC.length];
    const sag = Math.round(Math.sin(((x + 5 - 99) / 128) * Math.PI) * 1.4);
    for (let j = 0; j < 9; j++){
      const inset = Math.floor(j * 5 / 9), w = 10 - inset * 2;
      R(g, 'rgba(46,24,10,.22)', x + inset + 1, 7 + sag + j, w, 1);
      R(g, mid, x + inset, 6 + sag + j, w, 1);
      if (j === 0) R(g, hi, x + inset, 6 + sag, w, 1);
      else if (w > 2){ R(g, hi, x + inset, 6 + sag + j, 1, 1); R(g, sh, x + inset + w - 1, 6 + sag + j, 1, 1); }
    }
    R(g, '#fff2b0', x + 4, 15 + sag, 2, 1); // petit pompon doré au bout du fanion
    T(g, ch, x + 5.3, 9.6 + sag, 4, 'rgba(24,12,18,.55)', 'center', null, '700');
    T(g, ch, x + 5, 9.2 + sag, 4, '#fffdf5', 'center', null, '700');
  });
}
