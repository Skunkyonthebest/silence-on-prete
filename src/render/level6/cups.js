// Table d'oral de concours 2× HD (Codes CGCT, marteau + onde de choc, dossier ouvert, 5 Sceaux d'Or)
import { H, W } from '../../data/level1-config.js';
import { P6_ROUNDS } from '../../data/level6-config.js';
import { S } from '../../engine/runtime.js';
import { RM } from '../../engine/utils.js';
import { G, P6 } from '../../entities/state.js';
import { R2, T, ctx } from '../canvas.js';
import { p6Glow } from './bg-commission.js';

export function drawSeal6(x, y){
  const X = Math.round(x), Y = Math.round(y);
  const pulse = RM ? .8 : (.65 + .35 * Math.sin(G.clk * 8));
  p6Glow(X, Y - 1, 16, `rgba(255,232,118,${(.40 * pulse).toFixed(3)})`, `rgba(255,196,64,${(.12 * pulse).toFixed(3)})`);
  R2(ctx, '#1c060c', X - 5.2, Y + 1, 4.2, 6.2); R2(ctx, '#921828', X - 4.2, Y + 1, 2.2, 5.2);
  R2(ctx, '#1c060c', X + 1, Y + 1, 4.2, 6.2); R2(ctx, '#921828', X + 2, Y + 1, 2.2, 5.2);
  R2(ctx, '#180a06', X - 6.2, Y - 6.2, 12.4, 10.4);
  R2(ctx, '#7c4810', X - 5.2, Y - 5.2, 10.4, 8.4);
  R2(ctx, '#f4c848', X - 4.2, Y - 5.2, 8.4, 7.2);
  R2(ctx, '#fff8c2', X - 3.2, Y - 5.2, 5.2, 2);
  R2(ctx, '#9a1828', X - 3.2, Y - 3.2, 6.4, 4.2);
  R2(ctx, '#e8384c', X - 2.2, Y - 3.2, 4.4, 3.2);
  R2(ctx, '#fff8ba', X - 1, Y - 2.2, 2, 1.2);
}

