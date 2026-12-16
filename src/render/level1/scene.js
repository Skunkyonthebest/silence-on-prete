import { B_CALL, B_GONE, B_X, B_Y, H1, LANE, PORTRAIT_X, PORTRAIT_Y, W, Y1_OFF } from '../../data/level1-config.js';
import { P } from '../../data/palette.js';
import { drawAuraPixels, getAuraInfo } from '../../engine/aura.js';
import { coolBeatHz, isNightMode } from '../../engine/jukebox.js';
import { S } from '../../engine/runtime.js';
import { RM, clamp, rnd } from '../../engine/utils.js';
import { cartGhostOff } from '../../entities/level1-cart-ghost.js';
import { borisPhase } from '../../entities/level1-desk.js';
import { agentState } from '../../entities/level1-patrons.js';
import { COOL, G } from '../../entities/state.js';
import { getArt } from '../art.js';
import { KX, KY, R, R2, T, bgC, ctx, cv, dkC } from '../canvas.js';
import { drawHeroine } from './characters.js';
import { drawCart, drawCounter, drawNetScreen } from './desk.js';
import { drawClockHands, drawDoor, drawFlies, drawHeart, drawIdolGlow, drawLost, drawLostNecro, drawRain, drawRaven, drawRavenSay, drawSpider, drawTentacle } from './haunted.js';
import { drawDeskActionHD2D, drawResaCubbyGlow } from './hd2d-actors.js';
import { drawAtmosphereHD2D, drawCandlesHD2D, drawFloorLightHD2D, drawLivingProps1 } from './hd2d-light.js';
import { drawBoris, drawPatron, drawPatronUI } from './weird-patrons.js';
import { sqRenderOverlay } from '../overlays/quests-fx.js';
import { applyHD2DPost } from '../overlays/hd2d-post.js';
import { drawNightRaven, drawNightRavenSay } from '../overlays/night-raven.js';

