import { AGENT, P } from '../../data/palette.js';
import { sqHas } from '../../engine/quests.js';
import { LEVEL } from '../../engine/runtime.js';
import { RM, pick, rnd, shade } from '../../engine/utils.js';
import { COOL, G, SQ } from '../../entities/state.js';
import { R, ctx } from '../canvas.js';
import { bodyExtras, headExtras } from './weird-patrons.js';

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
  const c = L.hair, s = L.hairStyle;
  if (s === 'none') return;
  const hi = shade(c, .22), dk = shade(c, -.25);
  if (s === 'mohawk'){
    R(ctx, L.shave, hx + 1, hy, 8, 2); R(ctx, L.shave, hx, hy + 2, 1, 2); R(ctx, L.shave, hx + 9, hy + 2, 1, 2);
    R(ctx, c, hx + 3, hy - 2, 1, 3); R(ctx, c, hx + 4, hy - 5, 1, 6); R(ctx, c, hx + 5, hy - 6, 1, 7); R(ctx, c, hx + 6, hy - 3, 1, 4);
    R(ctx, hi, hx + 4, hy - 4, 1, 2); R(ctx, hi, hx + 5, hy - 5, 1, 2); return;
  }
  if (s === 'shaggy'){ R(ctx, c, hx + 1, hy, 3, 1); R(ctx, c, hx + 5, hy - 1, 2, 2); R(ctx, c, hx + 7, hy, 2, 1); R(ctx, c, hx, hy + 1, 1, 3); R(ctx, c, hx + 9, hy + 1, 1, 2); return; }
  if (s === 'bald'){ R(ctx, c, hx, hy + 2, 1, 4); R(ctx, c, hx + 9, hy + 2, 1, 4); R(ctx, c, hx + 1, hy + 2, 1, 2); R(ctx, c, hx + 8, hy + 2, 1, 2); R(ctx, 'rgba(255,255,255,.45)', hx + 3, hy + 1, 2, 1); R(ctx, 'rgba(255,255,255,.22)', hx + 5, hy + 1, 1, 1); return; }
  if (s === 'cap'){
    R(ctx, c, hx, hy + 2, 1, 3); R(ctx, c, hx + 9, hy + 2, 1, 3);
    R(ctx, L.cap, hx + 1, hy - 1, 8, 1); R(ctx, L.cap, hx, hy, 10, 2);
    R(ctx, shade(L.cap, .26), hx + 2, hy - 1, 4, 1); R(ctx, shade(L.cap, .18), hx + 1, hy, 3, 1);
    R(ctx, L.capD, f > 0 ? hx + 2 : f < 0 ? hx - 3 : hx - 1, hy + 2, 11, 1); return;
  }
  R(ctx, c, hx + 1, hy - 1, 8, 1); R(ctx, c, hx, hy, 10, 2);
  R(ctx, c, hx, hy + 2, 1, 3); R(ctx, c, hx + 9, hy + 2, 1, 3);
  R(ctx, c, f >= 0 ? hx + 1 : hx + 5, hy + 2, 4, 1);
  // Reflet lumineux sur le haut de la chevelure
  R(ctx, hi, hx + 2, hy - 1, 3, 1); R(ctx, hi, hx + 1, hy, 2, 1);
  R(ctx, dk, hx + 8, hy, 2, 2);
  if (s === 'long'){ R(ctx, c, hx - 1, hy + 1, 2, 11); R(ctx, c, hx + 9, hy + 1, 2, 11); R(ctx, hi, hx - 1, hy + 3, 1, 3); R(ctx, dk, hx + 10, hy + 3, 1, 8); }
  else if (s === 'bun'){ R(ctx, c, hx + 3, hy - 3, 4, 2); R(ctx, c, hx + 4, hy - 4, 2, 1); R(ctx, hi, hx + 4, hy - 3, 2, 1); }
  else if (s === 'curly'){ R(ctx, c, hx - 1, hy - 1, 12, 4); for (let i = 0; i < 6; i++) R(ctx, i % 2 ? hi : c, hx - 1 + i * 2, hy - 2, 1, 1); R(ctx, c, hx - 1, hy + 3, 2, 3); R(ctx, c, hx + 9, hy + 3, 2, 3); }
  else if (s === 'pony'){ const px = f > 0 ? hx - 2 : hx + 10; R(ctx, c, px, hy + 1, 2, 7); R(ctx, hi, px, hy + 2, 1, 3); R(ctx, '#e0b04a', px, hy + 1, 2, 1); }
  else if (s === 'wavy'){
    const sh = '#3b3136';
    R(ctx, c, hx + 2, hy - 2, 6, 1);
    R(ctx, c, hx - 1, hy + 1, 2, 7); R(ctx, c, hx + 9, hy + 1, 2, 7);
    R(ctx, c, hx - 2, hy + 6, 1, 2); R(ctx, c, hx + 11, hy + 6, 1, 2);
    R(ctx, c, hx - 1, hy + 8, 2, 1); R(ctx, c, hx + 9, hy + 8, 2, 1);
    R(ctx, c, f < 0 ? hx + 6 : hx + 1, hy + 2, 3, 1); R(ctx, c, f < 0 ? hx + 8 : hx + 1, hy + 3, 1, 1);
    for (const [x, y] of [[2, -1], [5, -2], [7, 0], [-1, 3], [10, 4], [0, 6], [9, 7], [3, 0]]) R(ctx, sh, hx + x, hy + y, 1, 1);
  }
}

