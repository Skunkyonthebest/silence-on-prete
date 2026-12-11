// Éclairage HD-2D du Niveau 2 : projection fenêtre sur tapis, reflets mare, plante vivante, bougies & atmosphère volumétrique
import { H, W } from '../../data/level1-config.js';
import { K_FREEZE, K_LIB } from '../../data/level2-config.js';
import { isNightMode } from '../../engine/jukebox.js';
import { S } from '../../engine/runtime.js';
import { RM, clamp, lerp } from '../../engine/utils.js';
import { COOL, G, K } from '../../entities/state.js';
import { R, ctx } from '../canvas.js';
import { afternoonProgress } from './hd2d-window.js';

function boltPower2(){
  if (COOL.bolt && COOL.bolt.t > .15) return COOL.bolt.t / Math.max(.1, COOL.bolt.dur);
  return 0;
}

// 1. Passe SOL HD-2D (dessinée SOUS les enfants et la bibliothécaire)
export function drawFloorLight2HD2D(){
  const night = isNightMode(), u = afternoonProgress(), lp = boltPower2();
  const shift = night ? -18 : lerp(-28, -10, u);
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';

  // A. Projection des 4 carreaux de la fenêtre sur le tapis circuit & la zone lecture
  const col = night
    ? `rgba(142,164,238,${(.13 + lp * .22).toFixed(3)})`
    : u > .55
      ? `rgba(255,228,166,${(.09 + (u - .55) * .12).toFixed(3)})`
      : `rgba(182,218,248,${(.09 + lp * .14).toFixed(3)})`;
  ctx.fillStyle = col;
  const panes = [
    [0, 15, 114, 130], [18, 33, 114, 130],
    [-8, 7, 133, 152], [10, 25, 133, 152]
  ];
  for (const [dx1, dx2, y1, y2] of panes){
    const s1 = (y1 - 114) / 40, s2 = (y2 - 114) / 40;
    const bx1 = 236 + shift * s1, bx2 = 236 + shift * s2;
    ctx.beginPath();
    ctx.moveTo((bx1 + dx1) * S, y1 * S);
    ctx.lineTo((bx1 + dx2) * S, y1 * S);
    ctx.lineTo((bx2 + dx2 - 6) * S, y2 * S);
    ctx.lineTo((bx2 + dx1 - 6) * S, y2 * S);
    ctx.closePath();
    ctx.fill();
  }

  // B. Reflets spéculaires animés sur la mini-mare du tapis circuit (x=130..143, y=124..127)
  if (!RM){
    const sh = Math.round(Math.sin(G.clk * 2.2) * 2);
    R(ctx, night ? 'rgba(188,204,255,.32)' : 'rgba(235,250,255,.38)', 133 + sh, 124, 3, 1);
    R(ctx, night ? 'rgba(160,180,248,.22)' : 'rgba(210,240,255,.26)', 137 - sh, 126, 2, 1);
  }

  // C. Lueur humide de couloir sous le seuil de la porte « ARKHAM » (s'accentue à l'entrée d'un enfant)
  const entering = K.kids.some(k => k.x < 32 && k.state === 'run') ? 1 : 0;
  const doorA = (.06 + entering * .08 + lp * .10).toFixed(3);
  const dg = ctx.createLinearGradient(12 * S, 110 * S, 12 * S, 126 * S);
  dg.addColorStop(0, night ? `rgba(154,136,220,${doorA})` : `rgba(255,222,158,${doorA})`);
  dg.addColorStop(1, 'rgba(255,222,158,0)');
  ctx.fillStyle = dg;
  ctx.fillRect(0, 110 * S, 28 * S, 16 * S);
  ctx.restore();
}

