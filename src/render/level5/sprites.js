import { AGENT, P } from '../../data/palette.js';
import { drawAuraPixels, getAuraInfo } from '../../engine/aura.js';
import { S } from '../../engine/runtime.js';
import { RM } from '../../engine/utils.js';
import { D5, G } from '../../entities/state.js';
import { R, T, ctx } from '../canvas.js';
import { d5Glow } from './bg-crypt.js';

export function drawBook5(b){
  const x = b.x, y = 141;
  // Cartouche gravé doré liant l'ouvrage sur l'autel à son cartel HTML en dessous
  R(ctx, P.ink, x - 14, 151, 28, 8);
  R(ctx, b.alive ? (b.gold ? '#52380e' : '#211d2a') : '#182117', x - 13, 152, 26, 6);
  R(ctx, b.alive ? (b.gold ? '#ffe078' : '#a88444') : '#4e6644', x - 13, 152, 26, 1);
  T(ctx, b.code, x, 155.3, 4.3, !b.alive ? '#8aa376' : b.gold ? '#ffec94' : '#fff4d8', 'center', null, '700');

  if (!b.alive){
    // Ouvrage contaminé envahi de mycélium + fumerolles vertes
    R(ctx, 'rgba(0,0,0,.48)', x - 12, y + 8, 24, 2);
    R(ctx, P.ink, x - 11, y - 1, 22, 10);
    R(ctx, '#3b3732', x - 10, y, 20, 8);
    R(ctx, '#5c8a3c', x - 9, y + 1, 6, 3);
    R(ctx, '#80b854', x + 2, y + 3, 7, 3);
    R(ctx, '#a6db6c', x - 7, y + 2, 2, 1);
    R(ctx, '#c9962c', x - 10, y + 4, 20, 2);
    R(ctx, '#1b1a18', x - 6, y + 4, 3, 2); R(ctx, '#1b1a18', x + 3, y + 4, 3, 2);
    if (!RM){
      const wisp = (G.clk * .9 + x) % 1;
      R(ctx, `rgba(140,225,95,${((1 - wisp) * .45).toFixed(2)})`, x + Math.sin(wisp * 6) * 4, y - 2 - wisp * 8, 2, 1);
    }
    return;
  }

  // Halo doré radial doux sous « Mulhouse en or » + étoiles montantes
  if (b.gold){
    const pulse = RM ? .85 : .78 + Math.sin(G.clk * 3.2) * .22;
    d5Glow(x, y + 3, 22, `rgba(255,220,104,${(.24 * pulse).toFixed(3)})`, `rgba(255,186,62,${(.08 * pulse).toFixed(3)})`);
    if (!RM){
      for (let i = 0; i < 2; i++){
        const ph = (G.clk * .65 + i * .5) % 1;
        R(ctx, `rgba(255,244,180,${(Math.sin(ph * Math.PI) * .7).toFixed(2)})`, x - 8 + i * 16 + Math.sin(ph * 5) * 2, y - 2 - ph * 10, 1, 1);
      }
    }
  }
  R(ctx, 'rgba(8,5,10,.58)', x - 12, y + 8, 24, 2);
  // Reliure 16-bit enluminée avec tranche parchemin, nerfs et fermoirs
  R(ctx, P.ink, x - 12, y - 2, 24, 11);
  R(ctx, b.col, x - 11, y - 1, 22, 9);
  R(ctx, 'rgba(0,0,0,.26)', x - 11, y + 6, 22, 2);
  R(ctx, 'rgba(255,255,255,.22)', x - 10, y - 1, 20, 1);
  R(ctx, '#faf0d8', x - 9, y, 18, 2);
  R(ctx, '#d9c89e', x - 9, y + 1, 18, 1);
  R(ctx, b.trim, x - 11, y - 1, 3, 2); R(ctx, b.trim, x + 8, y - 1, 3, 2);
  R(ctx, b.trim, x - 11, y + 6, 3, 2); R(ctx, b.trim, x + 8, y + 6, 3, 2);
  R(ctx, P.ink, x - 3, y + 2, 6, 5);
  R(ctx, b.trim, x - 2, y + 3, 4, 3);
  if (b.gold){
    R(ctx, '#fff5ba', x - 10, y + 1, 2, 5);
    R(ctx, '#fff5ba', x + 8, y + 1, 2, 5);
    R(ctx, '#e02c2c', x - 1, y + 4, 2, 1);
    const gl = Math.floor(G.clk * 4) % 5;
    if (gl === 0) R(ctx, '#fffdf5', x + 5, y + 2, 2, 1);
    else if (gl === 2) R(ctx, '#fffdf5', x - 6, y + 4, 1, 1);
  }
}
export function drawCosmoLibrarian(x, y){
  const X = Math.round(x), Y = Math.round(y), r = D5.recoil > 0 ? 1 : 0;
  if (D5.invT > 0 && Math.floor(G.clk * 14) % 2 === 0) return;
  const L = AGENT, skin = L.skin, skinS = '#c08a64', hair = L.hair, hairH = '#46425a', ink = '#1c1418', gc = L.glassesC;

  // Faisceau volumétrique double couche de lampe frontale illuminant la crypte
  ctx.save();
  const beamG = ctx.createLinearGradient(X * S, (Y - 28) * S, X * S, (Y - 108) * S);
  beamG.addColorStop(0, 'rgba(216,246,255,.19)');
  beamG.addColorStop(.55, 'rgba(180,232,255,.07)');
  beamG.addColorStop(1, 'rgba(180,232,255,0)');
  ctx.fillStyle = beamG;
  ctx.beginPath();
  ctx.moveTo((X - 3) * S, (Y - 28) * S);
  ctx.lineTo((X + 3) * S, (Y - 28) * S);
  ctx.lineTo((X + 30) * S, (Y - 108) * S);
  ctx.lineTo((X - 30) * S, (Y - 108) * S);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  drawAuraPixels(X, Y - 6, getAuraInfo().level, true);
  R(ctx, 'rgba(4,5,9,.65)', X - 7, Y + 2, 14, 2);

  // Sac dorsal HEPA / oxygène détaillé derrière les épaules
  R(ctx, P.ink, X - 10, Y - 11, 20, 11);
  R(ctx, D5.doubleT > 0 ? '#24c0a2' : '#2c5c52', X - 9, Y - 10, 4, 9);
  R(ctx, D5.doubleT > 0 ? '#24c0a2' : '#2c5c52', X + 5, Y - 10, 4, 9);
  R(ctx, D5.doubleT > 0 ? '#8cffe2' : '#4fa08e', X - 8, Y - 9, 1, 7);
  R(ctx, D5.doubleT > 0 ? '#8cffe2' : '#4fa08e', X + 6, Y - 9, 1, 7);
  R(ctx, '#ffd36a', X - 8, Y - 3, 2, 1); R(ctx, '#ffd36a', X + 6, Y - 3, 2, 1);

  // Combinaison stérile avec touches aubergine, pendentif & badge de bibliothécaire
  R(ctx, P.ink, X - 6, Y - 12, 12, 15);
  R(ctx, '#ebf2f5', X - 5, Y - 11, 10, 11);
  R(ctx, '#ffffff', X - 4, Y - 11, 3, 7);
  R(ctx, '#b8c8d2', X + 2, Y - 10, 3, 9);
  R(ctx, L.shirt, X - 5, Y - 11, 3, 2); R(ctx, L.shirt, X + 2, Y - 11, 3, 2);
  R(ctx, L.shirt, X - 5, Y - 4, 10, 2);
  R(ctx, '#6e4c80', X - 5, Y - 3, 10, 1);
  R(ctx, '#eab84e', X - 1, Y - 4, 2, 2);
  R(ctx, '#cfd0dc', X, Y - 10, 1, 1); R(ctx, '#b082e4', X, Y - 9, 1, 1);
  R(ctx, '#fffaf0', X - 4, Y - 9, 3, 3); R(ctx, P.red, X - 4, Y - 9, 3, 1);
  R(ctx, '#dce6ea', X - 8, Y - 10, 3, 5); R(ctx, '#6e4c80', X - 8, Y - 6, 3, 1);
  R(ctx, '#bac9d1', X + 5, Y - 10, 3, 5); R(ctx, '#6e4c80', X + 5, Y - 6, 3, 1);
  R(ctx, '#2a1d33', X - 5, Y, 4, 3); R(ctx, '#2a1d33', X + 1, Y, 4, 3);
  R(ctx, '#584268', X - 4, Y, 2, 1); R(ctx, '#584268', X + 2, Y, 2, 1);

  // Anneau d'étanchéité métallique au cou
  R(ctx, P.ink, X - 7, Y - 13, 14, 3);
  R(ctx, '#536875', X - 6, Y - 12, 12, 2);
  R(ctx, '#92b2c4', X - 5, Y - 12, 10, 1);
  R(ctx, '#eab84e', X - 4, Y - 12, 2, 1); R(ctx, '#eab84e', X + 2, Y - 12, 2, 1);

  // Bulle de casque transparente (fond)
  R(ctx, P.ink, X - 6, Y - 28, 12, 1);
  R(ctx, P.ink, X - 8, Y - 27, 16, 2);
  R(ctx, P.ink, X - 9, Y - 25, 18, 13);
  R(ctx, '#82c2da', X - 6, Y - 27, 12, 1);
  R(ctx, '#82c2da', X - 8, Y - 26, 16, 14);
  R(ctx, 'rgba(18,36,50,.80)', X - 7, Y - 26, 14, 13);
  R(ctx, 'rgba(18,36,50,.80)', X - 8, Y - 24, 16, 11);

  // --- VISAGE RECONNAISSABLE DE LA BIBLIOTHÉCAIRE À L'INTÉRIEUR DU CASQUE ---
  const hx = X - 7, hy = Y - 24;
  R(ctx, hair, hx - 1, hy + 1, 16, 10);
  R(ctx, hair, hx - 1, hy + 10, 3, 1); R(ctx, hair, hx + 12, hy + 10, 3, 1);
  R(ctx, skin, hx + 2, hy + 1, 10, 1);
  R(ctx, skin, hx + 1, hy + 2, 12, 7);
  R(ctx, skin, hx + 2, hy + 9, 10, 1);
  R(ctx, skin, hx + 4, hy + 10, 6, 1);
  R(ctx, skinS, hx + 11, hy + 5, 1, 4);
  R(ctx, hair, hx + 2, hy - 1, 10, 1);
  R(ctx, hair, hx, hy, 14, 3);
  R(ctx, hair, hx + 6, hy + 3, 7, 1);
  R(ctx, hair, hx + 10, hy + 4, 3, 1);
  R(ctx, hair, hx + 1, hy + 3, 1, 1);
  for (const [rx, ry] of [[3, 0], [5, 1], [9, 1], [0, 5], [13, 6]]) R(ctx, hairH, hx + rx, hy + ry, 1, 1);
  // Rose rouge piquée dans les cheveux
  R(ctx, '#8a2038', hx + 10, hy - 1, 3, 3);
  R(ctx, '#ea6882', hx + 10, hy - 1, 1, 1);
  R(ctx, '#ce4860', hx + 11, hy, 1, 1);
  R(ctx, '#54844c', hx + 13, hy + 1, 1, 1);
  // Grands yeux expressifs (avec clignement naturel) + lunettes œil de chat prune
  const e1 = hx + 3, e2 = hx + 9, ey = hy + 4;
  const blink = !RM && (G.clk % 4.4) > 4.26;
  for (const ex of [e1, e2]){
    if (blink){
      R(ctx, ink, ex, ey + 1, 2, 1);
    } else {
      R(ctx, ink, ex, ey, 2, 3);
      R(ctx, '#ffffff', ex, ey, 1, 1);
      R(ctx, '#5a3a4a', ex + 1, ey + 2, 1, 1);
    }
    R(ctx, gc, ex - 1, ey - 1, 4, 1);
    R(ctx, 'rgba(106,42,72,.5)', ex - 1, ey + 3, 4, 1);
    R(ctx, 'rgba(106,42,72,.65)', ex - 1, ey, 1, 3);
    R(ctx, 'rgba(106,42,72,.65)', ex + 2, ey, 1, 3);
  }
  R(ctx, gc, e1 - 2, ey - 2, 1, 1); R(ctx, gc, e2 + 3, ey - 2, 1, 1);
  R(ctx, gc, e1 + 3, ey, 3, 1);
  R(ctx, 'rgba(240,120,130,.58)', hx + 2, hy + 7, 2, 1);
  R(ctx, 'rgba(240,120,130,.58)', hx + 10, hy + 7, 2, 1);
  if (D5.recoil > 0){
    R(ctx, L.lips, hx + 6, hy + 8, 2, 2);
  } else {
    R(ctx, L.lips, hx + 6, hy + 9, 2, 1);
    R(ctx, L.lips, hx + 5, hy + 8, 1, 1); R(ctx, L.lips, hx + 8, hy + 8, 1, 1);
  }

  // Voile de verre transparent & reflets courbes sur la bulle du casque
  R(ctx, 'rgba(170,236,255,.11)', X - 7, Y - 25, 14, 12);
  R(ctx, 'rgba(255,255,255,.82)', X - 6, Y - 26, 3, 1);
  R(ctx, 'rgba(255,255,255,.68)', X - 7, Y - 25, 2, 1);
  R(ctx, 'rgba(255,255,255,.46)', X - 8, Y - 24, 1, 3);
  R(ctx, 'rgba(180,238,255,.48)', X + 7, Y - 17, 1, 3);
  R(ctx, P.ink, X - 10, Y - 20, 2, 4); R(ctx, '#738fa0', X - 10, Y - 19, 1, 2);
  R(ctx, P.ink, X + 8, Y - 20, 2, 4); R(ctx, '#738fa0', X + 9, Y - 19, 1, 2);

  // Lampe frontale + buse antifongique avec halo radial quand bonus prêt
  R(ctx, P.ink, X - 3, Y - 31 + r, 6, 4);
  R(ctx, '#255c4a', X - 2, Y - 30 + r, 4, 3);
  R(ctx, '#4bb492', X - 2, Y - 30 + r, 1, 2);
  R(ctx, '#e6faff', X - 3, Y - 28, 1, 1); R(ctx, '#e6faff', X + 2, Y - 28, 1, 1);
  const nextB = D5.bonusQueue && D5.bonusQueue[0];
  const tipCol = nextB === 'laser' ? '#ff4fa3' : nextB === 'bomb' ? '#ff9d2e' : '#eab84e';
  if (nextB){
    d5Glow(X, Y - 31 + r, 9, nextB === 'laser' ? 'rgba(255,88,176,.48)' : 'rgba(255,168,54,.48)', 'rgba(0,0,0,0)');
    R(ctx, nextB === 'laser' ? '#ffd6ec' : '#ffecb8', X - 2, Y - 33 + r, 4, 1);
  } else {
    d5Glow(X, Y - 30 + r, 6, 'rgba(170,242,255,.22)', 'rgba(0,0,0,0)');
  }
  R(ctx, tipCol, X - 1, Y - 32 + r, 2, 3);
  if (D5.doubleT > 0){
    d5Glow(X - 8, Y - 24 + r, 6, 'rgba(94,242,200,.26)', 'rgba(0,0,0,0)');
    d5Glow(X + 8, Y - 24 + r, 6, 'rgba(94,242,200,.26)', 'rgba(0,0,0,0)');
    R(ctx, P.ink, X - 10, Y - 26 + r, 4, 5);
    R(ctx, P.ink, X + 6, Y - 26 + r, 4, 5);
    R(ctx, '#68f8d0', X - 9, Y - 25 + r, 2, 3);
    R(ctx, '#68f8d0', X + 7, Y - 25 + r, 2, 3);
  }
}
