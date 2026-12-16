import { BOOKS } from '../../data/level2-config.js';
import { isNightMode } from '../../engine/jukebox.js';
import { S } from '../../engine/runtime.js';
import { clamp, shade } from '../../engine/utils.js';
import { COOL, G, K } from '../../entities/state.js';
import { getArt } from '../art.js';
import { R2, T, ctx } from '../canvas.js';
import { drawCatAt } from '../level1/haunted.js';

export function kAmbient(){
  const hasHD = !!getArt(isNightMode() ? 'l2Night' : 'l2Day');
  kUsher(hasHD); kHorla();

  // Halo radial chaleureux de la citrouille sur le mur et le bac
  const fl = .58 + .42 * Math.sin(G.clk * 9.5 + Math.sin(G.clk * 4.3));
  ctx.save();
  const pg = ctx.createRadialGradient(226 * S, 75 * S, 2 * S, 226 * S, 75 * S, 18 * S);
  pg.addColorStop(0, `rgba(255,186,66,${(fl * .28).toFixed(2)})`);
  pg.addColorStop(.55, `rgba(255,140,42,${(fl * .10).toFixed(2)})`);
  pg.addColorStop(1, 'rgba(255,140,42,0)');
  ctx.fillStyle = pg; ctx.fillRect(208 * S, 57 * S, 36 * S, 36 * S);
  ctx.restore();
  if (!hasHD){
    R2(ctx, `rgba(255,204,74,${fl.toFixed(2)})`, 223, 74, 2, 2);
    R2(ctx, `rgba(255,204,74,${fl.toFixed(2)})`, 227, 74, 2, 2);
    R2(ctx, `rgba(255,204,74,${fl.toFixed(2)})`, 224, 77, 4, 1);
  } else {
    R2(ctx, `rgba(255,244,180,${(fl * .55).toFixed(2)})`, 224, 75, 1, 1);
    R2(ctx, `rgba(255,244,180,${(fl * .55).toFixed(2)})`, 227.5, 75, 1, 1);
  }

  // Yeux animés sur l'affiche Cthulhu (uniquement si fond procédural fallback)
  if (!hasHD){
    const cx = 191, ey = 28, dx = Math.round(Math.sin(G.clk * .45) * 1.2), dy = Math.sin(G.clk * .31) > .6 ? 1 : 0;
    if ((G.clk % 6.3) < .16){
      R2(ctx, '#6cc26a', cx - 5, ey, 4, 4); R2(ctx, '#6cc26a', cx + 1, ey, 4, 4);
    } else {
      R2(ctx, '#1b1024', cx - 4 + dx, ey + 1 + dy, 2, 2); R2(ctx, '#1b1024', cx + 2 + dx, ey + 1 + dy, 2, 2);
      R2(ctx, '#ffffff', cx - 4 + dx, ey + 1 + dy, 1, 1); R2(ctx, '#ffffff', cx + 2 + dx, ey + 1 + dy, 1, 1);
    }
  }
  kRaven();

  // Pluton 2× HD sur les bacs à albums
  drawCatAt(K_CAT.x, K_CAT.y, K.catWake > 0, null);
  if (K.purr > 0) for (let i = 0; i < 2; i++){
    const ph = (G.clk * 1.2 + i * .5) % 1, hx = K_CAT.x + 4 + i * 5, hy = Math.round((K_CAT.y - 3 - ph * 9) * 2) / 2;
    const a = (1 - ph).toFixed(2);
    R2(ctx, `rgba(236,88,124,${a})`, hx, hy, 1, 1); R2(ctx, `rgba(236,88,124,${a})`, hx + 1.5, hy, 1, 1);
    R2(ctx, `rgba(236,88,124,${a})`, hx, hy + 0.5, 2.5, 1); R2(ctx, `rgba(236,88,124,${a})`, hx + 0.5, hy + 1.5, 1.5, 0.5);
  }
}

