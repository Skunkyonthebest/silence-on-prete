import { H, W } from '../../data/level1-config.js';
import { drawAuraPixels, getAuraInfo } from '../../engine/aura.js';
import { coolBeatHz, isNightMode } from '../../engine/jukebox.js';
import { S } from '../../engine/runtime.js';
import { RM, rnd } from '../../engine/utils.js';
import { G, P6 } from '../../entities/state.js';
import { R, T, bg6C, ctx } from '../canvas.js';
import { drawHeroine } from '../level1/characters.js';
import { drawFloats } from '../level1/scene.js';
import { p6Glow } from './bg-commission.js';
import { drawAssessors6 } from './assessors.js';
import { drawAtmosphere6, drawJuryTable6 } from './cups.js';
import { drawPresident6 } from './president.js';
import { applyHD2DPost } from '../overlays/hd2d-post.js';
import { sqRenderOverlay } from '../overlays/quests-fx.js';

export function p6Render(){
  ctx.save();
  if (P6.shake > 0) ctx.translate(Math.round((rnd() * 2 - 1) * 2) * S, 0);
  ctx.drawImage(bg6C, 0, 0);

  // 0. Étoiles scintillantes dans l'alcôve bleu nuit + rivets dorés qui brillent
  for (const [ex, ey, ph] of [[126, 44, .3], [194, 44, 1.9], [116, 58, 3.1], [204, 58, 4.4], [136, 36, 2.2], [184, 36, 5.1], [150, 32, 1.1], [170, 32, 3.8]]){
    const tw = RM ? .85 : .45 + .55 * Math.sin(G.clk * 3.6 + ph);
    R(ctx, `rgba(244,200,72,${tw.toFixed(2)})`, ex, ey, 2, 1);
    R(ctx, `rgba(255,248,196,${tw.toFixed(2)})`, ex, ey - 1, 1, 3);
  }

  // 1. Flammes vacillantes des appliques victoriennes + halos chauds + projecteur velours vert
  const flk = RM ? 0 : Math.sin(G.clk * 14);
  for (const sx of [76, 244]){
    p6Glow(sx, 31, 46 + flk * 2, 'rgba(255,232,140,.30)', 'rgba(255,176,72,.09)');
    const fh = flk > 0 ? 4 : 3;
    R(ctx, '#ff9a2e', sx - 2, 31 - fh, 4, fh);
    R(ctx, '#fffbe0', sx - 1, 31 - fh + 1, 2, fh - 1);
  }

  // Faisceau de lustre théâtral au centre de la table + lueur douce sur le feutre émeraude
  { const sp = ctx.createLinearGradient(160 * S, 18 * S, 160 * S, 144 * S);
    sp.addColorStop(0, 'rgba(255,242,176,.16)');
    sp.addColorStop(.68, 'rgba(255,232,144,.07)');
    sp.addColorStop(1, 'rgba(255,224,120,0)');
    ctx.fillStyle = sp;
    ctx.beginPath();
    ctx.moveTo(118 * S, 26 * S); ctx.lineTo(202 * S, 26 * S);
    ctx.lineTo(268 * S, 144 * S); ctx.lineTo(52 * S, 144 * S);
    ctx.closePath(); ctx.fill();
  }
  p6Glow(160, 118, 92, 'rgba(130,255,190,.09)', 'rgba(60,210,130,.03)');

  // 2. Les 3 membres du jury (se transforment en Dracula, Frankenstein et la Momie en Dark Library)
  drawAssessors6(ctx);
  drawPresident6(ctx);

  // 3. Rayons dorés de victoire lors d'une promotion accordée
  if (P6.phase === 'reveal' && P6.lastResult === 'win'){
    const wx = 160, wy = 112;
    p6Glow(wx, wy, 42, 'rgba(255,232,126,.34)', 'rgba(255,196,64,.10)');
    ctx.save();
    ctx.translate(wx * S, wy * S);
    ctx.rotate(RM ? 0 : G.clk * 1.4);
    ctx.fillStyle = 'rgba(255,236,130,.22)';
    for (let i = 0; i < 8; i++){
      ctx.rotate(Math.PI / 4);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-4 * S, -40 * S); ctx.lineTo(4 * S, -40 * S); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }

  // 4. Table d'oral de concours (codes CGCT, marteau, dossier ouvert, 5 Sceaux d'Or)
  drawJuryTable6();

  // 5. Notre héroïne au premier plan gauche + Aura scintillante
  { const hx = 22, hy = 154;
    drawAuraPixels(hx, hy - 14, getAuraInfo().level, true);
    drawHeroine(hx, hy, { facing: 1, frame: 0, mood: P6.heroMood, wave: P6.heroMood === 'happy' });
  }

  // 6. Pluton détaillé 16-bit au premier plan droit (ombre, clignement, queue animée, danse en Mode Nuit)
  { const dance = isNightMode();
    const bt = G.clk * coolBeatHz();
    const hop = dance && !RM ? Math.round(Math.abs(Math.sin(bt)) * 3.5) : 0;
    const sway = dance && !RM ? Math.round(Math.sin(bt * .5) * 1.5) : 0;
    const pawUp = dance && !RM && Math.sin(bt) > 0;
    const cx = 300 + sway, cy = 148 - hop;
    const purr = P6.catPurr > 0 && !RM ? Math.round(Math.sin(G.clk * 18)) : 0;
    const tail = RM ? 0 : Math.round(Math.sin(dance ? bt * 1.6 : G.clk * 3.8) * (dance ? 3 : 2));
    const blink = !RM && !dance && ((G.clk + 1.2) % 5.1) > 4.96;
    R(ctx, 'rgba(8,2,10,.42)', 290 + (hop ? 2 : 0), 148, hop ? 16 : 20, 3);
    R(ctx, '#120c18', cx + 5, cy - 8 + tail, 5, 3); R(ctx, '#2b2436', cx + 6, cy - 7 + tail, 3, 1);
    R(ctx, '#120c18', cx + 8, cy - 12 + tail, 3, 5);
    R(ctx, '#0c0810', cx - 9, cy - 11 + purr, 17, 12);
    R(ctx, '#1e1928', cx - 8, cy - 10 + purr, 15, 10);
    R(ctx, '#352c46', cx - 6, cy - 9 + purr, 6, 4);
    R(ctx, '#0c0810', cx - 8, cy - 15 + purr, 5, 5); R(ctx, '#1e1928', cx - 7, cy - 14 + purr, 3, 4); R(ctx, '#e892a4', cx - 6, cy - 13 + purr, 2, 2);
    R(ctx, '#0c0810', cx + 2, cy - 15 + purr, 5, 5); R(ctx, '#1e1928', cx + 3, cy - 14 + purr, 3, 4); R(ctx, '#e892a4', cx + 3, cy - 13 + purr, 2, 2);
    if (dance && !RM){
      R(ctx, '#1e1928', cx - 11, cy - (pawUp ? 6 : 2), 3, 3);
      R(ctx, '#1e1928', cx + 7, cy - (pawUp ? 2 : 6), 3, 3);
    }
    if (P6.catPurr > 0 || blink){
      R(ctx, '#9ef068', cx - 6, cy - 8 + purr, 3, 1); R(ctx, '#9ef068', cx + 1, cy - 8 + purr, 3, 1);
      if (P6.catPurr > 0) T(ctx, '♥', cx, cy - 18 + purr, 5, '#ff88a8', 'center', '#16060c', '700');
    } else {
      R(ctx, '#92ee5e', cx - 6, cy - 9 + purr, 3, 3); R(ctx, '#92ee5e', cx + 1, cy - 9 + purr, 3, 3);
      R(ctx, '#0c0810', cx - 5, cy - 9 + purr, 1, 3); R(ctx, '#0c0810', cx + 2, cy - 9 + purr, 1, 3);
      R(ctx, '#ffffff', cx - 6, cy - 9 + purr, 1, 1); R(ctx, '#ffffff', cx + 1, cy - 9 + purr, 1, 1);
    }
    R(ctx, '#f298ac', cx - 2, cy - 5 + purr, 2, 1);
    R(ctx, '#f4c848', cx - 6, cy - 2 + purr, 10, 1); R(ctx, '#fffbe0', cx - 1, cy - 1 + purr, 2, 2);
    if (dance && P6.catPurr <= 0){
      const nk = (G.clk * 1.1) % 1;
      ctx.globalAlpha = 1 - nk * .85;
      T(ctx, Math.floor(G.clk * 2) % 2 ? '♫' : '♪', cx, cy - 18 - nk * 8, 5, '#e8d8ff', 'center', '#16060c', '700');
      ctx.globalAlpha = 1;
    }
  }

  // 7. Poussières dorées flottantes dans le faisceau du lustre
  if (!RM){
    for (let i = 0; i < 10; i++){
      const mx = 74 + ((i * 31 + G.clk * (4 + (i % 3) * 2)) % 172);
      const my = 32 + ((i * 19 + Math.sin(G.clk * 1.4 + i) * 14 + 60) % 98);
      const ma = .28 + .28 * Math.sin(G.clk * 3 + i * 1.7);
      R(ctx, `rgba(255,246,192,${ma.toFixed(2)})`, mx, my, 1, 1);
    }
  }

  // 8. Confettis losanges & étincelles lors d'une promotion
  for (const p of P6.confetti){
    R(ctx, p.c, p.x, p.y, 2, 2);
    if (p.t > .4) R(ctx, '#ffffff', p.x, p.y, 1, 1);
  }
  if (P6.flash > 0){
    R(ctx, `rgba(220,48,64,${(P6.flash * .55).toFixed(2)})`, 0, 0, W, H);
  }

  drawAtmosphere6();
  sqRenderOverlay();
  drawFloats();
  ctx.restore();
  applyHD2DPost(6, isNightMode() || P6.darkOral);
}
