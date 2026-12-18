// Sprites 2× HD du Niveau 5 : 5 ouvrages patrimoniaux enluminés & bibliothécaire cosmonaute
import { D5_BOOK_Y } from '../../data/level5-config.js';
import { AGENT, P } from '../../data/palette.js';
import { drawAuraPixels, getAuraInfo } from '../../engine/aura.js';
import { S } from '../../engine/runtime.js';
import { RM } from '../../engine/utils.js';
import { D5, G } from '../../entities/state.js';
import { R2, ctx } from '../canvas.js';
import { d5Glow } from './bg-crypt.js';

export function drawBook5(b){
  const x = b.x, y = D5_BOOK_Y;
  if (!b.alive){
    R2(ctx, 'rgba(10,12,18,.42)', x - 9, y + 6, 18, 2);
    R2(ctx, 'rgba(92,138,60,.28)', x - 5, y + 6, 10, 1);
    return;
  }
  const hp = b.hp ?? 3, maxHp = b.maxHp ?? 3, flash = b.hurtT > .35;
  const ink = hp === 1 && Math.floor(G.clk * 8) % 2 === 0 ? '#ff6a54' : '#140e16';
  if (b.gold){
    const pulse = RM ? .85 : .78 + Math.sin(G.clk * 3.2) * .22;
    d5Glow(x, y, 22, `rgba(255,220,104,${(.24 * pulse).toFixed(3)})`, `rgba(255,186,62,${(.07 * pulse).toFixed(3)})`);
  }
  R2(ctx, 'rgba(5,5,10,.58)', x - 14.5, y + 8, 29, 2.5);
  R2(ctx, ink, x - 15.5, y - 6.5, 31, 16);
  R2(ctx, flash ? '#fffdf5' : b.col, x - 14.5, y - 5.5, 29, 14);
  for (const [cx, cy] of [[-14.5, -5.5], [11.5, -5.5], [-14.5, 6.5], [11.5, 6.5]]){
    R2(ctx, b.trim, x + cx, y + cy, 3, 2);
    R2(ctx, '#fff8d4', x + cx, y + cy, 1.2, 0.8);
  }
  R2(ctx, '#c8b48a', x - 12, y + 5, 11, 2); R2(ctx, '#b8a276', x + 1, y + 5, 11, 2);
  R2(ctx, '#e8d9b4', x - 12, y + 4, 11, 1); R2(ctx, '#d8c69c', x + 1, y + 4, 11, 1);
  const pL = flash ? '#ffffff' : b.gold ? '#fff7d6' : '#fbf2db';
  const pR = flash ? '#ffffff' : b.gold ? '#f6e4aa' : '#f0e2c0';
  R2(ctx, ink, x - 13, y - 8, 12, 13); R2(ctx, ink, x + 1, y - 8, 12, 13);
  R2(ctx, pL, x - 12.2, y - 7.2, 11.2, 11.4); R2(ctx, pR, x + 1, y - 7.2, 11.2, 11.4);
  R2(ctx, '#d2c098', x - 2, y - 6.5, 1, 10.5); R2(ctx, '#c2ae82', x + 1, y - 6.5, 1, 10.5);
  R2(ctx, '#6e5a3e', x - 1, y - 6.5, 2, 11.5);
  R2(ctx, ink, x - 1, y - 7.5, 2, 1); R2(ctx, ink, x - 1, y + 6, 2, 2);
  R2(ctx, b.gold ? '#d4362c' : b.col, x - 10.5, y - 5.5, 3.2, 3.2);
  if (b.gold) R2(ctx, '#ffe078', x - 9.5, y - 4.5, 1.2, 1.2);
  for (let ly = 0; ly < 4; ly++){
    const py = y - 5 + ly * 2;
    R2(ctx, '#7a664c', ly < 2 ? x - 6 : x - 10.5, py, ly < 2 ? 3.5 : 8, 0.8);
    R2(ctx, '#857054', x + 2.5, py, ly === 3 ? 5.5 : 8, 0.8);
  }
  R2(ctx, b.gold ? '#e02c2c' : b.trim, x - 1, y + 5, 2, 5.2);
  R2(ctx, '#140e16', x - 1, y + 9.2, 1, 1);
  if (hp <= 2){
    R2(ctx, '#5a9438', x - 11, y - 4, 5, 3); R2(ctx, '#92dc5c', x - 10, y - 3, 3, 1);
    R2(ctx, '#231c20', x - 7, y - 6, 2, 4);
  }
  if (hp === 1){
    R2(ctx, '#4c7e30', x + 3, y - 3, 7, 4); R2(ctx, '#a4ea6c', x + 5, y - 2, 4, 1);
    R2(ctx, '#231c20', x + 6, y - 6, 2, 5); R2(ctx, '#3b342e', x - 6, y + 1, 8, 3);
  }
  for (let i = 0; i < maxHp; i++){
    const px = x - 6 + i * 5;
    R2(ctx, '#140e16', px - 1, y + 11, 4, 3);
    R2(ctx, i < hp ? (hp === 1 ? '#ff6a54' : b.gold ? '#ffe078' : '#7dff8a') : '#2a2430', px, y + 12, 2, 1);
  }
}

