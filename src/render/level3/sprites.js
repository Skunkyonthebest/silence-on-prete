import { AGENT, P } from '../../data/palette.js';
import { S } from '../../engine/runtime.js';
import { shade } from '../../engine/utils.js';
import { G, P3, Q } from '../../entities/state.js';
import { R, ctx } from '../canvas.js';
import { qGlow } from './hd2d-light.js';

export function qDrawPlayer(){
  const px = Math.round(P3.x * 8), py = Math.round(P3.y * 8), f = P3.face || [0, 1], st = P3.moving ? Math.floor(P3.anim * 8) % 2 : 0;
  const hair = AGENT.hair, hairL = shade(hair, .28), skin = AGENT.skin, shirt = AGENT.shirt, shirtL = shade(shirt, .18), shirtD = shade(shirt, -.26);
  // Ombre au sol + contour sobre pour détacher la silhouette sur les dalles
  R(ctx, 'rgba(4,8,12,.52)', px + 1, py + 7, 6, 1); R(ctx, 'rgba(4,8,12,.26)', px, py + 7, 8, 1);
  R(ctx, '#121016', px + 1, py - 1, 6, 1);
  // cheveux + reflet + barrette
  R(ctx, hair, px + 2, py, 4, 1); R(ctx, hairL, px + 3, py, 2, 1);
  R(ctx, hair, px + 1, py + 1, 6, 1); R(ctx, hair, px + 1, py, 1, 1);
  R(ctx, '#c83856', px + 6, py, 1, 1); R(ctx, '#ff9eb2', px + 6, py - 1, 1, 1);
  if (f[1] < 0){
    R(ctx, hair, px + 1, py + 2, 6, 3); R(ctx, hairL, px + 2, py + 2, 4, 1);
  } else {
    R(ctx, skin, px + 2, py + 2, 4, 3); R(ctx, shade(skin, -.14), px + 2, py + 4, 4, 1);
    R(ctx, hair, px + 1, py + 2, 1, 3); R(ctx, hair, px + 6, py + 2, 1, 3);
    const e1 = px + 2 + (f[0] > 0 ? 1 : 0);
    R(ctx, AGENT.glassesC, px + 2, py + 3, 4, 1); R(ctx, '#e8f8ff', e1, py + 3, 1, 1); R(ctx, '#e8f8ff', e1 + 2, py + 3, 1, 1);
  }
  // veste + col + jambes animées
  R(ctx, shirt, px + 1, py + 5, 6, 2); R(ctx, shirtL, px + 2, py + 5, 4, 1); R(ctx, shirtD, px + 1, py + 6, 6, 1);
  R(ctx, '#f2f4fa', px + 3, py + 5, 2, 1);
  R(ctx, AGENT.pants, px + 2, py + 7 - st, 1, 1); R(ctx, AGENT.pants, px + 5, py + 6 + st, 1, 1);
  if (Q.carrying){
    R(ctx, skin, px, py + 1, 1, 2); R(ctx, skin, px + 7, py + 1, 1, 2);
  } else if (Q.fright > 0){
    // petite lanterne portée à la main
    const lx = f[0] < 0 ? px - 1 : px + 7;
    R(ctx, '#cfa042', lx, py + 4, 2, 1); R(ctx, '#ffe88a', lx, py + 5, 2, 2); R(ctx, '#ffffff', lx, py + 5, 1, 1);
  } else {
    // point lumineux discret de la lampe torche côté direction
    const tx = f[0] < 0 ? px : f[0] > 0 ? px + 7 : px + 6;
    const ty = f[1] < 0 ? py + 3 : py + 5;
    R(ctx, '#ffefb0', tx, ty, 1, 1);
  }
}
export function qDrawGhost(g){
  const bob = Math.sin(g.anim * 4) * .8;
  const px = Math.round(g.x * 8), py = Math.round(g.y * 8 + bob), w = Math.floor(g.anim * 6) % 2;
  const scared = Q.fright > 0 && g.mode !== 'home', frozen = Q.freeze > 0 && g.mode !== 'home';
  const c = frozen ? '#9aa09a' : scared ? (Q.fright < 2 && Math.floor(G.clk * 6) % 2 ? '#f4f7ff' : '#78a8ff') : g.tint;
  const cL = shade(c, .28), cD = shade(c, -.26);
  if (g.mode !== 'home'){
    qGlow(px + 4, py + 4, 9, scared ? 'rgba(120,175,255,.18)' : frozen ? 'rgba(180,180,170,.08)' : 'rgba(135,255,195,.16)', 'rgba(0,0,0,0)');
  }
  ctx.globalAlpha = g.mode === 'home' ? .58 : .92;
  R(ctx, c, px + 2, py, 4, 1); R(ctx, cL, px + 3, py, 2, 1);
  R(ctx, c, px + 1, py + 1, 6, 5); R(ctx, c, px, py + 2, 8, 4);
  R(ctx, cL, px + 1, py + 1, 2, 2);
  R(ctx, cD, px, py + 5, 8, 1);
  for (let i = 0; i < 4; i++) R(ctx, i % 2 ? c : cD, px + i * 2 + w, py + 6, 1, 1);
  if (g.i === 0){ R(ctx, '#c8d2e2', px + 3, py - 1, 2, 1); R(ctx, '#eef4ff', px + 3, py - 1, 1, 1); } // chignon de l'ancienne bibliothécaire
  else if (g.i === 1) R(ctx, '#e2c46e', px + 5, py + 3, 2, 1); // monocle doré
  else if (g.i === 2) R(ctx, '#b84452', px + 3, py + 5, 2, 1); // nœud papillon
  ctx.globalAlpha = 1;
  const d = g.dir || [0, 0], ox = d[0] > 0 ? 1 : 0, oy = d[1] > 0 ? 1 : 0;
  R(ctx, '#ffffff', px + 1, py + 2, 2, 2); R(ctx, '#ffffff', px + 5, py + 2, 2, 2);
  R(ctx, scared ? '#1e3668' : '#12242a', px + 1 + ox, py + 2 + oy, 1, 1);
  R(ctx, scared ? '#1e3668' : '#12242a', px + 5 + ox, py + 2 + oy, 1, 1);
  if (scared) R(ctx, '#e2eeff', px + 2, py + 5, 4, 1);           // bouche effrayée
  if (frozen) R(ctx, '#c8392b', px + 3, py + 4, 2, 1);           // tampon rouge figé
}
export function qGhostEyes(g){
  if (g.mode === 'home') return;
  const px = Math.round(g.x * 8), py = Math.round(g.y * 8 + Math.sin(g.anim * 4) * .8);
  const scared = Q.fright > 0, col = scared ? 'rgba(170,220,255,.92)' : 'rgba(195,255,218,.92)';
  qGlow(px + 4, py + 3, 5, scared ? 'rgba(120,185,255,.24)' : 'rgba(140,255,190,.22)', 'rgba(0,0,0,0)');
  R(ctx, col, px + 1, py + 2, 2, 1); R(ctx, col, px + 5, py + 2, 2, 1);
}
export function qDrawRat(r){
  const px = Math.round(r.x * 8), pyBase = Math.round(r.y * 8), py = pyBase;
  const d = r.dir || [1, 0];
  const w = Math.floor(G.clk * 14) % 2;
  const fz = Q.freeze > 0, c = fz ? '#8c8c88' : '#7c6e63', cL = fz ? '#b0b0aa' : '#9c8b7e', cD = fz ? '#5c5c58' : '#3a312b', tail = '#d89aa4', pink = '#f5aeb6', eye = '#ff3828';
  R(ctx, 'rgba(4,8,12,.45)', px + 1, pyBase + 6, 6, 1);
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
