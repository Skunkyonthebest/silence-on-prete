import { H, W } from '../../data/level1-config.js';
import { K_FREEZE, K_LIB } from '../../data/level2-config.js';
import { P } from '../../data/palette.js';
import { kFront } from '../../engine/collisions-l2.js';
import { S } from '../../engine/runtime.js';
import { RM, clamp, lerp, rnd, shade } from '../../engine/utils.js';
import { BOOK } from '../../entities/level2-kids.js';
import { G, K } from '../../entities/state.js';
import { R, T, bg2C, ctx, cv, lg } from '../canvas.js';
import { drawFloats, drawGhostAt } from '../level1/scene.js';
import { drawSaucer, kAmbient, kDrawTentacle, kRavenSay } from './ambient.js';
import { kDrawBin, kDrawKid, kDrawLib, kDrawTarget, kDrawWish } from './kids.js';
import { sqRenderOverlay } from '../overlays/quests-fx.js';

export function drawAtmosphere2(){
  const t = G.clk;
  ctx.save();
  // 1. Faisceau de lumière froide d'après-midi pluvieux traversant la pièce depuis la fenêtre
  const wg = ctx.createLinearGradient(258 * S, 36 * S, 212 * S, 158 * S);
  wg.addColorStop(0, 'rgba(184,218,248,.13)');
  wg.addColorStop(.55, 'rgba(196,226,252,.07)');
  wg.addColorStop(1, 'rgba(196,226,252,0)');
  ctx.fillStyle = wg;
  ctx.beginPath();
  ctx.moveTo(241 * S, 28 * S); ctx.lineTo(279 * S, 28 * S);
  ctx.lineTo(256 * S, 158 * S); ctx.lineTo(188 * S, 158 * S);
  ctx.closePath(); ctx.fill();

  // 2. Doux halos palpitants des deux lanternes suspendues
  for (let i = 0; i < 2; i++){
    const lx = [60, 303][i];
    const p = RM ? .16 : (.15 + .04 * Math.sin(t * 2.5 + i * 2.3));
    const lg = ctx.createRadialGradient(lx * S, 11 * S, 2 * S, lx * S, 14 * S, 28 * S);
    lg.addColorStop(0, `rgba(255,246,192,${(p + .1).toFixed(3)})`);
    lg.addColorStop(.5, `rgba(255,226,144,${(p * .45).toFixed(3)})`);
    lg.addColorStop(1, 'rgba(255,220,130,0)');
    ctx.fillStyle = lg; ctx.fillRect((lx - 28) * S, 0, 56 * S, 44 * S);
  }

  // 3. Onde acoustique concentrique « Chuuut ! » quand la salle est figée
  if (K.freeze > 0){
    const u = 1 - clamp(K.freeze / K_FREEZE, 0, 1);
    const rad = (14 + (u * 260) % 240) * S;
    const al = Math.max(0, .38 * (1 - ((u * 260) % 240) / 240));
    ctx.strokeStyle = `rgba(255,232,126,${al.toFixed(2)})`;
    ctx.lineWidth = Math.max(2, S * 1.1);
    ctx.beginPath(); ctx.arc((K_LIB.x - 4) * S, (K_LIB.y - 14) * S, rad, 0, Math.PI * 2); ctx.stroke();
  }

  // 4. Très léger vignettage chaleureux sur les bords de l'espace jeunesse
  const vg = ctx.createRadialGradient((W * .5) * S, 78 * S, 100 * S, (W * .5) * S, 78 * S, 195 * S);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(22,12,8,.20)');
  ctx.fillStyle = vg; ctx.fillRect(0, 0, W * S, H * S);
  ctx.restore();
}

