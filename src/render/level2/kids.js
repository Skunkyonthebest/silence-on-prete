// Sprites 2× HD LucasArts des enfants du Niveau 2 (normaux, bébés, vampires, loups-garous, fantômes, aliens)
import { P } from '../../data/palette.js';
import { coolBeatHz } from '../../engine/jukebox.js';
import { S } from '../../engine/runtime.js';
import { RM, shade } from '../../engine/utils.js';
import { BOOK } from '../../entities/level2-kids.js';
import { COOL, G, K } from '../../entities/state.js';
import { R2, ctx } from '../canvas.js';
import { drawKidMoodFX, drawKidShadowHD2D } from './hd2d-actors.js';
export { kDrawBin, kDrawLib, kDrawTarget, kDrawWish } from './kids-ui.js';

const KID_INK = '#1c121e';

export function kidHair(L, hx, hy){
  const c = L.hair, hi = shade(c, .28), sh = shade(c, -.26);
  switch (L.style){
    case 'vamp':
      R2(ctx, KID_INK, hx - 0.5, hy - 1.5, 9, 4);
      R2(ctx, c, hx, hy - 1, 8, 3); R2(ctx, hi, hx + 1, hy - 1, 4.5, 1);
      R2(ctx, c, hx + 3, hy + 2, 2, 1.5); R2(ctx, sh, hx, hy + 2, 1, 2.5); R2(ctx, sh, hx + 7, hy + 2, 1, 2.5);
      return;
    case 'wolf':
      R2(ctx, KID_INK, hx - 0.5, hy - 3.5, 3, 3); R2(ctx, KID_INK, hx + 5.5, hy - 3.5, 3, 3);
      R2(ctx, c, hx, hy - 1, 8, 3); R2(ctx, hi, hx + 1.5, hy - 1, 4, 1);
      R2(ctx, c, hx, hy - 3, 2, 2.5); R2(ctx, '#c8947a', hx + 0.5, hy - 2, 1, 1);
      R2(ctx, c, hx + 6, hy - 3, 2, 2.5); R2(ctx, '#c8947a', hx + 6.5, hy - 2, 1, 1);
      return;
    case 'tuft':
      R2(ctx, KID_INK, hx + 2.5, hy - 2.5, 3, 2.5);
      R2(ctx, c, hx + 3, hy - 1.5, 2, 1.5); R2(ctx, hi, hx + 3.5, hy - 2, 1.5, 1);
      return;
    case 'curly':
      R2(ctx, KID_INK, hx - 1.5, hy - 3, 11, 5.5);
      R2(ctx, c, hx - 1, hy - 2, 10, 4); R2(ctx, hi, hx, hy - 2, 6, 1.5);
      for (let i = 0; i < 5; i++) R2(ctx, i % 2 ? hi : c, hx - 1 + i * 2, hy - 2.8, 1.5, 1.2);
      R2(ctx, sh, hx - 1, hy + 2, 1, 2.5); R2(ctx, sh, hx + 8, hy + 2, 1, 2.5);
      return;
  }
  R2(ctx, KID_INK, hx - 0.5, hy - 1.5, 9, 4);
  R2(ctx, c, hx + 1, hy - 1, 6, 1.5); R2(ctx, c, hx, hy, 8, 2); R2(ctx, hi, hx + 1, hy - 1, 4, 1);
  R2(ctx, sh, hx, hy + 2, 1, 2); R2(ctx, sh, hx + 7, hy + 2, 1, 1.5);
  if (L.style === 'pig'){
    R2(ctx, KID_INK, hx - 2.5, hy + 1.5, 3, 4); R2(ctx, KID_INK, hx + 7.5, hy + 1.5, 3, 4);
    R2(ctx, c, hx - 2, hy + 2, 2, 3); R2(ctx, c, hx + 8, hy + 2, 2, 3);
    R2(ctx, '#ff685c', hx - 1, hy + 1, 1, 1); R2(ctx, '#ff685c', hx + 8, hy + 1, 1, 1);
  }
  if (L.style === 'bun'){
    R2(ctx, KID_INK, hx + 1.5, hy - 3.5, 5, 3);
    R2(ctx, c, hx + 2, hy - 3, 4, 2); R2(ctx, hi, hx + 2.5, hy - 3, 2, 1);
  }
}

