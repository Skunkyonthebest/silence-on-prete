import { BOOKS } from '../../data/level2-config.js';
import { S } from '../../engine/runtime.js';
import { RM, clamp, shade } from '../../engine/utils.js';
import { G, K } from '../../entities/state.js';
import { R, T, ctx } from '../canvas.js';
import { drawCatAt } from '../level1/haunted.js';

export function kAmbient(){
  // Pluie bicolore + fines gouttes sur la vitre + passage de la soucoupe derrière la fenêtre
  ctx.save(); ctx.beginPath(); ctx.rect(241 * S, 23 * S, 38 * S, 54 * S); ctx.clip();
  for (let i = 0; i < 20; i++){
    const sp = 100 + (i % 5) * 16, yy = (G.clk * sp + i * 21) % 62;
    const rx = 243 + (i * 13) % 36 - Math.floor(yy / 18), ry = 20 + yy;
    R(ctx, 'rgba(176,208,244,.38)', rx + 1, ry - 1, 1, 2);
    R(ctx, 'rgba(236,246,255,.72)', rx, ry, 1, 3);
  }
  if (!RM){
    for (let i = 0; i < 3; i++){
      const dy = (G.clk * (4.5 + i * 1.5) + i * 19) % 52;
      R(ctx, 'rgba(230,246,255,.45)', 246 + i * 11, 24 + dy, 1, 2);
    }
  }
  const cyc = (G.clk + 12) % 26;
  if (cyc < 3.2){ const u = cyc / 3.2; drawSaucer(Math.round(232 + u * 58), Math.round(36 + Math.sin(u * 9) * 3)); }
  R(ctx, 'rgba(255,255,255,.12)', 244, 26, 2, 10); R(ctx, 'rgba(255,255,255,.08)', 247, 26, 1, 7);
  ctx.restore();

  kUsher(); kHorla();

  // Bougie vacillante dans la citrouille + halo radial chaleureux sur le mur et le bac
  const fl = .58 + .42 * Math.sin(G.clk * 9.5 + Math.sin(G.clk * 4.3));
  ctx.save();
  const pg = ctx.createRadialGradient(226 * S, 75 * S, 2 * S, 226 * S, 75 * S, 18 * S);
  pg.addColorStop(0, `rgba(255,186,66,${(fl * .28).toFixed(2)})`);
  pg.addColorStop(.55, `rgba(255,140,42,${(fl * .10).toFixed(2)})`);
  pg.addColorStop(1, 'rgba(255,140,42,0)');
  ctx.fillStyle = pg; ctx.fillRect(208 * S, 57 * S, 36 * S, 36 * S);
  ctx.restore();
  R(ctx, `rgba(255,204,74,${fl.toFixed(2)})`, 223, 74, 2, 2);
  R(ctx, `rgba(255,204,74,${fl.toFixed(2)})`, 227, 74, 2, 2);
  R(ctx, `rgba(255,204,74,${fl.toFixed(2)})`, 224, 77, 4, 1);
  R(ctx, `rgba(255,252,216,${(fl * .9).toFixed(2)})`, 224, 75, 1, 1);
  R(ctx, `rgba(255,252,216,${(fl * .9).toFixed(2)})`, 228, 75, 1, 1);

  // Le Petit Cthulhu de l'affiche suit la partie des yeux
  {
    const cx = 191, ey = 28, dx = Math.round(Math.sin(G.clk * .45) * 1.2), dy = Math.sin(G.clk * .31) > .6 ? 1 : 0;
    if ((G.clk % 6.3) < .16){
      R(ctx, '#6cc26a', cx - 5, ey, 4, 4); R(ctx, '#6cc26a', cx + 1, ey, 4, 4);
      R(ctx, '#8ce086', cx - 5, ey, 4, 1); R(ctx, '#8ce086', cx + 1, ey, 4, 1);
      R(ctx, '#3a7a42', cx - 5, ey + 2, 4, 1); R(ctx, '#3a7a42', cx + 1, ey + 2, 4, 1);
    } else {
      R(ctx, '#1b1024', cx - 4 + dx, ey + 1 + dy, 2, 2); R(ctx, '#1b1024', cx + 2 + dx, ey + 1 + dy, 2, 2);
      R(ctx, '#ffffff', cx - 4 + dx, ey + 1 + dy, 1, 1); R(ctx, '#ffffff', cx + 2 + dx, ey + 1 + dy, 1, 1);
    }
  }
  kRaven();

  // Le chat noir Pluton, en boule sur les bacs à albums
  drawCatAt(K_CAT.x, K_CAT.y, K.catWake > 0, null);
  if (K.purr > 0) for (let i = 0; i < 2; i++){
    const ph = (G.clk * 1.2 + i * .5) % 1, hx = K_CAT.x + 4 + i * 5, hy = Math.round(K_CAT.y - 3 - ph * 9);
    const a = (1 - ph).toFixed(2);
    R(ctx, `rgba(236,88,124,${a})`, hx, hy, 1, 1); R(ctx, `rgba(236,88,124,${a})`, hx + 2, hy, 1, 1);
    R(ctx, `rgba(236,88,124,${a})`, hx, hy + 1, 3, 1); R(ctx, `rgba(236,88,124,${a})`, hx + 1, hy + 2, 1, 1);
    R(ctx, `rgba(255,214,226,${a})`, hx, hy, 1, 1);
  }
}