export function kUsher(hasHD){
  const shut = (G.clk % 7.3) < .18, dx = Math.round(Math.sin(G.clk * .5) * 1.4);
  if (!hasHD){
    for (const wx of [49, 64]){
      if (shut){ R2(ctx, '#b594d8', wx, 80, 7, 4); continue; }
      R2(ctx, '#2a1638', wx + 3 + dx, 80, 1, 4); R2(ctx, '#3b2446', wx + 2 + dx, 81, 3, 2);
      R2(ctx, '#fff6cc', wx + 2 + dx, 81, 1, 1);
    }
  } else if (!shut){
    // Subtiles pupilles spectrales derrière les vitres Usher HD
    for (const wx of [52, 67]){
      R2(ctx, 'rgba(32,14,48,.58)', wx + dx * .5, 81, 1.5, 2.5);
      R2(ctx, 'rgba(255,250,210,.7)', wx + dx * .5, 81, 0.5, 0.5);
    }
  }
  const pulse = .32 + .35 * Math.sin(G.clk * 1.7);
  ctx.save();
  const ug = ctx.createRadialGradient(60 * S, 69 * S, 1 * S, 60 * S, 69 * S, 11 * S);
  ug.addColorStop(0, `rgba(128,255,152,${(pulse * .34).toFixed(2)})`);
  ug.addColorStop(1, 'rgba(128,255,152,0)');
  ctx.fillStyle = ug; ctx.fillRect(49 * S, 58 * S, 22 * S, 22 * S);
  ctx.restore();
  if (!hasHD) R2(ctx, `rgba(136,255,152,${pulse.toFixed(2)})`, 57, 68, 6, 3);
}

// Le fauteuil du Horla 2× HD : livre en lévitation + carafe cristalline
export function kHorla(){
  const bx = 115, by = 86 + Math.round(Math.sin(G.clk * 1.3) * 2) / 2, c = G.clk % 6;
  ctx.save();
  const hg = ctx.createRadialGradient((bx + 6) * S, (by + 3) * S, 2 * S, (bx + 6) * S, (by + 3) * S, 14 * S);
  hg.addColorStop(0, 'rgba(186,154,255,.26)'); hg.addColorStop(1, 'rgba(186,154,255,0)');
  ctx.fillStyle = hg; ctx.fillRect((bx - 8) * S, (by - 11) * S, 28 * S, 28 * S);
  ctx.restore();
  R2(ctx, '#16284c', bx - 1.5, by - 0.5, 15, 7.5);
  R2(ctx, '#2b569e', bx - 1, by, 14, 6.5); R2(ctx, '#4d88de', bx - 1, by, 14, 1);
  R2(ctx, '#fffdf6', bx, by, 6, 5); R2(ctx, '#f8f2e2', bx + 7, by, 6, 5);
  R2(ctx, '#dfd4ba', bx, by + 4.5, 6, 1); R2(ctx, '#d4c6a8', bx + 7, by + 4.5, 6, 1);
  R2(ctx, '#a69880', bx + 6, by, 1, 5.5);
  for (let i = 0; i < 3; i++){ R2(ctx, '#8c8272', bx + 1, by + 1 + i * 1.2, 4, 0.5); R2(ctx, '#8c8272', bx + 8, by + 1 + i * 1.2, 4, 0.5); }
  if (c > 5.2){
    const u = (c - 5.2) / .8, w = Math.max(1, Math.round(6 * Math.abs(1 - 2 * u) * 2) / 2), h = 5 + Math.round(3 * Math.sin(Math.PI * u) * 2) / 2;
    const px = u < .5 ? bx + 7 : bx + 6 - w;
    R2(ctx, '#e2d8be', px, by - (h - 5), w, h);
    R2(ctx, '#ffffff', px, by - (h - 5), Math.max(0.5, w - 0.5), h - 0.5);
  }
  const lvl = Math.round(7 * (1 - (G.clk % 28) / 28) * 2) / 2;
  R2(ctx, 'rgba(134,178,220,.45)', 142.5, 84, 7, 10);
  R2(ctx, 'rgba(220,242,255,.55)', 143, 84, 6, 9.5); R2(ctx, 'rgba(220,242,255,.58)', 144, 81, 4, 3);
  R2(ctx, 'rgba(255,255,255,.78)', 143.5, 80.5, 5, 1);
  if (lvl > 0){
    R2(ctx, 'rgba(56,138,222,.82)', 143.5, 93 - lvl, 5, lvl);
    R2(ctx, 'rgba(176,228,255,.92)', 143.5, 93 - lvl, 5, 0.5);
  }
  R2(ctx, 'rgba(255,255,255,.85)', 144, 85, 0.5, 6); R2(ctx, 'rgba(255,255,255,.45)', 148, 86, 0.5, 4);
}