export function alienHead(L, hx, hy, mood){
  const s = L.skin, hi = shade(s, .30), d = L.skinS, E = '#120c1c';
  R2(ctx, KID_INK, hx - 1.5, hy - 1, 11, 5.5); R2(ctx, KID_INK, hx + 0.5, hy - 2.5, 7, 9);
  R2(ctx, s, hx + 1, hy - 2, 6, 1.5); R2(ctx, s, hx, hy - 1, 8, 1.5); R2(ctx, s, hx - 1, hy, 10, 3);
  R2(ctx, s, hx, hy + 3, 8, 2); R2(ctx, s, hx + 1, hy + 5, 6, 1); R2(ctx, s, hx + 2, hy + 6, 4, 1);
  R2(ctx, hi, hx + 1.5, hy - 2, 3.5, 1); R2(ctx, hi, hx + 0.5, hy - 1, 2.5, 1);
  R2(ctx, d, hx + 6, hy - 1, 2, 1.5); R2(ctx, d, hx + 7, hy + 3, 1, 2);
  const glow = Math.floor(G.clk * 4 + hx) % 2 ? '#ffe95a' : '#fff8cc';
  R2(ctx, d, hx + 1, hy - 5, 1, 3); R2(ctx, d, hx + 6, hy - 5, 1, 3);
  R2(ctx, 'rgba(255,244,120,.32)', hx - 1, hy - 8, 4, 4); R2(ctx, 'rgba(255,244,120,.32)', hx + 5, hy - 8, 4, 4);
  R2(ctx, glow, hx, hy - 7, 2, 2); R2(ctx, glow, hx + 6, hy - 7, 2, 2);
  R2(ctx, '#ffffff', hx + 0.5, hy - 7, 0.8, 0.8); R2(ctx, '#ffffff', hx + 6.5, hy - 7, 0.8, 0.8);
  if (mood === 'read'){ R2(ctx, E, hx, hy + 2, 3, 1); R2(ctx, E, hx + 5, hy + 2, 3, 1); }
  else {
    R2(ctx, E, hx, hy + 1, 3, 2); R2(ctx, E, hx + 1, hy + 3, 1.5, 1);
    R2(ctx, E, hx + 5, hy + 1, 3, 2); R2(ctx, E, hx + 6, hy + 3, 1.5, 1);
    R2(ctx, '#eafff4', hx + 0.5, hy + 1, 1, 1); R2(ctx, '#eafff4', hx + 5.5, hy + 1, 1, 1);
  }
  if (mood === 'sulk'){ R2(ctx, E, hx + 3, hy + 4.5, 2, 0.8); R2(ctx, E, hx + 2, hy + 5, 1, 0.8); R2(ctx, E, hx + 5, hy + 5, 1, 0.8); }
  else if (mood === 'shout') R2(ctx, '#3a1030', hx + 3, hy + 4, 2, 2);
  else { R2(ctx, E, hx + 3, hy + 5, 2, 0.8); R2(ctx, E, hx + 2, hy + 4.5, 1, 0.8); R2(ctx, E, hx + 5, hy + 4.5, 1, 0.8); }
}

