import { D5_BOOK_Y } from '../../data/level5-config.js';
import { AGENT, P } from '../../data/palette.js';
import { drawAuraPixels, getAuraInfo } from '../../engine/aura.js';
import { S } from '../../engine/runtime.js';
import { RM } from '../../engine/utils.js';
import { D5, G } from '../../entities/state.js';
import { R, T, ctx } from '../canvas.js';
import { d5Glow } from './bg-crypt.js';

export function drawBook5(b){
  const x = b.x, y = D5_BOOK_Y;
  if (!b.alive){
    // Emplacement vide discret : laisse passer le vide (tirs, spores et champignons)
    R(ctx, 'rgba(10,12,18,.42)', x - 9, y + 6, 18, 2);
    R(ctx, 'rgba(92,138,60,.28)', x - 5, y + 6, 10, 1);
    return;
  }
  const hp = b.hp ?? 3, maxHp = b.maxHp ?? 3;
  const flash = b.hurtT > .35;
  const ink = hp === 1 && Math.floor(G.clk * 8) % 2 === 0 ? '#ff6a54' : P.ink;

  // Halo doré radial doux sous « Mulhouse en or »
  if (b.gold){
    const pulse = RM ? .85 : .78 + Math.sin(G.clk * 3.2) * .22;
    d5Glow(x, y, 22, `rgba(255,220,104,${(.24 * pulse).toFixed(3)})`, `rgba(255,186,62,${(.07 * pulse).toFixed(3)})`);
  }
  // Ombre portée sous le livre
  R(ctx, 'rgba(5,5,10,.55)', x - 14, y + 8, 28, 2);

  // Couverture rigide extérieure (reliure en dessous qui dépasse)
  R(ctx, ink, x - 15, y - 6, 30, 15);
  R(ctx, flash ? '#fffdf5' : b.col, x - 14, y - 5, 28, 13);
  R(ctx, b.trim, x - 14, y - 5, 3, 2); R(ctx, b.trim, x + 11, y - 5, 3, 2);
  R(ctx, b.trim, x - 14, y + 6, 3, 2); R(ctx, b.trim, x + 11, y + 6, 3, 2);

  // Épaisseur de la tranche de pages en bas (feuillets empilés)
  R(ctx, '#c8b48a', x - 12, y + 5, 11, 2); R(ctx, '#b8a276', x + 1, y + 5, 11, 2);
  R(ctx, '#e8d9b4', x - 12, y + 4, 11, 1); R(ctx, '#d8c69c', x + 1, y + 4, 11, 1);

  // Deux grandes pages ouvertes en parchemin (courbure en V au centre)
  const pL = flash ? '#ffffff' : b.gold ? '#fff7d6' : '#fbf2db';
  const pR = flash ? '#ffffff' : b.gold ? '#f6e4aa' : '#f0e2c0';
  R(ctx, ink, x - 13, y - 8, 12, 13); R(ctx, ink, x + 1, y - 8, 12, 13);
  R(ctx, pL, x - 12, y - 7, 11, 11); R(ctx, pR, x + 1, y - 7, 11, 11);
  // Courbe centrale de la reliure (pliure ombrée)
  R(ctx, '#d2c098', x - 2, y - 6, 1, 10); R(ctx, '#c2ae82', x + 1, y - 6, 1, 10);
  R(ctx, '#6e5a3e', x - 1, y - 6, 2, 11);
  R(ctx, ink, x - 1, y - 7, 2, 1); R(ctx, ink, x - 1, y + 6, 2, 2);

  // Lettrine enluminée + lignes de texte manuscrit sur les deux pages
  R(ctx, b.gold ? '#d4362c' : b.col, x - 10, y - 5, 3, 3);
  if (b.gold) R(ctx, '#ffe078', x - 9, y - 4, 1, 1);
  for (let ly = 0; ly < 4; ly++){
    const py = y - 5 + ly * 2;
    R(ctx, '#7a664c', ly < 2 ? x - 6 : x - 10, py, ly < 2 ? 3 : 7, 1);
    R(ctx, '#857054', x + 3, py, ly === 3 ? 5 : 7, 1);
  }
  // Ruban marque-page qui pend au milieu en bas
  R(ctx, b.gold ? '#e02c2c' : b.trim, x - 1, y + 5, 2, 5);
  R(ctx, P.ink, x - 1, y + 9, 1, 1);

  // Dégradation visuelle : 1er impact (hp <= 2) puis état critique (hp === 1)
  if (hp <= 2){
    R(ctx, '#5a9438', x - 11, y - 4, 5, 3); R(ctx, '#8ed658', x - 10, y - 3, 3, 1);
    R(ctx, '#231c20', x - 7, y - 6, 2, 4);
  }
  if (hp === 1){
    R(ctx, '#4c7e30', x + 3, y - 3, 7, 4); R(ctx, '#9ee466', x + 5, y - 2, 4, 1);
    R(ctx, '#231c20', x + 6, y - 6, 2, 5); R(ctx, '#3b342e', x - 6, y + 1, 8, 3);
  }
  // Jauge discrète de résistance (3 points)
  for (let i = 0; i < maxHp; i++){
    const px = x - 6 + i * 5;
    R(ctx, P.ink, px - 1, y + 11, 4, 3);
    R(ctx, i < hp ? (hp === 1 ? '#ff6a54' : b.gold ? '#ffe078' : '#7dff8a') : '#2a2430', px, y + 12, 2, 1);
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
