import { W } from '../../data/level1-config.js';
import { D5_TORCHES } from '../../data/level5-config.js';
import { S } from '../../engine/runtime.js';
import { mulberry32, shade } from '../../engine/utils.js';
import { R, T, ctx } from '../canvas.js';

export function d5Glow(x, y, rad, c1, c2){
  const gr = ctx.createRadialGradient(x * S, y * S, 0, x * S, y * S, rad * S);
  gr.addColorStop(0, c1);
  gr.addColorStop(.52, c2);
  gr.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = gr;
  ctx.fillRect((x - rad) * S, (y - rad) * S, rad * 2 * S, rad * 2 * S);
}
export function drawBG5(g){
  const rng = mulberry32(1874);
  const pickR = a => a[Math.floor(rng() * a.length)];

  // 1. Fond de grotte profonde & gradient vertical
  R(g, '#090b12', 0, 0, W, 140);
  R(g, '#0f131d', 0, 26, W, 110);
  R(g, '#141926', 0, 68, W, 68);
  R(g, '#1a2030', 0, 106, W, 30);

  // 2. Maçonnerie de pierre taillée en appareil alterné sur tout le mur de la crypte
  const stones = ['#1c202e', '#212636', '#252b3d', '#191d29', '#232838'];
  for (let row = 0; row < 15; row++){
    const sy = 14 + row * 8;
    const off = (row % 2) * 9;
    for (let sx = -9 + off; sx < W; sx += 18){
      const col = pickR(stones);
      R(g, col, sx + 1, sy + 1, 16, 6);
      R(g, shade(col, .20), sx + 1, sy + 1, 15, 1);     // arête supérieure éclairée
      R(g, shade(col, -.22), sx + 1, sy + 6, 16, 1);    // biseau inférieur
      R(g, '#0f121a', sx, sy, 18, 1);                   // joint horizontal
      R(g, '#0f121a', sx, sy, 1, 8);                    // joint vertical
      if (rng() < .18){                                 // micro fissure sur la pierre
        const fx = sx + 4 + Math.floor(rng() * 8);
        R(g, '#0c0e15', fx, sy + 2, 1, 3);
        R(g, '#0c0e15', fx + 1, sy + 4, 2, 1);
      }
      if (rng() < .16 && (row < 4 || row > 10)){        // mousse humide souterraine
        R(g, '#1e3c2c', sx + 2, sy + 5, 4 + Math.floor(rng() * 5), 2);
        R(g, '#305e42', sx + 3, sy + 5, 2, 1);
      }
    }
  }

  // 3. Trois grandes alcôves gothiques en ogive avec grilles en fer forgé & rayonnages anciens
  const arches = [
    { cx: 60, w: 66, top: 24, bot: 132, main: false },
    { cx: 160, w: 88, top: 18, bot: 132, main: true },
    { cx: 260, w: 66, top: 24, bot: 132, main: false }
  ];
  for (const a of arches){
    const hw = a.w >> 1;
    for (let y = a.top; y <= a.bot; y++){
      let span = hw;
      const archH = a.main ? 34 : 26;
      if (y < a.top + archH){
        const t = (y - a.top) / archH;
        span = Math.max(2, Math.round(hw * Math.pow(t, 0.58)));
      }
      const joint = y % 6 === 0;
      // Claveaux extérieurs (encadrement en pierre sculptée avec joints de voussoirs)
      R(g, '#0b0d14', a.cx - span - 5, y, (span + 5) * 2, 1);
      R(g, joint ? '#272c3c' : '#3a4156', a.cx - span - 4, y, (span + 4) * 2, 1);
      R(g, joint ? '#32384c' : '#535b76', a.cx - span - 4, y, 2, 1);
      R(g, '#212636', a.cx + span + 2, y, 2, 1);
      // Cavité sombre intérieure de l'alcôve
      R(g, '#080a10', a.cx - span, y, span * 2, 1);
      if (y > a.top + 8) R(g, '#0d1019', a.cx - span + 2, y, Math.max(0, (span - 2) * 2), 1);
    }
    // Clé de voûte sculptée au sommet de l'ogive (+ blason doré sur l'arche centrale)
    R(g, '#545d78', a.cx - 3, a.top - 3, 6, 5);
    R(g, '#727c9c', a.cx - 2, a.top - 2, 4, 2);
    R(g, '#252a3a', a.cx - 2, a.top + 1, 4, 1);
    if (a.main){ R(g, '#d8aa44', a.cx - 1, a.top - 1, 2, 2); R(g, '#fff2b0', a.cx - 1, a.top - 1, 1, 1); }

    // Intérieur de l'alcôve centrale : vitrail gothique lunaire & grilles de réserve
    if (a.main){
      // Vitrail en lancette bleutée + éclats lunaires
      for (let vy = 0; vy < 24; vy++){
        const vw = vy < 7 ? Math.max(4, Math.round(12 * Math.pow((vy + 1) / 7, .65))) : 12;
        R(g, '#2b3248', a.cx - vw - 1, a.top + 16 + vy, (vw + 1) * 2, 1);
        R(g, vy < 10 ? '#243a62' : '#1b2c4c', a.cx - vw, a.top + 16 + vy, vw * 2, 1);
        if (vw > 4) R(g, vy < 10 ? '#36588c' : '#284270', a.cx - vw + 2, a.top + 16 + vy, (vw - 2) * 2, 1);
      }
      // Facettes vitrail colorées (indigo, saphir, ambre discret) & meneaux en pierre
      R(g, '#5a8ad0', a.cx - 6, a.top + 21, 4, 5); R(g, '#7cb2f0', a.cx - 5, a.top + 22, 2, 2);
      R(g, '#5a8ad0', a.cx + 2, a.top + 21, 4, 5); R(g, '#7cb2f0', a.cx + 3, a.top + 22, 2, 2);
      R(g, '#3f629e', a.cx - 7, a.top + 30, 5, 7); R(g, '#3f629e', a.cx + 2, a.top + 30, 5, 7);
      R(g, '#d8b062', a.cx - 1, a.top + 22, 2, 3);      // petite rosace ambre au centre
      R(g, '#0b0e16', a.cx - 1, a.top + 16, 2, 24);
      R(g, '#0b0e16', a.cx - 12, a.top + 28, 24, 2);
      R(g, '#38415a', a.cx - 13, a.top + 39, 26, 2);
      // Grilles gothiques de réserve en partie basse
      for (let bx = a.cx - 32; bx <= a.cx + 32; bx += 8){
        R(g, '#161a24', bx, 64, 2, 68);
        R(g, '#323a4e', bx, 64, 1, 68);
        R(g, '#4a546e', bx, 62, 2, 2);
      }
      for (const by of [66, 94, 122]){ R(g, '#232938', a.cx - 36, by, 72, 2); R(g, '#3a435a', a.cx - 36, by, 72, 1); }
    } else {
      // Alcôves latérales : rayonnages anciens en bois sombre derrière grilles en fer forgé
      for (let sy = 56; sy <= 116; sy += 15){
        R(g, '#261a14', a.cx - 24, sy, 48, 2);
        R(g, '#3f2c20', a.cx - 24, sy, 48, 1);
        for (let bx = a.cx - 22; bx < a.cx + 21; bx += 4){
          if (rng() < .20) continue;
          const bh = 6 + Math.floor(rng() * 5);
          const bcol = pickR(['#562a28', '#2f453a', '#2e3c5c', '#58412a', '#462d56', '#614e36']);
          R(g, bcol, bx, sy - bh, 3, bh);
          R(g, shade(bcol, -.25), bx + 2, sy - bh, 1, bh);
          R(g, 'rgba(232,188,88,.42)', bx, sy - bh + 2, 2, 1);
        }
      }
      // Barreaux de fer forgé avec pointes en fer de lance
      for (let bx = a.cx - 22; bx <= a.cx + 22; bx += 11){
        R(g, '#141721', bx, 48, 2, 84);
        R(g, '#343c50', bx, 48, 1, 84);
        R(g, '#4a546e', bx, 45, 2, 3);
      }
      R(g, '#1f2533', a.cx - 26, 52, 52, 2); R(g, '#333b50', a.cx - 26, 52, 52, 1);
      R(g, '#1f2533', a.cx - 26, 102, 52, 2); R(g, '#333b50', a.cx - 26, 102, 52, 1);
    }

    // Fines toiles d'araignées dans les coins supérieurs de l'alcôve
    R(g, 'rgba(210,222,240,.17)', a.cx - hw + 2, a.top + 28, 7, 1);
    R(g, 'rgba(210,222,240,.13)', a.cx - hw + 2, a.top + 29, 5, 1);
    R(g, 'rgba(210,222,240,.10)', a.cx - hw + 2, a.top + 30, 3, 2);
    R(g, 'rgba(210,222,240,.17)', a.cx + hw - 9, a.top + 28, 7, 1);
    R(g, 'rgba(210,222,240,.13)', a.cx + hw - 7, a.top + 29, 5, 1);
    R(g, 'rgba(210,222,240,.10)', a.cx + hw - 5, a.top + 30, 3, 2);
  }

  // 4. Quatre piliers gothiques cannelés avec chapiteaux et socles sculptés
  for (const px of [9, 108, 212, 311]){
    R(g, 'rgba(5,6,10,.55)', px + 7, 22, 4, 112);
    R(g, '#11141d', px - 7, 22, 14, 112);
    R(g, '#2f3546', px - 6, 22, 12, 112);
    R(g, '#485068', px - 5, 22, 3, 112);
    R(g, '#5a6480', px - 5, 22, 1, 112);
    R(g, '#212634', px + 2, 22, 4, 112);
    R(g, '#1b1f2c', px - 2, 26, 1, 102);
    R(g, '#1b1f2c', px + 1, 26, 1, 102);
    for (const jy of [46, 76, 106]) R(g, '#161924', px - 6, jy, 12, 1);
    // Chapiteau gothique sculpté
    R(g, '#11141d', px - 9, 17, 18, 7);
    R(g, '#4b546e', px - 8, 18, 16, 2);
    R(g, '#363d52', px - 7, 20, 14, 3);
    R(g, '#667090', px - 8, 18, 6, 1);
    // Socle de colonne en bas
    R(g, '#11141d', px - 9, 128, 18, 7);
    R(g, '#424960', px - 8, 129, 16, 2);
    R(g, '#2c3242', px - 8, 131, 16, 3);
    R(g, '#244632', px - 8, 132, 5, 2);
    R(g, '#366848', px - 7, 132, 2, 1);
  }

  // 5. Appliques murales en fer forgé pour les 4 torches
  for (const tc of D5_TORCHES){
    R(g, '#0c0e14', tc.x - 3, tc.y + 1, 6, 10);
    R(g, '#3e3228', tc.x - 1, tc.y + 2, 2, 8);
    R(g, '#6e5842', tc.x - 2, tc.y + 1, 4, 2);
    R(g, '#967b56', tc.x - 2, tc.y + 1, 4, 1);
    R(g, '#2a3040', tc.x - 3, tc.y + 4, 6, 2);
  }

  // 6. Voûte de grotte rocheuse irrégulière et stalactites organiques
  const rockHeights = [
    15, 17, 14, 12, 16, 19, 13, 10, 12, 15, 11, 9, 14, 12, 10, 8,
    11, 15, 10, 8, 9, 13, 16, 11, 9, 12, 15, 18, 13, 11, 16, 14
  ];
  for (let i = 0; i < rockHeights.length; i++){
    const rx = i * 10, rh = rockHeights[i];
    R(g, '#080a10', rx, 0, 10, rh + 1);
    R(g, '#191d29', rx, 0, 10, rh - 1);
    R(g, '#2c3346', rx + 1, 0, 4, Math.max(2, rh - 4));
    R(g, '#39425a', rx + 1, 0, 2, Math.max(1, rh - 6));
    R(g, '#12151f', rx + 5, 2, 5, Math.max(1, rh - 3));
    // dents rocheuses organiques pour casser la grille 10px
    R(g, '#141824', rx + 2, rh - 1, 4, 2);
    if (i % 3 === 1){ R(g, '#224230', rx + 2, rh - 3, 4, 2); R(g, '#356648', rx + 3, rh - 2, 1, 3); }
  }
  const stalactites = [
    [18, 22], [42, 19], [78, 17], [132, 15], [160, 14],
    [192, 16], [238, 18], [274, 18], [302, 21]
  ];
  for (const [sx, sh] of stalactites){
    R(g, '#0a0c12', sx - 3, 6, 6, sh - 6);
    R(g, '#2a3142', sx - 2, 6, 4, sh - 8);
    R(g, '#48526c', sx - 2, 6, 1, sh - 9);
    R(g, '#222736', sx - 1, sh - 3, 2, 3);
    R(g, '#667698', sx, sh - 2, 1, 2);
  }
  for (let y = 14; y < 134; y += 12){
    const wl = 3 + ((y * 7) % 4), wr = 3 + ((y * 11) % 4);
    R(g, '#11141d', 0, y, wl, 12); R(g, '#282e3f', 0, y, wl - 1, 9);
    R(g, '#11141d', W - wr, y, wr, 12); R(g, '#282e3f', W - wr + 1, y, wr - 1, 9);
  }
  for (const cx of [30, 290]){
    for (let cy = 12; cy < 36; cy += 4){
      R(g, '#10131c', cx - 1, cy, 3, 3);
      R(g, '#4b546c', cx, cy + 1, 1, 2);
    }
  }
  // Thermomètre / hygromètre ancien discret fixé sur le pilier gauche
  R(g, '#0d0f15', 13, 26, 26, 9);
  R(g, '#2a241b', 14, 27, 24, 7);
  R(g, '#dfa944', 14, 27, 24, 1);
  T(g, '12°C 78%', 26, 31, 3.2, '#96f6c8', 'center');

  // 7. Sol dallé en pierre de crypte + autel gothique drapé de velours plissé pour les 5 livres
  R(g, '#141722', 0, 132, W, 8);
  for (let fx = 0; fx < W; fx += 16){
    R(g, '#292f3f', fx + 1, 133, 14, 5);
    R(g, '#3e465c', fx + 1, 133, 13, 1);
    R(g, '#1b1f2c', fx + 1, 137, 14, 1);
  }
  R(g, '#0c0e15', 0, 139, W, 21);
  R(g, '#363c4e', 4, 139, W - 8, 20);
  R(g, '#555e78', 4, 139, W - 8, 1);
  for (let dx = 8; dx < W - 8; dx += 8) R(g, '#1d212e', dx, 140, 4, 2);
  // Drap de velours bordeaux profond avec plis verticaux et galon or
  R(g, '#3a111b', 8, 141, W - 16, 17);
  R(g, '#5c1d2c', 10, 142, W - 20, 15);
  R(g, '#78293c', 10, 142, W - 20, 2);
  for (let vx = 14; vx < W - 14; vx += 10){
    if (vx >= 130 && vx <= 188) continue;
    R(g, 'rgba(28,6,12,.28)', vx, 143, 2, 14);
    R(g, 'rgba(165,58,78,.18)', vx + 3, 143, 2, 13);
  }
  R(g, '#dca844', 8, 141, W - 16, 1);
  R(g, '#a87d2c', 8, 157, W - 16, 1);
  // Alcôve dorée centrale spéciale pour « Mulhouse en or »
  R(g, '#291b06', 132, 141, 56, 17);
  R(g, '#6e4a12', 134, 142, 52, 15);
  R(g, '#8a5e18', 136, 143, 48, 13);
  R(g, '#ffe078', 133, 141, 54, 1);
  R(g, '#ffe078', 133, 142, 1, 15);
  R(g, '#ffe078', 186, 142, 1, 15);
}