export function kidHead(L, hx, hy, mood){
  if (L.style === 'alien') return alienHead(L, hx, hy, mood);
  const skS = shade(L.skin, -.18), skH = shade(L.skin, .16);
  const blink = !RM && mood === 'happy' && ((G.clk + (hx * .17)) % 4.6) < .10;
  R2(ctx, KID_INK, hx - 0.5, hy + 0.5, 9, 6); R2(ctx, KID_INK, hx + 0.5, hy - 0.5, 7, 8);
  R2(ctx, L.skin, hx + 1, hy, 6, 7); R2(ctx, L.skin, hx, hy + 1, 8, 5);
  R2(ctx, skH, hx + 1, hy + 1, 2.5, 2); R2(ctx, skS, hx + 6.5, hy + 2, 1.5, 4); R2(ctx, skS, hx + 2, hy + 6, 5, 1);
  kidHair(L, hx, hy);
  const ex = hx + 2.8, mx = hx + 3.8;
  if (mood === 'read' || blink){ R2(ctx, P.ink, ex, hy + 4, 1.5, 0.8); R2(ctx, P.ink, ex + 2.8, hy + 4, 1.5, 0.8); }
  else if (L.style === 'wolf'){
    R2(ctx, '#1c1208', ex - 0.2, hy + 2.8, 1.8, 2.2); R2(ctx, '#1c1208', ex + 2.6, hy + 2.8, 1.8, 2.2);
    R2(ctx, '#ffe44c', ex, hy + 3, 1.2, 1.8); R2(ctx, '#ffe44c', ex + 2.8, hy + 3, 1.2, 1.8);
  } else {
    R2(ctx, '#ffffff', ex - 0.2, hy + 3, 1.6, 2); R2(ctx, '#ffffff', ex + 2.6, hy + 3, 1.6, 2);
    R2(ctx, P.ink, ex + 0.2, hy + 3, 1.2, 2); R2(ctx, P.ink, ex + 3, hy + 3, 1.2, 2);
    R2(ctx, '#ffffff', ex + 0.2, hy + 3, 0.6, 0.6); R2(ctx, '#ffffff', ex + 3, hy + 3, 0.6, 0.6);
  }
  if (mood === 'sulk'){ R2(ctx, P.ink, mx, hy + 5.2, 2, 0.8); R2(ctx, P.ink, mx - 0.8, hy + 5.8, 1, 0.8); R2(ctx, P.ink, mx + 1.8, hy + 5.8, 1, 0.8); }
  else if (mood === 'shout') R2(ctx, '#8a2a22', mx, hy + 5, 2, 2);
  else { R2(ctx, P.ink, mx, hy + 5.8, 2, 0.8); R2(ctx, P.ink, mx - 0.8, hy + 5.2, 1, 0.8); R2(ctx, P.ink, mx + 1.8, hy + 5.2, 1, 0.8); }
  R2(ctx, 'rgba(244,120,126,.55)', hx + 1, hy + 5, 1.2, 0.8); R2(ctx, 'rgba(244,120,126,.55)', hx + 6.8, hy + 5, 1.2, 0.8);
  if (L.style === 'vamp' || L.style === 'wolf'){ R2(ctx, '#ffffff', mx, hy + 6.5, 0.8, 1); R2(ctx, '#ffffff', mx + 1.2, hy + 6.5, 0.8, 1); }
}