export function drawTrails(){
  // la bandelette de la momie, coincée dans la porte automatique
  for (const p of G.queue){
    if (!p.trail) continue;
    const x1 = Math.round(p.x) - 3; if (x1 <= 22) continue;
    R(ctx, '#e6dcc2', 22, 138, 1, 7);
    for (let x = 22; x <= x1; x++) R(ctx, x % 6 === 0 ? '#bcae8c' : '#e6dcc2', x, LANE - 2 + (Math.sin(x * .45) > .7 ? 1 : 0), 1, 1);
  }
}
export function drawGust(){
  if (G.gust <= 0) return;
  const u = 1 - G.gust;
  for (let i = 0; i < 6; i++) R(ctx, 'rgba(255,255,255,.55)', 36 + ((u * 170 + i * 29) % 140), 96 + i * 7, 7 + (i % 3) * 3, 1);
}
export function drawGhost(){ if (G.ghost) drawGhostAt(G.ghost.x, G.ghost.x < 210 && G.ghost.x > 90); }
export function drawGhostAt(gx, talk){
  const x = Math.round(gx * 2) * .5, y = Math.round((56 + Math.sin(G.clk * 2) * 3) * 2) * .5;
  const c = '#eaf2ff', c2 = '#a4bce0', w = Math.floor(G.clk * 6) % 2 ? .5 : 0;
  ctx.save();
  const gg = ctx.createRadialGradient((x + 6) * S, (y + 8) * S, 2 * S, (x + 6) * S, (y + 8) * S, 13 * S);
  gg.addColorStop(0, 'rgba(190,224,255,.28)'); gg.addColorStop(1, 'rgba(190,224,255,0)');
  ctx.fillStyle = gg; ctx.fillRect((x - 7) * S, (y - 5) * S, 26 * S, 26 * S);
  ctx.restore();
  ctx.globalAlpha = .86;
  R2(ctx, c2, x + 3.5, y, 5, 1.5); R2(ctx, c, x + 2, y + 1.5, 8, 2); R2(ctx, c, x + 1, y + 3.5, 10, 10);
  R2(ctx, '#ffffff', x + 2, y + 2.5, 3, 2); R2(ctx, c2, x + 9.5, y + 4, 1.5, 9);
  for (let i = 0; i < 4; i++) R2(ctx, i % 2 ? c2 : c, x + 1 + i * 2.5 + w, y + 13.5, 2, 1.5);
  R2(ctx, c, x - 1, y + 7, 2, 2); R2(ctx, c, x + 11, y + 7, 2, 2);
  R2(ctx, '#4c4266', x + 1.5, y + 5, 3, 2.5); R2(ctx, '#4c4266', x + 5.5, y + 5, 3, 2.5); R2(ctx, '#4c4266', x + 4.5, y + 6, 1, .5);
  R2(ctx, P.ink, x + 2.5, y + 5.5, 1, 1.5); R2(ctx, P.ink, x + 6.5, y + 5.5, 1, 1.5);
  R2(ctx, '#ffffff', x + 2.5, y + 5.5, .5, .5); R2(ctx, '#ffffff', x + 6.5, y + 5.5, .5, .5);
  R2(ctx, P.ink, x + 4.5, y + 9.5, 2, 2); R2(ctx, c2, x + 5, y + 8, 1, 3.5);
  ctx.globalAlpha = 1;
  if (talk) T(ctx, 'Chuuut !', x + 6, y - 5, 5, '#eef4ff', 'center', P.ink, '700');
}
function drawCartGhost(){
  const cg = G.cartGhost;
  if (!cg || cg.phase === 'shelve' || cg.alpha <= .02) return;
  const x = Math.round(cg.x * 2) * .5, y = Math.round((cg.y + (RM ? 0 : Math.sin(G.clk * 5) * 1.6)) * 2) * .5;
  const c = '#e8f4ff', c2 = '#a4bce0', w = Math.floor(G.clk * 7) % 2 ? .5 : 0;
  const pushing = cg.phase === 'push' || cg.phase === 'return';
  ctx.save();
  ctx.globalAlpha = cg.alpha * .88;
  const gg = ctx.createRadialGradient((x + 5) * S, (y + 7) * S, 1 * S, (x + 5) * S, (y + 7) * S, 11 * S);
  gg.addColorStop(0, 'rgba(184,224,255,.34)'); gg.addColorStop(1, 'rgba(184,224,255,0)');
  ctx.fillStyle = gg; ctx.fillRect((x - 6) * S, (y - 4) * S, 22 * S, 22 * S);
  R2(ctx, c2, x + 3, y, 4.5, 1.5); R2(ctx, c, x + 2, y + 1.5, 7, 2); R2(ctx, c, x + 1, y + 3.5, 9, 9);
  R2(ctx, '#ffffff', x + 2, y + 2.5, 2.5, 2);
  for (let i = 0; i < 4; i++) R2(ctx, c, x + 1 + i * 2.2 + w, y + 12.5, 1.8, 1.5);
  R2(ctx, '#4c4266', x + 3, y + 5, 2.5, 2); R2(ctx, '#4c4266', x + 6.5, y + 5, 2.5, 2);
  R2(ctx, P.ink, x + 3.5, y + 5.5, 1, 1); R2(ctx, P.ink, x + 7, y + 5.5, 1, 1);
  if (pushing){ R2(ctx, c, x + 9, y + 6, 4, 1.5); R2(ctx, '#ffffff', x + 12, y + 6, 2, 1.5); }
  else { R2(ctx, c, x - 1, y + 7, 2, 2); R2(ctx, c, x + 10, y + 7, 2, 2); }
  ctx.restore();
}
export function drawPoltergeist(){
  const b = G.book; if (!b) return;
  const u = 1 - b.t / b.dur, ang = u * Math.PI * 2;
  R(ctx, '#3b2416', b.sx, b.sy - 11, 3, 11);
  const x = b.sx + 1 + Math.sin(ang) * 16, y = b.sy - 6 - (1 - Math.cos(ang)) * 9, flap = Math.floor(G.clk * 10) % 2;
  R(ctx, b.color, x - 3, y - 2, 6, flap ? 4 : 2); R(ctx, '#fffaf0', x - 1, y - 2, 2, flap ? 4 : 2);
  R(ctx, 'rgba(200,255,200,.8)', x + 4 - Math.sin(ang) * 6, y + 3, 1, 1); R(ctx, 'rgba(200,255,200,.6)', x - 5 - Math.sin(ang) * 4, y + 1, 1, 1);
}
export function drawPortraitEyes(){
  const tx = G.ghost ? G.ghost.x + 6 : G.book ? G.book.sx : G.cur ? G.cur.x : 236;
  const d = tx < PORTRAIT_X + 12 ? 0 : .5, ey = PORTRAIT_Y + 13, e1 = PORTRAIT_X + 9, e2 = PORTRAIT_X + 13;
  R2(ctx, '#e8e2d0', e1, ey, 1.5, 1); R2(ctx, '#e8e2d0', e2, ey, 1.5, 1);
  R2(ctx, '#1a1010', e1 + d, ey, 1, 1); R2(ctx, '#1a1010', e2 + d, ey, 1, 1);
}
export function drawFloats(){ for (const f of G.floats){ ctx.globalAlpha = clamp(f.life / .4, 0, 1); T(ctx, f.text, f.x, f.y, f.size, f.color, 'center', P.ink, '700'); } ctx.globalAlpha = 1; }

