import { H4, W } from '../../data/level1-config.js';
import { P } from '../../data/palette.js';
import { S } from '../../engine/runtime.js';
import { RM, mulberry32, shade } from '../../engine/utils.js';
import { G } from '../../entities/state.js';
import { R, T, ctx } from '../canvas.js';

export function drawBG4(g){
  const r4 = mulberry32(1700), pick4 = a => a[Math.floor(r4() * a.length)];

  // 1. Mur de la salle de réunion (hauteur étendue 320×200) : papier peint rayé à losanges dorés & ombres d'angle
  R(g, '#e0d3b6', 0, 0, W, 136);
  R(g, '#d6c7a5', 0, 72, W, 38);
  for (let x = 2; x < W; x += 8){
    R(g, '#cfc09b', x, 6, 3, 102);
    R(g, '#e9dfc5', x + 3, 6, 1, 102);
    for (let y = 14; y < 102; y += 16){
      if (((x >> 3) + (y >> 4)) % 2 === 0){
        R(g, 'rgba(150,116,66,.18)', x + 1, y, 1, 2);
        R(g, 'rgba(255,244,210,.22)', x + 2, y, 1, 1);
      }
    }
  }
  // Ombres d'angle latérales douces pour donner du volume à la pièce
  for (let i = 0; i < 12; i++){
    const a = ((12 - i) / 12 * .14).toFixed(3);
    R(g, `rgba(28,18,12,${a})`, i, 6, 1, 102);
    R(g, `rgba(28,18,12,${a})`, W - 1 - i, 6, 1, 102);
  }
  // Corniche bois sculptée au plafond + corbeaux
  R(g, '#361f12', 0, 0, W, 3);
  R(g, P.woodD, 0, 3, W, 2);
  R(g, P.woodL, 0, 5, W, 1);
  for (let x = 8; x < W; x += 24){ R(g, '#4f2f1c', x, 5, 3, 2); R(g, '#9a6842', x, 5, 2, 1); }
  R(g, 'rgba(0,0,0,.18)', 0, 6, W, 2);

  // 2. Lambris bois mouluré avec reliefs, ombres portées et plinthe
  R(g, '#4b2d1a', 0, 107, W, 2);
  R(g, '#c28b5c', 0, 108, W, 1);
  R(g, P.wood, 0, 109, W, 25);
  for (let x = 2; x < W; x += 18){
    R(g, P.woodD, x, 112, 15, 1); R(g, P.woodD, x, 112, 1, 19);
    R(g, '#9a6540', x + 1, 113, 14, 18);
    R(g, '#845232', x + 3, 115, 10, 14);
    R(g, '#b27a52', x + 3, 115, 10, 1); R(g, '#6a3f24', x + 3, 128, 10, 1);
    R(g, P.woodL, x + 1, 131, 14, 1); R(g, P.woodL, x + 15, 112, 1, 20);
  }
  R(g, '#3b2214', 0, 134, W, 3); R(g, 'rgba(0,0,0,.24)', 0, 137, W, 3);

  // 3. Parquet en chêne chaleureux à lames variées (y = 137..200) & grand tapis brodé
  const planks = [P.floorA, P.floorB, '#ac7c50', '#9a6c44'];
  for (let i = 0; i < 16; i++){
    const y = 137 + i * 4;
    R(g, i % 2 ? P.floorA : P.floorB, 0, y, W, 4);
    for (let x = -((i * 11) % 24); x < W; x += 24){
      const col = pick4(planks);
      R(g, col, x + 1, y + 1, 23, 3);
      R(g, shade(col, .08), x + 1, y + 1, 22, 1);
      R(g, P.floorJ, x, y, 1, 4);
    }
    R(g, 'rgba(0,0,0,.11)', 0, y, W, 1);
  }
  // Tapis bordeaux et or agrandi avec double frise, médaillons ouvragés et franges
  R(g, 'rgba(0,0,0,.22)', 51, 150, 218, 44);
  R(g, P.rugD, 52, 148, 216, 44);
  R(g, '#dfb252', 53, 149, 214, 42);
  R(g, P.rug, 55, 151, 210, 38);
  R(g, '#66202a', 56, 152, 208, 1); R(g, '#66202a', 56, 187, 208, 1);
  R(g, '#c89a40', 57, 153, 2, 2); R(g, '#c89a40', 261, 153, 2, 2);
  R(g, '#c89a40', 57, 185, 2, 2); R(g, '#c89a40', 261, 185, 2, 2);
  for (const ry of [160, 174]){
    for (let x = 62; x < 258; x += 14){
      R(g, P.rugD, x, ry, 6, 6);
      R(g, '#dfb252', x + 1, ry + 1, 4, 4);
      R(g, '#8c2d3c', x + 2, ry + 2, 2, 2);
      R(g, '#f5d988', x + 2, ry + 2, 1, 1);
    }
  }
  for (let y = 150; y < 190; y += 2){ R(g, '#f4ebd4', 50, y, 2, 1); R(g, '#f4ebd4', 268, y, 2, 1); }

  // 4. Deux suspensions municipales en laiton et verre opale encadrant l'écran
  for (const lx of [74, 236]){
    R(g, P.ink, lx - 1, 3, 2, 8); R(g, P.brassD, lx - 1, 4, 1, 6);
    R(g, P.brassD, lx - 3, 10, 6, 2); R(g, '#f5d476', lx - 2, 10, 4, 1);
    R(g, P.brass, lx - 6, 11, 12, 2); R(g, '#ffe69a', lx - 5, 11, 8, 1);
    R(g, '#fff9e4', lx - 5, 13, 10, 2);
    R(g, '#ffe49e', lx - 3, 14, 6, 1); R(g, '#ffffff', lx - 1, 13, 2, 1);
  }

  // 5. Haute fenêtre crépusculaire à gauche (y = 22..96) : ciel étoilé, Mulhouse, rideaux & fougère
  R(g, 'rgba(0,0,0,.20)', 10, 24, 40, 74);
  R(g, P.woodD, 10, 22, 38, 74); R(g, '#7c4e2d', 11, 23, 36, 72);
  // Dégradé crépusculaire 7 bandes lissé
  R(g, '#121a34', 12, 24, 34, 13);
  R(g, '#1a2748', 12, 37, 34, 12);
  R(g, '#263a60', 12, 49, 34, 12);
  R(g, '#3d5478', 12, 61, 34, 10);
  R(g, '#69627a', 12, 71, 34, 8);
  R(g, '#9a7164', 12, 79, 34, 7);
  R(g, '#c48e66', 12, 86, 34, 8);
  // Nuages crépusculaires discrets
  R(g, 'rgba(180,152,168,.24)', 14, 67, 12, 2); R(g, 'rgba(218,172,148,.22)', 30, 74, 13, 2);
  // Croissant de lune avec halo
  R(g, 'rgba(255,232,165,.22)', 35, 28, 8, 8);
  R(g, '#faeaac', 37, 30, 4, 4); R(g, '#121a34', 39, 30, 2, 3);
  // Silhouette des toits de Mulhouse & flèche du Temple Saint-Étienne
  R(g, '#1b2234', 12, 80, 10, 14); R(g, '#253048', 14, 78, 6, 2);
  R(g, '#141a29', 22, 75, 9, 19); R(g, '#141a29', 24, 71, 5, 4); R(g, '#141a29', 26, 61, 1, 10); R(g, '#141a29', 25, 67, 3, 4);
  R(g, '#1d2638', 31, 81, 15, 13); R(g, '#28344e', 34, 79, 8, 2);
  // Fenêtres chaudes allumées dans la ville
  R(g, '#ffd47e', 15, 83, 2, 2); R(g, '#ffbe5c', 18, 87, 1, 2);
  R(g, '#ffd47e', 25, 79, 2, 2); R(g, '#ffd47e', 25, 85, 2, 2);
  R(g, '#ffbe5c', 35, 84, 2, 2); R(g, '#ffd47e', 40, 87, 2, 2);
  // Reflets vitre et croisillons moulurés
  R(g, 'rgba(255,255,255,.24)', 15, 35, 1, 12); R(g, 'rgba(255,255,255,.24)', 16, 33, 1, 2);
  R(g, 'rgba(255,255,255,.15)', 33, 62, 1, 8);
  R(g, P.woodD, 28, 24, 3, 70); R(g, P.woodL, 29, 24, 1, 70);
  R(g, P.woodD, 12, 57, 34, 3); R(g, P.woodL, 12, 58, 34, 1);
  // Tringle en laiton + longs rideaux velours émeraude drapés avec embrasses et galons dorés
  R(g, P.brassD, 6, 20, 46, 2); R(g, '#f4d272', 6, 20, 46, 1);
  R(g, '#1b342a', 7, 21, 7, 74); R(g, '#2c5243', 8, 22, 4, 72); R(g, '#427560', 9, 22, 1, 72);
  R(g, '#d8aa44', 13, 22, 1, 72); R(g, '#f0c85e', 7, 65, 7, 2); R(g, '#ffe694', 12, 67, 2, 2);
  R(g, '#1b342a', 44, 21, 7, 74); R(g, '#2c5243', 46, 22, 4, 72); R(g, '#427560', 48, 22, 1, 72);
  R(g, '#d8aa44', 44, 22, 1, 72); R(g, '#f0c85e', 44, 65, 7, 2); R(g, '#ffe694', 44, 67, 2, 2);
  // Rebord mouluré + pot en terre cuite garni d'une fougère + petit livre posé
  R(g, P.woodL, 7, 94, 44, 3); R(g, '#c28c5c', 7, 94, 44, 1); R(g, P.woodD, 7, 97, 44, 1); R(g, 'rgba(0,0,0,.18)', 7, 98, 44, 1);
  R(g, '#4f2c48', 15, 91, 9, 3); R(g, '#f0e2c0', 16, 92, 7, 1); R(g, '#e0b04a', 15, 91, 1, 3);
  R(g, '#8e3f20', 37, 89, 7, 5); R(g, '#c25e34', 37, 89, 7, 2); R(g, '#da7c50', 38, 89, 2, 4);
  R(g, '#2d6837', 35, 85, 4, 4); R(g, '#4c9858', 38, 82, 4, 7); R(g, '#74cc6e', 39, 83, 2, 4); R(g, '#3d7c45', 42, 85, 4, 4);

  // 6. Tableau « Le Château » de Franz Kafka dans un cadre doré ouvragé + liseuse laiton
  { const KX0 = 56, KY0 = 28;
    R(g, P.brassD, KX0 + 8, KY0 - 4, 14, 2); R(g, '#ffe69e', KX0 + 10, KY0 - 2, 10, 1);
    R(g, 'rgba(255,232,165,.18)', KX0 + 2, KY0, 26, 28);
    R(g, 'rgba(0,0,0,.26)', KX0 + 1, KY0 + 1, 30, 40);
    R(g, P.brassD, KX0, KY0, 30, 40); R(g, P.brass, KX0 + 1, KY0 + 1, 28, 38);
    R(g, '#fff2bc', KX0 + 1, KY0 + 1, 28, 1); R(g, '#fff2bc', KX0 + 1, KY0 + 1, 1, 38);
    R(g, '#4f3a18', KX0 + 2, KY0 + 2, 26, 36);
    R(g, '#20223a', KX0 + 3, KY0 + 3, 24, 11);
    R(g, '#383456', KX0 + 3, KY0 + 12, 24, 10);
    R(g, '#5a5072', KX0 + 3, KY0 + 19, 24, 4);
    R(g, '#e0e8f2', KX0 + 3, KY0 + 22, 24, 15); R(g, '#bcc8d8', KX0 + 3, KY0 + 26, 24, 11);
    R(g, '#181522', KX0 + 6, KY0 + 14, 6, 10); R(g, '#181522', KX0 + 7, KY0 + 9, 4, 5); R(g, '#181522', KX0 + 8, KY0 + 6, 2, 3);
    R(g, '#241f32', KX0 + 12, KY0 + 16, 7, 8); R(g, '#181522', KX0 + 14, KY0 + 11, 4, 5); R(g, '#181522', KX0 + 15, KY0 + 8, 2, 3);
    R(g, '#181522', KX0 + 19, KY0 + 17, 5, 7); R(g, '#2c283e', KX0 + 20, KY0 + 14, 2, 3);
    R(g, '#1e302c', KX0 + 4, KY0 + 23, 3, 4); R(g, '#1e302c', KX0 + 22, KY0 + 24, 3, 4);
    R(g, 'rgba(232,238,248,.55)', KX0 + 4, KY0 + 23, 22, 2);
    R(g, '#8d7c6a', KX0 + 12, KY0 + 27, 3, 2); R(g, '#8d7c6a', KX0 + 10, KY0 + 29, 4, 3); R(g, '#8d7c6a', KX0 + 8, KY0 + 32, 5, 5);
    R(g, '#1d1612', KX0 + 11, KY0 + 31, 2, 4); R(g, '#d8c4a6', KX0 + 11, KY0 + 30, 2, 1);
    R(g, P.ink, KX0 + 1, KY0 + 41, 28, 7); R(g, P.brassD, KX0 + 2, KY0 + 41, 26, 6);
    R(g, P.brass, KX0 + 2, KY0 + 41, 26, 1);
    T(g, 'KAFKA·CHÂTEAU', KX0 + 15, KY0 + 44.3, 3.0, '#fff4d0', 'center', null, '700');
  }

  // 7. Grand écran motorisé de vidéoprojecteur (y = 24..102)
  R(g, 'rgba(0,0,0,.24)', 95, 22, 132, 4);
  R(g, P.ink, 93, 18, 134, 7);
  R(g, '#393c46', 94, 19, 132, 5); R(g, '#707688', 94, 19, 132, 1); R(g, '#23252c', 94, 23, 132, 1);
  R(g, P.brass, 95, 20, 2, 3); R(g, P.brass, 223, 20, 2, 3);
  R(g, 'rgba(0,0,0,.22)', 99, 26, 125, 76);
  R(g, '#24242b', 97, 24, 126, 78);                        // bordure cinéma noire
  R(g, '#f2ead8', 99, 25, 122, 75);
  R(g, '#c9bea0', 97, 101, 126, 2); R(g, '#525664', 97, 102, 126, 1);
  R(g, P.ink, 159, 103, 2, 3); R(g, P.brass, 158, 105, 4, 2); R(g, '#24242b', 159, 106, 2, 1);

  // 8. Horloge murale ronde en acajou et laiton (cy = 38)
  for (let dy = -9; dy <= 9; dy++){ const w = Math.floor(Math.sqrt(81.5 - dy * dy)); R(g, 'rgba(0,0,0,.20)', 257 - w, 39 + dy, w * 2 + 1, 1); }
  for (let dy = -9; dy <= 9; dy++){ const w = Math.floor(Math.sqrt(81.5 - dy * dy)); R(g, P.woodD, 256 - w, 38 + dy, w * 2 + 1, 1); }
  for (let dy = -8; dy <= 8; dy++){ const w = Math.floor(Math.sqrt(64.5 - dy * dy)); R(g, '#cfa042', 256 - w, 38 + dy, w * 2 + 1, 1); }
  for (let dy = -7; dy <= 7; dy++){ const w = Math.floor(Math.sqrt(49.5 - dy * dy)); R(g, '#faf4e2', 256 - w, 38 + dy, w * 2 + 1, 1); }
  for (let h = 0; h < 12; h++){
    const a = (h / 12) * Math.PI * 2;
    R(g, h % 3 === 0 ? P.ink : '#8c7e6a', 256 + Math.round(Math.cos(a) * 5.6), 38 + Math.round(Math.sin(a) * 5.6), 1, 1);
  }
  R(g, 'rgba(255,255,255,.72)', 252, 34, 3, 1); R(g, 'rgba(255,255,255,.5)', 251, 35, 1, 2);

  // 9. Tableau d'affichage en liège texturé agrandi à droite (y = 28..84)
  R(g, 'rgba(0,0,0,.22)', 277, 29, 36, 56);
  R(g, P.woodD, 276, 28, 36, 56); R(g, '#b88254', 276, 28, 36, 1); R(g, P.wood, 276, 28, 1, 56);
  R(g, '#c4945a', 278, 30, 32, 52); R(g, '#a47740', 278, 30, 32, 2);
  for (let i = 0; i < 58; i++){
    R(g, r4() < .5 ? 'rgba(92,56,24,.18)' : 'rgba(255,232,190,.20)', 279 + Math.floor(r4() * 30), 32 + Math.floor(r4() * 48), 1, 1);
  }
  R(g, 'rgba(0,0,0,.16)', 282, 35, 12, 16);
  R(g, '#fffaf0', 281, 34, 12, 16); R(g, '#a8321f', 281, 34, 12, 3); R(g, P.ink, 283, 39, 8, 1); R(g, '#8a7a6a', 283, 42, 7, 1); R(g, '#8a7a6a', 283, 45, 6, 1);
  R(g, P.red, 286, 33, 2, 2); R(g, '#ff9a8a', 286, 33, 1, 1);
  R(g, 'rgba(0,0,0,.16)', 296, 39, 12, 13);
  R(g, '#ffe88a', 295, 38, 12, 13); R(g, '#b89432', 297, 42, 8, 1); R(g, '#c8443a', 297, 45, 6, 1);
  R(g, '#3d6fb6', 300, 37, 2, 2); R(g, '#9fd3e6', 300, 37, 1, 1);
  // petit fil rouge reliant deux punaises (esprit dossier Kafka)
  R(g, 'rgba(184,50,36,.65)', 288, 34, 4, 1); R(g, 'rgba(184,50,36,.65)', 292, 35, 4, 1); R(g, 'rgba(184,50,36,.65)', 296, 36, 4, 1);
  R(g, 'rgba(0,0,0,.16)', 284, 55, 22, 15);
  R(g, '#e0eed8', 283, 54, 22, 15); R(g, '#2e6644', 283, 54, 22, 2);
  R(g, '#4f9a5a', 286, 59, 4, 7); R(g, '#e0b04a', 292, 61, 4, 5); R(g, '#c8443a', 298, 58, 4, 8);
  R(g, P.brass, 293, 53, 2, 2);
  R(g, 'rgba(0,0,0,.14)', 286, 73, 18, 7);
  R(g, '#f4e0e8', 285, 72, 18, 7); R(g, '#8c2b52', 287, 74, 12, 1); R(g, '#8c2b52', 287, 76, 8, 1); R(g, P.red, 293, 71, 2, 2);

  // 10. Desserte à café et viennoiseries à gauche (y = 115..138)
  R(g, 'rgba(0,0,0,.26)', 11, 136, 46, 3);
  R(g, P.woodD, 11, 116, 46, 20);
  R(g, P.wood, 12, 117, 44, 18); R(g, '#bc8456', 12, 117, 44, 2);
  R(g, '#f0c85e', 11, 115, 46, 1); R(g, P.brassD, 11, 115, 1, 3); R(g, P.brassD, 56, 115, 1, 3);
  R(g, P.woodD, 14, 119, 3, 17); R(g, P.woodD, 51, 119, 3, 17);
  R(g, '#4a2c19', 17, 129, 34, 2); R(g, '#ece0c8', 22, 125, 10, 4); R(g, '#cfc0a0', 35, 126, 8, 3);
  R(g, P.ink, 14, 136, 3, 2); R(g, P.ink, 51, 136, 3, 2); R(g, '#f0c85e', 15, 136, 1, 1); R(g, '#f0c85e', 52, 136, 1, 1);
  // Thermos inox brillant + tasses + boîte de viennoiseries
  R(g, P.ink, 17, 105, 8, 12); R(g, P.metalL, 18, 106, 6, 10); R(g, '#f4fafe', 19, 107, 2, 8);
  R(g, P.metalD, 19, 104, 4, 2); R(g, P.red, 18, 109, 6, 2); R(g, P.ink, 15, 108, 2, 5);
  R(g, '#fffaf0', 26, 112, 4, 4); R(g, '#5a3620', 27, 112, 2, 1); R(g, '#d8ccb0', 25, 115, 6, 1);
  R(g, '#d6b482', 32, 111, 20, 6); R(g, '#f2dfb8', 33, 112, 18, 4);
  R(g, '#c47b2b', 34, 112, 5, 3); R(g, '#ffe8b4', 35, 112, 2, 1);
  R(g, '#b06822', 41, 112, 6, 3); R(g, '#6a3818', 42, 113, 4, 1); R(g, '#ffe09a', 42, 112, 2, 1);

  // 11. Coussin en velours capitonné avec pompons dorés pour Pluton à gauche
  R(g, 'rgba(0,0,0,.32)', 25, 162, 26, 3);
  R(g, P.ink, 27, 153, 22, 10);
  R(g, P.rugD, 28, 154, 20, 8); R(g, P.rug, 29, 154, 18, 6); R(g, '#c84456', 30, 155, 14, 2); R(g, '#e06678', 32, 155, 8, 1);
  R(g, '#f0c85e', 28, 158, 20, 1); R(g, '#ffe690', 26, 160, 2, 2); R(g, '#ffe690', 48, 160, 2, 2);
}
export function drawAtmosphere4(){
  // Poussières dorées flottantes dans la salle éclairée par les suspensions
  if (!RM){
    for (let i = 0; i < 12; i++){
      const mx = ((i * 41 + G.clk * (2.2 + (i % 3) * .8)) % (W - 24)) + 12;
      const my = 18 + ((i * 29) % 130) + Math.sin(G.clk * 1.1 + i) * 3;
      const a = .14 + .12 * Math.sin(G.clk * 2.2 + i * 1.5);
      R(ctx, `rgba(255,244,204,${a.toFixed(2)})`, mx, my, 1, 1);
    }
  }
  // Vignettage crépusculaire doux + fines scanlines 16-bit
  const vg = ctx.createRadialGradient(W * S * .5, H4 * S * .45, H4 * S * .38, W * S * .5, H4 * S * .5, W * S * .68);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(18,12,8,.22)');
  ctx.fillStyle = vg; ctx.fillRect(0, 0, W * S, H4 * S);
  ctx.fillStyle = 'rgba(0,0,0,.032)';
  for (let y = 0; y < H4 * S; y += 2) ctx.fillRect(0, y, W * S, 1);
}