export function kDrawStand(k, X, Y){
  const L = k.look, moving = (k.state === 'run' && K.freeze <= 0 && G.state === 'play') || (k.state === 'leave' && k.kind !== 'ALIEN');
  const fm = moving ? (Math.floor(k.anim * (k.kind === 'AGITE' ? 12 : 9)) % 2) + 1 : 0;
  const hop = k.kind === 'AGITE' && moving ? Math.round(Math.abs(Math.sin(k.anim * 7)) * 4) / 2 : 0;
  const y = Y - hop, x0 = X - 3;
  if (k.kind === 'FANTOME'){
    const c = '#f6f4ec', hi = '#ffffff', s = '#bfc8dc', b = Math.round(Math.sin(k.anim * 5) * 2) / 2;
    R2(ctx, '#3a425c', x0 - 0.5, y - 16.5 + b, 9, 15); R2(ctx, '#3a425c', x0 + 0.5, y - 17.5 + b, 7, 1.5);
    R2(ctx, c, x0 + 1, y - 17 + b, 6, 1.5); R2(ctx, c, x0, y - 16 + b, 8, 14);
    R2(ctx, hi, x0 + 0.5, y - 16 + b, 2.5, 11.5); R2(ctx, s, x0 + 5.5, y - 16 + b, 2.5, 14);
    for (let i = 0; i < 4; i++) R2(ctx, i === 3 ? s : c, x0 + i * 2 + (fm === 1 ? 0.5 : 0), y - 2 + b, 1.5, 1.2);
    R2(ctx, '#1b1024', x0 + 2.5, y - 13 + b, 1.5, 2.2); R2(ctx, '#1b1024', x0 + 5.5, y - 13 + b, 1.5, 2.2);
    R2(ctx, '#1b1024', x0 + 3.8, y - 9 + b, 2, 1.2);
    R2(ctx, L.shoes, x0 + 1, y - 1, 2, 1); R2(ctx, L.shoes, x0 + 5, y - 1, 2, 1);
    return y - 17;
  }
  if (L.style === 'vamp'){
    R2(ctx, '#0c0812', x0 - 2.5, y - 9.5, 11, 9);
    R2(ctx, '#1e162a', x0 - 2, y - 9, 10, 8); R2(ctx, '#423258', x0 - 2, y - 9, 1.5, 7);
    R2(ctx, '#b82e24', x0 - 1, y - 8, 1.2, 6); R2(ctx, '#b82e24', x0 + 5.8, y - 8, 1.2, 6);
    R2(ctx, '#f05644', x0 - 1, y - 8, 1.2, 2); R2(ctx, '#f05644', x0 + 5.8, y - 8, 1.2, 2);
  }
  if (L.style === 'wolf'){ R2(ctx, KID_INK, x0 - 2.5, y - 5.5, 3, 3); R2(ctx, '#4a3526', x0 - 2, y - 5, 2, 2); R2(ctx, '#94725a', x0 - 2, y - 5, 1, 1); }
  if (!L.style && (k.id % 3 === 0)){ R2(ctx, KID_INK, x0 - 2.5, y - 8.5, 3, 5); R2(ctx, '#4e2c18', x0 - 2, y - 8, 2, 4); R2(ctx, '#e4b64c', x0 - 2, y - 7, 1.2, 1); }
  R2(ctx, KID_INK, x0 - 0.5, y - 3.5, 6.5, 3.8);
  R2(ctx, L.pants, x0, y - 3, 2, 3 - (fm === 1 ? 1 : 0)); R2(ctx, L.pants, x0 + 3.5, y - 3, 2, 3 - (fm === 2 ? 1 : 0));
  R2(ctx, L.shoes, x0 + (fm === 1 ? 0.5 : 0), y - 1 - (fm === 1 ? 0.8 : 0), 2.5, 1.2);
  R2(ctx, L.shoes, x0 + 3 + (fm === 2 ? 0.5 : 0), y - 1 - (fm === 2 ? 0.8 : 0), 2.5, 1.2);
  R2(ctx, KID_INK, x0 - 0.5, y - 8.5, 7, 6);
  R2(ctx, L.shirt, x0, y - 8, 6, 5); R2(ctx, shade(L.shirt, .26), x0, y - 8, 4, 1.2); R2(ctx, L.shirtS, x0 + 4, y - 8, 2, 5);
  if (L.style === 'alien'){ R2(ctx, '#ff5a8a', x0 + 1, y - 7, 2, 1); R2(ctx, '#7a8ea4', x0, y - 4, 6, 1); R2(ctx, '#fff080', x0 + 2, y - 4, 2, 1); }
  if (L.skirt){ R2(ctx, KID_INK, x0 - 1.5, y - 4.5, 9, 3); R2(ctx, L.shirt, x0 - 1, y - 4, 8, 2); R2(ctx, L.shirtS, x0 + 5, y - 4, 2, 2); }
  if (k.state === 'grab'){
    R2(ctx, L.shirt, x0 + 5, y - 7, 3, 1.2); R2(ctx, L.skin, x0 + 8, y - 7, 1.2, 2);
    R2(ctx, L.shirtS, x0 + 5, y - 5, 3, 1.2); R2(ctx, L.skin, x0 + 8, y - 5, 1.2, 1.2);
  } else {
    const s = fm === 1 ? 1 : fm === 2 ? -1 : 0;
    R2(ctx, L.shirtS, x0 - 1.2, y - 7 - (s > 0 ? 1 : 0), 1.2, 3); R2(ctx, L.skin, x0 - 1.2, y - 4 - (s > 0 ? 1 : 0), 1.2, 1.2);
    R2(ctx, L.shirtS, x0 + 6, y - 7 - (s < 0 ? 1 : 0), 1.2, 3); R2(ctx, L.skin, x0 + 6, y - 4 - (s < 0 ? 1 : 0), 1.2, 1.2);
  }
  kidHead(L, x0 - 1, y - 15, k.kind === 'AGITE' && moving ? 'shout' : k.state === 'leave' && k.kind === 'ALIEN' ? 'read' : 'happy');
  return L.style === 'alien' ? y - 23 : y - 17;
}

