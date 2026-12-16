// Héroïne bibliothécaire en Pixel Art 2× (grille 640×320, style Monkey Island / Thimbleweed Park)
import { AGENT, P } from '../../data/palette.js';
import { sqHas } from '../../engine/quests.js';
import { LEVEL } from '../../engine/runtime.js';
import { RM, shade } from '../../engine/utils.js';
import { COOL, G, SQ } from '../../entities/state.js';
import { R2, ctx } from '../canvas.js';

export function drawHeroine(fx, fy, o = {}){
  const L = AGENT, f = o.facing || 0, fm = o.frame || 0, mood = o.mood || 'ok';
  const X = Math.round(fx * 2) * .5, Y = Math.round(fy * 2) * .5;
  const x0 = X - 4.5, lt = Y - 6, tt = lt - 8, hx = X - 7, hy = tt - 11.5;
  const sd = f < 0 ? -1 : 1, blink = !RM && mood !== 'angry' && mood !== 'happy' && (G.clk % 4.4) < .11;
  const c = L.hair, cD = shade(c, -.32), cL = shade(c, .22), cH = shade(c, .38);
  const sk = L.skin, skH = shade(sk, .14), skS = shade(sk, -.18), ink = '#1a1018';
  const sw = L.shirt, swL = shade(sw, .22), swS = L.shirtS, swD = shade(sw, -.36);
  const pt = L.pants, ptS = shade(pt, -.24), sh = L.shoes, gc = L.glassesC, lips = L.lips;
  const liftL = fm === 1 ? 1 : 0, liftR = fm === 2 ? 1 : 0;

  // Jambes & chaussures vernies 2× avec contour fin
  R2(ctx, ink, x0 + .5, lt, 8, 6);
  R2(ctx, pt, x0 + 1, lt, 3, 5 - liftL); R2(ctx, ptS, x0 + 3, lt, 1, 5 - liftL);
  R2(ctx, pt, x0 + 5, lt, 3, 5 - liftR); R2(ctx, ptS, x0 + 7, lt, 1, 5 - liftR);
  R2(ctx, sh, x0 + 1 + (liftL ? f * .5 : 0), Y - 1.5 - liftL, 3, 1.5);
  R2(ctx, '#684836', x0 + 1.5 + (liftL ? f * .5 : 0), Y - 1.5 - liftL, 1.5, .5);
  R2(ctx, sh, x0 + 5 + (liftR ? f * .5 : 0), Y - 1.5 - liftR, 3, 1.5);
  R2(ctx, '#684836', x0 + 5.5 + (liftR ? f * .5 : 0), Y - 1.5 - liftR, 1.5, .5);

  // Pull bordeaux tricoté 2× + col Claudine blanc + contour sombre
  R2(ctx, swD, x0 - .5, tt - .5, 10, 9);
  R2(ctx, sw, x0, tt, 9, 8); R2(ctx, swL, x0 + .5, tt + .5, 2.5, 6.5); R2(ctx, swS, x0 + 6.5, tt, 2.5, 8);
  R2(ctx, swD, x0, tt + 7, 9, 1);
  // Maille fine sur le pull
  for (let my = 2; my <= 5.5; my += 1.5) R2(ctx, 'rgba(255,216,226,.10)', x0 + 1.5, tt + my, 5.5, .5);
  // Col Claudine blanc & médaillon doré
  R2(ctx, '#f8f4ea', x0 + 2, tt, 2, 1.5); R2(ctx, '#f8f4ea', x0 + 5, tt, 2, 1.5);
  R2(ctx, '#d4ccbc', x0 + 2.5, tt + 1, 1.5, .5); R2(ctx, '#d4ccbc', x0 + 5, tt + 1, 1.5, .5);
  R2(ctx, '#f2ca5c', x0 + 4, tt + 1.5, 1, 1);

  // Bras & mains 2×
  if (o.hold === 'phone'){
    R2(ctx, swD, x0 - 1.5, tt + .5, 2, 4); R2(ctx, sw, x0 - 1, tt + 1, 1.5, 3);
    R2(ctx, swD, x0 + 8.5, tt + .5, 2, 4); R2(ctx, swS, x0 + 8.5, tt + 1, 1.5, 3);
    R2(ctx, ink, x0 + 3, tt + 1, 3, 4.5); R2(ctx, '#9fd3e6', x0 + 3.5, tt + 1.5, 2, 2.5); R2(ctx, '#ffffff', x0 + 3.5, tt + 1.5, 1, .5);
    R2(ctx, sk, x0 + 2, tt + 3, 1.5, 2); R2(ctx, sk, x0 + 5.5, tt + 3, 1.5, 2);
  } else {
    if (o.wave){
      const wv = Math.floor(G.clk * 8) % 2 ? .5 : 0;
      R2(ctx, swD, x0 - 2.5, tt - 2.5, 2.5, 4); R2(ctx, sw, x0 - 2, tt - 2, 1.5, 3);
      R2(ctx, ink, x0 - 4 - wv, tt - 5.5, 2.5, 3.5); R2(ctx, sk, x0 - 3.5 - wv, tt - 5, 1.5, 2.5);
    } else {
      R2(ctx, swD, x0 - 2, tt + .5, 2, 4.5); R2(ctx, sw, x0 - 1.5, tt + 1, 1.5, 3);
      R2(ctx, sk, x0 - 1.5, tt + 4 - liftL * .5, 1.5, 1.5);
    }
    R2(ctx, swD, x0 + 9, tt + .5, 2, 4.5); R2(ctx, swS, x0 + 9, tt + 1, 1.5, 3);
    R2(ctx, sk, x0 + 9, tt + 4 - liftR * .5, 1.5, 1.5);
  }

  // Chevelure carré bouclé 2× (arrière + contour sombre)
  R2(ctx, cD, hx - 1.5, hy, 17, 11.5); R2(ctx, c, hx - 1, hy + .5, 16, 10.5);
  R2(ctx, cD, hx - 2, hy + 7.5, 1.5, 4); R2(ctx, cD, hx + 14.5, hy + 7.5, 1.5, 4);
  R2(ctx, c, hx - 1.5, hy + 8, 2, 3.5); R2(ctx, c, hx + 13.5, hy + 8, 2, 3.5);
  R2(ctx, cL, hx - .5, hy + 9, 2, 2); R2(ctx, cL, hx + 12.5, hy + 9, 2, 2);

  // Visage sculpté 2× façon LucasArts (ovale doux + ombre mâchoire + lumière front)
  R2(ctx, ink, hx + 1, hy + 1, 12, 10.5);
  R2(ctx, sk, hx + 1.5, hy + 1.5, 11, 9.5); R2(ctx, sk, hx + 2.5, hy + 10.5, 9, 1); R2(ctx, sk, hx + 4, hy + 11, 6, .5);
  R2(ctx, skH, hx + 4.5, hy + 2, 5, 1.5);
  R2(ctx, skS, sd < 0 ? hx + 11 : hx + 1.5, hy + 4.5, 1.5, 5.5);
  R2(ctx, skS, hx + 4, hy + 10.5, 6, .5);

  // Dessus des cheveux, frange ondulée 2× & reflets soyeux
  R2(ctx, cD, hx + 2, hy - 2.5, 10, 2); R2(ctx, c, hx + 2.5, hy - 2, 9, 2);
  R2(ctx, cD, hx, hy - 1.5, 14, 3.5); R2(ctx, c, hx + .5, hy - 1, 13, 3);
  if (sd < 0){
    R2(ctx, c, hx + 5.5, hy + 2, 7.5, 1.5); R2(ctx, c, hx + 9.5, hy + 3, 3.5, 1.5); R2(ctx, c, hx + 1, hy + 2.5, 1.5, 1.5);
  } else {
    R2(ctx, c, hx + 1, hy + 2, 7.5, 1.5); R2(ctx, c, hx + 1, hy + 3, 3.5, 1.5); R2(ctx, c, hx + 11.5, hy + 2.5, 1.5, 1.5);
  }
  for (const [rx, ry] of [[3.5, -1.5], [5.5, -1], [8.5, -.5], [2, 1], [10.5, .5], [-.5, 5.5], [13.5, 6]]) R2(ctx, cL, hx + rx, hy + ry, 1.5, .5);
  R2(ctx, cH, hx + 4.5, hy - 1.5, 3, .5);

  // Rose rouge 2× piquée dans les cheveux avec pétales & feuille émeraude
  const rx = sd < 0 ? hx + 10.5 : hx + .5;
  R2(ctx, '#4e1020', rx - .5, hy - 1.5, 4, 3.5);
  R2(ctx, '#9e203c', rx, hy - 1, 3, 2.5);
  R2(ctx, '#df4a66', rx + .5, hy - 1, 2, 1.5);
  R2(ctx, '#ff90a6', rx + .5, hy - 1, 1, .5);
  R2(ctx, '#387038', sd < 0 ? rx + 3 : rx - 1.5, hy + .5, 1.5, 1); R2(ctx, '#68b45e', sd < 0 ? rx + 3 : rx - 1, hy + .5, 1, .5);

  // Yeux 2× expressifs + lunettes œil-de-chat (avec lueur laser uniquement sur niveaux autorisés)
  const d = sd < 0 ? -.5 : .5, e1 = hx + 3.5 + d, e2 = hx + 8.5 + d, ey = hy + 5;
  const laserGlow = COOL.playingLv > 0 && LEVEL !== 2 && LEVEL !== 3 && LEVEL !== 6 && typeof sqHas === 'function' && sqHas('laser') && (SQ.beam || SQ.laserCd <= 0);
  for (const ex of [e1, e2]){
    R2(ctx, laserGlow ? 'rgba(255,40,68,.42)' : 'rgba(235,246,255,.22)', ex - .5, ey, 3.5, 2.5);
    if (laserGlow){
      R2(ctx, '#ff1e3c', ex, ey, 2.5, 2.5); R2(ctx, SQ.beam ? '#ffffff' : '#fff099', ex + .5, ey + .5, 1.5, 1);
    } else if (mood === 'happy'){
      R2(ctx, ink, ex, ey + 1, 2.5, .5); R2(ctx, ink, ex - .5, ey + 1.5, .5, .5); R2(ctx, ink, ex + 2.5, ey + 1.5, .5, .5);
    } else if (blink){
      R2(ctx, ink, ex, ey + 1.5, 2.5, .5);
    } else {
      R2(ctx, '#fffdf8', ex, ey + .5, 2.5, 2);
      R2(ctx, '#583828', ex + (sd < 0 ? .5 : 1), ey + .5, 1.5, 2);
      R2(ctx, ink, ex + (sd < 0 ? .5 : 1), ey + 1, 1, 1);
      R2(ctx, '#ffffff', ex + (sd < 0 ? .5 : 1), ey + .5, .5, .5);
    }
    // Monture œil-de-chat 2× fine avec éclat blanc
    R2(ctx, gc, ex - 1, ey - .5, 4.5, .5); R2(ctx, 'rgba(106,42,72,.5)', ex - 1, ey + 2.5, 4.5, .5);
    R2(ctx, gc, ex - 1, ey, .5, 2.5); R2(ctx, gc, ex + 3, ey, .5, 2.5);
    R2(ctx, 'rgba(255,255,255,.55)', ex - .5, ey, .5, .5);
  }
  R2(ctx, gc, e1 - 1.5, ey - 1, 1, .5); R2(ctx, gc, e2 + 3, ey - 1, 1, .5);
  R2(ctx, gc, e1 + 3, ey + .5, 2, .5);
  // Sourcils + nez discret + joues rosées + bouche expressive 2×
  R2(ctx, cD, e1, ey - (mood === 'angry' ? 1.5 : 1.5), 2.5, .5);
  R2(ctx, cD, e2, ey - (mood === 'angry' ? 1.5 : 1.5), 2.5, .5);
  if (mood === 'angry') R2(ctx, '#9fd3e6', hx + 12.5, hy + 2.5, 1, 2);
  R2(ctx, skS, hx + 6.5 + d, hy + 7, 1, .5);
  R2(ctx, 'rgba(244,124,136,.48)', hx + 2, hy + 7.5, 2, 1); R2(ctx, 'rgba(244,124,136,.48)', hx + 10, hy + 7.5, 2, 1);
  const cx = hx + 7 + d;
  if (mood === 'happy'){
    R2(ctx, lips, cx - 2, hy + 8.5, 4, .5); R2(ctx, '#ffffff', cx - 1, hy + 9, 2, .5); R2(ctx, '#8a2238', cx - 1.5, hy + 9.5, 3, .5);
  } else if (mood === 'angry'){
    R2(ctx, lips, cx - 1, hy + 9, 2, 1);
  } else {
    R2(ctx, lips, cx - 1.5, hy + 9, 3, .5); R2(ctx, lips, cx - 2, hy + 8.5, .5, .5); R2(ctx, lips, cx + 1.5, hy + 8.5, .5, .5);
  }
  return hy - 2;
}