export function drawJuryTable6(){
  // 1. Pile de codes juridiques (CGCT / CCP) 2× HD
  const lx = 74, ly = 114;
  R2(ctx, 'rgba(3,16,8,.46)', lx - 14.5, ly + 8, 29, 3.2);
  R2(ctx, '#14080a', lx - 13.5, ly + 1, 27, 8.2);
  R2(ctx, '#8e1a28', lx - 12.5, ly + 2, 25, 6.2); R2(ctx, '#b8283a', lx - 12.5, ly + 2, 25, 1);
  R2(ctx, '#f6ecd4', lx - 10.5, ly + 4, 21, 2.2);
  R2(ctx, '#14080a', lx - 12.5, ly - 6.2, 25, 8.2);
  R2(ctx, '#1d4682', lx - 11.5, ly - 5.2, 23, 6.2); R2(ctx, '#3266b4', lx - 11.5, ly - 5.2, 23, 1.2);
  R2(ctx, '#f6ecd4', lx - 9.5, ly - 3, 19, 2.2);
  R2(ctx, '#f4c848', lx - 8.5, ly - 5.2, 17, 1);
  T(ctx, 'CGCT', lx, ly - 1.5, 3.2, '#fff4cc', 'center', null, '700');

  // 2. Marteau du Président 2× HD + onde de choc
  const gx = 246, gy = 114;
  const hit = P6.gavelT > 0 && !RM ? Math.round(Math.sin(P6.gavelT * 24) * 6) / 2 : 0;
  R2(ctx, 'rgba(3,16,8,.46)', gx - 12.5, gy + 8, 25, 3.2);
  R2(ctx, '#180c08', gx - 10.5, gy + 4, 21, 5.2);
  R2(ctx, '#5c341a', gx - 9.5, gy + 5, 19, 3.2); R2(ctx, '#9c6036', gx - 8.5, gy + 5, 15, 1);
  R2(ctx, '#180c08', gx - 2, gy - 4.2 + hit, 14.5, 4.4);
  R2(ctx, '#7a4822', gx - 1, gy - 3.2 + hit, 12.5, 2.4); R2(ctx, '#b27240', gx - 1, gy - 3.2 + hit, 12, 0.8);
  R2(ctx, '#180c08', gx - 10.5, gy - 8.5 + hit, 11.5, 10.5);
  R2(ctx, '#68381c', gx - 9.5, gy - 7.5 + hit, 9.5, 8.5);
  R2(ctx, '#f4c848', gx - 9.5, gy - 7.5 + hit, 2.2, 8.5); R2(ctx, '#f4c848', gx - 2.2, gy - 7.5 + hit, 2.2, 8.5);
  R2(ctx, '#fff8c4', gx - 9.2, gy - 7.2 + hit, 1, 3.2);
  if (P6.gavelT > 0 && !RM){
    const u = 1 - Math.min(1, P6.gavelT / .55), a = (1 - u) * .78;
    const isWin = P6.lastResult === 'win';
    const col = isWin ? `rgba(255,232,120,${a.toFixed(2)})` : `rgba(255,96,112,${a.toFixed(2)})`;
    p6Glow(gx - 4, gy + 5, 14 + u * 12, col, 'rgba(0,0,0,0)');
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = Math.max(1, S * .55);
    ctx.beginPath(); ctx.ellipse((gx - 4) * S, (gy + 5) * S, (7 + u * 16) * S, (3 + u * 6) * S, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
    for (let i = -1; i <= 1; i += 2) R2(ctx, isWin ? '#fff8be' : '#ff8a96', gx - 4 + i * Math.round(6 + u * 10), gy + 2 - Math.round(u * 6), 2, 1);
  }

  // 3. Dossier d'oral ouvert 2× HD + étiquette du thème
  const dx = 160, dy = 110;
  R2(ctx, 'rgba(3,16,8,.48)', dx - 34.5, dy + 11, 69, 4);
  R2(ctx, '#160a0c', dx - 34.5, dy - 11.5, 69, 24);
  R2(ctx, P6.darkOral ? '#34124a' : '#5c1828', dx - 33.5, dy - 10.5, 67, 22);
  R2(ctx, P6.darkOral ? '#d88cff' : '#f4c848', dx - 33.5, dy - 10.5, 67, 1.2);
  R2(ctx, '#fbf2db', dx - 30.5, dy - 8.2, 29.5, 17.4); R2(ctx, '#f0e2c0', dx + 1, dy - 8.2, 29.5, 17.4);
  R2(ctx, '#8c7656', dx - 1, dy - 8.2, 2, 17.4);
  for (let i = 0; i < 4; i++){
    R2(ctx, '#8e7a5e', dx - 26, dy - 4 + i * 3, 21, 0.9);
    R2(ctx, '#8e7a5e', dx + 5, dy - 4 + i * 3, i === 3 ? 14 : 21, 0.9);
  }
  const catShort = P6.q ? (
    P6.q.cat.startsWith('Finances') ? 'FINANCES'
    : P6.q.cat.startsWith('Monde') ? 'BIBLIOTHÈQUES'
    : P6.q.cat.startsWith('Marchés') ? 'MARCHÉS'
    : P6.q.cat.startsWith('Littérature') ? 'LITT. HORREUR'
    : 'CINÉ HORREUR'
  ) : 'ORAL';
  R2(ctx, '#1a0a10', dx - 30.5, dy - 17.5, 61, 8.5);
  R2(ctx, P6.darkOral ? '#2b0f3e' : '#3e1222', dx - 29.5, dy - 16.5, 59, 6.5);
  R2(ctx, P6.darkOral ? '#d88cff' : '#f4c848', dx - 29.5, dy - 16.5, 59, 1);
  T(ctx, catShort, dx, dy - 12.6, 3.6, P6.darkOral ? '#f2d4ff' : '#ffe68a', 'center', null, '700');

  // 4. Les 5 emplacements de Sceaux d'Or
  for (let i = 0; i < P6_ROUNDS.length; i++){
    const sx = 96 + i * 32, sy = 138;
    if (i < P6.promoted) drawSeal6(sx, sy);
    else {
      const isCur = i === P6.round;
      R2(ctx, '#0c2416', sx - 7.2, sy - 6.2, 14.4, 10.4);
      R2(ctx, isCur ? '#2c6e46' : '#16422a', sx - 6.2, sy - 5.2, 12.4, 8.4);
      if (isCur) R2(ctx, '#f4c848', sx - 6.2, sy - 5.2, 12.4, 1);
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
