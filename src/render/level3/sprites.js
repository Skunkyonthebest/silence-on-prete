// Sprites 2× HD du 8e sous-sol (Niveau 3) : héroïne, fantômes archivistes, rats, conservateur mage
import { AGENT, P } from '../../data/palette.js';
import { S } from '../../engine/runtime.js';
import { shade } from '../../engine/utils.js';
import { G, P3, Q } from '../../entities/state.js';
import { R2, ctx } from '../canvas.js';
import { qGlow } from './hd2d-light.js';

export function qDrawPlayer(){
  const px = Math.round(P3.x * 16) / 2, py = Math.round(P3.y * 16) / 2, f = P3.face || [0, 1];
  const st = P3.moving ? Math.floor(P3.anim * 8) % 2 : 0;
  const hair = AGENT.hair, hairL = shade(hair, .30), skin = AGENT.skin;
  const shirt = AGENT.shirt, shirtL = shade(shirt, .22), shirtD = shade(shirt, -.26);
  R2(ctx, 'rgba(4,8,12,.52)', px + 0.5, py + 7, 7, 1); R2(ctx, 'rgba(4,8,12,.24)', px, py + 7.5, 8, 0.8);
  R2(ctx, '#120e16', px + 0.5, py - 0.8, 7, 8.2);
  R2(ctx, hair, px + 1.5, py - 0.2, 5, 1.5); R2(ctx, hairL, px + 2.5, py, 2.5, 0.8);
  R2(ctx, hair, px + 1, py + 1, 6, 1.2);
  R2(ctx, '#c83856', px + 5.8, py - 0.2, 1.2, 1.2); R2(ctx, '#ffacc0', px + 6, py - 0.5, 0.8, 0.8);
  if (f[1] < 0){
    R2(ctx, hair, px + 1, py + 1.8, 6, 3.2); R2(ctx, hairL, px + 2, py + 2, 4, 1);
  } else {
    R2(ctx, skin, px + 1.8, py + 1.8, 4.4, 3.2); R2(ctx, shade(skin, -.14), px + 1.8, py + 4.2, 4.4, 0.8);
    R2(ctx, hair, px + 1, py + 1.8, 1, 3.2); R2(ctx, hair, px + 6, py + 1.8, 1, 3.2);
    const e1 = px + 2 + (f[0] > 0 ? 0.6 : 0);
    R2(ctx, AGENT.glassesC, px + 1.8, py + 2.8, 4.4, 1.2);
    R2(ctx, '#e8f8ff', e1, py + 3, 1.2, 0.8); R2(ctx, '#e8f8ff', e1 + 2.2, py + 3, 1.2, 0.8);
  }
  R2(ctx, shirt, px + 1, py + 5, 6, 2.2); R2(ctx, shirtL, px + 2, py + 5, 4, 0.8); R2(ctx, shirtD, px + 1, py + 6.2, 6, 1);
  R2(ctx, '#f2f4fa', px + 3, py + 5, 2, 1);
  R2(ctx, AGENT.pants, px + 2, py + 7 - st * .8, 1.4, 1.2); R2(ctx, AGENT.pants, px + 4.6, py + 6.2 + st * .8, 1.4, 1.2);
  if (Q.carrying){
    R2(ctx, skin, px, py + 1, 1, 2); R2(ctx, skin, px + 7, py + 1, 1, 2);
  } else if (Q.fright > 0){
    const lx = f[0] < 0 ? px - 1.2 : px + 7;
    R2(ctx, '#1c1208', lx - 0.3, py + 3.8, 2.6, 3.4);
    R2(ctx, '#cfa042', lx, py + 4, 2, 0.8); R2(ctx, '#ffe88a', lx, py + 4.8, 2, 2); R2(ctx, '#ffffff', lx + 0.5, py + 5, 1, 1);
  } else {
    const tx = f[0] < 0 ? px : f[0] > 0 ? px + 7 : px + 6;
    const ty = f[1] < 0 ? py + 3 : py + 5;
    R2(ctx, '#ffefb0', tx, ty, 1, 1);
  }
}

