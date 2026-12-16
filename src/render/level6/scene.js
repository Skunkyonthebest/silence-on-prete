import { H, W } from '../../data/level1-config.js';
import { drawAuraPixels, getAuraInfo } from '../../engine/aura.js';
import { coolBeatHz, isNightMode } from '../../engine/jukebox.js';
import { S } from '../../engine/runtime.js';
import { RM, rnd } from '../../engine/utils.js';
import { G, P6 } from '../../entities/state.js';
import { getArt } from '../art.js';
import { R, R2, T, bg6C, ctx } from '../canvas.js';
import { drawHeroine } from '../level1/characters.js';
import { drawFloats } from '../level1/scene.js';
import { p6Glow } from './bg-commission.js';
import { drawAssessors6 } from './assessors.js';
import { drawAtmosphere6, drawJuryTable6 } from './cups.js';
import { drawPresident6 } from './president.js';
import { applyHD2DPost } from '../overlays/hd2d-post.js';
import { sqRenderOverlay } from '../overlays/quests-fx.js';

function drawL6Signs(dark){
  T(ctx, 'COMMISSION D’AVANCEMENT', 160, 18.8, 4.5, dark ? '#f2d8ff' : '#fff4ae', 'center', '#16080c', '700');
  T(ctx, 'DÉCRET', 43, 29.2, 4.0, dark ? '#5a1428' : '#7c1830', 'center', null, '700');
  T(ctx, '1884', 43, 35.5, 4.0, '#1a0e12', 'center', null, '700');
  T(ctx, 'INDICE', 277, 28.0, 3.8, dark ? '#243058' : '#1e3c78', 'center', null, '700');
  T(ctx, '101 BIS', 277, 34.0, 3.4, dark ? '#6e162a' : '#8c1c34', 'center', null, '700');
  T(ctx, '+0,00€', 277, 41.2, 3.3, '#5a4430', 'center', null, '700');
  T(ctx, 'ORAL DE CONCOURS', 160, 153.8, 3.7, dark ? '#e8ccff' : '#fff4ae', 'center', null, '700');
}