// La maison Usher regarde la partie : pupilles mobiles, clignement et œil-de-bœuf spectral
export function kUsher(){
  const shut = (G.clk % 7.3) < .18, dx = Math.round(Math.sin(G.clk * .5) * 1.4);
  for (const wx of [49, 64]){
    if (shut){
      R(ctx, '#b594d8', wx, 80, 7, 4); R(ctx, '#ccaee8', wx, 80, 7, 1); R(ctx, '#6a488c', wx, 82, 7, 1);
      continue;
    }
    R(ctx, '#2a1638', wx + 3 + dx, 80, 1, 4); R(ctx, '#3b2446', wx + 2 + dx, 81, 3, 2);
    R(ctx, '#fff6cc', wx + 2 + dx, 81, 1, 1);
  }
  const pulse = .35 + .38 * Math.sin(G.clk * 1.7);
  ctx.save();
  const ug = ctx.createRadialGradient(60 * S, 69 * S, 1 * S, 60 * S, 69 * S, 11 * S);
  ug.addColorStop(0, `rgba(128,255,152,${(pulse * .34).toFixed(2)})`);
  ug.addColorStop(1, 'rgba(128,255,152,0)');
  ctx.fillStyle = ug; ctx.fillRect(49 * S, 58 * S, 22 * S, 22 * S);
  ctx.restore();
  R(ctx, `rgba(136,255,152,${pulse.toFixed(2)})`, 57, 68, 6, 3);
  R(ctx, `rgba(232,255,232,${(pulse * .85).toFixed(2)})`, 59, 69, 2, 1);
}

// Le fauteuil du Horla : livre en lévitation (aura spectrale radiale + page qui tourne) et carafe cristalline
export function kHorla(){
  const bx = 115, by = 86 + Math.round(Math.sin(G.clk * 1.3)), c = G.clk % 6;
  ctx.save();
  const hg = ctx.createRadialGradient((bx + 6) * S, (by + 3) * S, 2 * S, (bx + 6) * S, (by + 3) * S, 14 * S);
  hg.addColorStop(0, 'rgba(186,154,255,.26)'); hg.addColorStop(1, 'rgba(186,154,255,0)');
  ctx.fillStyle = hg; ctx.fillRect((bx - 8) * S, (by - 11) * S, 28 * S, 28 * S);
  ctx.restore();
  R(ctx, '#203e74', bx - 1, by, 14, 7);
  R(ctx, '#3d74c8', bx - 1, by, 14, 6);
  R(ctx, '#fffdf6', bx, by, 6, 5); R(ctx, '#fffdf6', bx + 7, by, 6, 5);
  R(ctx, '#e2d8c2', bx, by + 4, 6, 1); R(ctx, '#e2d8c2', bx + 7, by + 4, 6, 1);
  R(ctx, '#c4b8a0', bx + 6, by, 1, 5);
  for (let i = 0; i < 3; i++){ R(ctx, '#9c9282', bx + 1, by + 1 + i * 1.3, 4, 1); R(ctx, '#9c9282', bx + 8, by + 1 + i * 1.3, 4, 1); }
  if (c > 5.2){
    const u = (c - 5.2) / .8, w = Math.max(1, Math.round(6 * Math.abs(1 - 2 * u))), h = 5 + Math.round(3 * Math.sin(Math.PI * u));
    const px = u < .5 ? bx + 7 : bx + 6 - w;
    R(ctx, '#e6dec8', px, by - (h - 5), w, h);
    R(ctx, '#ffffff', px, by - (h - 5), Math.max(1, w - 1), h - 1);
  }
  const lvl = Math.round(7 * (1 - (G.clk % 28) / 28));
  R(ctx, 'rgba(154,196,232,.4)', 142, 84, 8, 10);
  R(ctx, 'rgba(220,242,255,.55)', 143, 84, 6, 10); R(ctx, 'rgba(220,242,255,.55)', 144, 81, 4, 3);
  R(ctx, 'rgba(255,255,255,.7)', 144, 81, 4, 1);
  if (lvl > 0){
    R(ctx, 'rgba(66,144,226,.8)', 144, 93 - lvl, 4, lvl);
    R(ctx, 'rgba(176,228,255,.9)', 144, 93 - lvl, 4, 1);
  }
  R(ctx, 'rgba(255,255,255,.82)', 144, 85, 1, 6); R(ctx, 'rgba(255,255,255,.45)', 148, 86, 1, 4);
}

