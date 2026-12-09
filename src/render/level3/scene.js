import { H, W } from '../../data/level1-config.js';
import { Q_FREEZE } from '../../data/level3-config.js';
import { P } from '../../data/palette.js';
import { getAuraInfo } from '../../engine/aura.js';
import { Q_PUDDLES, S } from '../../engine/runtime.js';
import { rnd, shade } from '../../engine/utils.js';
import { phase } from '../../entities/level1-patrons.js';
import { G, P3, Q } from '../../entities/state.js';
import { R, bg3C, ctx, lg, lightC } from '../canvas.js';
import { drawFloats } from '../level1/scene.js';
import { qDrawCurator, qDrawGhost, qDrawPlayer, qDrawRat, qGhostEyes } from './sprites.js';
import { sqRenderOverlay } from '../overlays/quests-fx.js';

export function qLight(){
  lg.globalCompositeOperation = 'source-over'; lg.clearRect(0, 0, W, H);
  lg.fillStyle = 'rgba(6,10,15,.80)'; lg.fillRect(0, 0, W, H);
  lg.globalCompositeOperation = 'destination-out';
  const hole = (x, y, rad, a) => {
    const gr = lg.createRadialGradient(x, y, 0, x, y, rad);
    gr.addColorStop(0, `rgba(0,0,0,${a})`);
    gr.addColorStop(.38, `rgba(0,0,0,${(a * .82).toFixed(3)})`);
    gr.addColorStop(.72, `rgba(0,0,0,${(a * .34).toFixed(3)})`);
    gr.addColorStop(1, 'rgba(0,0,0,0)');
    lg.fillStyle = gr; lg.beginPath(); lg.arc(x, y, rad, 0, Math.PI * 2); lg.fill();
  };
  for (const b of Q.bulbs) if (b.int > 0){
    const flk = .96 + .04 * Math.sin(G.clk * 6.5 + b.x * 2.1);
    hole(b.x * 8 + 4, b.y * 8 + 4, 36 * flk, b.int);
  }
  const aura = getAuraInfo().level;
  hole(P3.x * 8 + 4, P3.y * 8 + 4, Q.fright > 0 ? 52 : 32 + aura * 4, .92);
  hole(30, 124, 38, .96);                                       // bureau du conservateur
  hole(160, 68, 22, .32);                                       // faible lueur dans la crypte
  for (const r of Q.rats) if (r.ally && r.state === 'out') hole(r.x * 8 + 4, r.y * 8 + 4, 12, .55);
  for (const l of Q.lanterns || []) if (!l.got) hole(l.x * 8 + 4, l.y * 8 + 4, 13, .45);
  if (Q.book && !Q.carrying) hole(Q.book.x * 8 + 4, Q.book.y * 8 + 4, 15, .62);
  lg.globalCompositeOperation = 'source-over';
  ctx.drawImage(lightC, 0, 0, W * S, H * S);
}
export function qGlow(x, y, rad, c1, c2){
  ctx.globalCompositeOperation = 'lighter';
  const gr = ctx.createRadialGradient(x * S, y * S, 0, x * S, y * S, rad * S);
  gr.addColorStop(0, c1); gr.addColorStop(.5, c2); gr.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(x * S, y * S, rad * S, 0, Math.PI * 2); ctx.fill();
  ctx.globalCompositeOperation = 'source-over';
}
export function drawAtmosphere3(){
  // lueur chaleureuse du bureau (lampe + gemme du bâton)
  const sp = .75 + .25 * Math.sin(G.clk * 3.5);
  qGlow(18, 120, 26, 'rgba(255,205,120,.14)', 'rgba(255,175,85,.05)');
  qGlow(35, 100, 11, `rgba(126,238,116,${(.22 * sp).toFixed(3)})`, 'rgba(90,210,120,.04)');
  // brume spectrale et âmes errantes de la crypte centrale
  const cp = .75 + .25 * Math.sin(G.clk * 2.2);
  qGlow(160, 68, 30, `rgba(110,255,175,${(.15 * cp).toFixed(3)})`, `rgba(80,220,185,${(.05 * cp).toFixed(3)})`);
  for (let i = 0; i < 4; i++){
    const phase = (G.clk * .35 + i * .27) % 1;
    const mx = 148 + ((i * 7 + Math.sin(G.clk * 1.6 + i) * 3) % 24), my = 77 - phase * 14;
    ctx.globalAlpha = Math.sin(phase * Math.PI) * .45;
    R(ctx, '#b8ffe0', mx, my, 1, 1);
  }
  ctx.globalAlpha = 1;
  // grains de poussière flottants dans les faisceaux lumineux
  for (let i = 0; i < 16; i++){
    const dx = ((i * 53 + G.clk * (2.5 + (i % 3))) % (W - 16)) + 8;
    const dy = ((i * 37 + Math.sin(G.clk * .8 + i) * 5) % (H - 16)) + 8;
    ctx.globalAlpha = .10 + .08 * Math.sin(G.clk * 2 + i * 1.4);
    R(ctx, i % 3 === 0 ? '#ffe8b0' : '#c8e4d8', dx, dy, 1, 1);
  }
  ctx.globalAlpha = 1;
  // onde de tampon rouge quand tout est figé
  if (Q.freeze > 0){
    const pr = 1 - Math.min(1, Q.freeze / Q_FREEZE);
    const rad = (10 + (pr * 3 % 1) * 55) * S;
    ctx.save();
    ctx.strokeStyle = `rgba(220,76,58,${(.32 * (1 - (pr * 3 % 1))).toFixed(3)})`;
    ctx.lineWidth = Math.max(1.5, S * .55);
    ctx.beginPath(); ctx.arc((P3.x * 8 + 4) * S, (P3.y * 8 + 4) * S, rad, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }
  // léger vignettage d'archive + fines scanlines 16-bit
  const vg = ctx.createRadialGradient(W * S * .5, H * S * .5, H * S * .32, W * S * .5, H * S * .5, W * S * .66);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(4,8,10,.30)');
  ctx.fillStyle = vg; ctx.fillRect(0, 0, W * S, H * S);
  ctx.fillStyle = 'rgba(0,0,0,.036)';
  for (let y = 0; y < H * S; y += 2) ctx.fillRect(0, y, W * S, 1);
}
export function qRender(){
  ctx.save();
  if (Q.shake > 0) ctx.translate(Math.round((rnd() * 2 - 1) * 2) * S, 0);
  ctx.drawImage(bg3C, 0, 0);
  // petites rides d'eau sur les flaques
  for (const pd of Q_PUDDLES){
    const cyc = (G.clk * .55 + pd.ph) % 2.4;
    if (cyc < .7){
      ctx.globalAlpha = (1 - cyc / .7) * .45;
      const rw = Math.round(1 + cyc * 4);
      R(ctx, '#9ad0e0', pd.x - Math.floor(rw / 2), pd.y, rw, 1);
    }
  }
  ctx.globalAlpha = 1;
  // pages bonus légèrement miroitantes
  for (const pg of Q.pages) if (!pg.got){
    const x = pg.x * 8 + 3, y = pg.y * 8 + 3, sh = Math.sin(G.clk * 3.5 + pg.x + pg.y) > .65;
    R(ctx, '#161a18', x, y + 1, 3, 2); R(ctx, sh ? '#fff6dc' : '#eae0c4', x, y, 3, 2); R(ctx, '#bfb290', x, y + 1, 1, 1);
  }
  for (const r of Q.rats) if (r.state === 'out') qDrawRat(r);
  for (const g of Q.ghosts) qDrawGhost(g);
  if (!(Q.inv > 0 && Math.floor(G.clk * 10) % 2)) qDrawPlayer();
  qDrawCurator();
  qLight();
  // au-dessus de l'obscurité : ce qui brille
  drawAtmosphere3();
  for (const b of Q.bulbs){
    const x = b.x * 8 + 3, y = b.y * 8 + 3, flk = .92 + .08 * Math.sin(G.clk * 9 + b.x * 3);
    if (b.on){
      qGlow(x + 1, y + 1, 14, `rgba(255,212,126,${(.22 * b.int * flk).toFixed(3)})`, `rgba(255,176,84,${(.07 * b.int * flk).toFixed(3)})`);
      qGlow(x + 1, y + 1, 4.5, `rgba(255,244,195,${(.52 * b.int).toFixed(3)})`, `rgba(255,210,120,${(.18 * b.int).toFixed(3)})`);
    }
    R(ctx, '#14130f', x + 1, y - 3, 1, 2); R(ctx, '#8c7238', x, y - 1, 2, 1); // fil + douille laiton
    R(ctx, b.on ? `rgba(255,246,196,${(.62 + .38 * b.int).toFixed(2)})` : '#3a3c38', x, y, 2, 2);
    if (b.on) R(ctx, '#ffffff', x, y, 1, 1);
  }
  for (const g of Q.ghosts) qGhostEyes(g);
  for (const r of Q.rats) if (r.state === 'out'){
    if (r.ally) qGlow(r.x * 8 + 4, r.y * 8 + 4, 8, 'rgba(255,214,110,.38)', 'rgba(201,160,255,.14)');
    else if (Math.hypot(r.x - P3.x, r.y - P3.y) < 6){ const d = r.dir || [1, 0]; R(ctx, 'rgba(255,80,60,.88)', Math.round(r.x * 8) + (d[0] < 0 ? 2 : 5), Math.round(r.y * 8) + (d[1] ? 5 : 3), 1, 1); }
  }
  // yeux des portraits d'anciens conservateurs qui suivent la bibliothécaire
  for (const x of [6, 14, 26, 34]){ const px = x * 8, d = P3.x * 8 + 4 > px + 4 ? 1 : 0; R(ctx, 'rgba(255,242,196,.62)', px + 2 + d, 4, 1, 1); R(ctx, 'rgba(255,242,196,.62)', px + 4 + d, 4, 1, 1); }
  // ouvrage recherché : balise dorée/arcanique + 3 étoiles orbitales
  if (Q.book){
    const carried = Q.carrying, bob = carried ? 0 : Math.sin(G.clk * 3.5) * .9;
    const bx = carried ? P3.x * 8 + 4 : Q.book.x * 8 + 4, by = (carried ? P3.y * 8 - 1 : Q.book.y * 8 + 4) + bob, pulse = .68 + .32 * Math.sin(G.clk * 4);
    qGlow(bx, by, 14, `rgba(255,216,112,${(.58 * pulse).toFixed(3)})`, `rgba(116,184,255,${(.24 * pulse).toFixed(3)})`);
    R(ctx, P.ink, bx - 3, by - 2, 6, 5);
    R(ctx, Q.book.color, bx - 2, by - 2, 5, 4);
    R(ctx, shade(Q.book.color, .22), bx - 1, by - 2, 3, 1);
    R(ctx, '#f0c456', bx - 2, by - 2, 1, 4); R(ctx, '#f8eed2', bx + 2, by - 1, 1, 2);
    const a = G.clk * 3.2;
    R(ctx, '#fff6cc', bx + Math.round(Math.cos(a) * 6.5), by + Math.round(Math.sin(a) * 4.5), 1, 1);
    R(ctx, '#c4e6ff', bx + Math.round(Math.cos(a + 2.1) * 6.5), by + Math.round(Math.sin(a + 2.1) * 4.5), 1, 1);
    R(ctx, '#ffe082', bx + Math.round(Math.cos(a + 4.2) * 5), by + Math.round(Math.sin(a + 4.2) * 3.5), 1, 1);
  }
  // lanternes à ramasser, et la lueur de celle que l'on porte
  for (const l of Q.lanterns || []) if (!l.got){
    const x = l.x * 8 + 4, y = l.y * 8 + 4, fl = .76 + .24 * Math.sin(G.clk * 7 + l.x);
    qGlow(x, y, 12, `rgba(255,182,78,${(.52 * fl).toFixed(3)})`, `rgba(255,120,40,${(.18 * fl).toFixed(3)})`);
    R(ctx, P.ink, x - 2, y - 4, 4, 7); R(ctx, '#c8983c', x - 2, y - 4, 4, 1);
    R(ctx, '#ff9c38', x - 1, y - 3, 2, 4); R(ctx, '#ffea92', x - 1, y - 2, 2, 2); R(ctx, '#ffffff', x, y - 2, 1, 1);
    R(ctx, '#c8983c', x - 2, y + 2, 4, 1); R(ctx, '#e2b858', x - 1, y - 5, 2, 1);
  }
  if (Q.fright > 0){
    const fa = Q.fright < 2 && Math.floor(G.clk * 6) % 2 ? .10 : .30;
    qGlow(P3.x * 8 + 4, P3.y * 8 + 4, 22, `rgba(255,198,104,${fa})`, 'rgba(255,148,58,.10)');
  } else {
    qGlow(P3.x * 8 + 4, P3.y * 8 + 4, 13, 'rgba(255,218,150,.12)', 'rgba(255,188,105,.04)');
  }
  for (const p of Q.sparks) R(ctx, p.c, p.x, p.y, 1, 1);
  for (const p of Q.dust){ ctx.globalAlpha = 1 - p.t / p.life; R(ctx, p.c, p.x, p.y, 1, 1); } ctx.globalAlpha = 1;
  sqRenderOverlay();
  drawFloats();
  ctx.restore();
}