export function kDrawBaby(k, X, Y){
  const L = k.look, moving = k.state === 'leave' || (k.state === 'run' && K.freeze <= 0 && k.pause <= 0 && G.state === 'play');
  const fm = moving ? (Math.floor(k.anim * (k.burst > 0 ? 10 : 6)) % 2) + 1 : 0, b = fm === 1 ? 0.8 : 0;
  R2(ctx, KID_INK, X - 7.5, Y - 7.5 + b, 11, 4);
  R2(ctx, L.shirt, X - 5, Y - 7 + b, 8, 3); R2(ctx, shade(L.shirt, .26), X - 4, Y - 7 + b, 5, 1);
  R2(ctx, '#f8f8f2', X - 7, Y - 7 + b, 2.5, 3); R2(ctx, '#d4d4c8', X - 7, Y - 5 + b, 2.5, 1);
  R2(ctx, L.shirtS, X - 5 + (fm === 2 ? 1 : 0), Y - 4, 2, 3); R2(ctx, L.skin, X - 6, Y - 2, 1.2, 1.2);
  R2(ctx, L.shirtS, X + 1 + (fm === 1 ? 1 : 0), Y - 4, 1.5, 4); R2(ctx, L.skin, X + 1 + (fm === 1 ? 1 : 0), Y - 1, 1.5, 1.2);
  R2(ctx, KID_INK, X + 0.5, Y - 12.5 + b, 9, 7);
  R2(ctx, L.skin, X + 2, Y - 12 + b, 6, 6); R2(ctx, L.skin, X + 1, Y - 11 + b, 8, 4); R2(ctx, shade(L.skin, .18), X + 2, Y - 12 + b, 3.5, 1);
  R2(ctx, L.hair, X + 4, Y - 13 + b, 2, 1); R2(ctx, shade(L.hair, .24), X + 5, Y - 13.8 + b, 1, 1);
  R2(ctx, P.ink, X + 6, Y - 10 + b, 1.2, 1.5); R2(ctx, '#ffffff', X + 6, Y - 10 + b, 0.5, 0.5);
  R2(ctx, '#58b4ec', X + 8.8, Y - 8 + b, 1.5, 2); R2(ctx, '#bde8ff', X + 8.8, Y - 8 + b, 1, 1);
  R2(ctx, 'rgba(244,120,126,.55)', X + 5, Y - 8 + b, 1.2, 0.8);
  return Y - 15;
}

