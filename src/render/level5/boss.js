// Effets psychédéliques et Boss 2× HD « Le Grand Mycelium » (Niveau 5)
import { H5, W5 } from '../../data/level1-config.js';
import { P } from '../../data/palette.js';
import { S } from '../../engine/runtime.js';
import { RM, clamp } from '../../engine/utils.js';
import { G } from '../../entities/state.js';
import { R2, T, bg5C, ctx } from '../canvas.js';
import { d5Glow } from './bg-crypt.js';

export function drawPsycheBg5(overlayOnly){
  if (!overlayOnly) ctx.drawImage(bg5C, 0, 0);
  const t = RM ? 0 : G.clk;
  ctx.save();
  for (let i = 0; i < 8; i++){
    const y = (i * 35 + t * 18) % 280;
    const hue = Math.round((i * 46 + t * 55) % 360);
    ctx.fillStyle = `hsla(${hue}, 82%, 55%, ${overlayOnly ? '0.07' : '0.10'})`;
    ctx.fillRect(0, y * S, W5 * S, 18 * S);
  }
  const gx = (W5 * .5 + Math.sin(t * 1.1) * 92) * S;
  const gy = (130 + Math.cos(t * 0.9) * 42) * S;
  const rg = ctx.createRadialGradient(gx, gy, 4 * S, gx, gy, 190 * S);
  rg.addColorStop(0, `hsla(${Math.round((t * 70) % 360)}, 90%, 62%, ${overlayOnly ? '0.12' : '0.16'})`);
  rg.addColorStop(0.55, `hsla(${Math.round((t * 70 + 140) % 360)}, 85%, 52%, 0.06)`);
  rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg;
  ctx.fillRect(0, 0, W5 * S, 280 * S);
  ctx.restore();
}

export function drawPsycheTint5(){
  const t = RM ? 0 : G.clk;
  const h1 = Math.round((t * 80) % 360), h2 = Math.round((t * 80 + 180) % 360);
  ctx.save();
  const vg = ctx.createRadialGradient(W5 * S * .5, H5 * S * .5, H5 * S * .36, W5 * S * .5, H5 * S * .5, W5 * S * .72);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(0.7, `hsla(${h1}, 85%, 52%, 0.08)`);
  vg.addColorStop(1, `hsla(${h2}, 85%, 45%, 0.22)`);
  ctx.fillStyle = vg; ctx.fillRect(0, 0, W5 * S, H5 * S);
  if (!RM){
    for (let i = 0; i < 16; i++){
      const px = (i * 47 + Math.sin(t * 1.7 + i) * 22 + W5) % W5, py = (i * 25 + t * 22) % 270;
      R2(ctx, `hsla(${(h1 + i * 45) % 360}, 95%, 72%, 0.55)`, px, py, 2, 1);
    }
  }
  ctx.restore();
}

export function drawBossBar5(boss){
  const ratio = clamp(boss.hp / boss.maxHp, 0, 1);
  const bw = 180, bx = Math.round(W5 / 2 - bw / 2), by = 5;
  R2(ctx, P.ink, bx - 2, by - 2, bw + 4, 11);
  R2(ctx, '#1b1422', bx - 1, by - 1, bw + 2, 9);
  R2(ctx, '#332238', bx, by + 4, bw, 3);
  const fw = Math.round(bw * ratio);
  if (fw > 0){
    R2(ctx, '#58c964', bx, by + 4, fw, 3);
    R2(ctx, '#b2ff98', bx, by + 4, fw, 1);
  }
  T(ctx, 'LE GRAND MYCELIUM', W5 / 2, by + 2.3, 3.8, '#fff4d8', 'center', P.ink, '700');
}