// 2. Props vivants : plante verte animée près de la porte + bougies gothiques en Dark Library
export function drawLivingProps2(){
  const night = isNightMode(), t = G.clk;
  // Plante verte d'espace jeunesse entre la porte (x=22) et la maison Usher (x=37)
  const px = 29, py = 105;
  const nearDoor = K.kids.some(k => k.x < 46 && k.state === 'run') ? 1 : 0;
  const sw = RM ? 0 : Math.round(Math.sin(t * 2.2) * .45 + nearDoor * Math.sin(t * 10) * 1.2);
  R(ctx, 'rgba(18,10,8,.34)', px - 4, py + 5, 9, 2);
  R(ctx, '#2c140a', px - 3, py, 7, 5);
  R(ctx, '#a6502c', px - 2, py + 1, 5, 3);
  R(ctx, '#d47448', px - 2, py + 1, 2, 2);
  R(ctx, '#c06038', px - 3, py, 7, 1);
  const fD = night ? '#18382a' : '#205c34';
  const fM = night ? '#2a6246' : '#368c4a';
  const fL = night ? '#52966c' : '#6cc670';
  const fH = night ? '#82c89c' : '#aaec8e';
  R(ctx, fD, px, py - 7, 1, 7);
  R(ctx, fD, px - 5 + sw, py - 4, 5, 2); R(ctx, fM, px - 4 + sw, py - 4, 3, 1);
  R(ctx, fD, px + 1 + sw, py - 5, 5, 2); R(ctx, fM, px + 1 + sw, py - 5, 4, 1);
  R(ctx, fD, px - 3 + sw, py - 9, 4, 3); R(ctx, fM, px - 2 + sw, py - 9, 3, 2); R(ctx, fL, px - 1 + sw, py - 9, 1, 1);
  R(ctx, fD, px + sw, py - 10, 3, 3); R(ctx, fM, px + sw, py - 10, 2, 2); R(ctx, fH, px + 1 + sw, py - 10, 1, 1);

  // Bougies gothiques vacillantes allumées en Dark Library (tablette Usher x=39, rebord fenêtre x=245)
  if (!night) return;
  const candles = [[39, 94], [245, 76]];
  for (const [cx, cy] of candles){
    R(ctx, '#f0c864', cx - 1, cy + 4, 4, 1);
    R(ctx, '#fff6dc', cx, cy, 2, 4); R(ctx, '#d4c094', cx + 1, cy + 1, 1, 3);
  }
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < candles.length; i++){
    const [cx, cy] = candles[i];
    const fl = RM ? 0 : Math.sin(t * 14 + i * 2.5) * .5 + Math.sin(t * 22 + i) * .3;
    const fx = cx + (fl > .35 ? 1 : 0);
    R(ctx, '#ff7828', fx, cy - 2, 2, 2);
    R(ctx, '#ffe268', fx, cy - 1, 2, 1);
    R(ctx, '#ffffff', fx, cy - 1, 1, 1);
    const rad = (16 + fl * 3) * S;
    const cg = ctx.createRadialGradient((cx + 1) * S, (cy - 1) * S, 1 * S, (cx + 1) * S, (cy - 1) * S, rad);
    cg.addColorStop(0, `rgba(255,214,118,${(.36 + fl * .06).toFixed(3)})`);
    cg.addColorStop(.45, `rgba(232,102,52,${(.16 + fl * .03).toFixed(3)})`);
    cg.addColorStop(1, 'rgba(180,40,48,0)');
    ctx.fillStyle = cg;
    ctx.fillRect((cx - 17) * S, (cy - 18) * S, 36 * S, 36 * S);
  }
  ctx.restore();
}

