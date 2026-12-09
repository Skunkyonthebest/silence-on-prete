// Métamorphose visuelle 16-bit « Monde de la Nuit · Gothique »
import { H, H1, H4, W, Y1_OFF } from '../../data/level1-config.js';
import { K_LIB } from '../../data/level2-config.js';
import { coolBeatHz, isNightMode } from '../../engine/jukebox.js';
import { LEVEL, S } from '../../engine/runtime.js';
import { RM, rnd } from '../../engine/utils.js';
import { agentState } from '../../entities/level1-patrons.js';
import { COOL, D5, G, P3 } from '../../entities/state.js';
import { R, ctx } from '../canvas.js';

export function updateNightFx(dt){
  if (COOL.nightFlash > 0) COOL.nightFlash = Math.max(0, COOL.nightFlash - dt * 1.9);
  if (!isNightMode()) return;
  while (COOL.bats.length < 5){
    const dir = rnd() < .5 ? 1 : -1;
    COOL.bats.push({
      x: rnd() * W,
      y: 6 + rnd() * 24,
      vx: (15 + rnd() * 13) * dir,
      ph: rnd() * 6.28,
      dir
    });
  }
  for (const b of COOL.bats){
    b.x += b.vx * dt;
    b.ph += dt * 7;
    if (b.dir > 0 && b.x > W + 12) b.x = -12;
    if (b.dir < 0 && b.x < -12) b.x = W + 12;
  }
}

function drawGothicMoonInRect(x0, y0, w, h, cx, cy, rad){
  // Ciel de nuit gothique profond (indigo d'encre -> pourpre nuit)
  const bands = ['#090714', '#110c22', '#1a1130', '#23163b', '#2b1940'];
  const bh = Math.ceil(h / bands.length);
  bands.forEach((c, i) => R(ctx, c, x0, y0 + i * bh, w, Math.min(bh, y0 + h - (y0 + i * bh))));
  // Étoiles pâles argentées
  for (let i = 0; i < 9; i++){
    const sx = x0 + ((i * 17 + 5) % Math.max(4, w - 2));
    const sy = y0 + ((i * 11 + 3) % Math.max(4, Math.floor(h * .6)));
    R(ctx, i % 2 ? 'rgba(235,230,255,.55)' : 'rgba(205,195,235,.35)', sx, sy, 1, 1);
  }
  // Halo lunaire argenté diffus
  ctx.save();
  const mg = ctx.createRadialGradient(cx * S, cy * S, (rad * .4) * S, cx * S, cy * S, (rad * 2.2) * S);
  mg.addColorStop(0, 'rgba(236,228,255,.32)');
  mg.addColorStop(.55, 'rgba(164,140,210,.14)');
  mg.addColorStop(1, 'rgba(90,60,140,0)');
  ctx.fillStyle = mg;
  ctx.fillRect(x0 * S, y0 * S, w * S, h * S);
  ctx.restore();
  // Pleine lune pâle avec cratères discrets
  for (let dy = -rad; dy <= rad; dy++){
    const py = cy + dy;
    if (py < y0 || py >= y0 + h) continue;
    const hw = Math.round(Math.sqrt(Math.max(0, rad * rad - dy * dy)));
    const sx = Math.max(x0, cx - hw), ex = Math.min(x0 + w, cx + hw);
    if (ex > sx) R(ctx, '#ebe5f5', sx, py, ex - sx, 1);
  }
  R(ctx, '#cfc5df', cx - 3, cy - 2, 3, 2);
  R(ctx, '#c4b8d8', cx + 2, cy + 1, 2, 2);
  R(ctx, '#d8d0e8', cx - 1, cy + 3, 2, 1);
  // Voile de nuages nocturnes dérivant devant la lune
  const drift = RM ? 0 : Math.round((G.clk * 2.4) % (w + 18)) - 12;
  R(ctx, 'rgba(18,12,32,.55)', x0 + drift - 8, cy + Math.floor(rad * .4), 22, 3);
  R(ctx, 'rgba(26,18,44,.45)', x0 + ((drift + 18) % (w + 10)) - 10, cy - Math.floor(rad * .5), 18, 2);
}

export function drawNightWindowBg(){
  if (!isNightMode()) return;
  drawGothicMoonInRect(156, 26, 40, 68, 182, 42, 9);
}

function drawNightWindows(pulse){
  if (LEVEL === 2){
    ctx.save();
    ctx.beginPath();
    ctx.rect(241 * S, 23 * S, 38 * S, 54 * S);
    ctx.clip();
    drawGothicMoonInRect(241, 23, 38, 54, 263, 38, 8);
    R(ctx, `rgba(176,158,220,${(.05 + pulse * .05).toFixed(3)})`, 241, 23, 38, 54);
    R(ctx, '#181020', 259, 23, 2, 54);
    R(ctx, '#181020', 241, 49, 38, 2);
    ctx.restore();
  }
}

