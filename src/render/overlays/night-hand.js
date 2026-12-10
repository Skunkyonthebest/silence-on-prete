// Main gothique qui sort du plancher et bouge en rythme pendant le Mode Nuit
import { coolBeatHz, isNightMode } from '../../engine/jukebox.js';
import { LEVEL, S } from '../../engine/runtime.js';
import { RM } from '../../engine/utils.js';
import { COOL, G } from '../../entities/state.js';
import { R, ctx } from '../canvas.js';

const HAND_POS = {
  1: { x: 128, y: 166 },
  2: { x: 112, y: 148 },
  3: { x: 292, y: 148 },
  4: { x: 264, y: 186 },
  5: { x: 84,  y: 148 },
  6: { x: 76,  y: 152 }
};

export function drawNightFloorHand(){
  if (!isNightMode()) return;
  const pos = HAND_POS[LEVEL] || HAND_POS[1];
  const x = pos.x, y = pos.y;
  const bt = G.clk * coolBeatHz();
  const emerge = RM ? 1 : Math.min(1, 1 - (COOL.nightFlash || 0) * .85);
  const bob = RM ? 0 : Math.round(Math.sin(bt) * 1.5);
  const sway = RM ? 0 : Math.round(Math.sin(bt * .55) * 2);

  // 1. Fissure sombre et planches fendues dans le plancher
  R(ctx, 'rgba(154,132,216,.18)', x - 11, y - 2, 22, 6);
  R(ctx, '#090610', x - 9, y, 18, 4);
  R(ctx, '#160d20', x - 8, y + 1, 16, 2);
  // Échardes de parquet soulevées sur les bords
  R(ctx, '#4a2e1a', x - 11, y - 1, 4, 2); R(ctx, '#8d5f3a', x - 10, y - 1, 2, 1);
  R(ctx, '#4a2e1a', x + 7,  y - 1, 4, 2); R(ctx, '#8d5f3a', x + 8,  y - 1, 2, 1);
  R(ctx, '#3b2414', x - 6,  y + 3, 5, 2); R(ctx, '#724a2c', x - 5,  y + 3, 3, 1);
  R(ctx, '#3b2414', x + 2,  y + 3, 5, 2); R(ctx, '#724a2c', x + 3,  y + 3, 3, 1);

  // 2. Clip au-dessus de la fissure pour que le bras sorte vraiment du sol
  ctx.save();
  ctx.beginPath();
  ctx.rect((x - 16) * S, (y - 32) * S, 32 * S, 34 * S);
  ctx.clip();

  const lift = Math.round(emerge * 17) + bob;
  const hx = x + sway;
  const wristY = y + 3 - Math.round(lift * .55);
  const palmY = y + 2 - lift;

  // Palette peau spectrale gothique + manchette en lambeaux
  const out = '#141718', sh = '#58695a', sk = '#8fa48f', hi = '#bdd0b8', claw = '#241428';

  // Avant-bras + manchette velours déchirée sortant du trou
  R(ctx, out, hx - 4, wristY, 8, y - wristY + 4);
  R(ctx, '#1e1328', hx - 3, wristY + 2, 6, y - wristY + 2);
  R(ctx, '#681e3a', hx - 3, wristY + 2, 6, 1);
  R(ctx, '#362348', hx - 2, wristY + 3, 2, Math.max(1, y - wristY));

  // Poignet & paume articulée
  R(ctx, out, hx - 5, palmY + 3, 10, 7);
  R(ctx, sh,  hx - 4, palmY + 4, 8, 5);
  R(ctx, sk,  hx - 4, palmY + 4, 6, 4);
  R(ctx, hi,  hx - 3, palmY + 4, 4, 2);
  // Lignes d'articulations / phalanges sur le dos de la main
  R(ctx, sh, hx - 2, palmY + 6, 1, 2);
  R(ctx, sh, hx,     palmY + 6, 1, 2);
  R(ctx, sh, hx + 2, palmY + 6, 1, 2);

  // Pouce mobile sur le côté gauche
  const thumbCurl = RM ? 0 : Math.round(Math.sin(bt * 1.4) * 1.4);
  R(ctx, out, hx - 8, palmY + 4 - thumbCurl, 4, 3);
  R(ctx, sk,  hx - 7, palmY + 5 - thumbCurl, 3, 1);
  R(ctx, claw, hx - 8, palmY + 4 - thumbCurl, 1, 1);

  // 4 doigts qui ondulent et pianotent indépendamment sur la musique
  const fingers = [
    { dx: -4, len: 5, ph: 0.0 },
    { dx: -2, len: 7, ph: 1.1 },
    { dx:  1, len: 6, ph: 2.2 },
    { dx:  3, len: 5, ph: 3.3 }
  ];
  for (const f of fingers){
    const w = RM ? 0 : Math.sin(bt * 1.7 + f.ph);
    const curl = Math.round(w * 2);           // allongement / flexion verticale
    const bend = Math.round(Math.cos(bt * 1.3 + f.ph)); // inclinaison gauche/droite
    const fh = Math.max(3, f.len + curl);
    const fx = hx + f.dx;
    const fy = palmY + 4 - fh;
    // Base du doigt
    R(ctx, out, fx, fy + 2, 2, fh - 1);
    R(ctx, sk,  fx, fy + 2, 1, Math.max(1, fh - 2));
    // Bout recourbé + ongle sombre
    R(ctx, out, fx + bend, fy, 2, 3);
    R(ctx, hi,  fx + bend, fy + 1, 1, 1);
    R(ctx, claw, fx + bend, fy, 1, 1);
  }
  ctx.restore();

  // 3. Petits grains de poussière / bois qui s'envolent autour de la fissure
  if (!RM){
    for (let i = 0; i < 3; i++){
      const p = (G.clk * 1.2 + i * .33) % 1;
      const dx = x - 7 + i * 7 + Math.round(Math.sin(bt + i * 2) * 2);
      const dy = Math.round(y - p * 9);
      R(ctx, `rgba(196,184,224,${((1 - p) * .42).toFixed(2)})`, dx, dy, 1, 1);
    }
  }
}