// L'héroïne en style « chibi » : grosse tête, grands yeux derrière des lunettes œil de chat, petit corps.
// Pieds en (X, Y). Renvoie le haut de la tête.
export function drawHeroine(fx, fy, o = {}){
  const L = AGENT, f = o.facing || -1, fm = o.frame || 0, mood = o.mood || 'ok';
  const X = Math.round(fx), Y = Math.round(fy), sd = f < 0 ? -1 : 1;
  const breath = (!RM && fm === 0 && Math.sin(G.clk * 2.2) > .72) ? 1 : 0;
  const blink = !RM && mood === 'ok' && ((G.clk + 1.3) % 4.4) < .11;
  const x0 = X - 4, tt = Y - 13 + breath, hx = X - 7, hy = tt - 12;
  const skin = L.skin, skinS = '#b9835e', skinH = '#e4b490', c = L.hair, sh = '#46415a', ink = '#181016', lips = L.lips, gc = L.glassesC;
  // jambes (collants) et bottines
  const liftL = fm === 1 ? 1 : 0, liftR = fm === 2 ? 1 : 0;
  R(ctx, L.pants, x0 + 1, Y - 5, 2, 4 - liftL); R(ctx, L.shoes, x0 + 1, Y - 1 - liftL, 2, 1);
  R(ctx, L.pants, x0 + 5, Y - 5, 2, 4 - liftR); R(ctx, L.shoes, x0 + 5, Y - 1 - liftR, 2, 1);
  // robe trapèze aubergine, pli lumineux & dentelle à l'ourlet
  R(ctx, L.shirt, x0, tt, 8, 3); R(ctx, L.shirt, x0 - 1, tt + 3, 10, 3); R(ctx, L.shirt, x0 - 2, tt + 6, 12, 2);
  R(ctx, '#4f3358', x0, tt + 1, 2, 2); R(ctx, '#4f3358', x0 - 1, tt + 3, 2, 3);
  R(ctx, L.shirtS, x0 + 6, tt, 2, 3); R(ctx, L.shirtS, x0 + 7, tt + 3, 2, 3); R(ctx, L.shirtS, x0 + 8, tt + 6, 2, 2);
  for (let i = 0; i < 12; i++) R(ctx, i % 2 ? '#6a4a7a' : '#e4d6f4', x0 - 2 + i, tt + 7, 1, 1);
  R(ctx, '#f2eaf8', x0 + 1, tt, 2, 1); R(ctx, '#f2eaf8', x0 + 5, tt, 2, 1);                  // col en dentelle
  R(ctx, '#d8dae6', X, tt + 1, 1, 1); R(ctx, '#b886ea', X, tt + 2, 1, 1);                   // pendentif améthyste
  R(ctx, '#fffaf0', x0 + 1, tt + 3, 2, 2); R(ctx, P.red, x0 + 1, tt + 3, 2, 1);             // badge
  // bras
  if (o.hold === 'books'){
    const bk = o.books || ['#c46b8a', '#3d6fb6'];
    R(ctx, L.shirt, x0 - 1, tt + 1, 2, 3); R(ctx, L.shirtS, x0 + 7, tt + 1, 2, 3);
    bk.forEach((col, i) => { R(ctx, col, x0 + 1, tt + 3 - i * 2, 6, 2); R(ctx, 'rgba(255,255,255,.35)', x0 + 1, tt + 3 - i * 2, 6, 1); });
    R(ctx, skin, x0, tt + 4, 1, 1); R(ctx, skin, x0 + 7, tt + 4, 1, 1);
  } else if (o.hold === 'phone'){
    R(ctx, L.shirt, x0 - 1, tt + 1, 2, 3); R(ctx, L.shirtS, x0 + 7, tt + 1, 2, 3);
    R(ctx, P.ink, x0 + 3, tt + 1, 3, 4); R(ctx, '#9fd3e6', x0 + 3, tt + 2, 3, 2);
    R(ctx, skin, x0 + 2, tt + 3, 1, 2); R(ctx, skin, x0 + 6, tt + 3, 1, 2);
  } else {
    if (o.wave) R(ctx, L.shirt, x0 - 2, tt, 2, 2);
    else { R(ctx, L.shirt, x0 - 2, tt + 1, 2, 3); R(ctx, skin, x0 - 2, tt + 4 - liftL, 2, 1); }
    R(ctx, L.shirtS, x0 + 8, tt + 1, 2, 3); R(ctx, skin, x0 + 8, tt + 4 - liftR, 2, 1);
  }
  // cheveux, derrière le visage : un carré souple, bouclé aux pointes
  R(ctx, c, hx - 1, hy + 1, 16, 10); R(ctx, c, hx - 2, hy + 8, 1, 3); R(ctx, c, hx + 15, hy + 8, 1, 3);
  R(ctx, c, hx - 1, hy + 11, 3, 1); R(ctx, c, hx + 12, hy + 11, 3, 1);
  // visage tout rond avec léger volume
  R(ctx, skin, hx + 2, hy + 1, 10, 1); R(ctx, skin, hx + 1, hy + 2, 12, 8); R(ctx, skin, hx + 2, hy + 10, 10, 1); R(ctx, skin, hx + 4, hy + 11, 6, 1);
  R(ctx, skinH, hx + 5, hy + 2, 4, 1);
  R(ctx, skinS, sd < 0 ? hx + 11 : hx + 1, hy + 5, 1, 5);
  R(ctx, skinS, hx + 4, hy + 11, 6, 1);
  // dessus de la tête et frange sur le côté
  R(ctx, c, hx + 3, hy - 2, 8, 1); R(ctx, c, hx + 1, hy - 1, 12, 1); R(ctx, c, hx, hy, 14, 3);
  if (sd < 0){ R(ctx, c, hx + 6, hy + 3, 7, 1); R(ctx, c, hx + 10, hy + 4, 3, 1); R(ctx, c, hx + 1, hy + 3, 1, 1); }
  else { R(ctx, c, hx + 1, hy + 3, 7, 1); R(ctx, c, hx + 1, hy + 4, 3, 1); R(ctx, c, hx + 12, hy + 3, 1, 1); }
  for (const [x, y] of [[4, -1], [5, 0], [9, 1], [-1, 5], [14, 6], [2, 1], [11, 0], [6, -1]]) R(ctx, sh, hx + x, hy + y, 1, 1);
  // une rose rouge piquée dans les cheveux
  { const rx = sd < 0 ? hx + 11 : hx; R(ctx, '#8a2038', rx, hy - 1, 3, 3); R(ctx, '#f0728a', rx, hy - 1, 1, 1); R(ctx, '#d44862', rx + 1, hy, 1, 1); R(ctx, '#4f8848', sd < 0 ? rx + 3 : rx - 1, hy + 1, 1, 1); }
  // yeux, lunettes œil de chat avec reflet vitré (+ lueur laser Superman quand le pouvoir est prêt !)
  const d = sd < 0 ? -1 : 1, e1 = hx + 3 + d, e2 = hx + 9 + d, ey = hy + 5;
  const laserGlow = COOL.playingLv > 0 && LEVEL !== 2 && LEVEL !== 3 && LEVEL !== 6 && typeof sqHas === 'function' && sqHas('laser') && (SQ.beam || SQ.laserCd <= 0);
  for (const ex of [e1, e2]){
    // Teinte très douce des verres
    R(ctx, laserGlow ? 'rgba(255,40,68,.38)' : 'rgba(235,244,255,.16)', ex - 1, ey, 4, 3);
    if (laserGlow){
      R(ctx, '#ff1e3c', ex, ey, 2, 3);
      R(ctx, SQ.beam ? '#ffffff' : '#fff099', ex, ey + 1, 2, 1);
    }
    else if (mood === 'happy'){ R(ctx, ink, ex, ey + 1, 2, 1); R(ctx, ink, ex - 1, ey + 2, 1, 1); R(ctx, ink, ex + 2, ey + 2, 1, 1); }
    else if (blink){ R(ctx, ink, ex, ey + 1, 2, 1); }
    else { R(ctx, ink, ex, ey, 2, 3); R(ctx, '#ffffff', ex, ey, 1, 1); R(ctx, '#6c485c', ex + 1, ey + 2, 1, 1); }
    R(ctx, gc, ex - 1, ey - 1, 4, 1); R(ctx, 'rgba(106,42,72,.45)', ex - 1, ey + 3, 4, 1);
    R(ctx, 'rgba(106,42,72,.65)', ex - 1, ey, 1, 3); R(ctx, 'rgba(106,42,72,.65)', ex + 2, ey, 1, 3);
    R(ctx, 'rgba(255,255,255,.45)', ex - 1, ey, 1, 1); // petit éclat sur la monture
  }
  R(ctx, gc, e1 - 2, ey - 2, 1, 1); R(ctx, gc, e2 + 3, ey - 2, 1, 1);
  R(ctx, gc, e1 + 3, ey, 3, 1);
  if (mood === 'angry'){ R(ctx, ink, e1, ey - 3, 2, 1); R(ctx, ink, e1 - 1, ey - 2, 1, 1); R(ctx, ink, e2, ey - 3, 2, 1); R(ctx, ink, e2 + 2, ey - 2, 1, 1); R(ctx, '#9fd3e6', hx + 14, hy + 3, 1, 2); }
  // joues et sourire
  R(ctx, 'rgba(244,124,136,.52)', hx + 2, hy + 8, 2, 1); R(ctx, 'rgba(244,124,136,.52)', hx + 10, hy + 8, 2, 1);
  const cx = hx + 7 + d;
  if (mood === 'happy'){ R(ctx, lips, cx - 2, hy + 9, 4, 1); R(ctx, '#7a2236', cx - 1, hy + 10, 2, 1); R(ctx, lips, cx - 3, hy + 8, 1, 1); R(ctx, lips, cx + 2, hy + 8, 1, 1); }
  else if (mood === 'angry') R(ctx, lips, cx - 1, hy + 9, 2, 2);
  else { R(ctx, lips, cx - 1, hy + 9, 2, 1); R(ctx, lips, cx - 2, hy + 8, 1, 1); R(ctx, lips, cx + 1, hy + 8, 1, 1); }
  if (o.wave && !o.hold){ const wv = Math.floor(G.clk * 8) % 2; R(ctx, L.shirt, hx - 3, tt - 2, 2, 3); R(ctx, skin, hx - 4 - wv, tt - 5, 2, 3); }
  return hy - 2;
}

