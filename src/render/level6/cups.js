import { H, W } from '../../data/level1-config.js';
import { P6_ROUNDS } from '../../data/level6-config.js';
import { S } from '../../engine/runtime.js';
import { RM } from '../../engine/utils.js';
import { G, P6 } from '../../entities/state.js';
import { R, T, ctx } from '../canvas.js';
import { p6Glow } from './bg-commission.js';

export function drawSeal6(x, y){
  const X = Math.round(x), Y = Math.round(y);
  const pulse = RM ? .8 : (.65 + .35 * Math.sin(G.clk * 8));
  p6Glow(X, Y - 1, 16, `rgba(255,232,118,${(.40 * pulse).toFixed(3)})`, `rgba(255,196,64,${(.12 * pulse).toFixed(3)})`);
  R(ctx, '#1c060c', X - 5, Y + 1, 4, 6); R(ctx, '#8e1828', X - 4, Y + 1, 2, 5);
  R(ctx, '#1c060c', X + 1, Y + 1, 4, 6); R(ctx, '#8e1828', X + 2, Y + 1, 2, 5);
  R(ctx, '#180a06', X - 6, Y - 6, 12, 10);
  R(ctx, '#7c4810', X - 5, Y - 5, 10, 8);
  R(ctx, '#f4c848', X - 4, Y - 5, 8, 7);
  R(ctx, '#fff8bc', X - 3, Y - 5, 5, 2);
  R(ctx, '#9a1828', X - 3, Y - 3, 6, 4);
  R(ctx, '#e4364a', X - 2, Y - 3, 4, 3);
  R(ctx, '#fff6b0', X - 1, Y - 2, 2, 1);
}
export function drawJuryTable6(){
  // 1. Pile de codes juridiques (CGCT / CCP) à gauche sur le tapis vert
  const lx = 74, ly = 114;
  R(ctx, 'rgba(3,16,8,.42)', lx - 14, ly + 8, 28, 3);
  R(ctx, '#14080a', lx - 13, ly + 1, 26, 8);
  R(ctx, '#8e1a28', lx - 12, ly + 2, 24, 6); R(ctx, '#f6ecd4', lx - 10, ly + 4, 20, 2);
  R(ctx, '#14080a', lx - 12, ly - 6, 24, 8);
  R(ctx, '#1d4682', lx - 11, ly - 5, 22, 6); R(ctx, '#f6ecd4', lx - 9, ly - 3, 18, 2);
  R(ctx, '#f4c848', lx - 8, ly - 5, 16, 1);
  T(ctx, 'CGCT', lx, ly - 1.5, 3.2, '#fff4cc', 'center', null, '700');

  // 2. Marteau du Président à droite (animation de frappe quand on répond)
  const gx = 246, gy = 114;
  const hit = P6.gavelT > 0 && !RM ? Math.round(Math.sin(P6.gavelT * 24) * 3) : 0;
  R(ctx, 'rgba(3,16,8,.42)', gx - 12, gy + 8, 24, 3);
  // Socle en bois
  R(ctx, '#180c08', gx - 10, gy + 4, 20, 5);
  R(ctx, '#5c341a', gx - 9, gy + 5, 18, 3); R(ctx, '#8c542e', gx - 8, gy + 5, 14, 1);
  // Manche + tête de marteau cerclée laiton
  R(ctx, '#180c08', gx - 2, gy - 4 + hit, 14, 4);
  R(ctx, '#7a4822', gx - 1, gy - 3 + hit, 12, 2);
  R(ctx, '#180c08', gx - 10, gy - 8 + hit, 11, 10);
  R(ctx, '#68381c', gx - 9, gy - 7 + hit, 9, 8);
  R(ctx, '#f4c848', gx - 9, gy - 7 + hit, 2, 8); R(ctx, '#f4c848', gx - 2, gy - 7 + hit, 2, 8);
  R(ctx, '#fff6bc', gx - 9, gy - 7 + hit, 1, 3);
  if (P6.gavelT > 0 && !RM){
    const u = 1 - Math.min(1, P6.gavelT / .55), a = (1 - u) * .78;
    const isWin = P6.lastResult === 'win';
    const col = isWin ? `rgba(255,232,120,${a.toFixed(2)})` : `rgba(255,96,112,${a.toFixed(2)})`;
    p6Glow(gx - 4, gy + 5, 14 + u * 12, col, 'rgba(0,0,0,0)');
    ctx.save();
    ctx.strokeStyle = col;
    ctx.lineWidth = Math.max(1, S * .55);
    ctx.beginPath(); ctx.ellipse((gx - 4) * S, (gy + 5) * S, (7 + u * 16) * S, (3 + u * 6) * S, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
    for (let i = -1; i <= 1; i += 2) R(ctx, isWin ? '#fff8be' : '#ff8a96', gx - 4 + i * Math.round(6 + u * 10), gy + 2 - Math.round(u * 6), 2, 1);
  }

  // 3. Dossier d'oral ouvert au centre avec l'étiquette du thème en cours
  const dx = 160, dy = 110;
  R(ctx, 'rgba(3,16,8,.46)', dx - 34, dy + 11, 68, 4);
  R(ctx, '#160a0c', dx - 34, dy - 11, 68, 23);
  R(ctx, P6.darkOral ? '#34124a' : '#5c1828', dx - 33, dy - 10, 66, 21);
  R(ctx, P6.darkOral ? '#d88cff' : '#f4c848', dx - 33, dy - 10, 66, 1);
  R(ctx, '#fbf2db', dx - 30, dy - 8, 29, 17);
  R(ctx, '#f0e2c0', dx + 1, dy - 8, 29, 17);
  R(ctx, '#8c7656', dx - 1, dy - 8, 2, 17);
  for (let i = 0; i < 4; i++){
    R(ctx, '#8e7a5e', dx - 26, dy - 4 + i * 3, 21, 1);
    R(ctx, '#8e7a5e', dx + 5, dy - 4 + i * 3, i === 3 ? 14 : 21, 1);
  }
  const catShort = P6.q ? (
    P6.q.cat.startsWith('Finances') ? 'FINANCES'
    : P6.q.cat.startsWith('Monde') ? 'BIBLIOTHÈQUES'
    : P6.q.cat.startsWith('Marchés') ? 'MARCHÉS'
    : P6.q.cat.startsWith('Littérature') ? 'LITT. HORREUR'
    : 'CINÉ HORREUR'
  ) : 'ORAL';
  R(ctx, '#1a0a10', dx - 30, dy - 17, 60, 8);
  R(ctx, P6.darkOral ? '#2b0f3e' : '#3e1222', dx - 29, dy - 16, 58, 6);
  R(ctx, P6.darkOral ? '#d88cff' : '#f4c848', dx - 29, dy - 16, 58, 1);
  T(ctx, catShort, dx, dy - 12.6, 3.6, P6.darkOral ? '#f2d4ff' : '#ffe68a', 'center', null, '700');

  // 4. Les 5 emplacements de Sceaux d'Or (un par échelon) alignés devant le dossier
  for (let i = 0; i < P6_ROUNDS.length; i++){
    const sx = 96 + i * 32, sy = 138;
    if (i < P6.promoted){
      drawSeal6(sx, sy);
    } else {
      const isCur = i === P6.round;
      R(ctx, '#0c2416', sx - 7, sy - 6, 14, 10);
      R(ctx, isCur ? '#2c6e46' : '#16422a', sx - 6, sy - 5, 12, 8);
      if (isCur) R(ctx, '#f4c848', sx - 6, sy - 5, 12, 1);
      T(ctx, String(i + 1), sx, sy - .8, 4.2, isCur ? '#ffe88a' : '#78b08a', 'center', null, '700');
    }
  }
}
export function drawAtmosphere6(){
  const vg = ctx.createRadialGradient(W * S * .5, H * S * .48, H * S * .38, W * S * .5, H * S * .5, W * S * .66);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(8,2,8,.34)');
  ctx.fillStyle = vg; ctx.fillRect(0, 0, W * S, H * S);
  ctx.fillStyle = 'rgba(0,0,0,.032)';
  for (let y = 0; y < H * S; y += 2) ctx.fillRect(0, y, W * S, 1);
}
