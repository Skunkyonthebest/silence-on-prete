// Panorama HD-2D de la fenêtre du Niveau 2 : ciel 14h→16h30 ou lune Dark Library, nuages, Tour penchée, pluie & reflets
import { K_DAY } from '../../data/level2-config.js';
import { isNightMode } from '../../engine/jukebox.js';
import { S } from '../../engine/runtime.js';
import { RM, clamp, lerp } from '../../engine/utils.js';
import { COOL, G, K } from '../../entities/state.js';
import { getArt } from '../art.js';
import { R, R2, ctx } from '../canvas.js';
import { drawNightWindowBg2 } from '../overlays/night-fx.js';

function mixRgb2(a, b, u){
  return `rgb(${Math.round(lerp(a[0], b[0], u))},${Math.round(lerp(a[1], b[1], u))},${Math.round(lerp(a[2], b[2], u))})`;
}

export function afternoonProgress(){
  return clamp((K.t || 0) / K_DAY, 0, 1); // 0 à 14h00 -> 1 à 16h30
}

function drawTourDeLEurope2(night){
  const far = night ? '#151026' : '#586784';
  const near = night ? '#0d091a' : '#404d66';
  const rim = night ? '#3c2e5a' : '#8da0bc';
  R(ctx, far, 241, 70, 15, 7); R(ctx, far, 270, 71, 9, 6);
  R(ctx, near, 243, 67, 8, 10); R(ctx, near, 272, 68, 7, 9);
  R(ctx, rim, 243, 67, 8, 1); R(ctx, rim, 272, 68, 7, 1);
  const winSpots = night
    ? [[245, 70], [248, 71], [246, 74], [274, 71], [276, 73], [273, 74]]
    : [[245, 71], [249, 73], [274, 73]];
  for (const [wx, wy] of winSpots) R(ctx, night ? '#f6ca68' : '#ffe082', wx, wy, 1, 2);

  const SY = 34, ox = y => 264 + Math.round((77 - y) * .17);
  const cDark = night ? '#2e2a3c' : '#76746c';
  const cMid = night ? '#48425c' : '#a4a094';
  const cLit = night ? '#6a6282' : '#d6d2c4';
  const cRim = night ? '#968cb2' : '#f2eee2';
  for (let y = SY + 5; y < 77; y++){
    const x = ox(y);
    R(ctx, cDark, x - 5, y, 11, 1); R(ctx, cMid, x - 5, y, 8, 1);
    R(ctx, cLit, x - 5, y, 3, 1); R(ctx, cRim, x - 5, y, 1, 1);
    if ((y - SY) % 3 === 1){
      const wCol = night ? '#1b182a' : '#363e52';
      R(ctx, wCol, x - 4, y, 2, 1); R(ctx, wCol, x - 1, y, 3, 1); R(ctx, wCol, x + 3, y, 2, 1);
    }
  }
  const lit = [[0, 46, '#ffe082'], [-3, 58, '#8effa4'], [3, 67, '#ffe082'], [-4, 52, '#ffe082'], [2, 55, '#fff4b8']];
  for (const [dx, y, c] of lit) R(ctx, c, ox(y) + dx, y, 1, 1);
  R(ctx, night ? '#7a7294' : '#f0ece0', ox(SY) - 6, SY, 13, 1);
  R(ctx, night ? '#1b182e' : '#2e384e', ox(SY + 1) - 7, SY + 1, 15, 2);
  R(ctx, night ? '#7a6eb8' : '#6688b4', ox(SY + 1) - 6, SY + 1, 4, 1);
  R(ctx, night ? '#6e6688' : '#e6e2d6', ox(SY + 3) - 7, SY + 3, 15, 1);
  R(ctx, night ? '#48425c' : '#9a968a', ox(SY + 4) - 4, SY + 4, 9, 1);
  const blinkRed = Math.floor(G.clk * 2) % 2 ? '#ff6254' : '#b83228';
  for (let y = SY - 5; y < SY; y++) R(ctx, y === SY - 5 ? blinkRed : '#6c6c68', ox(y), y, 1, 1);
}

