// Animations HD-2D & micro-réactions sur la scène du Niveau 1 (ombres portées, reflets, scan, casier, réactions)
import { isNightMode } from '../../engine/jukebox.js';
import { S } from '../../engine/runtime.js';
import { RM, clamp, lerp } from '../../engine/utils.js';
import { G } from '../../entities/state.js';
import { R, casierPos, ctx } from '../canvas.js';
import { morningProgress } from './hd2d-window.js';

// 1. Ombre portée directionnelle HD-2D + subtil reflet des pieds sur le parquet ciré
export function drawPatronShadowHD2D(p, hop){
  const sx = Math.round(p.x), sy = Math.round(p.y);
  const night = isNightMode(), u = morningProgress();
  const dir = night ? 5 : lerp(-6, 7, u); // direction alignée sur la lumière de la verrière
  const scale = clamp(1 - hop * .1, .6, 1);

  ctx.save();
  // Ombre portée inclinée douce (s'allonge selon l'angle solaire ou lunaire)
  ctx.fillStyle = night ? 'rgba(8,4,18,.34)' : 'rgba(18,10,8,.24)';
  ctx.beginPath();
  ctx.ellipse((sx + dir * .7) * S, (sy + 1) * S, (7.5 * scale + Math.abs(dir) * .35) * S, (2.2 * scale) * S, 0, 0, Math.PI * 2);
  ctx.fill();

  // Ombre de contact sombre directement sous les chaussures
  ctx.fillStyle = night ? 'rgba(6,2,14,.50)' : 'rgba(16,6,8,.42)';
  ctx.beginPath();
  ctx.ellipse(sx * S, (sy + .4) * S, (5.2 * scale) * S, (1.4 * scale) * S, 0, 0, Math.PI * 2);
  ctx.fill();

  // Très léger reflet spéculaire des chaussures sur le parquet ciré dans la zone de lumière
  if (sx > 125 && sx < 245 && hop < 2){
    ctx.globalAlpha = night ? .11 : .09;
    R(ctx, p.look.pants, sx - 3, sy + 1, 2, 2);
    R(ctx, p.look.pants, sx + 1, sy + 1, 2, 2);
  }
  ctx.restore();
}

// 2. Micro-réactions expressives autour de l'usager (sueur d'impatience, sursaut d'erreur, étincelles de joie)
export function drawPatronMoodFX(p, leaving){
  const hy = p.hy;
  if (hy === undefined || RM) return;
  const x = Math.round(p.x), t = G.clk + (p.id || 0) * 1.3;

  // A. Joie au départ : mini-étincelles dorées / cœurs qui s'élèvent doucement
  if (leaving && p.happy){
    const ph = (t * 1.4) % 1;
    const fy = Math.round(hy - 4 - ph * 10);
    const fx = x + Math.round(Math.sin(t * 5) * 3);
    ctx.save();
    ctx.globalAlpha = 1 - ph;
    const col = isNightMode() ? '#f086b8' : '#ffe272';
    R(ctx, col, fx, fy, 2, 2);
    R(ctx, '#ffffff', fx, fy, 1, 1);
    R(ctx, col, fx - 5, fy + 4, 1, 1);
    R(ctx, col, fx + 5, fy + 3, 1, 1);
    ctx.restore();
    return;
  }

  // B. Sursaut d'erreur : petits éclats rouges de surprise
  if (p.errT > 0){
    const al = clamp(p.errT, 0, 1);
    ctx.save();
    ctx.globalAlpha = al;
    R(ctx, '#ff6a55', x - 8, hy + 1, 2, 1);
    R(ctx, '#ff6a55', x + 7, hy + 1, 2, 1);
    R(ctx, '#ffe278', x - 7, hy - 2, 1, 2);
    R(ctx, '#ffe278', x + 7, hy - 2, 1, 2);
    ctx.restore();
    return;
  }

  // C. Impatience (< 35 %) : petite goutte de sueur / vapeur qui pulse près de la tempe
  if (!leaving && G.state === 'play' && p.pat / p.maxP < .35){
    const drop = (t * 1.8) % 1;
    ctx.save();
    ctx.globalAlpha = 1 - drop * .85;
    R(ctx, '#a8e2ff', x + 6, Math.round(hy + 1 + drop * 4), 1, 2);
    R(ctx, '#ffffff', x + 6, Math.round(hy + 1 + drop * 4), 1, 1);
    ctx.restore();
  }
}