export function drawCosmoLibrarian(x, y){
  const X = Math.round(x * 2) / 2, Y = Math.round(y), r = D5.recoil > 0 ? 1 : 0;
  if (D5.invT > 0 && Math.floor(G.clk * 14) % 2 === 0) return;
  const L = AGENT, skin = L.skin, skinS = '#c08a64', hair = L.hair, hairH = '#4e4866', ink = '#181018', gc = L.glassesC;

  // Faisceau volumétrique de lampe frontale
  ctx.save();
  const beamG = ctx.createLinearGradient(X * S, (Y - 28) * S, X * S, (Y - 108) * S);
  beamG.addColorStop(0, 'rgba(216,246,255,.19)'); beamG.addColorStop(.55, 'rgba(180,232,255,.07)'); beamG.addColorStop(1, 'rgba(180,232,255,0)');
  ctx.fillStyle = beamG;
  ctx.beginPath(); ctx.moveTo((X - 3) * S, (Y - 28) * S); ctx.lineTo((X + 3) * S, (Y - 28) * S);
  ctx.lineTo((X + 30) * S, (Y - 108) * S); ctx.lineTo((X - 30) * S, (Y - 108) * S); ctx.closePath(); ctx.fill();
  ctx.restore();

  drawAuraPixels(X, Y - 6, getAuraInfo().level, true);
  R2(ctx, 'rgba(4,5,9,.68)', X - 7.5, Y + 2, 15, 2.2);

  // Sac dorsal d'oxygène / bonus actif 2× HD
  const w = D5.weapon || 'single';
  const tankCol = w === 'laser' ? '#b82568' : w === 'bomb' ? '#c26312' : w === 'double' ? '#24c0a2' : '#2c5c52';
  const tankHi = w === 'laser' ? '#ff9ad0' : w === 'bomb' ? '#ffd36a' : w === 'double' ? '#98ffe8' : '#58ae9a';
  R2(ctx, ink, X - 10.5, Y - 11.5, 21, 12);
  R2(ctx, tankCol, X - 9.5, Y - 10.5, 4.5, 10);
  R2(ctx, tankCol, X + 5, Y - 10.5, 4.5, 10);
  R2(ctx, tankHi, X - 8.5, Y - 9.5, 1.2, 8);
  R2(ctx, tankHi, X + 6, Y - 9.5, 1.2, 8);
  R2(ctx, '#ffd36a', X - 8.5, Y - 3, 2.2, 1); R2(ctx, '#ffd36a', X + 6, Y - 3, 2.2, 1);

  // Combinaison stérile 2× HD
  R2(ctx, ink, X - 6.5, Y - 12.5, 13, 15.8);
  R2(ctx, '#edf4f8', X - 5.5, Y - 11.5, 11, 11.5);
  R2(ctx, '#ffffff', X - 4.5, Y - 11.5, 3.5, 7.5);
  R2(ctx, '#b4c6d2', X + 2, Y - 10.5, 3.5, 9.5);
  R2(ctx, L.shirt, X - 5.5, Y - 11.5, 3.2, 2.2); R2(ctx, L.shirt, X + 2.3, Y - 11.5, 3.2, 2.2);
  R2(ctx, L.shirt, X - 5.5, Y - 4, 11, 2); R2(ctx, '#6e4c80', X - 5.5, Y - 3, 11, 1);
  R2(ctx, '#f0c052', X - 1.2, Y - 4, 2.4, 2);
  R2(ctx, '#cfd0dc', X - 0.5, Y - 10, 1, 1); R2(ctx, '#b886ee', X - 0.5, Y - 9, 1.2, 1.2);
  R2(ctx, '#fffaf0', X - 4.2, Y - 9.2, 3.2, 3.2); R2(ctx, P.red, X - 4.2, Y - 9.2, 3.2, 1);
  R2(ctx, '#dce6ea', X - 8.2, Y - 10, 3, 5.2); R2(ctx, '#6e4c80', X - 8.2, Y - 6, 3, 1.2);
  R2(ctx, '#b6c8d2', X + 5.2, Y - 10, 3, 5.2); R2(ctx, '#6e4c80', X + 5.2, Y - 6, 3, 1.2);
  R2(ctx, '#261a30', X - 5.2, Y, 4.2, 3.2); R2(ctx, '#261a30', X + 1, Y, 4.2, 3.2);
  R2(ctx, '#5c466e', X - 4.2, Y, 2.2, 1); R2(ctx, '#5c466e', X + 2, Y, 2.2, 1);

  // Collerette métallique & bulle transparente 2× HD
  R2(ctx, ink, X - 7.5, Y - 13.5, 15, 3.2);
  R2(ctx, '#536875', X - 6.5, Y - 12.5, 13, 2); R2(ctx, '#9ec0d4', X - 5.5, Y - 12.5, 11, 0.8);
  R2(ctx, '#f0c052', X - 4.5, Y - 12.5, 2, 1); R2(ctx, '#f0c052', X + 2.5, Y - 12.5, 2, 1);
  R2(ctx, ink, X - 6.5, Y - 28.5, 13, 1.5); R2(ctx, ink, X - 8.5, Y - 27.5, 17, 2.5); R2(ctx, ink, X - 9.5, Y - 25.5, 19, 13.5);
  R2(ctx, '#82c2da', X - 6, Y - 27.5, 12, 1.5); R2(ctx, '#82c2da', X - 8.5, Y - 26.5, 17, 14.5);
  R2(ctx, 'rgba(18,36,50,.82)', X - 7.5, Y - 26.5, 15, 13.5); R2(ctx, 'rgba(18,36,50,.82)', X - 8.5, Y - 24.5, 17, 11.5);

  // Portrait détaillé 2× HD de la bibliothécaire dans le casque
  const hx = X - 7, hy = Y - 24;
  R2(ctx, hair, hx - 1, hy + 1, 16, 10.5); R2(ctx, hair, hx - 1, hy + 10, 3, 1.5); R2(ctx, hair, hx + 12, hy + 10, 3, 1.5);
  R2(ctx, skin, hx + 2, hy + 1, 10, 1.5); R2(ctx, skin, hx + 1, hy + 2, 12, 7.2);
  R2(ctx, skin, hx + 2, hy + 9, 10, 1.2); R2(ctx, skin, hx + 4, hy + 10, 6, 1);
  R2(ctx, skinS, hx + 11, hy + 5, 1.5, 4);
  R2(ctx, hair, hx + 2, hy - 1, 10, 1.5); R2(ctx, hair, hx, hy, 14, 3);
  R2(ctx, hair, hx + 6, hy + 3, 7, 1.2); R2(ctx, hair, hx + 10, hy + 4, 3, 1); R2(ctx, hair, hx + 1, hy + 3, 1.2, 1);
  for (const [rx, ry] of [[3, 0], [5, 1], [9, 1], [0, 5], [13, 6]]) R2(ctx, hairH, hx + rx, hy + ry, 1.2, 1);
  // Rose rouge
  R2(ctx, '#8a2038', hx + 10, hy - 1, 3.2, 3.2); R2(ctx, '#f2728c', hx + 10.2, hy - 0.8, 1.2, 1.2);
  R2(ctx, '#ce4860', hx + 11, hy, 1.2, 1.2); R2(ctx, '#54844c', hx + 13, hy + 1, 1.2, 1.2);
  // Yeux + lunettes œil de chat prune
  const e1 = hx + 3, e2 = hx + 9, ey = hy + 4, blink = !RM && (G.clk % 4.4) > 4.26;
  for (const ex of [e1, e2]){
    if (blink) R2(ctx, ink, ex, ey + 1.2, 2.2, 0.8);
    else {
      R2(ctx, '#ffffff', ex - 0.2, ey, 2.4, 2.8);
      R2(ctx, ink, ex, ey, 2, 2.8); R2(ctx, '#ffffff', ex, ey, 0.9, 0.9); R2(ctx, '#684458', ex + 1, ey + 2, 1, 0.8);
    }
    R2(ctx, gc, ex - 1, ey - 1, 4, 1); R2(ctx, 'rgba(106,42,72,.55)', ex - 1, ey + 2.8, 4, 0.8);
    R2(ctx, 'rgba(106,42,72,.7)', ex - 1, ey, 0.8, 2.8); R2(ctx, 'rgba(106,42,72,.7)', ex + 2.2, ey, 0.8, 2.8);
  }
  R2(ctx, gc, e1 - 2, ey - 1.8, 1.2, 1); R2(ctx, gc, e2 + 2.8, ey - 1.8, 1.2, 1); R2(ctx, gc, e1 + 3, ey, 3, 0.8);
  R2(ctx, 'rgba(240,120,130,.58)', hx + 2, hy + 7, 2, 1); R2(ctx, 'rgba(240,120,130,.58)', hx + 10, hy + 7, 2, 1);
  if (D5.recoil > 0) R2(ctx, L.lips, hx + 6, hy + 8, 2, 2);
  else { R2(ctx, L.lips, hx + 6, hy + 9, 2, 0.9); R2(ctx, L.lips, hx + 5, hy + 8.2, 1, 0.9); R2(ctx, L.lips, hx + 8, hy + 8.2, 1, 0.9); }

  // Reflets de verre & buse antifongique
  R2(ctx, 'rgba(170,236,255,.11)', X - 7.5, Y - 25.5, 15, 12.5);
  R2(ctx, 'rgba(255,255,255,.85)', X - 6, Y - 26.2, 3.2, 1); R2(ctx, 'rgba(255,255,255,.68)', X - 7, Y - 25.2, 2, 1);
  R2(ctx, 'rgba(255,255,255,.46)', X - 8, Y - 24, 1, 3.2); R2(ctx, 'rgba(180,238,255,.48)', X + 7, Y - 17, 1, 3.2);
  R2(ctx, ink, X - 10.5, Y - 20, 2.2, 4); R2(ctx, '#82a2b6', X - 10, Y - 19, 1, 2);
  R2(ctx, ink, X + 8.3, Y - 20, 2.2, 4); R2(ctx, '#82a2b6', X + 9, Y - 19, 1, 2);

  R2(ctx, ink, X - 3.2, Y - 31.2 + r, 6.4, 4.2); R2(ctx, '#255c4a', X - 2.2, Y - 30.2 + r, 4.4, 3);
  R2(ctx, '#58c8a2', X - 2, Y - 30.2 + r, 1.2, 2);
  R2(ctx, '#e6faff', X - 3, Y - 28, 1.2, 1); R2(ctx, '#e6faff', X + 1.8, Y - 28, 1.2, 1);
  const tipCol = w === 'laser' ? '#ff4fa3' : w === 'bomb' ? '#ff9d2e' : w === 'double' ? '#68f8d0' : '#f0c052';
  if (w === 'laser' || w === 'bomb'){
    d5Glow(X, Y - 31 + r, 9, w === 'laser' ? 'rgba(255,88,176,.48)' : 'rgba(255,168,54,.48)', 'rgba(0,0,0,0)');
    R2(ctx, w === 'laser' ? '#ffd6ec' : '#ffecb8', X - 2, Y - 33.2 + r, 4, 1.2);
  } else d5Glow(X, Y - 30 + r, 6, 'rgba(170,242,255,.22)', 'rgba(0,0,0,0)');
  R2(ctx, tipCol, X - 1, Y - 32.5 + r, 2, 3.2);
  if (w === 'double'){
    d5Glow(X - 8, Y - 24 + r, 6, 'rgba(94,242,200,.26)', 'rgba(0,0,0,0)');
    d5Glow(X + 8, Y - 24 + r, 6, 'rgba(94,242,200,.26)', 'rgba(0,0,0,0)');
    R2(ctx, ink, X - 10, Y - 26 + r, 4, 5); R2(ctx, ink, X + 6, Y - 26 + r, 4, 5);
    R2(ctx, '#68f8d0', X - 9.2, Y - 25.2 + r, 2.4, 3.4); R2(ctx, '#68f8d0', X + 6.8, Y - 25.2 + r, 2.4, 3.4);
  }
}