// 3. Passe VOLUMÉTRIQUE HD-2D (dessinée PAR-DESSUS les personnages)
export function drawAtmosphere2HD2D(){
  const t = G.clk, night = isNightMode(), u = afternoonProgress(), lp = boltPower2();
  ctx.save();
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';

  // A. Faisceau volumétrique oblique de la fenêtre (pluie fraîche -> éclaircie dorée 16h30, ou clair de lune)
  const wg = ctx.createLinearGradient(258 * S, 32 * S, 206 * S, 158 * S);
  if (night){
    wg.addColorStop(0, `rgba(154,176,246,${(.14 + lp * .28).toFixed(3)})`);
    wg.addColorStop(.55, `rgba(136,154,232,${(.06 + lp * .15).toFixed(3)})`);
    wg.addColorStop(1, 'rgba(120,140,220,0)');
  } else if (u > .55){
    const w = (u - .55) / .45;
    wg.addColorStop(0, `rgba(255,232,174,${(.11 + w * .08).toFixed(3)})`);
    wg.addColorStop(.55, `rgba(244,224,186,${(.06 + w * .04).toFixed(3)})`);
    wg.addColorStop(1, 'rgba(255,226,174,0)');
  } else {
    wg.addColorStop(0, `rgba(184,218,248,${(.12 + lp * .18).toFixed(3)})`);
    wg.addColorStop(.55, `rgba(196,226,252,${(.06 + lp * .10).toFixed(3)})`);
    wg.addColorStop(1, 'rgba(196,226,252,0)');
  }
  ctx.fillStyle = wg;
  ctx.beginPath();
  ctx.moveTo(241 * S, 28 * S); ctx.lineTo(279 * S, 28 * S);
  ctx.lineTo(256 * S, 158 * S); ctx.lineTo(186 * S, 158 * S);
  ctx.closePath(); ctx.fill();

  // B. Halos additifs des 2 lanternes suspendues (affaiblis & vacillants en Dark Library)
  for (let i = 0; i < 2; i++){
    const lx = [60, 303][i];
    const flick = night
      ? (.05 + (.03 * Math.sin(t * 9.5 + i * 3.1)) * (Math.sin(t * 2.1 + i) > -.35 ? 1 : .2))
      : (.15 + .035 * Math.sin(t * 2.5 + i * 2.3));
    const p = RM ? (night ? .05 : .15) : Math.max(.02, flick);
    const lg = ctx.createRadialGradient(lx * S, 11 * S, 2 * S, lx * S, 16 * S, 30 * S);
    lg.addColorStop(0, `rgba(255,246,192,${(p + (night ? .03 : .09)).toFixed(3)})`);
    lg.addColorStop(.48, `rgba(255,222,138,${(p * .48).toFixed(3)})`);
    lg.addColorStop(1, 'rgba(255,216,120,0)');
    ctx.fillStyle = lg;
    ctx.fillRect((lx - 30) * S, 0, 60 * S, 48 * S);
  }

  // C. Bloom additif de la citrouille (x=226, y=75) pour qu'elle illumine les bacs alentour
  const flP = .58 + .42 * Math.sin(t * 9.5 + Math.sin(t * 4.3));
  const pg = ctx.createRadialGradient(226 * S, 75 * S, 1 * S, 226 * S, 75 * S, (night ? 24 : 18) * S);
  pg.addColorStop(0, `rgba(255,196,78,${(flP * (night ? .30 : .16)).toFixed(3)})`);
  pg.addColorStop(.55, `rgba(255,134,38,${(flP * (night ? .12 : .06)).toFixed(3)})`);
  pg.addColorStop(1, 'rgba(255,134,38,0)');
  ctx.fillStyle = pg;
  ctx.fillRect(202 * S, 51 * S, 48 * S, 48 * S);

  // D. Reflets directionnels d'éclair sur les arêtes du mobilier en Dark Library
  if (lp > .22){
    const ra = (lp * .40).toFixed(3);
    R(ctx, `rgba(220,234,255,${ra})`, 236, 78, 48, 1);
    R(ctx, `rgba(220,234,255,${(lp * .30).toFixed(3)})`, 158, 90, 74, 1);
    R(ctx, `rgba(220,234,255,${(lp * .26).toFixed(3)})`, 296, 132, 20, 1);
  }
  ctx.restore();

  // E. Onde acoustique HD-2D « Chuuut ! » (double anneau lumineux + halo autour de la bibliothécaire)
  if (K.freeze > 0){
    const uF = 1 - clamp(K.freeze / K_FREEZE, 0, 1);
    for (let ring = 0; ring < 2; ring++){
      const d = ((uF * 260) + ring * 115) % 240;
      const rad = (14 + d) * S;
      const al = Math.max(0, (ring === 0 ? .42 : .24) * (1 - d / 240));
      ctx.strokeStyle = `rgba(255,234,132,${al.toFixed(2)})`;
      ctx.lineWidth = Math.max(1.5, S * (ring === 0 ? 1.1 : .65));
      ctx.beginPath(); ctx.arc((K_LIB.x - 4) * S, (K_LIB.y - 14) * S, rad, 0, Math.PI * 2); ctx.stroke();
    }
  }

  // F. Léger vignettage chaleureux en mode Jour (Dark Library possède déjà son vignettage)
  if (!night){
    const vg = ctx.createRadialGradient((W * .5) * S, 78 * S, 100 * S, (W * .5) * S, 78 * S, 195 * S);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(1, 'rgba(22,12,8,.20)');
    ctx.fillStyle = vg; ctx.fillRect(0, 0, W * S, H * S);
  }

  // G. 16 poussières HD-2D en sous-pixels dérivant dans le faisceau de fenêtre & sous les lanternes
  if (!RM){
    for (let i = 0; i < 16; i++){
      const ph = (t * (.055 + (i % 3) * .018) + i * .073) % 1;
      const inWin = i < 10;
      const dx = inWin
        ? 250 - ph * 46 + Math.sin(t * 1.2 + i * 2.1) * 7
        : [60, 303, 121, 226, 60, 303][i - 10] + Math.sin(t * 1.1 + i * 2.3) * 10;
      const dy = inWin ? 34 + ph * 118 : (i >= 12 && i <= 13 ? 72 : 14) + ph * 34;
      const al = (.18 + .26 * Math.sin(t * 2.4 + i * 1.8));
      const r = (i % 3 === 0 ? 1.15 : .82) * Math.max(1, S * .32);
      ctx.fillStyle = night
        ? (inWin ? `rgba(204,198,255,${al.toFixed(2)})` : `rgba(255,216,138,${al.toFixed(2)})`)
        : (inWin ? `rgba(226,242,255,${al.toFixed(2)})` : `rgba(255,244,190,${al.toFixed(2)})`);
      ctx.beginPath(); ctx.arc(dx * S, dy * S, r, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.restore();
}