// Dessine un personnage debout, pieds en (fx, fy). Renvoie le haut de la tête.
export function drawPerson(L, fx, fy, o){
  const f = o.facing || 0, fm = o.frame || 0;
  const X = Math.round(fx), Y = Math.round(fy);
  const bodyH = L.tall ? 10 : 8;
  const skinS = shade(L.skin, -.18), skinH = shade(L.skin, .14);
  const shirtH = L.shirtH || shade(L.shirt, .18), pantsS = shade(L.pants, -.22), shoeH = shade(L.shoes, .22);
  const blink = !RM && !L.kind && (o.mood || 'ok') !== 'angry' && ((G.clk + (L.seed || 0)) % 4.8) < .11;
  const x0 = X - 4, legH = L.legH, lt = Y - legH, tt = lt - bodyH, hx = X - 5, hy = tt - 9;
  const liftL = fm === 1 ? 1 : 0, liftR = fm === 2 ? 1 : 0;
  // jambes & chaussures détaillées
  R(ctx, L.pants, x0 + 1, lt, 3, legH - 1 - liftL); R(ctx, pantsS, x0 + 3, lt, 1, legH - 1 - liftL);
  R(ctx, L.shoes, x0 + 1 + (liftL ? f : 0), Y - 1 - liftL, 3, 1); R(ctx, shoeH, x0 + 1 + (liftL ? f : 0), Y - 1 - liftL, 1, 1);
  R(ctx, L.pants, x0 + 4, lt, 3, legH - 1 - liftR); R(ctx, pantsS, x0 + 6, lt, 1, legH - 1 - liftR);
  R(ctx, L.shoes, x0 + 4 + (liftR ? f : 0), Y - 1 - liftR, 3, 1); R(ctx, shoeH, x0 + 4 + (liftR ? f : 0), Y - 1 - liftR, 1, 1);
  R(ctx, 'rgba(0,0,0,.28)', x0 + 4, lt, 1, legH - 1 - liftR);
  if (L.dress){ R(ctx, L.shirt, x0, lt, 8, 2); R(ctx, shirtH, x0, lt, 2, 2); R(ctx, L.shirtS, x0 - 1, lt + 2, 10, 1); }
  // buste avec volume, lumière latérale & ceinture/ourlet
  R(ctx, L.shirt, x0, tt, 8, bodyH);
  R(ctx, shirtH, x0, tt, 2, bodyH - 1);
  R(ctx, L.shirtS, x0 + 6, tt, 2, bodyH); R(ctx, L.shirtS, x0, tt + bodyH - 1, 8, 1);
  if (!L.kind || L.kind === 'PUNK'){ R(ctx, L.skin, x0 + 3, tt, 2, 1); R(ctx, skinS, x0 + 3, tt, 2, 1); }
  // Accessoires vestimentaires variés pour les usagers ordinaires
  if (!L.kind && L.acc){
    if (L.acc === 'scarf'){
      R(ctx, L.accC, x0, tt, 8, 2); R(ctx, shade(L.accC, .22), x0 + 1, tt, 5, 1);
      R(ctx, L.accC, x0 + 5, tt + 2, 2, 3); R(ctx, shade(L.accC, -.24), x0 + 6, tt + 2, 1, 3);
    } else if (L.acc === 'vest'){
      const vc = shade(L.pants, .12);
      R(ctx, vc, x0, tt, 3, bodyH - 1); R(ctx, vc, x0 + 5, tt, 3, bodyH - 1);
      R(ctx, shade(vc, -.25), x0 + 2, tt + 1, 1, bodyH - 2); R(ctx, shade(vc, -.25), x0 + 5, tt + 1, 1, bodyH - 2);
    } else if (L.acc === 'collar'){
      R(ctx, '#f8f2e2', x0 + 2, tt, 1, 2); R(ctx, '#f8f2e2', x0 + 5, tt, 1, 2);
      R(ctx, L.accC, x0 + 3, tt + 1, 2, bodyH - 3);
    } else if (L.acc === 'stripes'){
      R(ctx, 'rgba(255,250,235,.32)', x0, tt + 2, 8, 1); R(ctx, 'rgba(255,250,235,.32)', x0, tt + 5, 8, 1);
    } else if (L.acc === 'bag'){
      for (let i = 0; i < 6; i++) R(ctx, '#4a2c18', x0 + 1 + i, tt + i, 1, 1);
      R(ctx, '#6e4222', x0 + 6, tt + bodyH - 3, 3, 3); R(ctx, '#e0b04a', x0 + 7, tt + bodyH - 2, 1, 1);
    }
  }
  if (L.badge){ R(ctx, '#fffaf0', x0 + 1, tt + 2, 2, 2); R(ctx, P.red, x0 + 1, tt + 2, 2, 1); }
  if (L.goth){ R(ctx, '#ece3f2', x0 + 1, tt, 2, 1); R(ctx, '#ece3f2', x0 + 5, tt, 2, 1); R(ctx, '#cfd0dc', x0 + 4, tt + 1, 1, 1); R(ctx, '#a67ad8', x0 + 4, tt + 2, 1, 1); R(ctx, '#6a4a7a', x0, tt + bodyH - 1, 8, 1); }
  if (L.catShirt){
    const k = '#231f2a', cx = x0 + 1, cy = tt + 2;
    R(ctx, k, cx, cy, 1, 1); R(ctx, k, cx + 4, cy, 1, 1); R(ctx, k, cx, cy + 1, 5, 3); R(ctx, k, cx + 1, cy + 4, 3, 1);
    R(ctx, '#ffd24a', cx + 1, cy + 2, 1, 1); R(ctx, '#ffd24a', cx + 3, cy + 2, 1, 1); R(ctx, '#ff8fa3', cx + 2, cy + 3, 1, 1);
  }
  if (L.kind) bodyExtras(L, x0, tt, bodyH, lt, Y);
  // bras (et ce que la personne tient)
  if (!o.hold && L.armsOut){
    const d = f || 1, ax = d > 0 ? x0 + 6 : x0 - 4;
    if (o.noArm) R(ctx, L.shirtS, d > 0 ? x0 + 8 : x0 - 2, tt + 1, 2, 2);
    else { R(ctx, L.shirtS, ax, tt + 1, 6, 2); R(ctx, L.skin, d > 0 ? ax + 6 : ax - 2, tt + 1, 2, 2); }
  } else if (o.hold){
    R(ctx, L.shirt, x0 - 1, tt + 1, 2, 4); R(ctx, L.shirtS, x0 + 7, tt + 1, 2, o.noArm ? 2 : 4);
    if (o.hold === 'books'){
      const bk = o.books || [], n = Math.min(bk.length, 4);
      for (let i = 0; i < n; i++){ const by = tt + 5 - i * 2; R(ctx, bk[i], x0 + 1, by, 6, 2); R(ctx, 'rgba(255,255,255,.42)', x0 + 1, by, 6, 1); R(ctx, P.paper, f < 0 ? x0 + 1 : x0 + 6, by, 1, 2); }
    } else if (o.hold === 'id'){ R(ctx, '#fffaf0', x0 + 2, tt + 3, 5, 4); R(ctx, P.blue, x0 + 2, tt + 3, 5, 1); R(ctx, P.ink, x0 + 3, tt + 5, 1, 1); }
    else if (o.hold === 'phone'){ R(ctx, P.ink, x0 + 3, tt + 2, 3, 5); R(ctx, '#9fd3e6', x0 + 3, tt + 3, 3, 3); R(ctx, '#ffffff', x0 + 3, tt + 3, 1, 1); }
    R(ctx, L.skin, x0 - 1, tt + 5, 2, 2); if (!o.noArm) R(ctx, L.skin, x0 + 7, tt + 5, 2, 2);
  } else if (o.arms === 'up'){
    R(ctx, L.shirt, x0 - 2, tt, 2, 2); R(ctx, L.shirtS, x0 + 8, tt, 2, 2);
    R(ctx, L.skin, x0 - 3, tt - 4, 2, 5); R(ctx, L.skin, x0 + 9, tt - 4, 2, 5);
    R(ctx, L.skin, x0 - 4, tt - 6, 3, 2); R(ctx, L.skin, x0 + 9, tt - 6, 3, 2);
  } else {
    if (o.wave){ const wv = Math.floor(G.clk * 8) % 2; R(ctx, L.shirt, x0 - 2, tt - 1, 2, 3); R(ctx, L.skin, x0 - 3 - wv, tt - 4, 2, 3); }
    else { R(ctx, L.shirt, x0 - 2, tt + 1, 2, 5); R(ctx, L.skin, x0 - 2, tt + 6 - (fm === 1 ? 1 : 0), 2, 1); }
    R(ctx, L.shirtS, x0 + 8, tt + 1, 2, 5); R(ctx, L.skin, x0 + 8, tt + 6 - (fm === 2 ? 1 : 0), 2, 1);
    if (L.tee){ R(ctx, L.skin, x0 - 2, tt + 3, 2, 3); R(ctx, L.skin, x0 + 8, tt + 3, 2, 3); }
  }
  // tête ombrée (front lumineux, menton & côté ombrés)
  R(ctx, L.skin, hx + 1, hy + 1, 8, 8); R(ctx, L.skin, hx, hy + 2, 10, 6);
  R(ctx, skinH, hx + 2, hy + 2, 4, 1);
  R(ctx, skinS, hx + 2, hy + 8, 6, 1);
  R(ctx, skinS, f >= 0 ? hx : hx + 9, hy + 3, 1, 4);
  if (L.beard){ R(ctx, L.hair, hx + 1, hy + 6, 8, 2); R(ctx, L.hair, hx + 2, hy + 8, 6, 1); }
  drawHair(L, hx, hy, f);
  if (L.rose){ const rx = f < 0 ? hx + 8 : hx; R(ctx, '#8a2038', rx, hy - 1, 2, 2); R(ctx, '#e0607a', rx, hy - 1, 1, 1); R(ctx, '#4f7a48', f < 0 ? rx + 2 : rx - 1, hy, 1, 1); }
  const ex = hx + 2 + f, ey = hy + 4, mood = o.mood || 'ok';
  if (L.glasses && L.thinGlasses){
    const gc = L.glassesC;
    R(ctx, gc, ex - 1, ey - 1, 3, 1); R(ctx, gc, ex + 3, ey - 1, 3, 1); R(ctx, gc, ex + 2, ey, 1, 1);
    R(ctx, gc, ex - 2, ey - 2, 1, 1); R(ctx, gc, ex + 6, ey - 2, 1, 1);
    R(ctx, 'rgba(106,42,72,.35)', ex - 1, ey + 2, 3, 1); R(ctx, 'rgba(106,42,72,.35)', ex + 3, ey + 2, 3, 1);
    R(ctx, P.ink, ex, ey, 1, blink ? 1 : 2); R(ctx, P.ink, ex + 4, ey, 1, blink ? 1 : 2);
  }
  else if (L.glasses){ R(ctx, L.glassesC, ex - 1, ey - 1, 3, 3); R(ctx, L.glassesC, ex + 3, ey - 1, 3, 3); R(ctx, '#e2f4fa', ex, ey, 1, 1); R(ctx, '#e2f4fa', ex + 4, ey, 1, 1); R(ctx, P.ink, ex, ey, 1, 1); R(ctx, P.ink, ex + 4, ey, 1, 1); R(ctx, L.glassesC, ex + 2, ey - 1, 1, 1); }
  else if (blink){ R(ctx, P.ink, ex, ey + 1, 1, 1); R(ctx, P.ink, ex + 4, ey + 1, 1, 1); }
  else { R(ctx, P.ink, ex, ey, 1, 2); R(ctx, P.ink, ex + 4, ey, 1, 2); }
  const mx = hx + 4 + f, my = hy + 7, mc = L.lips || P.ink;
  if (L.blush){ R(ctx, 'rgba(233,120,130,.4)', hx + 1, hy + 6, 1, 1); R(ctx, 'rgba(233,120,130,.4)', hx + 8, hy + 6, 1, 1); }
  if (L.smile && mood === 'happy'){ R(ctx, mc, mx - 1, my, 4, 1); R(ctx, mc, mx - 2, my - 1, 1, 1); R(ctx, mc, mx + 3, my - 1, 1, 1); R(ctx, 'rgba(233,120,130,.55)', hx + 1, hy + 6, 2, 1); R(ctx, 'rgba(233,120,130,.55)', hx + 7, hy + 6, 2, 1); }
  else if (L.smile && mood === 'angry'){ R(ctx, mc, mx, my - 1, 2, 2); R(ctx, P.ink, ex, ey - 2, 2, 1); R(ctx, P.ink, ex + 3, ey - 2, 2, 1); R(ctx, '#9fd3e6', hx + 9, hy + 2, 1, 2); }
  else if (L.smile){ R(ctx, mc, mx, my, 2, 1); R(ctx, mc, mx - 1, my - 1, 1, 1); R(ctx, mc, mx + 2, my - 1, 1, 1); }
  else if (mood === 'happy'){ R(ctx, mc, mx, my, 2, 1); R(ctx, mc, mx - 1, my - 1, 1, 1); R(ctx, mc, mx + 2, my - 1, 1, 1); R(ctx, 'rgba(233,120,120,.55)', hx + 1, hy + 6, 1, 1); R(ctx, 'rgba(233,120,120,.55)', hx + 8, hy + 6, 1, 1); }
  else if (mood === 'angry'){ R(ctx, mc, mx, my - 1, 2, 1); R(ctx, mc, mx - 1, my, 1, 1); R(ctx, mc, mx + 2, my, 1, 1); R(ctx, P.ink, ex - 1, ey - 2, 2, 1); R(ctx, P.ink, ex + 4, ey - 2, 2, 1); R(ctx, 'rgba(217,82,63,.5)', hx + 1, hy + 6, 2, 1); R(ctx, 'rgba(217,82,63,.5)', hx + 7, hy + 6, 2, 1); }
  else R(ctx, mc, mx, my, 2, 1);
  if (L.kind) headExtras(L, hx, hy, ex, ey, mx, my);
  return hy;
}