function drawGothicMist(yBottom, pulse){
  const topY = yBottom - 26;
  ctx.save();
  // Brume nocturne argent-pourpre rampant lentement au ras du sol
  const mg = ctx.createLinearGradient(0, topY * S, 0, yBottom * S);
  mg.addColorStop(0, 'rgba(42,26,64,0)');
  mg.addColorStop(.52, `rgba(74,52,108,${(.14 + pulse * .05).toFixed(3)})`);
  mg.addColorStop(1, `rgba(168,154,205,${(.18 + pulse * .06).toFixed(3)})`);
  ctx.fillStyle = mg;
  ctx.fillRect(0, topY * S, W * S, 26 * S);
  // Volutes pixel art de brouillard glissant doucement
  for (let i = 0; i < 6; i++){
    const sp = 5 + (i % 3) * 2.5;
    const mx = RM ? (i * 54) : ((G.clk * sp + i * 58) % (W + 48)) - 24;
    const my = yBottom - 5 - (i % 3) * 5 + Math.round(Math.sin(G.clk * 1.2 + i) * 1.5);
    R(ctx, 'rgba(206,196,232,.11)', Math.round(mx), my, 32 + (i % 2) * 14, 3);
    R(ctx, 'rgba(138,104,176,.09)', Math.round(mx + 6), my - 2, 22, 2);
  }
  ctx.restore();
}

function drawGothicHeroAura(pulse){
  let hx = null, hy = null;
  if (LEVEL === 1){ const ag = agentState(); hx = ag.x; hy = ag.y - 14; }
  else if (LEVEL === 2){ hx = K_LIB.x; hy = K_LIB.y - 14; }
  else if (LEVEL === 3){ hx = P3.x * 8 + 4; hy = P3.y * 8 + 4; }
  else if (LEVEL === 5){ hx = D5.x; hy = 128; }
  if (hx === null) return;
  ctx.save();
  const rg = ctx.createRadialGradient(hx * S, hy * S, 2 * S, hx * S, hy * S, (16 + pulse * 4) * S);
  rg.addColorStop(0, `rgba(224,206,255,${(.14 + pulse * .10).toFixed(3)})`);
  rg.addColorStop(.55, `rgba(154,40,86,${(.10 + pulse * .07).toFixed(3)})`);
  rg.addColorStop(1, 'rgba(42,16,58,0)');
  ctx.fillStyle = rg;
  ctx.fillRect((hx - 22) * S, (hy - 22) * S, 44 * S, 44 * S);
  ctx.restore();
}

function drawBats(yOff){
  for (const b of COOL.bats){
    const bx = Math.round(b.x), by = Math.round(b.y + yOff + Math.sin(b.ph * .6) * 2.5);
    const up = Math.floor(b.ph * 2) % 2 === 0;
    R(ctx, '#0c0814', bx - 3, by + (up ? -1 : 1), 2, 1);
    R(ctx, '#0c0814', bx + 2, by + (up ? -1 : 1), 2, 1);
    R(ctx, '#1e142c', bx - 1, by, 3, 2);
    R(ctx, '#d93254', bx, by, 1, 1);
  }
}

export function drawNightOverlay(){
  if (!isNightMode()) return;
  const pulse = RM ? .3 : Math.pow(Math.abs(Math.sin(G.clk * coolBeatHz())), 2);
  const y0 = LEVEL === 1 ? -Y1_OFF : 0;
  const ch = LEVEL === 1 ? H1 : LEVEL === 4 ? H4 : H;
  const yBot = y0 + ch;

  // 1. Nuit gothique velours sombre + léger vignettage d'encre
  R(ctx, 'rgba(12,8,24,.34)', 0, y0, W, ch);
  ctx.save();
  const vg = ctx.createRadialGradient((W * .5) * S, (y0 + ch * .48) * S, 86 * S, (W * .5) * S, (y0 + ch * .5) * S, 198 * S);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(8,4,16,.42)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, y0 * S, W * S, ch * S);
  ctx.restore();
  // 2. Fenêtre clair de lune sur N2
  drawNightWindows(pulse);
  // 3. Faisceaux lune argentée & velours cramoisi pulsés sur le tempo darkwave
  if (!RM){
    const s1 = Math.round((Math.sin(G.clk * .95) * .5 + .5) * (W - 72));
    const s2 = Math.round((Math.cos(G.clk * .75) * .5 + .5) * (W - 72));
    R(ctx, `rgba(148,26,72,${(.04 + pulse * .06).toFixed(3)})`, s1, y0, 72, ch);
    R(ctx, `rgba(186,198,238,${(.03 + pulse * .05).toFixed(3)})`, s2, y0, 72, ch);
  }
  // 4. Brume nocturne rampante au ras du sol
  drawGothicMist(yBot, pulse);
  // 5. Aura lunaire & améthyste autour de la bibliothécaire
  drawGothicHeroAura(pulse);
  // 6. Chauves-souris gothiques sous le plafond
  drawBats(y0);
  // 7. Flash doux velours pourpre à l'entrée dans la Nuit
  if (COOL.nightFlash > 0 && !RM){
    R(ctx, `rgba(138,32,82,${(COOL.nightFlash * .28).toFixed(3)})`, 0, y0, W, ch);
  }
}