export function qDrawGhost(g){
  const bob = Math.sin(g.anim * 4) * .8;
  const px = Math.round(g.x * 16) / 2, py = Math.round((g.y * 8 + bob) * 2) / 2, w = Math.floor(g.anim * 6) % 2;
  const scared = Q.fright > 0 && g.mode !== 'home', frozen = Q.freeze > 0 && g.mode !== 'home';
  const c = frozen ? '#9aa09a' : scared ? (Q.fright < 2 && Math.floor(G.clk * 6) % 2 ? '#f4f7ff' : '#78a8ff') : g.tint;
  const cL = shade(c, .30), cD = shade(c, -.26);
  if (g.mode !== 'home'){
    qGlow(px + 4, py + 4, 9, scared ? 'rgba(120,175,255,.18)' : frozen ? 'rgba(180,180,170,.08)' : 'rgba(135,255,195,.16)', 'rgba(0,0,0,0)');
  }
  ctx.globalAlpha = g.mode === 'home' ? .58 : .94;
  R2(ctx, shade(c, -.5), px + 0.5, py - 0.4, 7, 7.2);
  R2(ctx, c, px + 1.8, py, 4.4, 1.2); R2(ctx, cL, px + 2.5, py, 2.5, 0.8);
  R2(ctx, c, px + 1, py + 1, 6, 5); R2(ctx, c, px, py + 2, 8, 4);
  R2(ctx, cL, px + 1, py + 1, 2.2, 2.2); R2(ctx, cD, px, py + 5, 8, 1);
  for (let i = 0; i < 4; i++) R2(ctx, i % 2 ? c : cD, px + i * 2 + w * .6, py + 6, 1.4, 1);
  if (g.i === 0){ R2(ctx, '#c8d2e2', px + 2.8, py - 1.2, 2.4, 1.2); R2(ctx, '#ffffff', px + 3, py - 1.2, 1.2, 0.6); }
  else if (g.i === 1) R2(ctx, '#e8c86e', px + 5, py + 3, 2, 1);
  else if (g.i === 2) R2(ctx, '#c44252', px + 3, py + 5, 2, 1);
  ctx.globalAlpha = 1;
  const d = g.dir || [0, 0], ox = d[0] > 0 ? 0.6 : 0, oy = d[1] > 0 ? 0.6 : 0;
  R2(ctx, '#ffffff', px + 1.2, py + 2, 2, 2); R2(ctx, '#ffffff', px + 4.8, py + 2, 2, 2);
  R2(ctx, scared ? '#1e3668' : '#12242a', px + 1.4 + ox, py + 2.2 + oy, 1, 1.2);
  R2(ctx, scared ? '#1e3668' : '#12242a', px + 5 + ox, py + 2.2 + oy, 1, 1.2);
  if (scared) R2(ctx, '#e2eeff', px + 2.2, py + 5, 3.6, 0.8);
  if (frozen) R2(ctx, '#c8392b', px + 3, py + 4, 2, 1);
}

export function qGhostEyes(g){
  if (g.mode === 'home') return;
  const px = Math.round(g.x * 16) / 2, py = Math.round((g.y * 8 + Math.sin(g.anim * 4) * .8) * 2) / 2;
  const scared = Q.fright > 0, col = scared ? 'rgba(170,220,255,.92)' : 'rgba(195,255,218,.92)';
  qGlow(px + 4, py + 3, 5, scared ? 'rgba(120,185,255,.24)' : 'rgba(140,255,190,.22)', 'rgba(0,0,0,0)');
  R2(ctx, col, px + 1.4, py + 2.2, 1.8, 1); R2(ctx, col, px + 4.8, py + 2.2, 1.8, 1);
}

export function qDrawRat(r){
  const px = Math.round(r.x * 16) / 2, py = Math.round(r.y * 16) / 2;
  const d = r.dir || [1, 0], w = Math.floor(G.clk * 14) % 2;
  const fz = Q.freeze > 0, c = fz ? '#8c8c88' : '#7c6e63', cL = fz ? '#b4b4ae' : '#a49284', cD = fz ? '#5c5c58' : '#362c26';
  const tail = '#de9aa6', pink = '#f8b2ba', eye = '#ff3828';
  R2(ctx, 'rgba(4,8,12,.45)', px + 1, py + 6, 6, 1);
  ctx.save();
  if (d[0] < 0){ ctx.translate((2 * (px + 4)) * S, 0); ctx.scale(-1, 1); }
  if (d[1] < 0){ ctx.translate(0, (2 * (py + 4)) * S); ctx.scale(1, -1); }
  if (d[1] !== 0){
    R2(ctx, tail, px + 3.2 + (w ? 0 : 0.6), py - 1, 0.8, 2); R2(ctx, tail, px + 3.2, py + 0.5, 0.8, 1);
    R2(ctx, '#1a1412', px + 1.5, py + 0.8, 4, 6.4);
    R2(ctx, c, px + 2, py + 1, 3, 6); R2(ctx, cL, px + 2.8, py + 2, 1.2, 3);
    R2(ctx, pink, px + 3, py + 6.8, 1, 0.8); R2(ctx, eye, px + 2, py + 5, 0.8, 0.8); R2(ctx, eye, px + 4.2, py + 5, 0.8, 0.8);
    R2(ctx, pink, px + 1.2, py + 3.8, 1, 1); R2(ctx, pink, px + 4.8, py + 3.8, 1, 1);
    R2(ctx, cD, px + 1.2, py + 2 + w * .8, 0.8, 1); R2(ctx, cD, px + 5, py + 3 - w * .8, 0.8, 1);
  } else {
    R2(ctx, tail, px - 1.2, py + 4 + w * .6, 2.2, 0.8); R2(ctx, tail, px + 0.8, py + 4, 1.2, 0.8);
    R2(ctx, '#1a1412', px + 1.5, py + 2.5, 6, 3.8);
    R2(ctx, c, px + 2, py + 3, 4, 3); R2(ctx, cL, px + 2.8, py + 3, 2.4, 1); R2(ctx, cD, px + 2, py + 5, 4, 1);
    R2(ctx, c, px + 5.2, py + 3, 2, 2); R2(ctx, pink, px + 7, py + 4, 0.8, 0.8);
    R2(ctx, eye, px + 5.4, py + 3.2, 0.8, 0.8); R2(ctx, pink, px + 4, py + 2, 1.2, 1);
    R2(ctx, cD, px + 2.8 + w * .8, py + 5.8, 1, 1); R2(ctx, cD, px + 5 - w * .8, py + 5.8, 1, 1);
  }
  ctx.restore();
}

