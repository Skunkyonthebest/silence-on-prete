import { AGENT, P } from '../../data/palette.js';
import { drawAuraPixels, getAuraInfo } from '../../engine/aura.js';
import { coolBeatHz } from '../../engine/jukebox.js';
import { S } from '../../engine/runtime.js';
import { shade } from '../../engine/utils.js';
import { COOL, G, P3, Q } from '../../entities/state.js';
import { R, ctx } from '../canvas.js';
import { qGlow } from './scene.js';

export function qDrawPlayer(){
  const px = Math.round(P3.x * 8), py = Math.round(P3.y * 8), f = P3.face || [0, 1], st = P3.moving ? Math.floor(P3.anim * 8) % 2 : 0;
  drawAuraPixels(px + 4, py + 4, getAuraInfo().level, true);
  const hair = AGENT.hair, hairL = shade(hair, .22), skin = AGENT.skin, shirt = AGENT.shirt, shirtD = shade(shirt, -.22);
  R(ctx, 'rgba(0,0,0,.42)', px + 1, py + 7, 6, 1); R(ctx, 'rgba(0,0,0,.2)', px, py + 7, 8, 1);
  // cheveux + reflet + barrette
  R(ctx, hair, px + 2, py, 4, 1); R(ctx, hairL, px + 3, py, 2, 1);
  R(ctx, hair, px + 1, py + 1, 6, 1); R(ctx, hair, px + 1, py, 1, 1);
  R(ctx, '#c83856', px + 6, py, 1, 1); R(ctx, '#f28ca0', px + 6, py - 1, 1, 1);
  if (f[1] < 0){
    R(ctx, hair, px + 1, py + 2, 6, 3); R(ctx, hairL, px + 2, py + 2, 4, 1);
  } else {
    R(ctx, skin, px + 2, py + 2, 4, 3); R(ctx, shade(skin, -.14), px + 2, py + 4, 4, 1);
    R(ctx, hair, px + 1, py + 2, 1, 3); R(ctx, hair, px + 6, py + 2, 1, 3);
    const e1 = px + 2 + (f[0] > 0 ? 1 : 0);
    R(ctx, AGENT.glassesC, px + 2, py + 3, 4, 1); R(ctx, '#d8f0fa', e1, py + 3, 1, 1); R(ctx, '#d8f0fa', e1 + 2, py + 3, 1, 1);
  }
  // veste + col + jambes animées
  R(ctx, shirt, px + 1, py + 5, 6, 2); R(ctx, shirtD, px + 1, py + 6, 6, 1);
  R(ctx, '#e2e4ef', px + 3, py + 5, 2, 1);
  R(ctx, AGENT.pants, px + 2, py + 7 - st, 1, 1); R(ctx, AGENT.pants, px + 5, py + 6 + st, 1, 1);
  if (Q.carrying){
    R(ctx, skin, px, py + 1, 1, 2); R(ctx, skin, px + 7, py + 1, 1, 2);
  } else if (Q.fright > 0){
    // petite lanterne portée à la main
    const lx = f[0] < 0 ? px - 1 : px + 7;
    R(ctx, '#cfa042', lx, py + 4, 2, 1); R(ctx, '#ffe280', lx, py + 5, 2, 2);
  }
}
export function qDrawGhost(g){
  const gDance = COOL.playingLv > 0;
  const bob = gDance ? -Math.abs(Math.sin(G.clk * coolBeatHz() + g.i)) * 3.2 : Math.sin(g.anim * 4) * .8;
  const px = Math.round(g.x * 8), py = Math.round(g.y * 8 + bob), w = Math.floor(g.anim * 6) % 2;
  const scared = Q.fright > 0 && g.mode !== 'home', frozen = Q.freeze > 0 && g.mode !== 'home';
  const c = frozen ? '#9aa09a' : scared ? (Q.fright < 2 && Math.floor(G.clk * 6) % 2 ? '#f0f4ff' : '#78a4ff') : g.tint;
  const cL = shade(c, .24), cD = shade(c, -.24);
  if (g.mode !== 'home'){
    qGlow(px + 4, py + 4, 8, scared ? 'rgba(120,170,255,.16)' : frozen ? 'rgba(180,180,170,.08)' : 'rgba(140,255,195,.14)', 'rgba(0,0,0,0)');
  }
  ctx.globalAlpha = g.mode === 'home' ? .55 : .88;
  R(ctx, c, px + 2, py, 4, 1); R(ctx, cL, px + 3, py, 2, 1);
  R(ctx, c, px + 1, py + 1, 6, 5); R(ctx, c, px, py + 2, 8, 4);
  R(ctx, cL, px + 1, py + 1, 2, 2);
  R(ctx, cD, px, py + 5, 8, 1);
  for (let i = 0; i < 4; i++) R(ctx, i % 2 ? c : cD, px + i * 2 + w, py + 6, 1, 1);
  if (g.i === 0){ R(ctx, '#c8d2e2', px + 3, py - 1, 2, 1); R(ctx, '#e2e8f2', px + 3, py - 1, 1, 1); } // chignon de l'ancienne bibliothécaire
  else if (g.i === 1) R(ctx, '#d4b86a', px + 5, py + 3, 2, 1); // monocle doré
  else if (g.i === 2) R(ctx, '#a84452', px + 3, py + 5, 2, 1); // nœud papillon
  ctx.globalAlpha = 1;
  const d = g.dir || [0, 0], ox = d[0] > 0 ? 1 : 0, oy = d[1] > 0 ? 1 : 0;
  R(ctx, '#f6fbf6', px + 1, py + 2, 2, 2); R(ctx, '#f6fbf6', px + 5, py + 2, 2, 2);
  R(ctx, scared ? '#223866' : '#16282e', px + 1 + ox, py + 2 + oy, 1, 1);
  R(ctx, scared ? '#223866' : '#16282e', px + 5 + ox, py + 2 + oy, 1, 1);
  if (scared) R(ctx, '#dbe8ff', px + 2, py + 5, 4, 1);           // bouche effrayée
  if (frozen) R(ctx, '#c0392b', px + 3, py + 4, 2, 1);           // tampon rouge figé
}
export function qGhostEyes(g){
  if (g.mode === 'home') return;
  const px = Math.round(g.x * 8), py = Math.round(g.y * 8 + Math.sin(g.anim * 4) * .8);
  const scared = Q.fright > 0, col = scared ? 'rgba(160,210,255,.88)' : 'rgba(185,255,210,.88)';
  qGlow(px + 4, py + 3, 4.5, scared ? 'rgba(120,185,255,.22)' : 'rgba(140,255,190,.20)', 'rgba(0,0,0,0)');
  R(ctx, col, px + 1, py + 2, 2, 1); R(ctx, col, px + 5, py + 2, 2, 1);
}
export function qDrawRat(r){
  const dancing = COOL.playingLv > 0;
  const hop = dancing ? Math.round(Math.abs(Math.sin(G.clk * coolBeatHz() + r.x * 2 + r.y)) * 2.8) : 0;
  const px = Math.round(r.x * 8), pyBase = Math.round(r.y * 8), py = pyBase - hop;
  const d = r.dir || [1, 0];
  const w = Math.floor(G.clk * 14) % 2;
  const fz = Q.freeze > 0 && !dancing, c = fz ? '#8c8c88' : '#74665c', cL = fz ? '#a6a6a0' : '#8d7d70', cD = fz ? '#646460' : '#4a4039', tail = '#d4949e', pink = '#f0a6ae', eye = dancing ? '#ffe875' : '#ff4a3a';
  R(ctx, 'rgba(0,0,0,.32)', px + 1, pyBase + 6, 6, 1);
  ctx.save();
  if (d[0] < 0){ ctx.translate((2 * (px + 4)) * S, 0); ctx.scale(-1, 1); }
  if (d[1] < 0){ ctx.translate(0, (2 * (py + 4)) * S); ctx.scale(1, -1); }
  if (d[1] !== 0){                                              // vu de haut, vers le bas
    R(ctx, tail, px + 3 + (w ? 0 : 1), py - 1, 1, 2); R(ctx, tail, px + 3, py, 1, 1);
    R(ctx, c, px + 2, py + 1, 3, 6); R(ctx, cL, px + 3, py + 2, 1, 3);
    R(ctx, pink, px + 3, py + 7, 1, 1); R(ctx, eye, px + 2, py + 5, 1, 1); R(ctx, eye, px + 4, py + 5, 1, 1);
    R(ctx, pink, px + 1, py + 4, 1, 1); R(ctx, pink, px + 5, py + 4, 1, 1); R(ctx, cD, px + 1, py + 2 + w, 1, 1); R(ctx, cD, px + 5, py + 3 - w, 1, 1);
  } else {                                                      // de profil, vers la droite
    R(ctx, tail, px - 1, py + 4 + w, 2, 1); R(ctx, tail, px + 1, py + 4, 1, 1);
    R(ctx, c, px + 2, py + 3, 4, 3); R(ctx, cL, px + 3, py + 3, 2, 1); R(ctx, cD, px + 2, py + 5, 4, 1);
    R(ctx, c, px + 5, py + 3, 2, 2); R(ctx, pink, px + 7, py + 4, 1, 1);
    R(ctx, eye, px + 5, py + 3, 1, 1); R(ctx, pink, px + 4, py + 2, 1, 1); R(ctx, cD, px + 3 + w, py + 6, 1, 1); R(ctx, cD, px + 5 - w, py + 6, 1, 1);
  }
  ctx.restore();
  if (r.ally){ R(ctx, '#ffe280', px + 3, py - 1, 2, 1); R(ctx, '#fff6cc', px + 3, py - 1, 1, 1); }
  if (r.carrying && Q.book){ R(ctx, Q.book.color, px + 2, py + 1, 4, 3); R(ctx, '#f0c456', px + 2, py + 1, 1, 3); }
}
export function qDrawCurator(){
  const cx = 28, cy = 119, skin = '#eccaa8', robe = '#4c3a70', robeL = '#644e8c', robeD = '#352652', hat = '#383a7c', hatL = '#50569e', beard = '#f2f2ea', beardD = '#cfd2ca';
  const tap = Q.staff > 0 ? Math.floor(Q.staff * 10) % 2 : 0;
  // ombre portée
  R(ctx, 'rgba(0,0,0,.35)', cx - 6, cy - 1, 14, 2);
  // bâton + gemme émeraude
  R(ctx, '#5c3c20', cx + 7, cy - 18 + tap, 1, 17); R(ctx, '#885e36', cx + 7, cy - 17 + tap, 1, 4);
  R(ctx, '#c99c46', cx + 6, cy - 18 + tap, 3, 1);
  R(ctx, '#7ee868', cx + 7, cy - 20 + tap, 1, 2); R(ctx, '#e2ffd8', cx + 7, cy - 20 + tap, 1, 1);
  // robe de mage-archiviste avec galons dorés
  R(ctx, robe, cx - 5, cy - 9, 11, 9); R(ctx, robeD, cx - 5, cy - 9, 2, 9); R(ctx, robeL, cx + 3, cy - 9, 2, 7);
  R(ctx, '#d6ac4a', cx - 5, cy - 1, 11, 1); R(ctx, '#d6ac4a', cx - 3, cy - 4, 1, 1); R(ctx, '#d6ac4a', cx + 4, cy - 6, 1, 1);
  // gilet gris + cravate bordeaux
  R(ctx, '#8e9092', cx - 2, cy - 9, 5, 6); R(ctx, '#b83224', cx, cy - 9, 1, 3); R(ctx, '#b83224', cx + 1, cy - 6, 1, 2);
  // main + visage + lunettes dorées + barbe sculptée
  R(ctx, skin, cx + 6, cy - 8 + tap, 2, 2);
  R(ctx, skin, cx - 3, cy - 16, 7, 5); R(ctx, '#f6dcbe', cx - 2, cy - 16, 5, 1);
  R(ctx, beard, cx - 3, cy - 12, 7, 3); R(ctx, beard, cx - 2, cy - 9, 5, 3); R(ctx, beard, cx - 1, cy - 6, 3, 2);
  R(ctx, beardD, cx - 2, cy - 10, 1, 2); R(ctx, beardD, cx + 2, cy - 10, 1, 2); R(ctx, beardD, cx, cy - 7, 1, 2);
  R(ctx, P.ink, cx - 2, cy - 14, 1, 1); R(ctx, P.ink, cx + 2, cy - 14, 1, 1);
  R(ctx, '#d6aa42', cx - 3, cy - 13, 3, 1); R(ctx, '#d6aa42', cx + 1, cy - 13, 3, 1);
  R(ctx, beard, cx - 3, cy - 15, 2, 1); R(ctx, beard, cx + 2, cy - 15, 2, 1); R(ctx, '#d6a482', cx, cy - 13, 1, 1);
  // chapeau pointu étoilé + étiquette de cote
  R(ctx, hat, cx - 6, cy - 17, 13, 1); R(ctx, hatL, cx - 4, cy - 17, 7, 1);
  for (let i = 0; i < 8; i++){ const w = 9 - i, hx = cx - Math.floor(w / 2) + (i > 5 ? i - 5 : 0); R(ctx, hat, hx, cy - 18 - i, w, 1); if (w > 2) R(ctx, hatL, hx + 1, cy - 18 - i, 1, 1); }
  R(ctx, hat, cx + 3, cy - 25, 2, 1); R(ctx, '#f2c65a', cx + 4, cy - 25, 1, 1); R(ctx, '#f2c65a', cx + 2, cy - 21, 1, 1);
  R(ctx, '#f6f0e2', cx - 2, cy - 21, 4, 2); R(ctx, '#b83224', cx - 2, cy - 21, 4, 1);
}
