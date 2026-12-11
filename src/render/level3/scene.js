import { P } from '../../data/palette.js';
import { S } from '../../engine/runtime.js';
import { rnd, shade } from '../../engine/utils.js';
import { G, P3, Q } from '../../entities/state.js';
import { R, bg3C, ctx } from '../canvas.js';
import { drawFloats } from '../level1/scene.js';
import { drawAtmosphere3HD2D, drawBulbsHD2D, drawPuddlesHD2D, qGlow, qLightHD2D } from './hd2d-light.js';
import { applyHD2DPost } from '../overlays/hd2d-post.js';
import { qDrawCurator, qDrawGhost, qDrawPlayer, qDrawRat, qGhostEyes } from './sprites.js';

export function qRender(){
  ctx.save();
  if (Q.shake > 0) ctx.translate(Math.round((rnd() * 2 - 1) * 2) * S, 0);
  ctx.drawImage(bg3C, 0, 0);
  // Gouttes d'eau, ondelettes et reflets lumineux sur les flaques
  drawPuddlesHD2D();
  // Pages bonus légèrement miroitantes
  for (const pg of Q.pages) if (!pg.got){
    const x = pg.x * 8 + 3, y = pg.y * 8 + 3, sh = Math.sin(G.clk * 3.5 + pg.x + pg.y) > .65;
    R(ctx, '#161a18', x, y + 1, 3, 2); R(ctx, sh ? '#fff6dc' : '#eae0c4', x, y, 3, 2); R(ctx, '#bfb290', x, y + 1, 1, 1);
  }
  for (const r of Q.rats) if (r.state === 'out') qDrawRat(r);
  for (const g of Q.ghosts) qDrawGhost(g);
  if (!(Q.inv > 0 && Math.floor(G.clk * 10) % 2)) qDrawPlayer();
  qDrawCurator();
  // Passe 1 HD-2D : pénombre gothique + cône directionnel de lampe + halo ampoules
  qLightHD2D();
  // Passe 2 HD-2D : faisceau chaud, brume émeraude des brèches/crypte, ampoules grésillantes & étincelles
  drawAtmosphere3HD2D();
  drawBulbsHD2D();
  for (const g of Q.ghosts) qGhostEyes(g);
  for (const r of Q.rats) if (r.state === 'out' && Math.hypot(r.x - P3.x, r.y - P3.y) < 6.5){
    const d = r.dir || [1, 0];
    R(ctx, 'rgba(255,72,54,.92)', Math.round(r.x * 8) + (d[0] < 0 ? 2 : 5), Math.round(r.y * 8) + (d[1] ? 5 : 3), 1, 1);
  }
  // Yeux des portraits d'anciens conservateurs qui suivent la bibliothécaire
  for (const x of [6, 14, 26, 34]){ const px = x * 8, d = P3.x * 8 + 4 > px + 4 ? 1 : 0; R(ctx, 'rgba(255,242,196,.68)', px + 2 + d, 4, 1, 1); R(ctx, 'rgba(255,242,196,.68)', px + 4 + d, 4, 1, 1); }
  // Ouvrage recherché : balise dorée/arcanique + 3 étoiles orbitales
  if (Q.book){
    const carried = Q.carrying, bob = carried ? 0 : Math.sin(G.clk * 3.5) * .9;
    const bx = carried ? P3.x * 8 + 4 : Q.book.x * 8 + 4, by = (carried ? P3.y * 8 - 1 : Q.book.y * 8 + 4) + bob, pulse = .68 + .32 * Math.sin(G.clk * 4);
    qGlow(bx, by, 15, `rgba(255,216,112,${(.60 * pulse).toFixed(3)})`, `rgba(116,184,255,${(.24 * pulse).toFixed(3)})`);
    R(ctx, P.ink, bx - 3, by - 2, 6, 5);
    R(ctx, Q.book.color, bx - 2, by - 2, 5, 4);
    R(ctx, shade(Q.book.color, .22), bx - 1, by - 2, 3, 1);
    R(ctx, '#f0c456', bx - 2, by - 2, 1, 4); R(ctx, '#f8eed2', bx + 2, by - 1, 1, 2);
    const a = G.clk * 3.2;
    R(ctx, '#fff6cc', bx + Math.round(Math.cos(a) * 6.5), by + Math.round(Math.sin(a) * 4.5), 1, 1);
    R(ctx, '#c4e6ff', bx + Math.round(Math.cos(a + 2.1) * 6.5), by + Math.round(Math.sin(a + 2.1) * 4.5), 1, 1);
    R(ctx, '#ffe082', bx + Math.round(Math.cos(a + 4.2) * 5), by + Math.round(Math.sin(a + 4.2) * 3.5), 1, 1);
  }
  // Lanternes à ramasser et halo chaleureux
  for (const l of Q.lanterns || []) if (!l.got){
    const x = l.x * 8 + 4, y = l.y * 8 + 4, fl = .76 + .24 * Math.sin(G.clk * 7 + l.x);
    qGlow(x, y, 13, `rgba(255,186,82,${(.56 * fl).toFixed(3)})`, `rgba(255,120,40,${(.20 * fl).toFixed(3)})`);
    R(ctx, P.ink, x - 2, y - 4, 4, 7); R(ctx, '#c8983c', x - 2, y - 4, 4, 1);
    R(ctx, '#ff9c38', x - 1, y - 3, 2, 4); R(ctx, '#ffea92', x - 1, y - 2, 2, 2); R(ctx, '#ffffff', x, y - 2, 1, 1);
    R(ctx, '#c8983c', x - 2, y + 2, 4, 1); R(ctx, '#e2b858', x - 1, y - 5, 2, 1);
  }
  if (Q.fright > 0){
    const fa = Q.fright < 2 && Math.floor(G.clk * 6) % 2 ? .12 : .32;
    qGlow(P3.x * 8 + 4, P3.y * 8 + 4, 24, `rgba(255,198,104,${fa})`, 'rgba(255,148,58,.11)');
  } else {
    qGlow(P3.x * 8 + 4, P3.y * 8 + 4, 14, 'rgba(255,220,152,.13)', 'rgba(255,188,105,.04)');
  }
  for (const p of Q.sparks) R(ctx, p.c, p.x, p.y, 1, 1);
  for (const p of Q.dust){ ctx.globalAlpha = 1 - p.t / p.life; R(ctx, p.c, p.x, p.y, 1, 1); } ctx.globalAlpha = 1;
  drawFloats();
  ctx.restore();
  applyHD2DPost(3, false);
}
