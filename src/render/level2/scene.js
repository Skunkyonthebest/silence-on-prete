import { H, W } from '../../data/level1-config.js';
import { K_LIB } from '../../data/level2-config.js';
import { P } from '../../data/palette.js';
import { kFront } from '../../engine/collisions-l2.js';
import { isNightMode } from '../../engine/jukebox.js';
import { S } from '../../engine/runtime.js';
import { rnd } from '../../engine/utils.js';
import { COOL, G, K } from '../../entities/state.js';
import { getArt } from '../art.js';
import { R, R2, T, bg2C, ctx, cv } from '../canvas.js';
import { drawFloats, drawGhostAt } from '../level1/scene.js';
import { drawSaucer, kAmbient, kDrawTentacle, kRavenSay } from './ambient.js';
import { drawCthulhuPosterFX, drawCthulhuTentacles } from './cthulhu-fx.js';
import { drawThrownBooksHD2D } from './hd2d-actors.js';
import { drawAtmosphere2HD2D, drawFloorLight2HD2D, drawLivingProps2 } from './hd2d-light.js';
import { drawWindow2Exterior } from './hd2d-window.js';
import { kDrawBin, kDrawKid, kDrawLib, kDrawTarget, kDrawWish } from './kids.js';
import { drawVenomRoarFX } from './venom-fx.js';
import { drawNightRaven, drawNightRavenSay } from '../overlays/night-raven.js';
import { applyHD2DPost } from '../overlays/hd2d-post.js';
import { sqRenderOverlay } from '../overlays/quests-fx.js';

function drawL2Signs(night){
  const ink = night ? '#12081a' : '#1b2c4e';
  const hi = night ? '#eef2ff' : '#fffdf6';
  T(ctx, 'ARKHAM', 16.5, 36.8, 5.2, hi, 'center', ink, '700');
  T(ctx, 'USHER', 60, 101.6, 4.4, night ? '#f0dcff' : '#fff6d8', 'center', '#241236', '700');
  T(ctx, 'LE HORLA', 121, 65.2, 4.3, night ? '#2e1a12' : '#24140e', 'center', null, '700');
  T(ctx, 'LE PETIT CTHULHU', 191, 52.6, 3.5, '#24140e', 'center', null, '700');
  T(ctx, 'ESPACE JEUNESSE', 195, 67.6, 4.9, hi, 'center', ink, '700');
  T(ctx, 'HEURE', 303, 35.5, 3.8, night ? '#ffe0d4' : P.red, 'center', night ? '#26101c' : null, '700');
  T(ctx, 'DU CONTE', 303, 40.5, 3.5, night ? '#ffe0d4' : P.red, 'center', night ? '#26101c' : null, '700');
  T(ctx, '16 h 30', 303, 47.5, 4.0, night ? '#f6eef8' : '#241610', 'center', night ? '#1c0e18' : null, '700');
}

export function kRender(){
  ctx.save();
  if (K.shake > 0) ctx.translate(Math.round((rnd() * 2 - 1) * 2) * S, 0);
  const night = isNightMode();
  const art = getArt(night ? 'l2Night' : 'l2Day');
  if (art){
    ctx.drawImage(art, 0, 0, W * S, H * S);
    drawL2Signs(night);
  } else {
    ctx.drawImage(bg2C, 0, 0);
  }
  drawWindow2Exterior();
  drawFloorLight2HD2D();
  kAmbient();
  drawCthulhuPosterFX();
  drawLivingProps2();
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
  kDrawLib(); drawNightRaven(); kDrawBin(); kDrawTentacle();
  kids.filter(k => k.y >= K_LIB.y).forEach(kDrawKid);
  drawCthulhuTentacles();
  drawVenomRoarFX();
  if (G.state === 'play' || G.state === 'pause'){
    for (const k of kids) if (!k.cthulhuGrabbed && !k.venomBlown && (k.state === 'run' || k.state === 'grab')) kDrawWish(k);
    const target = K.hover && !K.hover.cthulhuGrabbed && !K.hover.venomBlown && (K.hover.state === 'run' || K.hover.state === 'grab') ? K.hover : null;
    if (target) kDrawTarget(target, true); else { const f = kFront(); if (f && !f.cthulhuGrabbed && !f.venomBlown) kDrawTarget(f, false); }
  }
  drawThrownBooksHD2D();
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
  drawAtmosphere2HD2D();
  kRavenSay(); drawNightRavenSay();
  sqRenderOverlay();
  drawFloats();
  ctx.restore();
  applyHD2DPost(2, COOL.playingLv > 0);
  // Très fines scanlines CRT 16-bit
  ctx.fillStyle = 'rgba(10,5,16,.042)';
  for (let sy = 0; sy < H; sy += 2) ctx.fillRect(0, sy * S, cv.width, Math.max(1, S * .38));
}
