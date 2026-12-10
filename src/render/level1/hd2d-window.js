// Panorama HD-2D derrière la verrière cintrée (ciel matinal évolutif, nuages, toits de Mulhouse, reflets vitrés)
import { isNightMode } from '../../engine/jukebox.js';
import { S } from '../../engine/runtime.js';
import { RM, clamp, lerp } from '../../engine/utils.js';
import { gameMin } from '../../entities/level1-effects.js';
import { COOL, G } from '../../entities/state.js';
import { R, ctx } from '../canvas.js';
import { drawNightWindowBg } from '../overlays/night-fx.js';

function mixRgb(a, b, u){
  return `rgb(${Math.round(lerp(a[0], b[0], u))},${Math.round(lerp(a[1], b[1], u))},${Math.round(lerp(a[2], b[2], u))})`;
}

export function morningProgress(){
  return clamp((gameMin() - 540) / 210, 0, 1); // 0 à 9h00 -> 1 à 12h30
}

export function drawWindowExterior(){
  const night = isNightMode();
  if (night){
    drawNightWindowBg();
  } else {
    // 1. Ciel du matin évolutif (aube dorée 9h -> azur frais 10h45 -> zénith lumineux 12h30)
    const u = morningProgress();
    const topA = u < .5 ? [66, 98, 152] : [58, 118, 186];
    const topB = u < .5 ? [58, 118, 186] : [86, 152, 212];
    const botA = u < .5 ? [242, 188, 134] : [182, 222, 246];
    const botB = u < .5 ? [182, 222, 246] : [224, 240, 250];
    const k = u < .5 ? u * 2 : (u - .5) * 2;
    ctx.save();
    const sg = ctx.createLinearGradient(0, 24 * S, 0, 94 * S);
    sg.addColorStop(0, mixRgb(topA, topB, k));
    sg.addColorStop(.68, mixRgb([126, 168, 212], [164, 210, 240], u));
    sg.addColorStop(1, mixRgb(botA, botB, k));
    ctx.fillStyle = sg;
    ctx.fillRect(156 * S, 24 * S, 42 * S, 72 * S);
    // Doux halo solaire qui monte à gauche -> haut-centre au fil de la matinée
    const sx = lerp(161, 186, u), sy = lerp(58, 30, u);
    const sun = ctx.createRadialGradient(sx * S, sy * S, 1 * S, sx * S, sy * S, 24 * S);
    sun.addColorStop(0, `rgba(255,248,214,${lerp(.52, .38, u).toFixed(2)})`);
    sun.addColorStop(.45, `rgba(255,226,162,${lerp(.24, .14, u).toFixed(2)})`);
    sun.addColorStop(1, 'rgba(255,226,162,0)');
    ctx.fillStyle = sun;
    ctx.fillRect(156 * S, 24 * S, 42 * S, 70 * S);
    ctx.restore();

    // 2. Nuages multicouches dérivant en parallaxe
    const d1 = RM ? 0 : (G.clk * 1.4) % 58;
    const d2 = RM ? 0 : (G.clk * 2.8) % 54;
    for (let i = 0; i < 2; i++){
      const c1x = Math.round(150 + ((d1 + i * 29) % 58) - 8), c1y = 33 + i * 13;
      R(ctx, 'rgba(255,250,240,.58)', c1x, c1y, 12, 2);
      R(ctx, 'rgba(255,252,246,.72)', c1x + 2, c1y - 1, 8, 1);
      R(ctx, 'rgba(210,224,242,.38)', c1x + 1, c1y + 2, 10, 1);
      const c2x = Math.round(150 + ((d2 + i * 27) % 54) - 6), c2y = 48 + i * 11;
      R(ctx, 'rgba(248,244,238,.42)', c2x, c2y, 9, 2);
      R(ctx, 'rgba(255,255,255,.55)', c2x + 2, c2y - 1, 5, 1);
    }
  }

  // 3. Silhouettes de toits & clocher de Mulhouse au pied de la Tour de l'Europe (2 plans)
  const far = night ? '#140f24' : '#6c7c98';
  const near = night ? '#0c0818' : '#4a566e';
  const rim = night ? '#3c2c56' : '#96a8c4';
  // Plan lointain (toits + petite flèche à gauche)
  R(ctx, far, 156, 82, 40, 12);
  R(ctx, far, 158, 78, 8, 4); R(ctx, far, 160, 75, 4, 3); R(ctx, far, 161, 71, 2, 4);
  R(ctx, far, 182, 79, 12, 4); R(ctx, far, 185, 76, 6, 3);
  R(ctx, rim, 158, 78, 8, 1); R(ctx, rim, 185, 76, 6, 1);
  // Plan proche (façades découpées devant la base de la verrière)
  R(ctx, near, 156, 87, 13, 8); R(ctx, near, 157, 85, 10, 2);
  R(ctx, near, 180, 86, 16, 9); R(ctx, near, 182, 84, 11, 2);
  R(ctx, rim, 157, 85, 10, 1); R(ctx, rim, 182, 84, 11, 1);
  // Petites fenêtres de ville allumées en Dark Library
  if (night){
    for (const [wx, wy] of [[159, 88], [163, 88], [161, 91], [184, 87], [188, 87], [191, 90], [185, 91]]){
      R(ctx, (wx + wy) % 2 ? '#f4c868' : '#d69848', wx, wy, 1, 1);
    }
  }
}

export function drawWindowGlassSheen(){
  const boltBoost = (COOL.bolt && COOL.bolt.t > .25) || G.flash > .18 ? .18 : 0;
  ctx.save();
  // Reflets diagonaux doux sur la vitre de la verrière cintrée
  const sheen = isNightMode() ? .08 + boltBoost : .11 + boltBoost;
  ctx.fillStyle = `rgba(232,244,255,${sheen.toFixed(3)})`;
  ctx.beginPath();
  ctx.moveTo(160 * S, 30 * S); ctx.lineTo(167 * S, 30 * S);
  ctx.lineTo(158 * S, 60 * S); ctx.lineTo(156 * S, 60 * S);
  ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(180 * S, 64 * S); ctx.lineTo(188 * S, 64 * S);
  ctx.lineTo(175 * S, 94 * S); ctx.lineTo(168 * S, 94 * S);
  ctx.closePath(); ctx.fill();
  ctx.restore();
}