// Corbeau d'Edgar Poe 2× HD perché sur la tringle
export function kRaven(){
  if ((COOL.ravenFly || 0) > .02) return;
  const x = 276, y = 8, k = '#161028', mid = '#36286a', hi = '#6e58c8', blink = (G.clk % 4.7) < .14;
  R2(ctx, k, x + 1.5, y + 1.5, 7, 5); R2(ctx, mid, x + 2, y + 2, 5.5, 3.5); R2(ctx, hi, x + 3, y + 2.5, 3.5, 1);
  R2(ctx, k, x - 0.5, y - 0.5, 4, 4); R2(ctx, mid, x + 0.5, y, 2.5, 2.5);
  R2(ctx, '#a6741e', x - 2.5, y + 1, 2.5, 1.5); R2(ctx, '#ffe280', x - 2.5, y + 1, 2, 0.5);
  R2(ctx, blink ? k : '#ffe878', x + 1, y + 1, 1, 1); if (!blink) R2(ctx, '#ffffff', x + 1, y + 1, 0.5, 0.5);
  R2(ctx, k, x + 6.5, y + 4.5, 3.5, 1.5); R2(ctx, '#38b2aa', x + 7.5, y + 5.5, 2, 1);
  R2(ctx, '#e4b850', x + 3, y + 6, 1, 1); R2(ctx, '#e4b850', x + 5, y + 6, 1, 1);
  if (K.ravenFlap > 0 && Math.floor(G.clk * 12) % 2){
    R2(ctx, k, x + 2.5, y - 2.5, 6, 3); R2(ctx, mid, x + 3.5, y - 3, 4.5, 2); R2(ctx, hi, x + 4.5, y - 3, 3, 1);
  }
}

export function kRavenSay(){
  if (K.ravenSay <= 0 || (COOL.ravenFly || 0) > .02) return;
  R2(ctx, 'rgba(20,10,20,.32)', 215, 1, 58, 10);
  R2(ctx, '#1e101c', 214, 0, 58, 10); R2(ctx, '#fffdf5', 214.5, 0.5, 57, 9); R2(ctx, '#eadfc2', 214.5, 8.5, 57, 1);
  R2(ctx, '#1e101c', 272, 5, 1, 1); R2(ctx, '#1e101c', 273, 6, 1, 1);
  T(ctx, 'Jamais plus… de bruit !', 243, 5.2, 4, '#241418', 'center', null, '700');
}

// Tentacule 2× HD 4 tons + ventouses
export function kDrawTentacle(){
  if (K.tentT <= 0) return;
  const u = 1 - K.tentT / 2.6, L = Math.round(14 * Math.sin(Math.PI * clamp(u, 0, 1)));
  let x = 306, y = 131;
  for (let i = 0; i < L; i++){
    x = 306 + Math.round(Math.sin(G.clk * 6 + i * .55) * 4 * (i / 14)) / 2; y = 131 - i;
    const w = i < 5 ? 3.5 : 2.5;
    R2(ctx, '#2c1242', x - 0.5, y, w + 1, 1);
    R2(ctx, '#5e2c8a', x, y, w, 1);
    R2(ctx, '#9c5ad0', x, y, Math.max(1, w - 1), 1);
    if (i % 3 === 1) R2(ctx, '#ffc4ec', x, y, 1, 0.5);
  }
  if (L > 9){
    const b = BOOKS[Math.floor(G.clk * .5) % BOOKS.length];
    R2(ctx, '#1c1018', x - 2, y - 4, 6, 5);
    R2(ctx, b.color, x - 1.5, y - 3.5, 5, 3.5);
    R2(ctx, shade(b.color, .28), x - 1.5, y - 3.5, 5, 1);
    R2(ctx, '#fffaf0', x - 1.5, y - 1, 5, 1);
  }
}

// Soucoupe volante 2× HD (dôme verre + coque chromée 5 tons + feux néon)
export function drawSaucer(x, y){
  R2(ctx, '#162030', x - 4, y - 4, 8, 3.5);
  R2(ctx, '#6ab8e8', x - 3.5, y - 3.5, 7, 2.5); R2(ctx, '#bfeaff', x - 2.5, y - 4, 5, 2); R2(ctx, '#ffffff', x - 2, y - 3.5, 1.5, 1);
  R2(ctx, '#1c2434', x - 8.5, y - 1, 17, 4);
  R2(ctx, '#eef6ff', x - 6.5, y - 1, 13, 1);
  R2(ctx, '#98a8be', x - 8, y, 16, 2); R2(ctx, '#c6d4e4', x - 7, y, 14, 1);
  R2(ctx, '#4c5a70', x - 6, y + 2, 12, 1); R2(ctx, '#2c3648', x - 4, y + 2.5, 8, 1);
  const on = Math.floor(G.clk * 8) % 3;
  for (let i = 0; i < 3; i++){
    const lx = x - 5 + i * 5, c = i === on ? '#fff066' : i === (on + 1) % 3 ? '#ff6ce0' : '#66ffea';
    R2(ctx, 'rgba(255,255,255,.35)', lx - 1, y + 0.5, 3, 1.5);
    R2(ctx, c, lx, y + 0.5, 1, 1.5);
  }
}
export const K_CAT = { x: 186, y: 73 };
