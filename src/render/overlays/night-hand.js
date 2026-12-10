// Main gothique qui soulève la latte du « Cœur révélateur » (N1) et bouge en rythme en Mode Nuit
import { coolBeatHz, isNightMode } from '../../engine/jukebox.js';
import { LEVEL, S } from '../../engine/runtime.js';
import { RM } from '../../engine/utils.js';
import { COOL, G } from '../../entities/state.js';
import { R, ctx } from '../canvas.js';

const HAND_POS = {
  1: { x: 90,  y: 153, heartPlank: true }, // Exacte latte du « Cœur révélateur » (x=78..103, y=151..155)
  2: { x: 112, y: 148 },
  3: { x: 292, y: 148 },
  4: { x: 264, y: 186 },
  5: { x: 84,  y: 148 },
  6: { x: 76,  y: 152 }
};

function drawOpenFloorPlank(x, y, heartPlank, bt){
  const pulse = RM ? .5 : (.35 + .45 * Math.pow(Math.abs(Math.sin(bt)), 2));
  if (heartPlank){
    // Cavité exacte de la latte (x=78..103, y=151..155) + lueur cramoisie du Cœur révélateur
    R(ctx, `rgba(145,16,26,${(pulse * .55).toFixed(2)})`, 77, 150, 27, 6);
    R(ctx, '#09050e', 78, 151, 25, 4);
    R(ctx, `rgba(170,22,36,${(pulse * .75).toFixed(2)})`, 80, 153, 21, 2);
    // La latte de bois elle-même, soulevée et basculée en biais vers la gauche
    const jar = RM ? 0 : (Math.sin(bt) > .65 ? -1 : 0);
    for (let i = 0; i < 6; i++){
      const px = 64 + i * 3, py = 148 + Math.floor(i * .6) + jar;
      R(ctx, '#5e3618', px, py + 3, 4, 1);
      R(ctx, '#cf8e52', px, py + 1, 4, 2);
      R(ctx, '#f2c07a', px, py,     4, 1);
    }
    // Bord inférieur de la cavité du parquet
    R(ctx, '#4a2a14', 78, 155, 25, 1);
    return;
  }
  // Autres niveaux : latte fendue au sol
  R(ctx, 'rgba(154,132,216,.18)', x - 11, y - 2, 22, 6);
  R(ctx, '#090610', x - 9, y, 18, 4);
  R(ctx, '#160d20', x - 8, y + 1, 16, 2);
  R(ctx, '#4a2e1a', x - 11, y - 1, 4, 2); R(ctx, '#8d5f3a', x - 10, y - 1, 2, 1);
  R(ctx, '#4a2e1a', x + 7,  y - 1, 4, 2); R(ctx, '#8d5f3a', x + 8,  y - 1, 2, 1);
}

export function drawNightFloorHand(){
  if (!isNightMode()) return;
  const pos = HAND_POS[LEVEL] || HAND_POS[1];
  const x = pos.x, y = pos.y;
  const bt = G.clk * coolBeatHz();
  const emerge = RM ? 1 : Math.min(1, 1 - (COOL.nightFlash || 0) * .85);
  const bob = RM ? 0 : Math.round(Math.sin(bt) * 1.5);
  const sway = RM ? 0 : Math.round(Math.sin(bt * .55) * 2);

  // 1. Latte de bois ouverte / soulevée au sol
  drawOpenFloorPlank(x, y, !!pos.heartPlank, bt);

  // 2. Clip au-dessus de l'ouverture pour que le bras sorte vraiment de sous la latte
  ctx.save();
  ctx.beginPath();
  ctx.rect((x - 16) * S, (y - 32) * S, 32 * S, 34 * S);
  ctx.clip();

  const lift = Math.round(emerge * 16) + bob;
  const hx = x + sway;
  const wristY = y + 2 - Math.round(lift * .55);
  const palmY = y + 1 - lift;
  const out = '#141718', sh = '#58695a', sk = '#8fa48f', hi = '#bdd0b8', claw = '#241428';

  // Avant-bras + manchette velours déchirée sortant de sous la latte
  R(ctx, out, hx - 4, wristY, 8, y - wristY + 4);
  R(ctx, '#1e1328', hx - 3, wristY + 2, 6, y - wristY + 2);
  R(ctx, '#681e3a', hx - 3, wristY + 2, 6, 1);
  R(ctx, '#362348', hx - 2, wristY + 3, 2, Math.max(1, y - wristY));

  // Poignet & paume articulée
  R(ctx, out, hx - 5, palmY + 3, 10, 7);
  R(ctx, sh,  hx - 4, palmY + 4, 8, 5);
  R(ctx, sk,  hx - 4, palmY + 4, 6, 4);
  R(ctx, hi,  hx - 3, palmY + 4, 4, 2);
  R(ctx, sh, hx - 2, palmY + 6, 1, 2);
  R(ctx, sh, hx,     palmY + 6, 1, 2);
  R(ctx, sh, hx + 2, palmY + 6, 1, 2);

  // Pouce mobile
  const thumbCurl = RM ? 0 : Math.round(Math.sin(bt * 1.4) * 1.4);
  R(ctx, out, hx - 8, palmY + 4 - thumbCurl, 4, 3);
  R(ctx, sk,  hx - 7, palmY + 5 - thumbCurl, 3, 1);
  R(ctx, claw, hx - 8, palmY + 4 - thumbCurl, 1, 1);

  // 4 doigts qui ondulent et pianotent indépendamment sur le tempo
  const fingers = [
    { dx: -4, len: 5, ph: 0.0 },
    { dx: -2, len: 7, ph: 1.1 },
    { dx:  1, len: 6, ph: 2.2 },
    { dx:  3, len: 5, ph: 3.3 }
  ];
  for (const f of fingers){
    const w = RM ? 0 : Math.sin(bt * 1.7 + f.ph);
    const curl = Math.round(w * 2);
    const bend = Math.round(Math.cos(bt * 1.3 + f.ph));
    const fh = Math.max(3, f.len + curl);
    const fx = hx + f.dx;
    const fy = palmY + 4 - fh;
    R(ctx, out, fx, fy + 2, 2, fh - 1);
    R(ctx, sk,  fx, fy + 2, 1, Math.max(1, fh - 2));
    R(ctx, out, fx + bend, fy, 2, 3);
    R(ctx, hi,  fx + bend, fy + 1, 1, 1);
    R(ctx, claw, fx + bend, fy, 1, 1);
  }
  ctx.restore();

  // 3. Rebord avant du parquet (pour ancrer la main DANS le plancher) + poussières
  if (pos.heartPlank) R(ctx, '#8b5b34', 78, 155, 25, 1);
  if (!RM){
    for (let i = 0; i < 3; i++){
      const p = (G.clk * 1.2 + i * .33) % 1;
      const dx = x - 7 + i * 7 + Math.round(Math.sin(bt + i * 2) * 2);
      const dy = Math.round(y - p * 9);
      R(ctx, `rgba(196,184,224,${((1 - p) * .42).toFixed(2)})`, dx, dy, 1, 1);
    }
  }
}