// 3. Halo doré sur le casier de réservation attendu (guide visuel subtil sur le décor)
export function drawResaCubbyGlow(){
  const p = G.cur;
  if (!p || !p.resa || p.resa.done || G.state !== 'play') return;
  const pos = casierPos(p.resa.casier);
  if (!pos) return;
  const pulse = RM ? .35 : (.22 + .22 * Math.sin(G.clk * 5.2));
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const rg = ctx.createRadialGradient(pos.x * S, pos.y * S, 1 * S, pos.x * S, pos.y * S, 10 * S);
  rg.addColorStop(0, `rgba(255,232,128,${(pulse + .18).toFixed(3)})`);
  rg.addColorStop(.6, `rgba(255,194,72,${(pulse * .55).toFixed(3)})`);
  rg.addColorStop(1, 'rgba(255,180,60,0)');
  ctx.fillStyle = rg;
  ctx.fillRect((pos.x - 10) * S, (pos.y - 10) * S, 20 * S, 20 * S);
  ctx.restore();
}

// 4. Livres posés sur le comptoir + faisceau volumétrique de douchette & étincelle d'impression
export function drawDeskActionHD2D(){
  const p = G.cur;
  // Livres de l'usager posés sur le plateau pendant un prêt/retour actif
  const showBooks = p && G.busy > 0 && (G.busyKind === 'PRET' || G.busyKind === 'RETOUR') && p.books && p.books.length > 0;
  if (showBooks){
    const n = Math.min(p.books.length, 3);
    for (let i = 0; i < n; i++){
      const by = 117 - i * 2;
      R(ctx, '#1c1014', 204, by - 1, 9, 3);
      R(ctx, p.books[i], 205, by, 7, 2);
      R(ctx, 'rgba(255,250,235,.45)', 205, by, 7, 1);
    }
  }

  // Faisceau laser volumétrique rouge de la douchette pendant le scan
  const scanning = G.busy > 0 && (G.busyKind === 'PRET' || G.busyKind === 'RETOUR');
  if (scanning){
    const sweep = RM ? .5 : (.5 + .5 * Math.sin((G.busyMax - G.busy) * 26));
    const tx = lerp(204, 212, sweep);
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const sg = ctx.createLinearGradient(214 * S, 115 * S, tx * S, 119 * S);
    sg.addColorStop(0, 'rgba(255,70,56,.75)');
    sg.addColorStop(1, 'rgba(255,120,96,.12)');
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.moveTo(214 * S, 115 * S);
    ctx.lineTo((tx - 3) * S, 119 * S);
    ctx.lineTo((tx + 3) * S, 119 * S);
    ctx.closePath();
    ctx.fill();
    // Petit point laser brillant sur le livre
    R(ctx, '#ff9c8a', Math.round(tx), 118, 2, 1);
    ctx.restore();
  }

  // Petite étincelle d'impression sur le SIGB lors d'une inscription / réabonnement
  if (G.busy > 0 && (G.busyKind === 'INSCR' || G.busyKind === 'RENOUV') && !RM){
    const pr = 1 - G.busy / Math.max(.1, G.busyMax);
    const cy = Math.round(115 - pr * 3);
    R(ctx, '#fffaf0', 243, cy, 4, 3);
    R(ctx, '#5f8fd6', 243, cy, 4, 1);
    if (Math.floor(G.clk * 14) % 2) R(ctx, '#ffe278', 246, cy - 1, 1, 1);
  }
}
