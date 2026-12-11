// Animations & micro-réactions HD-2D du Niveau 2 (ombres directionnelles, réactions enfants, lancer 2.5D, pile active)
import { BOOKS, K_LIB, K_MAX } from '../../data/level2-config.js';
import { isNightMode } from '../../engine/jukebox.js';
import { S } from '../../engine/runtime.js';
import { RM, clamp, lerp, shade } from '../../engine/utils.js';
import { BOOK } from '../../entities/level2-kids.js';
import { G, K } from '../../entities/state.js';
import { R, ctx } from '../canvas.js';
import { afternoonProgress } from './hd2d-window.js';

// 1. Ombre portée directionnelle HD-2D pour un enfant (orientée vers la gauche depuis la fenêtre à droite)
export function drawKidShadowHD2D(k, X, Y, hop, wide){
  const night = isNightMode(), u = afternoonProgress();
  const dir = night ? -5 : lerp(-6.5, -3.5, u);
  const beamLift = k.kind === 'ALIEN' && k.state === 'leave' ? clamp((k.beam - .5) * 4, 0, 1) : 0;
  const scale = clamp((1 - hop * .12) * (1 - beamLift * .65), .25, 1);
  const rx = (wide ? 6.4 : 5.2) * scale;

  ctx.save();
  ctx.fillStyle = night ? 'rgba(8,4,18,.34)' : 'rgba(18,10,12,.22)';
  ctx.beginPath();
  ctx.ellipse((X + dir * .55) * S, (Y + .6) * S, (rx + Math.abs(dir) * .28) * S, (1.8 * scale) * S, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = night ? 'rgba(6,2,14,.48)' : 'rgba(16,8,14,.38)';
  ctx.beginPath();
  ctx.ellipse(X * S, (Y + .2) * S, (rx * .78) * S, (1.25 * scale) * S, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// 2. Ombre portée directionnelle HD-2D pour la bibliothécaire
export function drawLibShadowHD2D(){
  const x = K_LIB.x, y = K_LIB.y, night = isNightMode();
  ctx.save();
  ctx.fillStyle = night ? 'rgba(8,4,18,.36)' : 'rgba(18,10,12,.24)';
  ctx.beginPath();
  ctx.ellipse((x - 2.6) * S, (y + .7) * S, 8.6 * S, 2.2 * S, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = night ? 'rgba(6,2,14,.52)' : 'rgba(16,8,14,.42)';
  ctx.beginPath();
  ctx.ellipse(x * S, (y + .2) * S, 6.2 * S, 1.45 * S, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// 3. Micro-réactions expressives autour des enfants (lecture joyeuse, bouderie, danger imminent, silence Chuuut !)
export function drawKidMoodFX(k){
  if (RM || k.zombified) return;
  const x = Math.round(k.x), top = k.top ?? Math.round(k.y - 16), t = G.clk + (k.id || 0) * 1.7;

  // A. Enfant qui lit : douces étincelles pastel qui s'élèvent du livre
  if (k.state === 'read' && k.book){
    const ph = (t * 1.15) % 1;
    const col = shade(BOOK[k.book].color, .34);
    const fx = x + Math.round(Math.sin(t * 4) * 3), fy = Math.round(top - 2 - ph * 9);
    ctx.save();
    ctx.globalAlpha = 1 - ph;
    R(ctx, col, fx, fy, 2, 2);
    R(ctx, '#ffffff', fx, fy, 1, 1);
    R(ctx, '#ffe888', fx + 4, fy + 4, 1, 1);
    ctx.restore();
    return;
  }

  // B. Enfant qui boude (mauvais livre) : petits éclats orange d'agacement
  if (k.state === 'sulk'){
    const blink = Math.floor(t * 7) % 2;
    ctx.save();
    ctx.globalAlpha = .88;
    R(ctx, '#ff7842', x - 6, top - 1 + blink, 2, 1);
    R(ctx, '#ff7842', x + 5, top - 1 - blink, 2, 1);
    R(ctx, '#ffe074', x - 5, top - 3, 1, 2);
    R(ctx, '#ffe074', x + 5, top - 3, 1, 2);
    ctx.restore();
    return;
  }

  // C. Danger imminent (proche de la bibliothécaire ou en train d'agripper) : goutte d'agitation / lignes de vitesse
  if ((k.state === 'run' && k.x > 205 && K.freeze <= 0) || k.state === 'grab'){
    const pulse = (t * 3.4) % 1;
    ctx.save();
    ctx.globalAlpha = 1 - pulse * .75;
    R(ctx, '#ff5c5c', x - 7, top + 2, 2, 1);
    R(ctx, '#ffe078', x - 8, top + 5, 2, 1);
    if (k.state === 'grab'){
      R(ctx, '#ff685c', x + 5, Math.round(top - 2 - pulse * 4), 1, 2);
      R(ctx, '#ffffff', x + 5, Math.round(top - 2 - pulse * 4), 1, 1);
    }
    ctx.restore();
  }
}

// 4. Livres lancés en 2.5D : ombre projetée au sol suivant la parabole + traînée lumineuse 3 points
export function drawThrownBooksHD2D(){
  for (const b of K.books){
    const k = b.kid, u = clamp(b.t / b.dur, 0, 1);
    const arc = Math.sin(Math.PI * u) * 14;
    const gx = lerp(b.x0, k.x, u), gy = lerp(b.y0 + 18, k.y, u);
    const x = gx, y = lerp(b.y0, k.y - 9, u) - arc;
    const spin = Math.floor(b.t * 20) % 2;
    const col = BOOK[b.type].color;

    // Ombre projetée sur le tapis sous le livre en vol (se rétrécit au sommet de la parabole)
    const shScale = clamp(1 - arc / 24, .45, 1);
    ctx.save();
    ctx.fillStyle = `rgba(18,10,18,${(.28 * shScale).toFixed(2)})`;
    ctx.beginPath();
    ctx.ellipse(gx * S, gy * S, (3.2 * shScale) * S, (1.1 * shScale) * S, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Traînée fluide 3 points (ivoire + teinte du livre)
    for (let s = 3; s >= 1; s--){
      const pu = Math.max(0, u - s * .055);
      const px = lerp(b.x0, k.x, pu), py = lerp(b.y0, k.y - 9, pu) - Math.sin(Math.PI * pu) * 14;
      const al = (.52 - s * .13).toFixed(2);
      R(ctx, s === 1 ? `rgba(255,248,204,${al})` : shade(col, .32), px - 1, py - 1, s === 1 ? 2 : 1, s === 1 ? 2 : 1);
    }

    // Livre en rotation 16-bit
    R(ctx, '#1c1018', x - 3, y - 3, 6, 6);
    R(ctx, col, x - 2, y - (spin ? 1 : 2), spin ? 4 : 2, spin ? 2 : 4);
    R(ctx, shade(col, .28), x - 2, y - (spin ? 1 : 2), spin ? 4 : 1, 1);
    R(ctx, '#fffdf5', x - (spin ? 2 : 0), y - (spin ? 0 : 2), spin ? 4 : 1, spin ? 1 : 4);
  }
}

// 5. Halo subtil sur la pile sélectionnée (K.sel) du chariot rouge
export function drawSelectedBinGlow(bx, by){
  const idx = BOOKS.findIndex(b => b.id === K.sel);
  if (idx < 0 || G.state !== 'play') return;
  const tx = bx + 3 + idx * 3, ty = by + 6 - K_MAX * 2;
  const pulse = RM ? .35 : (.22 + .18 * Math.sin(G.clk * 6));
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const rg = ctx.createRadialGradient(tx * S, (ty + 2) * S, 1 * S, tx * S, (ty + 2) * S, 8 * S);
  rg.addColorStop(0, `rgba(255,242,164,${(pulse + .18).toFixed(3)})`);
  rg.addColorStop(1, 'rgba(255,216,104,0)');
  ctx.fillStyle = rg;
  ctx.fillRect((tx - 8) * S, (ty - 6) * S, 16 * S, 16 * S);
  ctx.restore();
  // Petit chevron doré au-dessus de la pile sélectionnée
  const bob = RM ? 0 : Math.round(Math.sin(G.clk * 5) * .6);
  R(ctx, '#fff29c', tx - 1, ty - 3 + bob, 3, 1);
  R(ctx, '#ffe066', tx, ty - 2 + bob, 1, 1);
}