// Le corbeau d'Edgar Poe 16-bit, perché sur la tringle des rideaux
export function kRaven(){
  const x = 276, y = 8, k = '#281d50', mid = '#42327c', hi = '#745ed0', blink = (G.clk % 4.7) < .14;
  R(ctx, k, x + 2, y + 2, 6, 4); R(ctx, mid, x + 2, y + 2, 5, 3); R(ctx, hi, x + 3, y + 3, 3, 1);
  R(ctx, k, x, y, 3, 3); R(ctx, mid, x + 1, y, 2, 2);
  R(ctx, '#c8902a', x - 2, y + 1, 2, 2); R(ctx, '#ffe07c', x - 2, y + 1, 2, 1);
  R(ctx, blink ? k : '#ffe878', x + 1, y + 1, 1, 1);
  R(ctx, k, x + 6, y + 5, 3, 1); R(ctx, '#38b2aa', x + 7, y + 6, 2, 1);
  R(ctx, '#e4b850', x + 3, y + 6, 1, 1); R(ctx, '#e4b850', x + 5, y + 6, 1, 1);
  if (K.ravenFlap > 0 && Math.floor(G.clk * 12) % 2){
    R(ctx, k, x + 3, y - 2, 5, 2); R(ctx, mid, x + 4, y - 3, 4, 2); R(ctx, hi, x + 5, y - 3, 3, 1);
  }
}
export function kRavenSay(){
  if (K.ravenSay <= 0) return;
  R(ctx, 'rgba(20,10,20,.32)', 215, 1, 58, 10);
  R(ctx, '#1e101c', 214, 0, 58, 10); R(ctx, '#fffdf5', 215, 1, 56, 8); R(ctx, '#eadfc2', 215, 8, 56, 1);
  R(ctx, '#1e101c', 272, 5, 1, 1); R(ctx, '#1e101c', 273, 6, 1, 1);
  T(ctx, 'Jamais plus… de bruit !', 243, 5.2, 4, '#241418', 'center', null, '700');
}
// D'où viennent les livres illimités ? Tentacule 16-bit 3 tons + ventouses (shade corrigé !)
export function kDrawTentacle(){
  if (K.tentT <= 0) return;
  const u = 1 - K.tentT / 2.6, L = Math.round(14 * Math.sin(Math.PI * clamp(u, 0, 1)));
  let x = 306, y = 131;
  for (let i = 0; i < L; i++){
    x = 306 + Math.round(Math.sin(G.clk * 6 + i * .55) * 2 * (i / 14)); y = 131 - i;
    const w = i < 5 ? 3 : 2;
    R(ctx, '#5e2c8a', x, y, w, 1);
    R(ctx, '#9c5ad0', x, y, Math.max(1, w - 1), 1);
    if (i % 3 === 1) R(ctx, '#ffc4ec', x, y, 1, 1);
  }
  if (L > 9){
    const b = BOOKS[Math.floor(G.clk * .5) % BOOKS.length];
    R(ctx, '#1c1018', x - 2, y - 4, 6, 5);
    R(ctx, b.color, x - 1, y - 3, 4, 3);
    R(ctx, shade(b.color, .26), x - 1, y - 3, 4, 1);
    R(ctx, '#fffaf0', x - 1, y - 1, 4, 1);
  }
}

// Soucoupe volante 16-bit (dôme verre + coque chromée 4 tons + feux néon)
export function drawSaucer(x, y){
  R(ctx, '#6ab8e8', x - 3, y - 3, 6, 2); R(ctx, '#bfeaff', x - 2, y - 4, 4, 2); R(ctx, '#ffffff', x - 2, y - 3, 1, 1);
  R(ctx, '#eef6ff', x - 6, y - 1, 12, 1);
  R(ctx, '#98a8be', x - 8, y, 16, 2); R(ctx, '#c6d4e4', x - 7, y, 14, 1);
  R(ctx, '#4c5a70', x - 6, y + 2, 12, 1); R(ctx, '#2c3648', x - 4, y + 3, 8, 1);
  const on = Math.floor(G.clk * 8) % 3;
  for (let i = 0; i < 3; i++){
    const lx = x - 5 + i * 5, c = i === on ? '#fff066' : i === (on + 1) % 3 ? '#ff6ce0' : '#66ffea';
    R(ctx, 'rgba(255,255,255,.35)', lx - 1, y + 1, 3, 1);
    R(ctx, c, lx, y, 1, 2);
  }
}
export const K_CAT = { x: 186, y: 73 };