export function drawWindow2Exterior(){
  const night = isNightMode(), u = afternoonProgress();
  const hasHD = !!getArt(night ? 'l2Night' : 'l2Day');
  ctx.save();
  ctx.beginPath();
  if (hasHD) ctx.rect(243 * S, 24 * S, 34 * S, 51 * S);
  else ctx.rect(241 * S, 23 * S, 38 * S, 54 * S);
  ctx.clip();

  if (!hasHD){
    if (night){
      drawNightWindowBg2();
    } else {
      const topA = u < .5 ? [72, 92, 126] : [64, 78, 114];
      const topB = u < .5 ? [64, 78, 114] : [86, 102, 146];
      const botA = u < .5 ? [142, 160, 186] : [132, 148, 178];
      const botB = u < .5 ? [132, 148, 178] : [232, 188, 140];
      const k = u < .5 ? u * 2 : (u - .5) * 2;
      const sg = ctx.createLinearGradient(0, 23 * S, 0, 77 * S);
      sg.addColorStop(0, mixRgb2(topA, topB, k));
      sg.addColorStop(.62, mixRgb2([108, 128, 158], [156, 158, 182], u));
      sg.addColorStop(1, mixRgb2(botA, botB, k));
      ctx.fillStyle = sg; ctx.fillRect(241 * S, 23 * S, 38 * S, 54 * S);
      const d1 = RM ? 0 : (G.clk * 1.8) % 52, d2 = RM ? 0 : (G.clk * 3.4) % 48;
      for (let i = 0; i < 2; i++){
        const c1x = Math.round(235 + ((d1 + i * 26) % 52) - 6), c1y = 27 + i * 11;
        R(ctx, 'rgba(216,228,244,.32)', c1x, c1y, 14, 3);
        R(ctx, 'rgba(242,246,252,.38)', c1x + 2, c1y - 1, 9, 1);
        const c2x = Math.round(235 + ((d2 + i * 24) % 48) - 5), c2y = 41 + i * 9;
        R(ctx, 'rgba(182,198,224,.28)', c2x, c2y, 11, 2);
      }
    }
    drawTourDeLEurope2(night);
  }

  // Percée lumineuse dorée vers 16h30 (l'heure du conte)
  if (!night && u > .45){
    const sunA = clamp((u - .45) / .55, 0, 1);
    const sg2 = ctx.createRadialGradient(254 * S, 62 * S, 1 * S, 254 * S, 62 * S, 22 * S);
    sg2.addColorStop(0, `rgba(255,232,164,${(sunA * .42).toFixed(2)})`);
    sg2.addColorStop(.55, `rgba(255,198,124,${(sunA * .18).toFixed(2)})`);
    sg2.addColorStop(1, 'rgba(255,198,124,0)');
    ctx.fillStyle = sg2; ctx.fillRect(241 * S, 34 * S, 38 * S, 41 * S);
  }

  // Pluie fine 2× HD multicouche
  for (let i = 0; i < 12; i++){
    const sp = 68 + (i % 3) * 14, yy = (G.clk * sp + i * 17) % 60;
    const rx = 243 + (i * 11) % 34 - Math.floor(yy / 20), ry = 22 + yy;
    R2(ctx, night ? 'rgba(156,174,236,.24)' : 'rgba(180,208,240,.28)', rx, ry, 0.5, 2);
  }
  for (let i = 0; i < 18; i++){
    const sp = 104 + (i % 5) * 16, yy = (G.clk * sp + i * 21) % 62;
    const rx = 244 + (i * 13) % 34 - Math.floor(yy / 18), ry = 21 + yy;
    R2(ctx, night ? 'rgba(222,232,255,.58)' : 'rgba(236,246,255,.64)', rx, ry, 0.5, 2.5);
  }
  if (!RM){
    for (let i = 0; i < 5; i++){
      const dy = (G.clk * (4.2 + i * 1.4) + i * 15) % 50;
      R2(ctx, 'rgba(232,246,255,.45)', 246 + i * 7, 25 + dy, 0.5, 1.5);
    }
  }

  if (!hasHD){
    R(ctx, night ? '#20182a' : 'rgba(30,40,60,.28)', 261, 23, 1, 54);
    R(ctx, night ? '#20182a' : 'rgba(30,40,60,.28)', 241, 50, 38, 1);
    R(ctx, night ? '#3a3048' : '#fffef8', 259, 23, 1, 54);
    R(ctx, night ? '#261e32' : '#dcd4c4', 260, 23, 1, 54);
    R(ctx, night ? '#3a3048' : '#fffef8', 241, 48, 38, 1);
    R(ctx, night ? '#261e32' : '#dcd4c4', 241, 49, 38, 1);
  }

  const boltBoost = (COOL.bolt && COOL.bolt.t > .2) ? .20 : 0;
  const sheen = (night ? .07 : .09) + boltBoost;
  ctx.fillStyle = `rgba(232,244,255,${sheen.toFixed(3)})`;
  ctx.beginPath();
  ctx.moveTo(244 * S, 24 * S); ctx.lineTo(251 * S, 24 * S);
  ctx.lineTo(243 * S, 47 * S); ctx.lineTo(243 * S, 42 * S);
  ctx.closePath(); ctx.fill();
  ctx.restore();
}
