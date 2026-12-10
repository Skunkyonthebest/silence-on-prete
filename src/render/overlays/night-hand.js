// Main gothique discrète qui entrouvre la latte du « Cœur révélateur » (N1) en Mode Nuit
import { coolBeatHz, isNightMode } from '../../engine/jukebox.js';
import { LEVEL, S } from '../../engine/runtime.js';
import { RM } from '../../engine/utils.js';
import { G } from '../../entities/state.js';
import { R, ctx } from '../canvas.js';

const HAND_POS = {
  1: { x: 90,  y: 153, heartPlank: true }, // Exacte latte du « Cœur révélateur » (x=78..103, y=151..155)
  2: { x: 112, y: 148 },
  3: { x: 292, y: 148 },
  4: { x: 264, y: 186 },
  5: { x: 84,  y: 148 },
  6: { x: 76,  y: 152 }
};

function peekAmount(){
  if (RM) return .75;
  // Cycle discret de 8,5 s : la main se glisse doucement hors de la latte, pianote, puis se rétracte
  const t = (G.clk + 1.2) % 8.5;
  if (t < 1.1) return t / 1.1;
  if (t < 4.6) return 1;
  if (t < 5.7) return 1 - (t - 4.6) / 1.1;
  return 0;
}

function drawDiscreetPlank(x, y, heartPlank, peek, bt){
  const lift = Math.round(peek * 2);
  if (heartPlank){
    // Fine fente sombre sous la latte + très douce lueur cramoisie du Cœur révélateur
    const glow = .18 + peek * .28 + (RM ? 0 : .08 * Math.sin(bt));
    R(ctx, '#0c0612', 78, 152, 25, 3);
    R(ctx, `rgba(140,18,30,${glow.toFixed(2)})`, 81, 153, 19, 2);
    // La latte reste en place et se soulève à peine (1 à 2 px) côté main
    R(ctx, '#cf8e52', 78, 151 - lift, 25, 3);
    R(ctx, '#e8b674', 78, 151 - lift, 25, 1);
    R(ctx, '#6e4220', 78, 154 - lift, 25, 1);
    return;
  }
  R(ctx, 'rgba(12,6,18,.78)', x - 7, y, 14, 2);
  if (peek > .05) R(ctx, '#5c3c24', x - 8, y - 1, 16, 1);
}

export function drawNightFloorHand(){
  if (!isNightMode()) return;
  const pos = HAND_POS[LEVEL] || HAND_POS[1];
  const x = pos.x, y = pos.y;
  const bt = G.clk * coolBeatHz();
  const peek = peekAmount();

  drawDiscreetPlank(x, y, !!pos.heartPlank, peek, bt);
  if (peek <= .02) return;

  // Clip exactement au rebord de la latte pour un surgissement discret et propre
  ctx.save();
  ctx.beginPath();
  ctx.rect((x - 10) * S, (y - 16) * S, 20 * S, 18 * S);
  ctx.clip();
  ctx.globalAlpha = .82 * Math.min(1, peek * 1.4);

  const rise = Math.round(peek * 8) + (RM ? 0 : Math.round(Math.sin(bt * .7) * .6));
  const sway = RM ? 0 : Math.round(Math.sin(bt * .45));
  const hx = x + sway;
  const palmY = y + 2 - rise;

  // Palette nocturne sobre (gris-os lavande), bien fondue dans l'ambiance gothique
  const out = '#181420', sh = '#585468', sk = '#848096', hi = '#aba8bc';

  // Petit poignet + paume discrète (6 px de large)
  R(ctx, out, hx - 3, palmY + 2, 7, 6);
  R(ctx, sh,  hx - 2, palmY + 3, 5, 4);
  R(ctx, sk,  hx - 2, palmY + 3, 4, 3);
  R(ctx, hi,  hx - 1, palmY + 3, 2, 1);

  // Petit pouce discret à gauche
  const tc = RM ? 0 : Math.round(Math.sin(bt * 1.1));
  R(ctx, out, hx - 5, palmY + 3 - tc, 2, 2);
  R(ctx, sk,  hx - 4, palmY + 3 - tc, 1, 1);

  // 4 doigts fins qui pianotent doucement au bord de la latte
  const fingers = [
    { dx: -3, len: 3, ph: 0.0 },
    { dx: -1, len: 4, ph: 1.2 },
    { dx:  1, len: 4, ph: 2.3 },
    { dx:  3, len: 3, ph: 3.4 }
  ];
  for (const f of fingers){
    const curl = RM ? 0 : Math.round(Math.sin(bt * 1.3 + f.ph));
    const fh = Math.max(2, f.len + curl);
    const fx = hx + f.dx, fy = palmY + 3 - fh;
    R(ctx, out, fx, fy, 1, fh);
    R(ctx, sk,  fx, fy + 1, 1, Math.max(1, fh - 1));
    R(ctx, hi,  fx, fy, 1, 1);
  }
  ctx.restore();
}
