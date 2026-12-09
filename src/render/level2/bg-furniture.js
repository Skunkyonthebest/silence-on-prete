import { P } from '../../data/palette.js';
import { mulberry32, shade } from '../../engine/utils.js';
import { R, T, mdDither } from '../canvas.js';

export function drawBG2Furniture(g) {
  // 6. Affiche de l'heure du conte : « Le Petit Cthulhu »
  {
    const MX = 160, MY = 19, cx = MX + 31;
    R(g, 'rgba(40,18,10,.30)', MX + 2, MY + 2, 62, 38);
    R(g, '#221218', MX, MY, 62, 38);
    R(g, '#e4b248', MX + 1, MY + 1, 60, 1); R(g, '#9a6820', MX + 1, MY + 36, 60, 1);
    R(g, '#4e327e', MX + 1, MY + 1, 60, 8);
    R(g, '#66469c', MX + 1, MY + 9, 60, 8);
    R(g, '#7e5cb6', MX + 1, MY + 17, 60, 6);
    mdDither(g, '#66469c', MX + 1, MY + 7, 60, 3);
    mdDither(g, '#7e5cb6', MX + 1, MY + 15, 60, 3);
    for (const [x, y] of [[6, 4], [14, 10], [43, 3], [56, 12], [24, 3], [36, 14], [9, 16], [48, 9]]){
      R(g, '#ffe684', MX + x, MY + y, 1, 1);
    }
    R(g, 'rgba(255,244,186,.22)', MX + 49, MY + 2, 6, 8);
    R(g, '#fff6cc', MX + 51, MY + 3, 3, 6); R(g, '#fff6cc', MX + 50, MY + 4, 1, 4); R(g, '#5a3a8e', MX + 52, MY + 4, 2, 4);
    R(g, '#2c5e46', MX + 4, MY + 15, 4, 8); R(g, '#3f7e5c', MX + 5, MY + 14, 2, 9); R(g, '#64b282', MX + 5, MY + 14, 1, 4);
    R(g, '#2c5e46', MX + 8, MY + 18, 3, 5); R(g, '#4b9268', MX + 8, MY + 17, 2, 1);
    R(g, '#2c5e46', MX + 52, MY + 17, 3, 6); R(g, '#4b9268', MX + 52, MY + 16, 2, 1); R(g, '#2c5e46', MX + 55, MY + 20, 2, 3);
    R(g, '#247c80', MX + 1, MY + 23, 60, 9);
    R(g, '#2fa4a2', MX + 1, MY + 23, 60, 5);
    mdDither(g, '#247c80', MX + 1, MY + 27, 60, 2);
    for (let x = 0; x < 60; x += 6){
      R(g, '#66d6d0', MX + 1 + x, MY + 23, 4, 1); R(g, '#c8fff8', MX + 2 + x, MY + 23, 1, 1);
      R(g, '#4ab8b4', MX + 4 + x, MY + 27, 3, 1);
    }
    R(g, '#96346c', cx - 15, MY + 5, 4, 3); R(g, '#d45a9e', cx - 14, MY + 6, 5, 3); R(g, '#f48ec4', cx - 14, MY + 6, 3, 1);
    R(g, '#d45a9e', cx - 12, MY + 9, 4, 3); R(g, '#96346c', cx - 11, MY + 12, 2, 1);
    R(g, '#96346c', cx + 11, MY + 5, 4, 3); R(g, '#d45a9e', cx + 9, MY + 6, 5, 3); R(g, '#f48ec4', cx + 11, MY + 6, 3, 1);
    R(g, '#d45a9e', cx + 8, MY + 9, 4, 3); R(g, '#96346c', cx + 9, MY + 12, 2, 1);
    // Tête ronde 4 tons + sclères exactes pour kAmbient (cx=191, ey=28)
    R(g, '#3b7842', cx - 7, MY + 4, 14, 1);
    R(g, '#6cc26a', cx - 6, MY + 5, 12, 1); R(g, '#6cc26a', cx - 7, MY + 6, 14, 12); R(g, '#6cc26a', cx - 8, MY + 8, 16, 8);
    R(g, '#9ce892', cx - 6, MY + 6, 5, 2); R(g, '#c6f8be', cx - 5, MY + 6, 2, 1);
    R(g, '#4c9c52', cx + 4, MY + 8, 3, 9); R(g, '#3b7842', cx + 6, MY + 9, 2, 7);
    R(g, '#fffdf6', cx - 5, MY + 9, 4, 4); R(g, '#fffdf6', cx + 1, MY + 9, 4, 4);
    R(g, '#ff88a4', cx - 7, MY + 14, 2, 1); R(g, '#ff88a4', cx + 5, MY + 14, 2, 1);
    for (let i = 0; i < 4; i++){
      const tx = cx - 5 + i * 3, h = 7 + (i % 2) * 2;
      R(g, '#4c9c52', tx + 1, MY + 17, 1, h);
      R(g, '#6cc26a', tx, MY + 17, 2, h);
      R(g, '#8ce086', tx, MY + 17, 1, 3);
      R(g, '#6cc26a', tx + (i < 2 ? -1 : 1), MY + 17 + h - 1, 2, 1);
      R(g, '#ffc0d4', tx, MY + 19, 1, 1); R(g, '#ffc0d4', tx + 1, MY + 21 + (i % 2), 1, 1);
    }
    R(g, '#e4b248', MX + 1, MY + 32, 60, 5); R(g, '#fce08a', MX + 1, MY + 32, 60, 1); R(g, '#b07c22', MX + 1, MY + 36, 60, 1);
    T(g, 'LE PETIT CTHULHU', cx, MY + 35, 3.6, '#231610', 'center', null, '700');
  }

  // 7. Fauteuil capitonné du Horla (Maupassant) + guéridon avec napperon en dentelle
  {
    const FX = 104;
    R(g, 'rgba(38,16,12,.28)', FX + 2, 109, 31, 2);
    R(g, 'rgba(40,18,10,.26)', FX + 3, 70, 30, 1);
    R(g, '#4e2c14', FX + 2, 60, 30, 10); R(g, '#c29034', FX + 3, 61, 28, 8);
    R(g, '#ebb84e', FX + 3, 61, 28, 6); R(g, '#fff2b0', FX + 3, 61, 28, 1);
    R(g, '#6a4018', FX + 4, 62, 1, 1); R(g, '#6a4018', FX + 29, 62, 1, 1);
    T(g, 'LE HORLA', FX + 17, 65.5, 4.6, '#24140e', 'center', null, '700');
    R(g, '#6a182c', FX + 5, 69, 24, 2);
    R(g, '#cf445e', FX + 6, 70, 22, 2); R(g, '#ee7088', FX + 7, 70, 20, 1);
    R(g, '#c43e58', FX + 4, 72, 26, 24);
    R(g, '#a42e46', FX + 4, 88, 26, 8);
    mdDither(g, '#a42e46', FX + 4, 85, 26, 4);
    R(g, '#7c1e34', FX + 4, 94, 26, 2);
    R(g, '#e4627a', FX + 5, 72, 2, 20); R(g, '#8c243a', FX + 28, 72, 2, 22);
    for (const [x, y] of [[11, 77], [17, 77], [23, 77], [14, 84], [20, 84], [11, 90], [23, 90]]){
      R(g, '#6e182a', FX + x, y, 2, 1); R(g, '#f28298', FX + x, y + 1, 1, 1);
    }
    for (const ax of [FX, FX + 28]){
      R(g, '#7e2034', ax, 80, 6, 23);
      R(g, '#bc3a52', ax + 1, 80, 4, 22);
      R(g, '#ee7088', ax, 80, 6, 2);
      R(g, '#ffa4b8', ax + 1, 80, 4, 1);
      R(g, '#96283e', ax + 4, 82, 2, 20);
    }
    R(g, '#e6647e', FX + 6, 95, 22, 5); R(g, '#ff98ac', FX + 6, 95, 4, 1); R(g, '#ff98ac', FX + 24, 95, 4, 1);
    R(g, '#9e2a42', FX + 10, 96, 14, 2); R(g, '#7c1c30', FX + 12, 97, 10, 1);
    R(g, '#982a40', FX + 2, 100, 30, 6); R(g, '#d24c66', FX + 2, 100, 30, 1); R(g, '#6c1a2c', FX + 2, 105, 30, 1);
    for (let sx = FX + 5; sx <= FX + 28; sx += 4) R(g, '#f4ca62', sx, 102, 1, 1);
    R(g, '#4c2c16', FX + 3, 106, 3, 4); R(g, '#88542a', FX + 3, 106, 1, 4);
    R(g, '#4c2c16', FX + 28, 106, 3, 4); R(g, '#88542a', FX + 28, 106, 1, 4);
    // Guéridon bois tourné + petit napperon dentelle sous la carafe
    R(g, 'rgba(38,16,12,.26)', 140, 109, 13, 2);
    R(g, '#4e2c14', 139, 94, 14, 3); R(g, '#cc9456', 140, 94, 12, 1); R(g, '#966230', 140, 95, 12, 1);
    R(g, '#fffbf0', 141, 94, 10, 1); R(g, '#e8dec4', 142, 95, 8, 1); // napperon blanc
    R(g, '#5c3618', 141, 97, 2, 13); R(g, '#946234', 141, 97, 1, 13);
    R(g, '#5c3618', 149, 97, 2, 13); R(g, '#946234', 149, 97, 1, 13);
    R(g, '#764822', 142, 106, 8, 1);
  }

  // 8. Panneau « ESPACE JEUNESSE » + 3 bacs à albums bois biseauté (ombrages shade() corrigés !)
  R(g, 'rgba(38,18,10,.28)', 159, 73, 74, 2);
  R(g, '#203e74', 158, 62, 74, 11); R(g, '#396ec0', 159, 63, 72, 9); R(g, '#6ea4f2', 159, 63, 72, 1);
  R(g, 'rgba(255,250,240,.58)', 160, 64, 70, 7); R(g, '#3466b4', 161, 65, 68, 5);
  for (const [rx, ry] of [[160, 64], [229, 64], [160, 70], [229, 70]]) R(g, '#f8d468', rx, ry, 1, 1);
  T(g, 'ESPACE JEUNESSE', 195.4, 68.3, 5, '#193260', 'center', null, '700');
  T(g, 'ESPACE JEUNESSE', 195, 67.9, 5, '#fffdf6', 'center', null, '700');

  const r = mulberry32(77);
  const binTagC = ['#58b862', '#d9523f', '#8a5aa8'];
  for (let i = 0; i < 3; i++){
    const x = 158 + i * 25;
    R(g, 'rgba(38,18,10,.28)', x + 1, 109, 24, 2);
    R(g, '#361c0e', x, 80, 24, 30);
    R(g, '#522e18', x + 1, 81, 22, 10);
    for (let j = 0; j < 3; j++){
      const c = P.spines[Math.floor(r() * P.spines.length)], bx = x + 2 + j * 7;
      R(g, '#1e1214', bx - 1, 81, 8, 10);
      R(g, c, bx, 82, 6, 9);
      R(g, shade(c, .26), bx, 82, 6, 1);
      R(g, shade(c, -.24), bx + 5, 82, 1, 9);
      R(g, '#fffaf0', bx + 1, 84, 4, 3);
      R(g, shade(c, -.18), bx + 2, 85, 2, 1);
      R(g, '#f4d270', bx + 1, 88, 4, 1);
    }
    // Façade chêne biseautée à panneau creusé + étiquette de catégorie + poignée laiton
    R(g, '#9a6636', x, 90, 24, 20);
    R(g, '#d8a468', x, 90, 24, 2); R(g, '#f2ca8e', x + 1, 90, 22, 1);
    R(g, '#764a22', x, 108, 24, 2); R(g, '#5a3416', x + 23, 90, 1, 20);
    R(g, '#663e1c', x + 3, 94, 18, 12);
    R(g, '#b27a46', x + 4, 95, 16, 10);
    R(g, '#cc965e', x + 4, 104, 16, 1);
    R(g, binTagC[i], x + 6, 96, 12, 2); R(g, shade(binTagC[i], .28), x + 6, 96, 12, 1);
    R(g, '#f4cf6a', x + 10, 100, 4, 1); R(g, '#8c5c18', x + 10, 101, 4, 1);
  }

  // Citrouille côtelée sur le dernier bac (yeux 223,74 & 227,74 + bouche 224,77 exacts pour kAmbient)
  R(g, 'rgba(34,14,8,.3)', 221, 79, 10, 2);
  R(g, '#345e2c', 225, 69, 2, 3); R(g, '#68ae56', 226, 69, 2, 1);
  R(g, '#983c12', 220, 72, 12, 8);
  R(g, '#e8782c', 221, 71, 10, 9);
  R(g, '#ffa04c', 222, 71, 3, 8); R(g, '#ffc880', 222, 72, 1, 4);
  R(g, '#c4581a', 225, 71, 2, 9); R(g, '#c4581a', 229, 72, 2, 7);
  R(g, '#3a1608', 223, 74, 2, 2); R(g, '#3a1608', 227, 74, 2, 2); R(g, '#3a1608', 224, 77, 4, 1);

  // 9. Fenêtre sous la pluie : ciel d'orage tramé, Tour de l'Europe, menuiseries et rideaux velours rose
  R(g, 'rgba(38,18,10,.26)', 239, 80, 44, 3);
  R(g, '#b8ae9c', 238, 20, 44, 60); R(g, '#fffdf6', 238, 20, 44, 2); R(g, '#f4efe4', 239, 21, 42, 58);
  R(g, '#4b5c7a', 241, 23, 38, 12);
  R(g, '#607392', 241, 35, 38, 14);
  R(g, '#7689a8', 241, 49, 38, 16);
  R(g, '#8e9fb8', 241, 65, 38, 12);
  mdDither(g, '#607392', 241, 33, 38, 3);
  mdDither(g, '#7689a8', 241, 47, 38, 3);
  mdDither(g, '#8e9fb8', 241, 63, 38, 3);
  R(g, 'rgba(220,234,250,.18)', 243, 28, 14, 3); R(g, 'rgba(220,234,250,.15)', 260, 32, 16, 2);
  R(g, '#4e5b74', 241, 70, 14, 7); R(g, '#404d66', 243, 67, 8, 10); R(g, '#4e5b74', 271, 71, 8, 6);
  R(g, '#ffe082', 245, 71, 1, 2); R(g, '#ffe082', 249, 73, 1, 1); R(g, '#ffe082', 274, 73, 1, 2);
  // Au loin, la Tour de l'Europe… toujours penchée
  {
    const SY = 34, ox = y => 264 + Math.round((77 - y) * .17);
    for (let y = SY + 5; y < 77; y++){
      const x = ox(y);
      R(g, '#76746c', x - 5, y, 11, 1);
      R(g, '#a4a094', x - 5, y, 8, 1);
      R(g, '#d6d2c4', x - 5, y, 3, 1);
      R(g, '#f2eee2', x - 5, y, 1, 1);
      if ((y - SY) % 3 === 1){
        R(g, '#363e52', x - 4, y, 2, 1); R(g, '#363e52', x - 1, y, 3, 1); R(g, '#363e52', x + 3, y, 2, 1);
      }
    }
    for (const [dx, y, c] of [[0, 46, '#ffe082'], [-3, 58, '#8effa4'], [3, 67, '#ffe082'], [-4, 52, '#ffe082'], [2, 55, '#fff4b8']]) R(g, c, ox(y) + dx, y, 1, 1);
    R(g, '#f0ece0', ox(SY) - 6, SY, 13, 1);
    R(g, '#2e384e', ox(SY + 1) - 7, SY + 1, 15, 2);
    R(g, '#6688b4', ox(SY + 1) - 6, SY + 1, 4, 1);
    R(g, '#e6e2d6', ox(SY + 3) - 7, SY + 3, 15, 1);
    R(g, '#9a968a', ox(SY + 4) - 4, SY + 4, 9, 1);
    for (let y = SY - 5; y < SY; y++) R(g, y === SY - 5 ? '#ff7466' : '#6c6c68', ox(y), y, 1, 1);
  }
  R(g, 'rgba(30,40,60,.28)', 261, 23, 1, 54); R(g, 'rgba(30,40,60,.28)', 241, 50, 38, 1);
  R(g, '#fffef8', 259, 23, 1, 54); R(g, '#dcd4c4', 260, 23, 1, 54);
  R(g, '#fffef8', 241, 48, 38, 1); R(g, '#dcd4c4', 241, 49, 38, 1);
  R(g, '#fffef8', 236, 78, 48, 1); R(g, '#e4dccb', 236, 79, 48, 2); R(g, '#aba08e', 236, 81, 48, 1);
  for (const cx of [233, 281]){
    R(g, 'rgba(42,18,16,.24)', cx + (cx < 250 ? 6 : -1), 17, 1, 67);
    R(g, '#762e48', cx, 16, 6, 68);
    R(g, '#c46284', cx + 1, 16, 4, 68);
    R(g, '#e890b0', cx + 1, 16, 1, 68);
    R(g, '#9a4060', cx + 3, 16, 1, 68);
    R(g, '#e890b0', cx + 4, 16, 1, 68);
    R(g, '#66243c', cx, 83, 6, 1);
    R(g, '#e8bc54', cx, 56, 6, 2); R(g, '#fff2b0', cx + 1, 56, 4, 1);
    R(g, '#f0c864', cx + 1, 84, 4, 1); // frange dorée au bas des rideaux
  }
  R(g, '#3e2010', 229, 14, 62, 3); R(g, '#88542a', 230, 14, 60, 1); R(g, '#b87c44', 231, 14, 58, 1);
  R(g, '#f0c458', 228, 14, 2, 3); R(g, '#fff2b0', 228, 14, 1, 1);
  R(g, '#f0c458', 290, 14, 2, 3); R(g, '#fff2b0', 290, 14, 1, 1);
  for (const rx of [234, 237, 282, 285]) R(g, '#f0c458', rx, 14, 1, 3);
}