export function qDrawCurator(){
  const cx = 28, cy = 119, skin = '#eccaa8', robe = '#4c3a70', robeL = '#6a5296', robeD = '#32244c';
  const hat = '#383a7c', hatL = '#585eb0', beard = '#f4f4ec', beardD = '#cfd2ca';
  const tap = Q.staff > 0 ? Math.floor(Q.staff * 10) % 2 : 0;
  R2(ctx, 'rgba(0,0,0,.38)', cx - 6, cy - 1, 14, 2);
  R2(ctx, '#1a100c', cx + 6.5, cy - 20.5 + tap, 2, 20);
  R2(ctx, '#5c3c20', cx + 7, cy - 18 + tap, 1, 17); R2(ctx, '#94683e', cx + 7, cy - 17 + tap, 0.5, 5);
  R2(ctx, '#cfa042', cx + 6, cy - 18 + tap, 3, 1);
  R2(ctx, '#7ee868', cx + 6.8, cy - 20.2 + tap, 1.4, 2.2); R2(ctx, '#ebffe4', cx + 7, cy - 20 + tap, 0.8, 1);
  R2(ctx, '#160e20', cx - 5.5, cy - 9.5, 12, 10);
  R2(ctx, robe, cx - 5, cy - 9, 11, 9); R2(ctx, robeD, cx - 5, cy - 9, 2, 9); R2(ctx, robeL, cx + 3, cy - 9, 2.2, 7.5);
  R2(ctx, '#e0b44e', cx - 5, cy - 1, 11, 1); R2(ctx, '#e0b44e', cx - 3, cy - 4, 1, 1); R2(ctx, '#e0b44e', cx + 4, cy - 6, 1, 1);
  R2(ctx, '#8e9092', cx - 2, cy - 9, 5, 6); R2(ctx, '#b83224', cx, cy - 9, 1.2, 3); R2(ctx, '#b83224', cx + 0.8, cy - 6, 1.2, 2);
  R2(ctx, skin, cx + 6, cy - 8 + tap, 2, 2);
  R2(ctx, '#160e18', cx - 3.5, cy - 16.5, 8, 6);
  R2(ctx, skin, cx - 3, cy - 16, 7, 5); R2(ctx, '#f8dfc2', cx - 2, cy - 16, 5, 1);
  R2(ctx, beard, cx - 3, cy - 12, 7, 3); R2(ctx, beard, cx - 2, cy - 9, 5, 3); R2(ctx, beard, cx - 1, cy - 6, 3, 2);
  R2(ctx, beardD, cx - 2, cy - 10, 1, 2); R2(ctx, beardD, cx + 2, cy - 10, 1, 2); R2(ctx, beardD, cx, cy - 7, 1, 2);
  R2(ctx, P.ink, cx - 2, cy - 14.2, 1, 1.2); R2(ctx, P.ink, cx + 2, cy - 14.2, 1, 1.2);
  R2(ctx, '#e0b448', cx - 3, cy - 13.2, 3, 0.8); R2(ctx, '#e0b448', cx + 1, cy - 13.2, 3, 0.8);
  R2(ctx, beard, cx - 3, cy - 15.2, 2, 0.8); R2(ctx, beard, cx + 2, cy - 15.2, 2, 0.8);
  R2(ctx, '#161430', cx - 6.5, cy - 17.5, 14, 2);
  R2(ctx, hat, cx - 6, cy - 17, 13, 1.2); R2(ctx, hatL, cx - 4, cy - 17, 7, 0.8);
  for (let i = 0; i < 8; i++){
    const w = 9 - i, hx = cx - Math.floor(w / 2) + (i > 5 ? i - 5 : 0);
    R2(ctx, hat, hx, cy - 18 - i, w, 1.2); if (w > 2) R2(ctx, hatL, hx + 1, cy - 18 - i, 1.2, 1);
  }
  R2(ctx, hat, cx + 3, cy - 25, 2, 1); R2(ctx, '#f8d264', cx + 4, cy - 25, 1, 1); R2(ctx, '#f8d264', cx + 2, cy - 21, 1, 1);
  R2(ctx, '#f6f0e2', cx - 2, cy - 21, 4, 2); R2(ctx, '#b83224', cx - 2, cy - 21, 4, 0.8);
}