function drawL1Signs(){
  const night = isNightMode();
  T(ctx, 'SORTIE', 22, 54.2, 4.2, '#f4fff2', 'center', '#0d361a', '700');
  T(ctx, 'NOUVEAUTÉS', 110, 16.5, 4.8, night ? '#efe2c2' : '#2b160c', 'center', night ? '#180c08' : null, '700');
  T(ctx, 'ACCUEIL', 243, 13.0, 7.2, '#fae078', 'center', '#0d2219', '700');
  T(ctx, 'CLUB DU', 51.5, 70.5, 3.0, '#f4e4bc', 'center', '#160a22', '700');
  T(ctx, 'NECRO', 51.5, 74.6, 3.2, '#9cf07c', 'center', '#102210', '700');
  for (let c = 0; c < 5; c++){
    const lx = KX + 8.5 + c * 14.4;
    R2(ctx, '#1e0d06', lx - 2.5, KY - 2.5, 5, 4.5);
    R2(ctx, '#9c6820', lx - 2, KY - 2, 4, 3.5);
    T(ctx, 'ABCDE'[c], lx, KY - .2, 3.2, '#fff6d0', 'center', '#1c0c04', '700');
  }
}

export function render(){
  ctx.save();
  if (G.shake > 0) ctx.translate(Math.round((rnd() * 2 - 1) * 2) * S, 0);
  const bgArt = getArt(isNightMode() ? 'l1Night' : 'l1Day');
  if (bgArt){
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(bgArt, 0, 0, W * S, H1 * S);
    ctx.imageSmoothingEnabled = false;
  } else {
    ctx.drawImage(bgC, 0, 0);
  }
  ctx.translate(0, Y1_OFF * S);
  if (bgArt) drawL1Signs();
  drawRain(); drawClockHands(); drawDoor();
  drawRaven(); drawSpider(); drawIdolGlow(); drawTentacle(); drawHeart();
  drawLost(); drawLostNecro(); drawResaCubbyGlow(); drawPortraitEyes(); drawPoltergeist(); drawLivingProps1();
  drawFloorLightHD2D();
  drawTrails();
  const ag = agentState();
  const hDance = COOL.playingLv > 0 && !ag.moving && G.away <= 0;
  const hHop = hDance ? Math.round(Math.abs(Math.sin(G.clk * coolBeatHz())) * 2.5) : 0;
  const hBusyBob = !hDance && G.busy > 0 && !RM && Math.floor(G.clk * 9) % 2 ? 1 : 0;
  drawAuraPixels(ag.x, ag.y - 13 - hHop, getAuraInfo().level, false);
  drawHeroine(ag.x, ag.y - hHop + hBusyBob, { facing: hDance ? (Math.floor(G.clk * 3) % 2 ? 1 : -1) : ag.face, frame: ag.moving || hDance ? 1 + (Math.floor(G.clk * 7) % 2) : 0, mood: hDance ? 'happy' : G.agentSad > 0 || G.netDown ? 'angry' : G.combo >= 3 ? 'happy' : 'ok',
    hold: borisPhase() === 'call' ? 'phone' : null, wave: (G.waveT > 0 || (hDance && Math.floor(G.clk * 3.5) % 2)) && !ag.moving && G.away <= 0 });
  drawNightRaven();
  ctx.drawImage(dkC, 0, 0);
  drawNetScreen();
  drawCounter();
  drawDeskActionHD2D();
  drawCart(ag.off + cartGhostOff());
  drawCartGhost();
  const q = G.queue.slice().sort((a, b) => a.x - b.x);
  q.forEach(p => drawPatron(p, false));
  G.leaving.forEach(p => drawPatron(p, true));
  if (G.state === 'play' || G.state === 'pause') q.forEach(p => drawPatronUI(p, false));
  G.leaving.forEach(p => drawPatronUI(p, true));
  drawGust(); drawGhost();
  if (G.boris && G.boris.t > B_CALL + .2 && G.boris.t < B_GONE - .35) R(ctx, 'rgba(20,8,16,.34)', B_X - 5, B_Y - 1, 10, 2);
  drawBoris();
  drawFlies();
  drawCandlesHD2D();
  drawAtmosphereHD2D();
  if (G.flash > 0){
    const k = G.flash, a = (k > .38 || (k > .16 && k < .26)) ? .3 : .06;
    ctx.fillStyle = `rgba(232,238,255,${RM ? a * .35 : a})`; ctx.fillRect(-S * 4, -Y1_OFF * S, cv.width + S * 8, cv.height);
  }
  drawRavenSay(); drawNightRavenSay(); sqRenderOverlay(); drawFloats();
  ctx.restore();
  applyHD2DPost(1, COOL.playingLv > 0);
  // Très fines scanlines CRT 16-bit
  ctx.fillStyle = 'rgba(10,5,16,.042)';
  for (let y = 0; y < H1; y += 2) ctx.fillRect(0, y * S, cv.width, S);
}