export function kRender(){
  ctx.save();
  if (K.shake > 0) ctx.translate(Math.round((rnd() * 2 - 1) * 2) * S, 0);
  ctx.drawImage(bg2C, 0, 0);
  kAmbient();
  const kids = K.kids.slice().sort((a, b) => a.y - b.y);
  // Rayon tracteur 16-bit avec anneaux d'énergie qui défilent
  for (const k of kids) if (k.kind === 'ALIEN' && k.state === 'leave'){
    const x = Math.round(k.x), a = Math.min(1, k.beam * 2.5);
    ctx.globalAlpha = a;
    const scanOff = Math.floor(G.clk * 36) % 7;
    for (let yy = 12; yy < k.y + 2; yy++){
      const hw = 3 + Math.round((yy - 12) * .1);
      R(ctx, 'rgba(255,244,148,.26)', x - hw, yy, hw * 2 + 1, 1);
      R(ctx, 'rgba(184,255,220,.22)', x - Math.max(1, hw - 2), yy, Math.max(3, (hw - 2) * 2 + 1), 1);
      if ((yy - scanOff) % 7 === 0) R(ctx, 'rgba(255,255,232,.55)', x - hw + 1, yy, hw * 2 - 1, 1);
    }
    ctx.globalAlpha = 1;
    drawSaucer(x, 9 - Math.round((1 - a) * 14));
  }
  kids.filter(k => k.y < K_LIB.y).forEach(kDrawKid);
  kDrawLib(); kDrawBin(); kDrawTentacle();
  kids.filter(k => k.y >= K_LIB.y).forEach(kDrawKid);
  if (G.state === 'play' || G.state === 'pause'){
    for (const k of kids) if (k.state === 'run' || k.state === 'grab') kDrawWish(k);
    const target = K.hover && (K.hover.state === 'run' || K.hover.state === 'grab') ? K.hover : null;
    if (target) kDrawTarget(target, true); else { const f = kFront(); if (f) kDrawTarget(f, false); }
  }
  // Livres lancés avec traînée douce + pages crème en rotation
  for (const b of K.books){
    const k = b.kid, u = clamp(b.t / b.dur, 0, 1);
    const x = lerp(b.x0, k.x, u), y = lerp(b.y0, k.y - 9, u) - Math.sin(Math.PI * u) * 14, spin = Math.floor(b.t * 20) % 2;
    const pu = Math.max(0, u - .07), px = lerp(b.x0, k.x, pu), py = lerp(b.y0, k.y - 9, pu) - Math.sin(Math.PI * pu) * 14;
    R(ctx, 'rgba(255,248,204,.52)', px - 1, py - 1, 2, 2);
    R(ctx, '#1c1018', x - 3, y - 3, 6, 6);
    R(ctx, BOOK[b.type].color, x - 2, y - (spin ? 1 : 2), spin ? 4 : 2, spin ? 2 : 4);
    R(ctx, shade(BOOK[b.type].color, .28), x - 2, y - (spin ? 1 : 2), spin ? 4 : 1, 1);
    R(ctx, '#fffdf5', x - (spin ? 2 : 0), y - (spin ? 0 : 2), spin ? 4 : 1, spin ? 1 : 4);
  }
  for (const t of K.tossed){
    R(ctx, '#1c1018', t.x - 3, t.y - 2, 6, 4);
    R(ctx, t.color, t.x - 2, t.y - 1, 4, 2);
    R(ctx, '#fffdf5', t.x - 1, t.y, 2, 1);
  }
  // Étincelles de téléportation bicolores 16-bit
  for (const sp of K.sparks){
    const u = sp.t / .45, a = (1 - u).toFixed(2), c = `rgba(156,255,190,${a})`, c2 = `rgba(255,255,220,${a})`;
    const d = Math.round(2 + u * 8), e = Math.round(d * .7);
    R(ctx, c2, sp.x - 1, sp.y - 1, 2, 2);
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) R(ctx, c, sp.x + dx * d, sp.y + dy * d, 1, 1);
    for (const [dx, dy] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) R(ctx, c2, sp.x + dx * e, sp.y + dy * e, 1, 1);
  }
  if (K.ghostX !== null) drawGhostAt(K.ghostX, true);
  if (K.freeze > 0) for (const k of kids) if (k.state === 'run') T(ctx, '…', k.x + 6, k.top - 4, 5, '#fffdf5', 'center', P.ink, '700');
  drawAtmosphere2();
  // Poussières dorées & bleutées flottantes dans la salle jeunesse
  if (!RM){
    for (let i = 0; i < 10; i++){
      const u = (G.clk * .06 + i * .137) % 1;
      const inWin = i >= 6;
      const dx = inWin ? 242 - u * 42 + Math.sin(G.clk * 1.2 + i * 2.1) * 6 : 36 + i * 44 + Math.sin(G.clk * 1.1 + i * 2.3) * 8;
      const dy = inWin ? 36 + u * 112 : 16 + u * 90;
      const a = (.18 + .20 * Math.sin(G.clk * 2.4 + i * 1.9)).toFixed(2);
      R(ctx, inWin ? `rgba(224,242,255,${a})` : `rgba(255,246,196,${a})`, dx, dy, 1, 1);
    }
  }
  kRavenSay();
  sqRenderOverlay();
  drawFloats();
  ctx.restore();
  // Très fines scanlines CRT 16-bit
  ctx.fillStyle = 'rgba(10,5,16,.042)';
  for (let sy = 0; sy < H; sy += 2) ctx.fillRect(0, sy * S, cv.width, Math.max(1, S * .38));
}
