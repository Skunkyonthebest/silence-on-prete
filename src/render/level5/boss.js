import { H5, W } from '../../data/level1-config.js';
import { P } from '../../data/palette.js';
import { S } from '../../engine/runtime.js';
import { RM, clamp } from '../../engine/utils.js';
import { G } from '../../entities/state.js';
import { R, T, bg5C, ctx } from '../canvas.js';
import { d5Glow } from './bg-crypt.js';

export function drawPsycheBg5(){
  ctx.drawImage(bg5C, 0, 0);
  const t = RM ? 0 : G.clk;
  // Bandes spectrales douces sur les murs de la crypte sans gêner la lisibilité
  ctx.save();
  for (let i = 0; i < 8; i++){
    const y = (i * 35 + t * 18) % 280;
    const hue = Math.round((i * 46 + t * 55) % 360);
    ctx.fillStyle = `hsla(${hue}, 82%, 55%, 0.10)`;
    ctx.fillRect(0, y * S, W * S, 18 * S);
  }
  const gx = (160 + Math.sin(t * 1.1) * 58) * S;
  const gy = (130 + Math.cos(t * 0.9) * 42) * S;
  const rg = ctx.createRadialGradient(gx, gy, 4 * S, gx, gy, 150 * S);
  rg.addColorStop(0, `hsla(${Math.round((t * 70) % 360)}, 90%, 62%, 0.16)`);
  rg.addColorStop(0.55, `hsla(${Math.round((t * 70 + 140) % 360)}, 85%, 52%, 0.08)`);
  rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg;
  ctx.fillRect(0, 0, W * S, 280 * S);
  ctx.restore();
}

export function drawPsycheTint5(){
  const t = RM ? 0 : G.clk;
  const h1 = Math.round((t * 80) % 360);
  const h2 = Math.round((t * 80 + 180) % 360);
  ctx.save();
  const vg = ctx.createRadialGradient(W * S * .5, H5 * S * .5, H5 * S * .32, W * S * .5, H5 * S * .5, W * S * .78);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(0.7, `hsla(${h1}, 85%, 52%, 0.08)`);
  vg.addColorStop(1, `hsla(${h2}, 85%, 45%, 0.22)`);
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, W * S, H5 * S);
  if (!RM){
    for (let i = 0; i < 12; i++){
      const px = (i * 41 + Math.sin(t * 1.7 + i) * 18 + W) % W;
      const py = (i * 25 + t * 22) % 270;
      const hue = (h1 + i * 45) % 360;
      R(ctx, `hsla(${hue}, 95%, 72%, 0.55)`, px, py, 2, 1);
    }
  }
  ctx.restore();
}

export function drawBossBar5(boss){
  const ratio = clamp(boss.hp / boss.maxHp, 0, 1);
  const bw = 136, bx = Math.round(160 - bw / 2), by = 5;
  R(ctx, P.ink, bx - 2, by - 2, bw + 4, 11);
  R(ctx, '#1b1422', bx - 1, by - 1, bw + 2, 9);
  R(ctx, '#332238', bx, by + 4, bw, 3);
  const fw = Math.round(bw * ratio);
  if (fw > 0){
    R(ctx, '#58c964', bx, by + 4, fw, 3);
    R(ctx, '#a6ff8c', bx, by + 4, fw, 1);
  }
  T(ctx, 'LE GRAND MYCELIUM', 160, by + 2.3, 3.6, '#fff4d8', 'center', P.ink, '700');
}

export function drawBossMycelium5(e){
  const bob = RM ? 0 : Math.sin(G.clk * 3.8 + e.phase) * .9;
  const X = Math.round(e.x), Y = Math.round(e.y + bob);
  const w = RM ? 0 : Math.floor(G.clk * 5 + e.phase) % 2;
  const flash = e.hitT > 0;
  const bp = RM ? 1 : .82 + .18 * Math.sin(G.clk * 4.5);

  // Halo bioluminescent émeraude / violet du Grand Mycelium
  d5Glow(X, Y, 28, `rgba(116,245,142,${(.26 * bp).toFixed(3)})`, `rgba(148,74,218,${(.10 * bp).toFixed(3)})`);

  // Vrilles de mycélium latérales animées
  R(ctx, P.ink, X - 16, Y + 1 + w, 4, 8);
  R(ctx, P.ink, X + 12, Y + 1 + (1 - w), 4, 8);
  R(ctx, flash ? '#fffdf5' : '#4a8c58', X - 15, Y + 2 + w, 2, 6);
  R(ctx, flash ? '#fffdf5' : '#4a8c58', X + 13, Y + 2 + (1 - w), 2, 6);
  R(ctx, '#9aff9c', X - 15, Y + 6 + w, 1, 2);
  R(ctx, '#9aff9c', X + 14, Y + 6 + (1 - w), 1, 2);

  // Couronne de spores royales
  R(ctx, P.ink, X - 7, Y - 14, 14, 4);
  R(ctx, '#5e2c78', X - 6, Y - 13, 12, 3);
  R(ctx, '#a8ff8c', X - 5, Y - 13, 2, 2);
  R(ctx, '#ffe078', X - 1, Y - 14, 2, 3);
  R(ctx, '#a8ff8c', X + 3, Y - 13, 2, 2);

  // Chapeau massif multi-couches
  R(ctx, P.ink, X - 14, Y - 10, 28, 13);
  R(ctx, flash ? '#fffdf5' : '#2c4c3e', X - 13, Y - 9, 26, 11);
  R(ctx, flash ? '#fffdf5' : '#447a58', X - 11, Y - 9, 20, 7);
  R(ctx, flash ? '#fffdf5' : '#6cb872', X - 9, Y - 8, 10, 3);

  // Taches bioluminescentes sur le chapeau
  R(ctx, '#d4ff9e', X - 10, Y - 6, 3, 2);
  R(ctx, '#b88cff', X - 2, Y - 7, 4, 2);
  R(ctx, '#d4ff9e', X + 6, Y - 6, 3, 2);
  R(ctx, '#7effd4', X - 6, Y - 3, 2, 1);
  R(ctx, '#7effd4', X + 4, Y - 3, 2, 1);

  // Lamelles sombres
  R(ctx, '#1e2824', X - 12, Y + 1, 24, 2);
  for (let gx = X - 10; gx <= X + 10; gx += 3) R(ctx, '#4f7a62', gx, Y + 1, 1, 2);

  // Tronc fibreux + visage menaçant
  R(ctx, P.ink, X - 8, Y + 3, 16, 9 + w);
  R(ctx, '#d9e3c8', X - 7, Y + 3, 14, 8 + w);
  R(ctx, '#a8b896', X + 2, Y + 3, 5, 8 + w);
  R(ctx, P.ink, X - 6, Y + 5, 4, 2);
  R(ctx, P.ink, X + 2, Y + 5, 4, 2);
  R(ctx, '#ffea58', X - 5, Y + 5, 2, 1);
  R(ctx, '#ffea58', X + 3, Y + 5, 2, 1);
  R(ctx, '#ff5468', X - 3, Y + 5, 1, 1);
  R(ctx, '#ff5468', X + 2, Y + 5, 1, 1);
  R(ctx, '#291a2e', X - 3, Y + 8, 6, 2);
  R(ctx, '#9aff9c', X - 2, Y + 8, 1, 1);
  R(ctx, '#9aff9c', X + 1, Y + 8, 1, 1);
}