export function kDrawSit(k, X, Y){
  const L = k.look, x0 = X - 3, baby = k.kind === 'BEBE';
  if (k.kind === 'FANTOME'){
    R2(ctx, '#3a425c', x0 - 0.5, Y - 12.5, 9, 12.5);
    R2(ctx, '#f6f4ec', x0 + 1, Y - 12, 6, 1.5); R2(ctx, '#f6f4ec', x0, Y - 11, 8, 11);
    R2(ctx, '#ffffff', x0 + 0.5, Y - 11, 2.5, 9); R2(ctx, '#c0c8dc', x0 + 5.5, Y - 11, 2.5, 11);
    R2(ctx, '#1b1024', x0 + 2.5, Y - 9, 1.5, 2); R2(ctx, '#1b1024', x0 + 5.5, Y - 9, 1.5, 2);
  } else {
    if (L.style === 'vamp'){ R2(ctx, '#14101a', x0 - 2, Y - 7, 9, 7); R2(ctx, '#b82e24', x0 - 1, Y - 6, 1.2, 5); }
    if (baby){ R2(ctx, '#f8f8f2', x0, Y - 3, 6, 3); R2(ctx, L.skin, x0 + 6, Y - 2, 2, 1.2); }
    else { R2(ctx, L.pants, x0 + 1, Y - 2.2, 6, 2.2); R2(ctx, L.shoes, x0 + 7, Y - 3, 1.5, 3); }
    R2(ctx, KID_INK, x0 - 0.5, Y - 7.5, 7, 6);
    R2(ctx, L.shirt, x0, Y - 7, 6, 5); R2(ctx, shade(L.shirt, .24), x0, Y - 7, 4, 1.2); R2(ctx, L.shirtS, x0 + 4, Y - 7, 2, 5);
    if (L.style === 'alien') R2(ctx, '#ff5a8a', x0 + 1, Y - 6, 2, 1);
    kidHead(L, x0 - 1, Y - 14, k.state === 'sulk' ? 'sulk' : k.state === 'read' ? 'read' : 'happy');
  }
  if (k.book){
    const c = BOOK[k.book].color;
    if (k.state === 'sulk'){ R2(ctx, '#1e1218', x0 - 4, Y - 7, 5, 6); R2(ctx, c, x0 - 3.5, Y - 6.5, 4, 5); }
    else {
      R2(ctx, '#1e1218', x0 + 1, Y - 10, 9, 6);
      R2(ctx, c, x0 + 1.5, Y - 9.5, 8, 5); R2(ctx, '#fffdf6', x0 + 2.5, Y - 9, 6, 3.5);
      R2(ctx, 'rgba(35,26,20,.38)', x0 + 5, Y - 9, 0.8, 3.5);
    }
  }
  return Y - 15;
}

export function kDrawKid(k){
  const dancing = COOL.playingLv > 0 && !k.zombified;
  const hop = dancing ? Math.round(Math.abs(Math.sin(G.clk * coolBeatHz() + (k.id || 0))) * 7) / 2 : 0;
  const agHop = k.kind === 'AGITE' && k.state === 'run' && K.freeze <= 0 && G.state === 'play' ? Math.abs(Math.sin(k.anim * 7)) * 2 : 0;
  const X = Math.round(k.x), Y0 = Math.round(k.y), Y = Y0 - hop;
  const mirror = dancing && k.state !== 'run' ? (Math.floor(G.clk * 3.5 + (k.id || 0)) % 2 === 1) : (k.state === 'leave');
  if (!k.venomBlown) drawKidShadowHD2D(k, X, Y0, hop + agHop, k.kind === 'BEBE');
  if (k.kind === 'ALIEN' && k.state === 'run' && k.tp < .55 && K.freeze <= 0 && G.state === 'play' && Math.floor(k.anim * 16) % 2) ctx.globalAlpha = .3;
  if (k.venomBlown){
    ctx.save(); ctx.translate(X * S, (Y - 8) * S); ctx.rotate(k.spinA || 0); ctx.translate(-X * S, -(Y - 8) * S);
  } else if (mirror){
    ctx.save(); ctx.translate((2 * X + 1) * S, 0); ctx.scale(-1, 1);
  }
  let top;
  if (k.state === 'read' || k.state === 'sulk' || k.state === 'story') top = kDrawSit(k, X, Y);
  else if (k.kind === 'BEBE') top = kDrawBaby(k, X, Y);
  else top = kDrawStand(k, X, Y);
  if (k.venomBlown || mirror) ctx.restore();
  ctx.globalAlpha = 1;
  k.top = top;
  if (!k.venomBlown) drawKidMoodFX(k);
}
