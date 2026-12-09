import { W } from '../../data/level1-config.js';
import { S } from '../../engine/runtime.js';
import { mulberry32 } from '../../engine/utils.js';
import { R, T, ctx, mdDither } from '../canvas.js';

export function p6Glow(x, y, rad, c1, c2){
  const gr = ctx.createRadialGradient(x * S, y * S, 0, x * S, y * S, rad * S);
  gr.addColorStop(0, c1);
  gr.addColorStop(.52, c2);
  gr.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = gr;
  ctx.fillRect((x - rad) * S, (y - rad) * S, rad * 2 * S, rad * 2 * S);
}
export function drawBG6(g){
  const r6 = mulberry32(1884);

  // 1. Mur baroque 16-bit Sega Mega Drive : dégradé tramé prune-indigo -> bordeaux velours
  R(g, '#160818', 0, 0, W, 18);
  mdDither(g, '#281026', 0, 12, W, 8);
  R(g, '#281026', 0, 18, W, 18);
  mdDither(g, '#3e162e', 0, 30, W, 8);
  R(g, '#3e162e', 0, 36, W, 20);
  mdDither(g, '#541c38', 0, 50, W, 8);
  R(g, '#541c38', 0, 56, W, 20);
  // Rayures damassées verticales + losanges brodés dorés
  for (let x = 22; x < W - 22; x += 12){
    R(g, 'rgba(18,5,16,.38)', x, 8, 4, 62);
    R(g, 'rgba(148,44,78,.24)', x + 4, 8, 1, 62);
    for (let y = 14; y < 66; y += 14){
      const ox = ((y / 14) | 0) % 2 ? 0 : 6;
      R(g, 'rgba(244,198,74,.14)', x + ox, y, 2, 1);
      R(g, 'rgba(244,198,74,.20)', x + ox - 1, y + 1, 4, 1);
      R(g, 'rgba(244,198,74,.14)', x + ox, y + 2, 2, 1);
    }
  }

  // 2. Niche cintrée centrale bleu nuit velours & rayons dorés derrière le Président
  for (let dy = -34; dy <= 0; dy++){
    const half = Math.round(Math.sqrt(Math.max(0, 52 * 52 - (dy * 1.45) * (dy * 1.45))));
    const y = 72 + dy;
    R(g, '#12081e', 160 - half - 3, y, (half + 3) * 2, 1);
    R(g, '#9a6418', 160 - half - 2, y, (half + 2) * 2, 1);
    R(g, '#f4c848', 160 - half - 1, y, (half + 1) * 2, 1);
    R(g, dy < -20 ? '#120b28' : dy < -8 ? '#1b133c' : '#281d54', 160 - half, y, half * 2, 1);
    if (dy % 2 === 0 && half > 8){
      R(g, 'rgba(248,206,82,.16)', 160 - Math.round(half * .68), y, 2, 1);
      R(g, 'rgba(248,206,82,.16)', 160 + Math.round(half * .68) - 2, y, 2, 1);
      if (half > 22){
        R(g, 'rgba(248,206,82,.10)', 160 - Math.round(half * .34), y, 1, 1);
        R(g, 'rgba(248,206,82,.10)', 160 + Math.round(half * .34), y, 1, 1);
      }
    }
  }

  // 3. Corniche sculptée acajou & or en haut (biseautage 5 tons Mega Drive)
  R(g, '#14080a', 0, 0, W, 2);
  R(g, '#4a2214', 0, 2, W, 2);
  R(g, '#8a4822', 0, 4, W, 2);
  R(g, '#f4c848', 0, 6, W, 1);
  R(g, '#fff6b0', 0, 6, W, 1);
  for (let x = 2; x < W; x += 8){ R(g, '#784910', x, 6, 2, 1); R(g, '#3a2008', x + 4, 7, 3, 1); }
  R(g, '#14080a', 0, 8, W, 1);
  mdDither(g, 'rgba(0,0,0,.35)', 0, 9, W, 3);

  // 4. Lambris sculpté à caissons moulurés + clous laiton (y = 70..88)
  R(g, '#14080a', 0, 70, W, 1);
  R(g, '#f4c848', 0, 71, W, 1);
  R(g, '#9a6418', 0, 72, W, 1);
  R(g, '#3b1c12', 0, 73, W, 15);
  for (let x = 20; x < W - 20; x += 24){
    R(g, '#1c0c08', x, 75, 20, 11);
    R(g, '#6a3620', x + 1, 76, 18, 9);
    R(g, '#945230', x + 1, 76, 18, 1); R(g, '#945230', x + 1, 76, 1, 9);
    R(g, '#2e140c', x + 3, 78, 14, 5);
    R(g, '#522818', x + 4, 79, 12, 3);
    R(g, '#f4c848', x + 9, 80, 2, 1);
  }

  // 5. Deux cadres dorés biseautés haute précision (gauche : Décret 1884 · droite : Indice 101 bis)
  R(g, 'rgba(8,2,10,.55)', 25, 19, 40, 44);
  R(g, '#1c0e06', 23, 17, 40, 44);
  R(g, '#9a6418', 24, 18, 38, 42);
  R(g, '#f4c848', 24, 18, 38, 2); R(g, '#f4c848', 24, 18, 2, 42);
  R(g, '#fff6b0', 25, 19, 8, 1); R(g, '#5c340a', 26, 58, 36, 2); R(g, '#5c340a', 60, 20, 2, 40);
  R(g, '#3d220c', 26, 20, 34, 38);
  R(g, '#f8eed4', 27, 21, 32, 36);
  mdDither(g, '#e4d2a8', 27, 47, 32, 10);
  R(g, '#c8b284', 27, 21, 32, 2);
  T(g, 'DÉCRET', 43, 27, 4.1, '#7c1830', 'center', null, '700');
  T(g, '1884', 43, 33, 4.1, '#1a0e12', 'center', null, '700');
  R(g, '#7a6854', 31, 38, 24, 1); R(g, '#7a6854', 31, 41, 20, 1); R(g, '#7a6854', 31, 44, 22, 1);
  R(g, '#781020', 48, 51, 3, 5); R(g, '#b82438', 51, 51, 3, 5);
  R(g, '#4a0812', 47, 45, 8, 8); R(g, '#b82034', 48, 46, 6, 6); R(g, '#ec4c5e', 49, 47, 3, 3); R(g, '#fff2b0', 49, 47, 1, 1);

  R(g, 'rgba(8,2,10,.55)', 259, 19, 40, 44);
  R(g, '#1c0e06', 257, 17, 40, 44);
  R(g, '#9a6418', 258, 18, 38, 42);
  R(g, '#f4c848', 258, 18, 38, 2); R(g, '#f4c848', 258, 18, 2, 42);
  R(g, '#fff6b0', 259, 19, 8, 1); R(g, '#5c340a', 260, 58, 36, 2); R(g, '#5c340a', 294, 20, 2, 40);
  R(g, '#3d220c', 260, 20, 34, 38);
  R(g, '#f8eed4', 261, 21, 32, 36);
  for (let gx = 266; gx < 292; gx += 5) R(g, 'rgba(54,104,176,.22)', gx, 35, 1, 17);
  for (let gy = 38; gy < 52; gy += 4) R(g, 'rgba(54,104,176,.22)', 264, gy, 26, 1);
  T(g, 'INDICE', 277, 26, 3.9, '#1e3c78', 'center', null, '700');
  T(g, '101 BIS', 277, 32, 3.5, '#8c1c34', 'center', null, '700');
  R(g, '#1c1412', 264, 35, 1, 18); R(g, '#1c1412', 264, 52, 26, 1);
  R(g, '#d82838', 265, 49, 24, 2); R(g, '#ff8888', 265, 49, 24, 1); R(g, '#ffe66a', 287, 48, 3, 3);
  T(g, '+0,00€', 277, 42, 3.4, '#5a4430', 'center', null, '700');

  // 6. Deux appliques murales victoriennes ouvragées en laiton et verre opale (x = 76, 244)
  for (const sx of [76, 244]){
    R(g, 'rgba(10,3,12,.45)', sx - 5, 27, 12, 20);
    // Support mural sculpté & pointe laiton
    R(g, '#1a0c06', sx - 3, 35, 6, 11);
    R(g, '#9a6418', sx - 2, 36, 4, 8); R(g, '#f4c848', sx - 2, 36, 2, 7); R(g, '#fff6b0', sx - 1, 37, 1, 3);
    R(g, '#1a0c06', sx - 1, 46, 2, 3); R(g, '#f4c848', sx - 1, 46, 1, 2);
    // Collerette & globe opale arrondi
    R(g, '#1a0c06', sx - 5, 24, 10, 12);
    R(g, '#1a0c06', sx - 6, 26, 12, 8);
    R(g, '#c88820', sx - 5, 33, 10, 2); R(g, '#fff4a8', sx - 4, 33, 5, 1);
    R(g, '#f5d996', sx - 5, 26, 10, 7); R(g, '#fae8b6', sx - 4, 25, 8, 8);
    R(g, '#fffbe6', sx - 3, 26, 6, 6); R(g, '#ffffff', sx - 2, 27, 3, 3);
  }

  // 7. Fronton officiel biseauté style arcade 16-bit « COMMISSION D'AVANCEMENT »
  R(g, 'rgba(8,2,10,.58)', 92, 11, 138, 19);
  R(g, '#16080c', 90, 9, 140, 19);
  R(g, '#9a6418', 91, 10, 138, 17);
  R(g, '#f4c848', 91, 10, 138, 2); R(g, '#f4c848', 91, 10, 2, 17);
  R(g, '#fff8bc', 93, 11, 34, 1);
  R(g, '#522e08', 93, 25, 136, 2); R(g, '#522e08', 227, 12, 2, 15);
  R(g, '#280d18', 94, 13, 132, 11);
  mdDither(g, '#40172a', 94, 13, 132, 5);
  for (const [rx, ry] of [[95, 14], [223, 14], [95, 22], [223, 22]]){ R(g, '#f4c848', rx, ry, 2, 1); }
  T(g, 'COMMISSION D’AVANCEMENT', 160, 18.8, 4.6, '#fff4ae', 'center', '#16080c', '700');

  // 8. Lourds rideaux de théâtre en velours cramoisi (plis 5 tons + ombres portées + franges or)
  const drawCurtain = (left) => {
    for (let y = 7; y < 88; y++){
      const pinch = y > 46 && y < 60 ? Math.round(Math.sin((y - 46) / 14 * Math.PI) * 5) : 0;
      const sway = y >= 60 ? Math.round((y - 60) * .12) : 0;
      const w = 20 - pinch + sway;
      const sx = left ? 0 : W - w;
      // Ombre portée du rideau sur le mur et le lambris
      R(g, 'rgba(8,2,10,.36)', left ? w : sx - 4, y, 4, 1);
      R(g, '#220610', sx, y, w, 1);
      for (let f = 0; f < 3; f++){
        const fx = sx + Math.round((f / 3) * w);
        const fw = Math.max(2, Math.round(w / 3));
        R(g, '#581024', fx, y, fw, 1);
        R(g, '#921d3a', fx + 1, y, Math.max(1, fw - 2), 1);
        R(g, '#ce3652', fx + (left ? 2 : 1), y, 1, 1);
        if (fw >= 5) R(g, '#f06e82', fx + (left ? 2 : 1), y, 1, 1);
      }
      const edge = left ? sx + w - 2 : sx;
      R(g, '#f4c848', edge, y, 2, 1);
      R(g, '#9a6418', left ? edge - 1 : edge + 2, y, 1, 1);
    }
    const tx = left ? 0 : W - 17;
    R(g, '#1c0c06', tx, 51, 17, 5);
    R(g, '#c88820', tx, 52, 17, 3);
    R(g, '#fff2a0', tx + 2, 52, 13, 1);
    const px = left ? 15 : W - 18;
    R(g, '#1c0c06', px, 54, 4, 7); R(g, '#f4c848', px + 1, 55, 2, 5); R(g, '#fff8c0', px + 1, 55, 1, 2);
  };
  drawCurtain(true);
  drawCurtain(false);

  // 9. Grande table de bonneteau en PERSPECTIVE TRAPÉZOÏDALE
  R(g, '#140812', 0, 86, W, 74);
  mdDither(g, '#220c1c', 0, 146, W, 14);
  for (let y = 86; y <= 148; y++){
    const t = (y - 86) / 62;
    const outerL = Math.round(24 - t * 20);
    const outerR = W - outerL;
    const woodThick = Math.round(6 + t * 3);
    const feltL = outerL + woodThick;
    const feltR = outerR - woodThick;
    R(g, '#160806', outerL - 1, y, (outerR - outerL) + 2, 1);
    R(g, '#4a2012', outerL, y, outerR - outerL, 1);
    if (y <= 89){
      R(g, y === 86 ? '#e6a068' : y === 87 ? '#bc6c3e' : '#7c3c22', outerL + 1, y, outerR - outerL - 2, 1);
    } else if (y >= 143){
      R(g, y === 143 ? '#e6a068' : y <= 145 ? '#a85a32' : '#642e1a', outerL + 1, y, outerR - outerL - 2, 1);
    } else {
      R(g, '#a45630', outerL + 1, y, woodThick - 2, 1);
      R(g, '#de925c', outerL + 1, y, 2, 1);
      R(g, '#6c321c', feltR + 1, y, woodThick - 2, 1);
      R(g, '#bc6c3e', outerR - 3, y, 2, 1);
      const fc = y < 98 ? '#0b3c26' : y < 110 ? '#115234' : y < 126 ? '#176a44' : '#1d7a4e';
      R(g, fc, feltL, y, feltR - feltL, 1);
      if (y === 97 || y === 98) mdDither(g, '#115234', feltL, y, feltR - feltL, 1);
      if (y === 109 || y === 110) mdDither(g, '#176a44', feltL, y, feltR - feltL, 1);
      if (y === 125 || y === 126) mdDither(g, '#1d7a4e', feltL, y, feltR - feltL, 1);
      if (y <= 93) R(g, 'rgba(4,18,10,.45)', feltL, y, feltR - feltL, 1);
      if (y === 96 || y === 138){
        R(g, '#e0ac3c', feltL + 7, y, (feltR - feltL) - 14, 1);
      } else if (y > 96 && y < 138){
        R(g, '#e0ac3c', feltL + 7, y, 1, 1);
        R(g, '#e0ac3c', feltR - 8, y, 1, 1);
      }
    }
  }
  for (let dy = -17; dy <= 17; dy++){
    const half = Math.round(Math.sqrt(Math.max(0, 1 - (dy / 17) * (dy / 17))) * 106);
    const y = 118 + dy;
    mdDither(g, '#269460', 160 - half, y, half * 2, 1);
    const inner = Math.round(half * .62);
    if (inner > 4 && Math.abs(dy) < 12) mdDither(g, '#34ae72', 160 - inner, y, inner * 2, 1);
  }
  for (let i = 0; i < 64; i++){
    R(g, r6() < .5 ? 'rgba(255,255,255,.05)' : 'rgba(0,0,0,.07)', 36 + Math.floor(r6() * 248), 96 + Math.floor(r6() * 44), 2, 1);
  }
  for (const [bx, by] of [[25, 87], [291, 87], [8, 144], [308, 144]]){
    R(g, '#1a0c06', bx, by, 4, 4); R(g, '#c88820', bx + 1, by + 1, 2, 2); R(g, '#fff8c0', bx + 1, by + 1, 1, 1);
  }
  // Bandeau frontal sculpté acajou + rosaces dorées + cartouche « BONNETEAU STATUTAIRE »
  R(g, '#160806', 4, 148, 312, 11);
  R(g, '#4a2012', 5, 149, 310, 9);
  R(g, '#824024', 6, 149, 308, 2);
  R(g, '#2e120a', 6, 156, 308, 2);
  for (const rx of [62, 86, 232, 256]){
    R(g, '#2e120a', rx - 2, 151, 5, 5); R(g, '#c88820', rx - 1, 152, 3, 3); R(g, '#fff4a8', rx, 153, 1, 1);
  }
  R(g, '#160806', 106, 149, 108, 9);
  R(g, '#9a6418', 107, 150, 106, 7);
  R(g, '#f4c848', 107, 150, 106, 1);
  R(g, '#2e1218', 109, 151, 102, 5);
  T(g, 'BONNETEAU STATUTAIRE', 160, 153.8, 3.8, '#fff4ae', 'center', null, '700');

  // 10. Accessoires 16-bit sur le rebord arrière de la table
  R(g, '#180c08', 30, 81, 24, 9); R(g, '#f2e4c2', 31, 82, 22, 7); R(g, '#d8c290', 31, 86, 22, 3);
  R(g, '#b82034', 33, 84, 18, 1); R(g, '#f4c848', 41, 83, 3, 3);
  R(g, '#180c08', 56, 83, 7, 7); R(g, '#34588a', 57, 84, 5, 5); R(g, '#84c0f4', 58, 85, 2, 2);
  R(g, '#fffaf0', 60, 77, 2, 7); R(g, '#fffaf0', 62, 75, 2, 4); R(g, '#d8e4f0', 61, 79, 1, 4);
  R(g, '#180c08', 274, 83, 12, 7); R(g, '#9a6418', 275, 84, 10, 5); R(g, '#f4c848', 276, 83, 8, 4); R(g, '#fff8c4', 278, 84, 3, 1);
  R(g, '#180c08', 279, 81, 2, 2); R(g, '#fff4a8', 279, 81, 1, 1);
  R(g, '#180c08', 256, 85, 14, 4); R(g, '#8a4822', 257, 86, 12, 2); R(g, '#de925c', 257, 86, 6, 1);
  R(g, '#180c08', 254, 83, 5, 6); R(g, '#642e1a', 255, 84, 3, 4); R(g, '#f4c848', 256, 84, 1, 4);
}