export function p6Render(){
  ctx.save();
  if (P6.shake > 0) ctx.translate(Math.round((rnd() * 2 - 1) * 2) * S, 0);
  const dark = isNightMode() || P6.darkOral;
  const art = getArt(dark ? 'l6Night' : 'l6Day');
  if (art){
    ctx.drawImage(art, 0, 0, W * S, H * S);
    drawL6Signs(dark);
  } else {
    ctx.drawImage(bg6C, 0, 0);
  }

  // Étoiles scintillantes dans l'alcôve (mode Jour) ou étincelles (mode Nuit)
  if (!dark){
    for (const [ex, ey, ph] of [[126, 44, .3], [194, 44, 1.9], [116, 58, 3.1], [204, 58, 4.4], [136, 36, 2.2], [184, 36, 5.1]]){
      const tw = RM ? .85 : .45 + .55 * Math.sin(G.clk * 3.6 + ph);
      R2(ctx, `rgba(244,200,72,${tw.toFixed(2)})`, ex, ey, 1.5, 0.8);
      R2(ctx, `rgba(255,248,196,${tw.toFixed(2)})`, ex + 0.4, ey - 0.6, 0.7, 2);
    }
  }

  // Halos vacillants des appliques victoriennes + faisceau de lustre théâtral
  const flk = RM ? 0 : Math.sin(G.clk * 14);
  for (const sx of [76, 244]){
    p6Glow(sx, 31, 46 + flk * 2, dark ? 'rgba(148,255,220,.24)' : 'rgba(255,232,140,.30)', dark ? 'rgba(130,90,220,.08)' : 'rgba(255,176,72,.09)');
    if (!art){
      const fh = flk > 0 ? 4 : 3;
      R(ctx, '#ff9a2e', sx - 2, 31 - fh, 4, fh);
      R(ctx, '#fffbe0', sx - 1, 31 - fh + 1, 2, fh - 1);
    }
  }
  { const sp = ctx.createLinearGradient(160 * S, 18 * S, 160 * S, 144 * S);
    sp.addColorStop(0, dark ? 'rgba(164,244,220,.14)' : 'rgba(255,242,176,.16)');
    sp.addColorStop(.68, dark ? 'rgba(150,110,235,.06)' : 'rgba(255,232,144,.07)');
    sp.addColorStop(1, 'rgba(255,224,120,0)');
    ctx.fillStyle = sp;
    ctx.beginPath();
    ctx.moveTo(118 * S, 26 * S); ctx.lineTo(202 * S, 26 * S);
    ctx.lineTo(268 * S, 144 * S); ctx.lineTo(52 * S, 144 * S);
    ctx.closePath(); ctx.fill();
  }
  p6Glow(160, 118, 92, 'rgba(130,255,190,.09)', 'rgba(60,210,130,.03)');

  // Jury 2× HD (Normal ou Dracula / Frankenstein / Momie)
  drawAssessors6(ctx);
  drawPresident6(ctx);

  // Rayons dorés de victoire
  if (P6.phase === 'reveal' && P6.lastResult === 'win'){
    const wx = 160, wy = 112;
    p6Glow(wx, wy, 42, 'rgba(255,232,126,.34)', 'rgba(255,196,64,.10)');
    ctx.save(); ctx.translate(wx * S, wy * S); ctx.rotate(RM ? 0 : G.clk * 1.4);
    ctx.fillStyle = 'rgba(255,236,130,.22)';
    for (let i = 0; i < 8; i++){
      ctx.rotate(Math.PI / 4);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-4 * S, -40 * S); ctx.lineTo(4 * S, -40 * S); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }

  // Table d'oral 2× HD
  drawJuryTable6();

  // Héroïne 2× HD au premier plan gauche
  { const hx = 22, hy = 154;
    drawAuraPixels(hx, hy - 14, getAuraInfo().level, true);
    drawHeroine(hx, hy, { facing: 1, frame: 0, mood: P6.heroMood, wave: P6.heroMood === 'happy' });
  }

  // Pluton 2× HD au premier plan droit
  { const dance = isNightMode();
    const bt = G.clk * coolBeatHz();
    const hop = dance && !RM ? Math.round(Math.abs(Math.sin(bt)) * 7) / 2 : 0;
    const sway = dance && !RM ? Math.round(Math.sin(bt * .5) * 3) / 2 : 0;
    const pawUp = dance && !RM && Math.sin(bt) > 0;
    const cx = 300 + sway, cy = 148 - hop;
    const purr = P6.catPurr > 0 && !RM ? Math.round(Math.sin(G.clk * 18) * 2) / 2 : 0;
    const tail = RM ? 0 : Math.round(Math.sin(dance ? bt * 1.6 : G.clk * 3.8) * (dance ? 6 : 4)) / 2;
    const blink = !RM && !dance && ((G.clk + 1.2) % 5.1) > 4.96;
    R2(ctx, 'rgba(8,2,10,.45)', 290 + (hop ? 2 : 0), 148, hop ? 16 : 20, 3);
    R2(ctx, '#0c0812', cx + 5, cy - 8 + tail, 5.5, 3); R2(ctx, '#322842', cx + 6, cy - 7.5 + tail, 3.5, 1.2);
    R2(ctx, '#0c0812', cx + 8, cy - 12.5 + tail, 3, 5.5);
    R2(ctx, '#0a0610', cx - 9.5, cy - 11.5 + purr, 18, 12.8);
    R2(ctx, '#1e192a', cx - 8.5, cy - 10.5 + purr, 16, 10.8);
    R2(ctx, '#3c3252', cx - 6.5, cy - 9.5 + purr, 6.5, 4.2);
    R2(ctx, '#0a0610', cx - 8.5, cy - 15.5 + purr, 5.5, 5.5); R2(ctx, '#1e192a', cx - 7.5, cy - 14.5 + purr, 3.5, 4); R2(ctx, '#ec98ac', cx - 6.5, cy - 13.5 + purr, 2, 2);
    R2(ctx, '#0a0610', cx + 2, cy - 15.5 + purr, 5.5, 5.5); R2(ctx, '#1e192a', cx + 3, cy - 14.5 + purr, 3.5, 4); R2(ctx, '#ec98ac', cx + 3.2, cy - 13.5 + purr, 2, 2);
    if (dance && !RM){
      R2(ctx, '#1e192a', cx - 11.5, cy - (pawUp ? 6 : 2), 3.2, 3.2);
      R2(ctx, '#1e192a', cx + 7.2, cy - (pawUp ? 2 : 6), 3.2, 3.2);
    }
    if (P6.catPurr > 0 || blink){
      R2(ctx, '#9ef068', cx - 6, cy - 8 + purr, 3.2, 1); R2(ctx, '#9ef068', cx + 1, cy - 8 + purr, 3.2, 1);
      if (P6.catPurr > 0) T(ctx, '♥', cx, cy - 18 + purr, 5, '#ff88a8', 'center', '#16060c', '700');
    } else {
      R2(ctx, '#96f462', cx - 6.2, cy - 9.2 + purr, 3.2, 3.2); R2(ctx, '#96f462', cx + 1, cy - 9.2 + purr, 3.2, 3.2);
      R2(ctx, '#0c0810', cx - 5, cy - 9.2 + purr, 1.2, 3.2); R2(ctx, '#0c0810', cx + 2, cy - 9.2 + purr, 1.2, 3.2);
      R2(ctx, '#ffffff', cx - 6, cy - 9 + purr, 1, 1); R2(ctx, '#ffffff', cx + 1.2, cy - 9 + purr, 1, 1);
    }
    R2(ctx, '#f49cb2', cx - 2, cy - 5 + purr, 2.2, 1.2);
    R2(ctx, '#f4c848', cx - 6.2, cy - 2 + purr, 10.4, 1.2); R2(ctx, '#fffbe0', cx - 1, cy - 1.2 + purr, 2.2, 2.2);
    if (dance && P6.catPurr <= 0){
      const nk = (G.clk * 1.1) % 1;
      ctx.globalAlpha = 1 - nk * .85;
      T(ctx, Math.floor(G.clk * 2) % 2 ? '♫' : '♪', cx, cy - 18 - nk * 8, 5, '#e8d8ff', 'center', '#16060c', '700');
      ctx.globalAlpha = 1;
    }
  }

  if (!RM){
    for (let i = 0; i < 10; i++){
      const mx = 74 + ((i * 31 + G.clk * (4 + (i % 3) * 2)) % 172);
      const my = 32 + ((i * 19 + Math.sin(G.clk * 1.4 + i) * 14 + 60) % 98);
      R2(ctx, `rgba(255,246,192,${(.28 + .28 * Math.sin(G.clk * 3 + i * 1.7)).toFixed(2)})`, mx, my, 0.8, 0.8);
    }
  }
  for (const p of P6.confetti){
    R2(ctx, p.c, p.x, p.y, 2, 2);
    if (p.t > .4) R2(ctx, '#ffffff', p.x, p.y, 1, 1);
  }
  if (P6.flash > 0) R(ctx, `rgba(220,48,64,${(P6.flash * .55).toFixed(2)})`, 0, 0, W, H);

  drawAtmosphere6();
  sqRenderOverlay();
  drawFloats();
  ctx.restore();
  applyHD2DPost(6, dark);
}
