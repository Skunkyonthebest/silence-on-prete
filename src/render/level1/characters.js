// Personnages & usagers en Pixel Art 2× (grille 640×320, style Monkey Island / Thimbleweed Park)
import { P } from '../../data/palette.js';
import { RM, pick, rnd, shade } from '../../engine/utils.js';
import { G } from '../../entities/state.js';
import { R2, ctx } from '../canvas.js';
import { bodyExtras, headExtras } from './weird-patrons.js';
export { drawHeroine } from './heroine.js';

export function randLook(){
  const style = pick(['short', 'short', 'long', 'long', 'bun', 'curly', 'pony', 'bald', 'cap']);
  const hair = style === 'bald' ? pick(['#b8b2a8', '#e8e4dc', '#5a3a22']) : pick(P.hair);
  const shirt = pick(P.cloth), cap = pick(['#d9523f', '#3d6fb6', '#2f3e5c', '#e0b04a', '#4f9a5a']);
  const acc = pick([null, null, 'scarf', 'vest', 'collar', 'stripes', 'bag']);
  const accC = pick(['#d9523f', '#e0b04a', '#3d6fb6', '#4f9a5a', '#8a5aa8', '#efe3c8', '#b85038']);
  return {
    skin: pick(P.skins), hair, hairStyle: style, cap, capD: shade(cap, -.3),
    shirt, shirtS: shade(shirt, -.22), shirtH: shade(shirt, .2), pants: pick(P.pants), shoes: pick(['#231a14', '#5e3620', '#efe3c8', '#3a3a44']),
    glasses: rnd() < .3, glassesC: pick(['#7a3b2a', '#3d6fb6', '#5a5a66', '#c8443a']),
    legH: pick([5, 6, 6]), dress: rnd() < .18, beard: style !== 'long' && style !== 'pony' && rnd() < .15,
    acc, accC, seed: rnd() * 7
  };
}

export function drawHair(L, hx, hy, f){
  const c = L.hair, cD = shade(c, -.30), cL = shade(c, .24), s = L.hairStyle;
  if (s === 'none') return;
  if (s === 'cap'){
    R2(ctx, shade(L.cap, -.4), hx + .5, hy - 1.5, 9, 4); R2(ctx, L.cap, hx + 1, hy - 1, 8, 3);
    R2(ctx, shade(L.cap, .22), hx + 2, hy - .5, 4, 1); R2(ctx, L.capD, f >= 0 ? hx + 6 : hx - 2.5, hy + 1, 6.5, 1.5);
    R2(ctx, c, hx + 1, hy + 2.5, 1.5, 2); R2(ctx, c, hx + 7.5, hy + 2.5, 1.5, 2);
    return;
  }
  if (s === 'bald'){ R2(ctx, c, hx + .5, hy + 2.5, 1.5, 2.5); R2(ctx, c, hx + 8, hy + 2.5, 1.5, 2.5); R2(ctx, 'rgba(255,255,255,.34)', hx + 3.5, hy + 1, 3, 1); return; }
  R2(ctx, cD, hx + .5, hy - 1.5, 9, 3.5); R2(ctx, c, hx + 1, hy - 1, 8, 3); R2(ctx, cL, hx + 2.5, hy - .5, 4, 1);
  if (s === 'short'){ R2(ctx, cD, hx + .5, hy + 1.5, 1.5, 2); R2(ctx, cD, hx + 8, hy + 1.5, 1.5, 2); }
  else if (s === 'long'){ R2(ctx, cD, hx - 1, hy + .5, 2.5, 10); R2(ctx, c, hx - .5, hy + 1, 1.5, 9); R2(ctx, cD, hx + 8.5, hy + .5, 2.5, 10); R2(ctx, c, hx + 8.5, hy + 1, 1.5, 9); R2(ctx, cL, hx, hy + 3, .5, 5); }
  else if (s === 'curly'){ for (let i = 0; i < 6; i++) R2(ctx, i % 2 ? c : cD, hx - .5 + i * 2, hy - 1.5 + (i % 2) * .5, 2.5, 2.5); R2(ctx, c, hx - 1, hy + 1, 2, 5.5); R2(ctx, c, hx + 9, hy + 1, 2, 5.5); }
  else if (s === 'bun'){ R2(ctx, cD, hx + 2.5, hy - 3.5, 5, 3); R2(ctx, c, hx + 3, hy - 3, 4, 2); R2(ctx, cL, hx + 3.5, hy - 2.5, 2, .5); R2(ctx, '#d9523f', hx + 3, hy - 1, 4, .5); R2(ctx, c, hx + .5, hy + 1.5, 1.5, 2.5); R2(ctx, c, hx + 8, hy + 1.5, 1.5, 2.5); }
  else if (s === 'pony'){ const px = f >= 0 ? hx - 2.5 : hx + 9.5; R2(ctx, cD, px, hy + 1.5, 2.5, 7); R2(ctx, c, px + .5, hy + 2, 1.5, 6); R2(ctx, '#e0b04a', f >= 0 ? hx - .5 : hx + 9, hy + 1.5, 1.5, 1); }
  else if (s === 'mohawk'){ R2(ctx, cD, hx + 3, hy - 5.5, 4, 6); R2(ctx, c, hx + 3.5, hy - 5, 3, 5.5); R2(ctx, cL, hx + 4, hy - 4.5, 1, 4); }
  else if (s === 'wave'){
    R2(ctx, cD, hx - 1, hy + 1, 2, 7.5); R2(ctx, c, hx - .5, hy + 1.5, 1.5, 6.5); R2(ctx, cD, hx + 9, hy + 1, 2, 7.5); R2(ctx, c, hx + 9, hy + 1.5, 1.5, 6.5);
    R2(ctx, c, f < 0 ? hx + 4 : hx + 1, hy + 1.5, 5, 1.5);
  }
}