export function drawBossMycelium5(e){
  const bob = RM ? 0 : Math.sin(G.clk * 3.8 + e.phase) * .9;
  const X = Math.round(e.x * 2) / 2, Y = Math.round((e.y + bob) * 2) / 2;
  const w = RM ? 0 : (Math.floor(G.clk * 5 + e.phase) % 2) * .8;
  const flash = e.hitT > 0, bp = RM ? 1 : .82 + .18 * Math.sin(G.clk * 4.5);
  const ink = '#140c18';

  d5Glow(X, Y, 28, `rgba(116,245,142,${(.26 * bp).toFixed(3)})`, `rgba(148,74,218,${(.10 * bp).toFixed(3)})`);

  // Vrilles de mycélium latérales 2× HD
  R2(ctx, ink, X - 16.5, Y + 1 + w, 4.5, 8.5); R2(ctx, ink, X + 12, Y + 1 + (.8 - w), 4.5, 8.5);
  R2(ctx, flash ? '#fffdf5' : '#4a8c58', X - 15.5, Y + 2 + w, 2.5, 6.5);
  R2(ctx, flash ? '#fffdf5' : '#4a8c58', X + 13, Y + 2 + (.8 - w), 2.5, 6.5);
  R2(ctx, '#a4ffa4', X - 15.2, Y + 6 + w, 1.2, 2.2); R2(ctx, '#a4ffa4', X + 14, Y + 6 + (.8 - w), 1.2, 2.2);

  // Couronne de spores royales
  R2(ctx, ink, X - 7.5, Y - 14.5, 15, 4.5); R2(ctx, '#5e2c78', X - 6.5, Y - 13.5, 13, 3.5);
  R2(ctx, '#a8ff8c', X - 5.2, Y - 13.5, 2.2, 2.2); R2(ctx, '#ffe47c', X - 1.2, Y - 14.5, 2.4, 3.2);
  R2(ctx, '#ffffff', X - 0.5, Y - 14.2, 1, 1); R2(ctx, '#a8ff8c', X + 3, Y - 13.5, 2.2, 2.2);

  // Chapeau massif multi-couches 2× HD
  R2(ctx, ink, X - 14.5, Y - 10.5, 29, 13.5);
  R2(ctx, flash ? '#fffdf5' : '#2a4c3e', X - 13.5, Y - 9.5, 27, 11.5);
  R2(ctx, flash ? '#fffdf5' : '#447e5a', X - 11.5, Y - 9.5, 21, 7.5);
  R2(ctx, flash ? '#fffdf5' : '#74c67a', X - 9.5, Y - 8.5, 11, 3.5);
  R2(ctx, '#dcffa6', X - 10.5, Y - 6.2, 3.2, 2.2); R2(ctx, '#c496ff', X - 2.2, Y - 7.2, 4.4, 2.2);
  R2(ctx, '#dcffa6', X + 6, Y - 6.2, 3.2, 2.2); R2(ctx, '#88ffda', X - 6, Y - 3.2, 2.4, 1.2); R2(ctx, '#88ffda', X + 4, Y - 3.2, 2.4, 1.2);

  // Lamelles sombres détaillées
  R2(ctx, '#18221e', X - 12.5, Y + 1, 25, 2.2);
  for (let gx = X - 11; gx <= X + 11; gx += 2.5) R2(ctx, '#58866c', gx, Y + 1, 1, 2);

  // Tronc fibreux + visage menaçant 2× HD
  R2(ctx, ink, X - 8.5, Y + 3, 17, 9.5 + w);
  R2(ctx, '#dfe8ce', X - 7.5, Y + 3, 15, 8.5 + w); R2(ctx, '#a8b896', X + 2, Y + 3, 5.5, 8.5 + w);
  R2(ctx, ink, X - 6.2, Y + 5, 4.4, 2.4); R2(ctx, ink, X + 1.8, Y + 5, 4.4, 2.4);
  R2(ctx, '#ffea58', X - 5.2, Y + 5.2, 2.4, 1.4); R2(ctx, '#ffea58', X + 2.8, Y + 5.2, 2.4, 1.4);
  R2(ctx, '#ff5468', X - 3.2, Y + 5.2, 1.2, 1.2); R2(ctx, '#ff5468', X + 2, Y + 5.2, 1.2, 1.2);
  R2(ctx, '#291a2e', X - 3.2, Y + 8, 6.4, 2.2);
  R2(ctx, '#a4ffa6', X - 2.2, Y + 8, 1.2, 1.2); R2(ctx, '#a4ffa6', X + 1, Y + 8, 1.2, 1.2);
}