// Dessine un personnage debout 2×, pieds en (fx, fy). Renvoie le haut de la tête.
export function drawPerson(L, fx, fy, o){
  const f = o.facing || 0, fm = o.frame || 0;
  const X = Math.round(fx * 2) * .5, Y = Math.round(fy * 2) * .5;
  const bodyH = L.tall ? 10 : 8, ink = '#1a1018';
  const skinS = shade(L.skin, -.18), skinH = shade(L.skin, .14);
  const shirtH = L.shirtH || shade(L.shirt, .18), shirtD = shade(L.shirt, -.34);
  const pantsS = shade(L.pants, -.24), shoeH = shade(L.shoes, .24);
  const blink = !RM && !L.kind && (o.mood || 'ok') !== 'angry' && ((G.clk + (L.seed || 0)) % 4.8) < .11;
  const x0 = X - 4, legH = L.legH, lt = Y - legH, tt = lt - bodyH, hx = X - 5, hy = tt - 9;
  const liftL = fm === 1 ? 1 : 0, liftR = fm === 2 ? 1 : 0;

  // Jambes & chaussures 2× avec contour sel-out
  R2(ctx, ink, x0 + .5, lt, 7, legH - .5);
  R2(ctx, L.pants, x0 + 1, lt, 2.5, legH - 1 - liftL); R2(ctx, pantsS, x0 + 3, lt, 1, legH - 1 - liftL);
  R2(ctx, L.pants, x0 + 4.5, lt, 2.5, legH - 1 - liftR); R2(ctx, pantsS, x0 + 6.5, lt, 1, legH - 1 - liftR);
  R2(ctx, L.shoes, x0 + .5 + (liftL ? f * .5 : 0), Y - 1.5 - liftL, 3, 1.5); R2(ctx, shoeH, x0 + 1 + (liftL ? f * .5 : 0), Y - 1.5 - liftL, 1.5, .5);
  R2(ctx, L.shoes, x0 + 4.5 + (liftR ? f * .5 : 0), Y - 1.5 - liftR, 3, 1.5); R2(ctx, shoeH, x0 + 5 + (liftR ? f * .5 : 0), Y - 1.5 - liftR, 1.5, .5);
  if (L.dress){ R2(ctx, shirtD, x0 - 1, lt - .5, 10, 3.5); R2(ctx, L.shirt, x0 - .5, lt, 9, 2.5); R2(ctx, shirtH, x0, lt, 2.5, 2); }

  // Buste 2× avec contour sombre, lumière latérale & accessoires
  R2(ctx, shirtD, x0 - .5, tt - .5, 9, bodyH + 1);
  R2(ctx, L.shirt, x0, tt, 8, bodyH); R2(ctx, shirtH, x0 + .5, tt + .5, 2, bodyH - 1); R2(ctx, L.shirtS, x0 + 6, tt, 2, bodyH);
  R2(ctx, shirtD, x0, tt + bodyH - .5, 8, .5);
  if (!L.kind || L.kind === 'PUNK'){ R2(ctx, skinS, x0 + 3, tt, 2, 1); }
  if (!L.kind && L.acc){
    if (L.acc === 'scarf'){ R2(ctx, L.accC, x0, tt, 8, 2); R2(ctx, shade(L.accC, .24), x0 + 1, tt, 5, .5); R2(ctx, L.accC, x0 + 5, tt + 2, 2, 3); R2(ctx, shade(L.accC, -.26), x0 + 6.5, tt + 2, .5, 3); }
    else if (L.acc === 'vest'){ const vc = shade(L.pants, .14); R2(ctx, vc, x0, tt, 2.5, bodyH - .5); R2(ctx, vc, x0 + 5.5, tt, 2.5, bodyH - .5); }
    else if (L.acc === 'collar'){ R2(ctx, '#f8f2e2', x0 + 2, tt, 1.5, 1.5); R2(ctx, '#f8f2e2', x0 + 4.5, tt, 1.5, 1.5); R2(ctx, L.accC, x0 + 3.5, tt + 1, 1, bodyH - 2.5); }
    else if (L.acc === 'stripes'){ R2(ctx, 'rgba(255,250,235,.35)', x0, tt + 2, 8, .5); R2(ctx, 'rgba(255,250,235,.35)', x0, tt + 4.5, 8, .5); }
    else if (L.acc === 'bag'){ for (let i = 0; i < 6; i++) R2(ctx, '#4a2c18', x0 + 1 + i, tt + i, 1, 1); R2(ctx, '#6e4222', x0 + 6, tt + bodyH - 3, 3, 3); R2(ctx, '#e0b04a', x0 + 7, tt + bodyH - 2, 1, 1); }
  }
  if (L.badge){ R2(ctx, '#fffaf0', x0 + 1, tt + 2, 2, 2); R2(ctx, P.red, x0 + 1, tt + 2, 2, 1); }
  if (L.goth){ R2(ctx, '#ece3f2', x0 + 1, tt, 2, 1); R2(ctx, '#ece3f2', x0 + 5, tt, 2, 1); R2(ctx, '#a67ad8', x0 + 3.5, tt + 1.5, 1, 1.5); }
  if (L.catShirt){
    const k = '#231f2a', cx = x0 + 1.5, cy = tt + 2;
    R2(ctx, k, cx, cy, 1, 1); R2(ctx, k, cx + 4, cy, 1, 1); R2(ctx, k, cx, cy + 1, 5, 3); R2(ctx, k, cx + 1, cy + 4, 3, 1);
    R2(ctx, '#ffd24a', cx + 1, cy + 2, 1, 1); R2(ctx, '#ffd24a', cx + 3, cy + 2, 1, 1); R2(ctx, '#ff8fa3', cx + 2, cy + 3, 1, .5);
  }
  if (L.kind) bodyExtras(L, x0, tt, bodyH, lt, Y);

  // Bras 2× et objets portés
  if (!o.hold && L.armsOut){
    const d = f || 1, ax = d > 0 ? x0 + 6 : x0 - 4;
    if (o.noArm) R2(ctx, L.shirtS, d > 0 ? x0 + 8 : x0 - 2, tt + 1, 2, 2);
    else { R2(ctx, shirtD, ax - .5, tt + .5, 7, 3); R2(ctx, L.shirtS, ax, tt + 1, 6, 2); R2(ctx, L.skin, d > 0 ? ax + 6 : ax - 2, tt + 1, 2, 2); }
  } else if (o.hold){
    R2(ctx, L.shirt, x0 - 1.5, tt + 1, 2, 4); R2(ctx, L.shirtS, x0 + 7.5, tt + 1, 2, o.noArm ? 2 : 4);
    if (o.hold === 'books'){
      const bk = o.books || [], n = Math.min(bk.length, 4);
      for (let i = 0; i < n; i++){
        const by = tt + 5 - i * 2;
        R2(ctx, ink, x0 + .5, by - .5, 7, 2.5); R2(ctx, bk[i], x0 + 1, by, 6, 1.5); R2(ctx, 'rgba(255,255,255,.35)', x0 + 1, by, 6, .5);
        R2(ctx, P.paper, f < 0 ? x0 + 1 : x0 + 6, by, 1, 1.5);
      }
    } else if (o.hold === 'id'){ R2(ctx, ink, x0 + 1.5, tt + 2.5, 6, 4.5); R2(ctx, '#fffaf0', x0 + 2, tt + 3, 5, 3.5); R2(ctx, P.blue, x0 + 2, tt + 3, 5, 1); R2(ctx, ink, x0 + 3, tt + 5, 1, 1); }
    else if (o.hold === 'phone'){ R2(ctx, ink, x0 + 2.5, tt + 1.5, 3.5, 5); R2(ctx, '#9fd3e6', x0 + 3, tt + 2.5, 2.5, 3); R2(ctx, '#ffffff', x0 + 3, tt + 2.5, 1, .5); }
    R2(ctx, L.skin, x0 - 1, tt + 5, 1.5, 1.5); if (!o.noArm) R2(ctx, L.skin, x0 + 7.5, tt + 5, 1.5, 1.5);
  } else if (o.arms === 'up'){
    R2(ctx, L.shirt, x0 - 2, tt, 2, 2); R2(ctx, L.shirtS, x0 + 8, tt, 2, 2);
    R2(ctx, L.skin, x0 - 3, tt - 4, 2, 5); R2(ctx, L.skin, x0 + 9, tt - 4, 2, 5);
  } else {
    if (o.wave){ const wv = Math.floor(G.clk * 8) % 2 ? .5 : 0; R2(ctx, L.shirt, x0 - 2, tt - 1, 2, 3); R2(ctx, L.skin, x0 - 3 - wv, tt - 4, 2, 3); }
    else { R2(ctx, shirtD, x0 - 2.5, tt + .5, 2.5, 5.5); R2(ctx, L.shirt, x0 - 2, tt + 1, 2, 4.5); R2(ctx, L.skin, x0 - 2, tt + 5.5 - (fm === 1 ? .5 : 0), 2, 1.5); }
    R2(ctx, shirtD, x0 + 8, tt + .5, 2.5, 5.5); R2(ctx, L.shirtS, x0 + 8, tt + 1, 2, 4.5); R2(ctx, L.skin, x0 + 8, tt + 5.5 - (fm === 2 ? .5 : 0), 2, 1.5);
    if (L.tee){ R2(ctx, L.skin, x0 - 2, tt + 3, 2, 3); R2(ctx, L.skin, x0 + 8, tt + 3, 2, 3); }
  }

  // Tête 2× expressive avec contour sombre, ombrage 3 tons & reflets oculaires
  R2(ctx, ink, hx + .5, hy + .5, 9, 9); R2(ctx, ink, hx - .5, hy + 1.5, 11, 7);
  R2(ctx, L.skin, hx + 1, hy + 1, 8, 8); R2(ctx, L.skin, hx, hy + 2, 10, 6);
  R2(ctx, skinH, hx + 2.5, hy + 1.5, 4, 1); R2(ctx, skinS, hx + 2, hy + 8, 6, 1);
  R2(ctx, skinS, f >= 0 ? hx : hx + 9, hy + 3, 1, 4.5);
  if (L.beard){ R2(ctx, shade(L.hair, -.22), hx + 1, hy + 6, 8, 2.5); R2(ctx, L.hair, hx + 1.5, hy + 6, 7, 2); }
  drawHair(L, hx, hy, f);
  const ex = hx + 2 + f * .5, ey = hy + 4, mood = o.mood || 'ok';
  if (L.glasses){
    R2(ctx, L.glassesC, ex - 1, ey - .5, 3, 2.5); R2(ctx, L.glassesC, ex + 3, ey - .5, 3, 2.5);
    R2(ctx, '#e8f6fc', ex - .5, ey, 2, 1.5); R2(ctx, '#e8f6fc', ex + 3.5, ey, 2, 1.5);
    R2(ctx, ink, ex, ey + .5, 1, 1); R2(ctx, ink, ex + 4, ey + .5, 1, 1); R2(ctx, L.glassesC, ex + 2, ey, 1, .5);
  } else if (blink){
    R2(ctx, ink, ex, ey + 1, 1.5, .5); R2(ctx, ink, ex + 4, ey + 1, 1.5, .5);
  } else {
    R2(ctx, '#fffdf8', ex - .5, ey, 2, 1.5); R2(ctx, '#fffdf8', ex + 3.5, ey, 2, 1.5);
    R2(ctx, ink, ex + (f < 0 ? 0 : .5), ey, 1, 1.5); R2(ctx, ink, ex + 4 + (f < 0 ? 0 : .5), ey, 1, 1.5);
    R2(ctx, '#ffffff', ex + (f < 0 ? 0 : .5), ey, .5, .5); R2(ctx, '#ffffff', ex + 4 + (f < 0 ? 0 : .5), ey, .5, .5);
  }
  R2(ctx, skinS, hx + 4.5 + f * .5, hy + 5.5, 1, .5);
  const mx = hx + 4 + f * .5, my = hy + 7, mc = L.lips || ink;
  if (mood === 'happy'){
    R2(ctx, mc, mx - .5, my, 3, .5); R2(ctx, mc, mx - 1, my - .5, .5, .5); R2(ctx, mc, mx + 2.5, my - .5, .5, .5);
    R2(ctx, 'rgba(233,120,120,.48)', hx + 1, hy + 6, 1.5, .5); R2(ctx, 'rgba(233,120,120,.48)', hx + 7.5, hy + 6, 1.5, .5);
  } else if (mood === 'angry'){
    R2(ctx, mc, mx, my - .5, 2, .5); R2(ctx, mc, mx - .5, my, .5, .5); R2(ctx, mc, mx + 2, my, .5, .5);
    R2(ctx, ink, ex - .5, ey - 1, 2, .5); R2(ctx, ink, ex + 3.5, ey - 1, 2, .5);
  } else R2(ctx, mc, mx, my, 2, .5);
  if (L.kind) headExtras(L, hx, hy, ex, ey, mx, my);
  return hy;
}
