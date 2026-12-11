import { BOOKS, K_LIB, K_MAX } from '../../data/level2-config.js';
import { AGENT, P } from '../../data/palette.js';
import { drawAuraPixels, getAuraInfo } from '../../engine/aura.js';
import { coolBeatHz } from '../../engine/jukebox.js';
import { S } from '../../engine/runtime.js';
import { RM, shade } from '../../engine/utils.js';
import { BOOK } from '../../entities/level2-kids.js';
import { COOL, G, K } from '../../entities/state.js';
import { R, ctx } from '../canvas.js';
import { drawHeroine } from '../level1/characters.js';
import { drawKidMoodFX, drawKidShadowHD2D, drawLibShadowHD2D, drawSelectedBinGlow } from './hd2d-actors.js';

export function kidHair(L, hx, hy){
  const c = L.hair, hi = shade(c, .26), sh = shade(c, -.24);
  switch (L.style){
    case 'vamp':
      R(ctx, c, hx, hy - 1, 8, 3); R(ctx, hi, hx + 1, hy - 1, 4, 1);
      R(ctx, c, hx + 3, hy + 2, 2, 1); R(ctx, sh, hx, hy + 2, 1, 2); R(ctx, sh, hx + 7, hy + 2, 1, 2);
      return;
    case 'wolf':
      R(ctx, c, hx, hy - 1, 8, 3); R(ctx, c, hx, hy - 3, 2, 2); R(ctx, '#b88a72', hx + 1, hy - 2, 1, 1);
      R(ctx, c, hx + 6, hy - 3, 2, 2); R(ctx, '#b88a72', hx + 6, hy - 2, 1, 1);
      return;
    case 'tuft':
      R(ctx, c, hx + 3, hy - 1, 2, 1); R(ctx, hi, hx + 4, hy - 2, 1, 1);
      return;
    case 'curly':
      R(ctx, c, hx - 1, hy - 2, 10, 4); R(ctx, hi, hx, hy - 2, 6, 1);
      for (let i = 0; i < 5; i++) R(ctx, i % 2 ? hi : c, hx - 1 + i * 2, hy - 3, 1, 1);
      R(ctx, sh, hx - 1, hy + 2, 1, 2); R(ctx, sh, hx + 8, hy + 2, 1, 2);
      return;
  }
  R(ctx, c, hx + 1, hy - 1, 6, 1); R(ctx, c, hx, hy, 8, 2); R(ctx, hi, hx + 1, hy - 1, 4, 1); R(ctx, sh, hx, hy + 2, 1, 2);
  if (L.style === 'pig'){
    R(ctx, c, hx - 2, hy + 2, 2, 3); R(ctx, c, hx + 8, hy + 2, 2, 3);
    R(ctx, '#ff685c', hx - 1, hy + 1, 1, 1); R(ctx, '#ff685c', hx + 8, hy + 1, 1, 1);
  }
  if (L.style === 'bun'){ R(ctx, c, hx + 2, hy - 3, 4, 2); R(ctx, hi, hx + 3, hy - 3, 2, 1); }
}
export function alienHead(L, hx, hy, mood){
  const s = L.skin, hi = shade(s, .28), d = L.skinS, E = '#15101c';
  R(ctx, s, hx + 1, hy - 2, 6, 1); R(ctx, s, hx, hy - 1, 8, 1); R(ctx, s, hx - 1, hy, 10, 3);
  R(ctx, s, hx, hy + 3, 8, 2); R(ctx, s, hx + 1, hy + 5, 6, 1); R(ctx, s, hx + 2, hy + 6, 4, 1);
  R(ctx, hi, hx + 2, hy - 2, 3, 1); R(ctx, hi, hx + 1, hy - 1, 2, 1);
  R(ctx, d, hx + 6, hy - 1, 2, 1); R(ctx, d, hx + 7, hy + 3, 1, 2);
  const glow = Math.floor(G.clk * 4 + hx) % 2 ? '#ffe95a' : '#fff8cc';
  R(ctx, d, hx + 1, hy - 5, 1, 3); R(ctx, d, hx + 6, hy - 5, 1, 3);
  R(ctx, 'rgba(255,244,120,.32)', hx - 1, hy - 8, 4, 4); R(ctx, 'rgba(255,244,120,.32)', hx + 5, hy - 8, 4, 4);
  R(ctx, glow, hx, hy - 7, 2, 2); R(ctx, glow, hx + 6, hy - 7, 2, 2);
  R(ctx, '#ffffff', hx, hy - 7, 1, 1); R(ctx, '#ffffff', hx + 6, hy - 7, 1, 1);
  if (mood === 'read'){ R(ctx, E, hx, hy + 2, 3, 1); R(ctx, E, hx + 5, hy + 2, 3, 1); }
  else {
    R(ctx, E, hx, hy + 1, 3, 2); R(ctx, E, hx + 1, hy + 3, 1, 1); R(ctx, E, hx + 5, hy + 1, 3, 2); R(ctx, E, hx + 6, hy + 3, 1, 1);
    R(ctx, '#eafff4', hx + 1, hy + 1, 1, 1); R(ctx, '#eafff4', hx + 6, hy + 1, 1, 1);
  }
  if (mood === 'sulk'){ R(ctx, E, hx + 3, hy + 4, 2, 1); R(ctx, E, hx + 2, hy + 5, 1, 1); R(ctx, E, hx + 5, hy + 5, 1, 1); }
  else if (mood === 'shout') R(ctx, '#3a1030', hx + 3, hy + 4, 2, 2);
  else { R(ctx, E, hx + 3, hy + 5, 2, 1); R(ctx, E, hx + 2, hy + 4, 1, 1); R(ctx, E, hx + 5, hy + 4, 1, 1); }
}
export function kidHead(L, hx, hy, mood){
  if (L.style === 'alien') return alienHead(L, hx, hy, mood);
  const skS = shade(L.skin, -.18), skH = shade(L.skin, .16);
  const blink = !RM && mood === 'happy' && ((G.clk + (hx * .17)) % 4.6) < .10;
  R(ctx, L.skin, hx + 1, hy, 6, 7); R(ctx, L.skin, hx, hy + 1, 8, 5);
  R(ctx, skH, hx + 1, hy + 1, 2, 2); R(ctx, skS, hx + 7, hy + 2, 1, 4); R(ctx, skS, hx + 2, hy + 6, 5, 1);
  kidHair(L, hx, hy);
  const ex = hx + 3, mx = hx + 4;
  if (mood === 'read' || blink){ R(ctx, P.ink, ex, hy + 4, 1, 1); R(ctx, P.ink, ex + 3, hy + 4, 1, 1); }
  else if (L.style === 'wolf'){ R(ctx, '#ffe44c', ex, hy + 3, 1, 2); R(ctx, '#ffe44c', ex + 3, hy + 3, 1, 2); }
  else {
    R(ctx, P.ink, ex, hy + 3, 1, 2); R(ctx, P.ink, ex + 3, hy + 3, 1, 2);
    R(ctx, 'rgba(255,255,255,.78)', ex, hy + 3, 1, 1); R(ctx, 'rgba(255,255,255,.78)', ex + 3, hy + 3, 1, 1);
  }
  if (mood === 'sulk'){ R(ctx, P.ink, mx, hy + 5, 2, 1); R(ctx, P.ink, mx - 1, hy + 6, 1, 1); R(ctx, P.ink, mx + 2, hy + 6, 1, 1); }
  else if (mood === 'shout') R(ctx, '#8a2a22', mx, hy + 5, 2, 2);
  else { R(ctx, P.ink, mx, hy + 6, 2, 1); R(ctx, P.ink, mx - 1, hy + 5, 1, 1); R(ctx, P.ink, mx + 2, hy + 5, 1, 1); }
  R(ctx, 'rgba(244,120,126,.55)', hx + 1, hy + 5, 1, 1); R(ctx, 'rgba(244,120,126,.55)', hx + 7, hy + 5, 1, 1);
  if (L.style === 'vamp' || L.style === 'wolf'){ R(ctx, '#ffffff', mx, hy + 7, 1, 1); R(ctx, '#ffffff', mx + 1, hy + 7, 1, 1); }
}
export function kDrawStand(k, X, Y){
  const L = k.look, moving = (k.state === 'run' && K.freeze <= 0 && G.state === 'play') || (k.state === 'leave' && k.kind !== 'ALIEN');
  const fm = moving ? (Math.floor(k.anim * (k.kind === 'AGITE' ? 12 : 9)) % 2) + 1 : 0;
  const hop = k.kind === 'AGITE' && moving ? Math.round(Math.abs(Math.sin(k.anim * 7)) * 2) : 0;
  const y = Y - hop, x0 = X - 3;
  if (k.kind === 'FANTOME'){
    const c = '#f6f4ec', hi = '#ffffff', s = '#c6cedc', b = Math.round(Math.sin(k.anim * 5));
    R(ctx, c, x0 + 1, y - 17 + b, 6, 1); R(ctx, c, x0, y - 16 + b, 8, 14);
    R(ctx, hi, x0 + 1, y - 16 + b, 2, 11); R(ctx, s, x0 + 6, y - 16 + b, 2, 14);
    for (let i = 0; i < 4; i++) R(ctx, i === 3 ? s : c, x0 + i * 2 + (fm === 1 ? 1 : 0), y - 2 + b, 1, 1);
    R(ctx, '#1b1024', x0 + 3, y - 13 + b, 1, 2); R(ctx, '#1b1024', x0 + 6, y - 13 + b, 1, 2);
    R(ctx, '#1b1024', x0 + 4, y - 9 + b, 2, 1);
    R(ctx, L.shoes, x0 + 1, y - 1, 2, 1); R(ctx, L.shoes, x0 + 5, y - 1, 2, 1);
    return y - 17;
  }
  if (L.style === 'vamp'){
    R(ctx, '#14101a', x0 - 2, y - 9, 10, 8);
    R(ctx, '#382a46', x0 - 2, y - 9, 1, 7);
    R(ctx, '#b82e24', x0 - 1, y - 8, 1, 6); R(ctx, '#b82e24', x0 + 6, y - 8, 1, 6);
    R(ctx, '#e84c3c', x0 - 1, y - 8, 1, 2); R(ctx, '#e84c3c', x0 + 6, y - 8, 1, 2);
  }
  if (L.style === 'wolf'){ R(ctx, '#4a3526', x0 - 2, y - 5, 2, 2); R(ctx, '#8c6d56', x0 - 2, y - 5, 1, 1); }
  if (!L.style && (k.id % 3 === 0)){ R(ctx, '#4e2c18', x0 - 2, y - 8, 2, 4); R(ctx, '#e0b04a', x0 - 2, y - 7, 1, 1); }
  R(ctx, L.pants, x0, y - 3, 2, 3 - (fm === 1 ? 1 : 0)); R(ctx, L.pants, x0 + 3, y - 3, 2, 3 - (fm === 2 ? 1 : 0));
  R(ctx, L.shoes, x0 + (fm === 1 ? 1 : 0), y - 1 - (fm === 1 ? 1 : 0), 2, 1); R(ctx, L.shoes, x0 + 3 + (fm === 2 ? 1 : 0), y - 1 - (fm === 2 ? 1 : 0), 2, 1);
  R(ctx, L.shirt, x0, y - 8, 6, 5); R(ctx, shade(L.shirt, .22), x0, y - 8, 4, 1); R(ctx, L.shirtS, x0 + 4, y - 8, 2, 5);
  if (L.style === 'alien'){ R(ctx, '#ff5a8a', x0 + 1, y - 7, 2, 1); R(ctx, '#7a8ea4', x0, y - 4, 6, 1); R(ctx, '#fff080', x0 + 2, y - 4, 2, 1); }
  if (L.skirt){ R(ctx, L.shirt, x0 - 1, y - 4, 8, 2); R(ctx, L.shirtS, x0 + 5, y - 4, 2, 2); }
  if (k.state === 'grab'){ R(ctx, L.shirt, x0 + 5, y - 7, 3, 1); R(ctx, L.skin, x0 + 8, y - 7, 1, 2); R(ctx, L.shirtS, x0 + 5, y - 5, 3, 1); R(ctx, L.skin, x0 + 8, y - 5, 1, 1); }
  else { const s = fm === 1 ? 1 : fm === 2 ? -1 : 0; R(ctx, L.shirtS, x0 - 1, y - 7 - (s > 0 ? 1 : 0), 1, 3); R(ctx, L.skin, x0 - 1, y - 4 - (s > 0 ? 1 : 0), 1, 1); R(ctx, L.shirtS, x0 + 6, y - 7 - (s < 0 ? 1 : 0), 1, 3); R(ctx, L.skin, x0 + 6, y - 4 - (s < 0 ? 1 : 0), 1, 1); }
  kidHead(L, x0 - 1, y - 15, k.kind === 'AGITE' && moving ? 'shout' : k.state === 'leave' && k.kind === 'ALIEN' ? 'read' : 'happy');
  return L.style === 'alien' ? y - 23 : y - 17;
}
export function kDrawBaby(k, X, Y){
  const L = k.look, moving = k.state === 'leave' || (k.state === 'run' && K.freeze <= 0 && k.pause <= 0 && G.state === 'play');
  const fm = moving ? (Math.floor(k.anim * (k.burst > 0 ? 10 : 6)) % 2) + 1 : 0, b = fm === 1 ? 1 : 0;
  R(ctx, L.shirt, X - 5, Y - 7 + b, 8, 3); R(ctx, shade(L.shirt, .22), X - 4, Y - 7 + b, 5, 1);
  R(ctx, '#f8f8f2', X - 7, Y - 7 + b, 2, 3); R(ctx, '#d4d4c8', X - 7, Y - 5 + b, 2, 1);
  R(ctx, L.shirtS, X - 5 + (fm === 2 ? 1 : 0), Y - 4, 2, 3); R(ctx, L.skin, X - 6, Y - 2, 1, 1);
  R(ctx, L.shirtS, X + 1 + (fm === 1 ? 1 : 0), Y - 4, 1, 4); R(ctx, L.skin, X + 1 + (fm === 1 ? 1 : 0), Y - 1, 1, 1);
  R(ctx, L.skin, X + 2, Y - 12 + b, 6, 6); R(ctx, L.skin, X + 1, Y - 11 + b, 8, 4); R(ctx, shade(L.skin, .18), X + 2, Y - 12 + b, 3, 1);
  R(ctx, L.hair, X + 4, Y - 13 + b, 2, 1); R(ctx, shade(L.hair, .24), X + 5, Y - 14 + b, 1, 1);
  R(ctx, P.ink, X + 6, Y - 10 + b, 1, 1); R(ctx, '#58b4ec', X + 9, Y - 8 + b, 1, 2); R(ctx, '#bde8ff', X + 9, Y - 8 + b, 1, 1);
  R(ctx, 'rgba(244,120,126,.55)', X + 5, Y - 8 + b, 1, 1);
  return Y - 15;
}
export function kDrawSit(k, X, Y){
  const L = k.look, x0 = X - 3, baby = k.kind === 'BEBE';
  if (k.kind === 'FANTOME'){
    const c = '#f6f4ec';
    R(ctx, c, x0 + 1, Y - 12, 6, 1); R(ctx, c, x0, Y - 11, 8, 11);
    R(ctx, '#ffffff', x0 + 1, Y - 11, 2, 9); R(ctx, '#c6cedc', x0 + 6, Y - 11, 2, 11);
    R(ctx, '#1b1024', x0 + 3, Y - 9, 1, 2); R(ctx, '#1b1024', x0 + 6, Y - 9, 1, 2);
  } else {
    if (L.style === 'vamp'){ R(ctx, '#14101a', x0 - 2, Y - 7, 9, 7); R(ctx, '#b82e24', x0 - 1, Y - 6, 1, 5); }
    if (baby){ R(ctx, '#f8f8f2', x0, Y - 3, 6, 3); R(ctx, L.skin, x0 + 6, Y - 2, 2, 1); }
    else { R(ctx, L.pants, x0 + 1, Y - 2, 6, 2); R(ctx, L.shoes, x0 + 7, Y - 3, 1, 3); }
    R(ctx, L.shirt, x0, Y - 7, 6, 5); R(ctx, shade(L.shirt, .22), x0, Y - 7, 4, 1); R(ctx, L.shirtS, x0 + 4, Y - 7, 2, 5);
    if (L.style === 'alien') R(ctx, '#ff5a8a', x0 + 1, Y - 6, 2, 1);
    kidHead(L, x0 - 1, Y - 14, k.state === 'sulk' ? 'sulk' : k.state === 'read' ? 'read' : 'happy');
  }
  if (k.book){
    const c = BOOK[k.book].color;
    if (k.state === 'sulk'){ R(ctx, '#1e1218', x0 - 4, Y - 7, 5, 6); R(ctx, c, x0 - 3, Y - 6, 3, 4); }
    else {
      R(ctx, '#1e1218', x0 + 1, Y - 10, 9, 6);
      R(ctx, c, x0 + 2, Y - 9, 7, 4); R(ctx, '#fffdf6', x0 + 3, Y - 9, 5, 3); R(ctx, 'rgba(35,26,20,.38)', x0 + 5, Y - 9, 1, 3);
    }
  }
  return Y - 15;
}
export function kDrawKid(k){
  const dancing = COOL.playingLv > 0 && !k.zombified;
  const hop = dancing ? Math.round(Math.abs(Math.sin(G.clk * coolBeatHz() + (k.id || 0))) * 3.5) : 0;
  const agHop = k.kind === 'AGITE' && k.state === 'run' && K.freeze <= 0 && G.state === 'play' ? Math.abs(Math.sin(k.anim * 7)) * 2 : 0;
  const X = Math.round(k.x), Y0 = Math.round(k.y), Y = Y0 - hop;
  const mirror = dancing && k.state !== 'run' ? (Math.floor(G.clk * 3.5 + (k.id || 0)) % 2 === 1) : (k.state === 'leave');
  if (!k.venomBlown) drawKidShadowHD2D(k, X, Y0, hop + agHop, k.kind === 'BEBE');
  if (k.kind === 'ALIEN' && k.state === 'run' && k.tp < .55 && K.freeze <= 0 && G.state === 'play' && Math.floor(k.anim * 16) % 2) ctx.globalAlpha = .3;
  if (k.venomBlown){
    ctx.save();
    ctx.translate(X * S, (Y - 8) * S);
    ctx.rotate(k.spinA || 0);
    ctx.translate(-X * S, -(Y - 8) * S);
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

// Bulle de souhait 16-bit (ombre portée + biseau ivoire + bande de genre corrigée)
export function kDrawWish(k){
  const b = BOOK[k.wish], bx = Math.round(k.x) - 5, by = k.top - 12;
  R(ctx, 'rgba(20,10,20,.30)', bx + 1, by + 1, 11, 10);
  R(ctx, '#fffdf5', bx + 1, by + 1, 9, 8);
  R(ctx, '#ffffff', bx + 1, by + 1, 9, 1);
  R(ctx, '#e6d8ba', bx + 1, by + 8, 9, 1);
  R(ctx, '#1c1018', bx + 1, by, 9, 1); R(ctx, '#1c1018', bx + 1, by + 9, 9, 1);
  R(ctx, '#1c1018', bx, by + 1, 1, 8); R(ctx, '#1c1018', bx + 10, by + 1, 1, 8);
  R(ctx, '#1c1018', bx + 3, by + 10, 2, 1); R(ctx, '#fffdf5', bx + 3, by + 9, 1, 1);
  b.ic.rows.forEach((row, j) => { for (let i = 0; i < row.length; i++){ const ch = row[i]; if (ch !== '.') R(ctx, ch === '#' ? b.ic.c : b.ic.map[ch], bx + 2 + i, by + 2 + j, 1, 1); } });
  R(ctx, b.color, bx + 2, by + 7, 7, 1);
  R(ctx, shade(b.color, .34), bx + 2, by + 7, 2, 1);
}

// Viseur arcade 16-bit bicolore animé
export function kDrawTarget(k, strong){
  const pulse = strong ? (Math.floor(G.clk * 8) % 2) : 0;
  const c = strong ? (pulse ? '#fff6a6' : '#f4c048') : 'rgba(244,196,80,.68)';
  const x1 = Math.round(k.x) - 7 - pulse, x2 = Math.round(k.x) + 6 + pulse, y1 = k.top - 14 - pulse, y2 = Math.round(k.y) + 1 + pulse;
  if (strong){
    R(ctx, 'rgba(20,10,18,.45)', x1 + 1, y1 + 1, 3, 1); R(ctx, 'rgba(20,10,18,.45)', x2 - 1, y1 + 1, 3, 1);
    R(ctx, 'rgba(20,10,18,.45)', x1 + 1, y2 + 1, 3, 1); R(ctx, 'rgba(20,10,18,.45)', x2 - 1, y2 + 1, 3, 1);
  }
  R(ctx, c, x1, y1, 3, 1); R(ctx, c, x1, y1, 1, 3); R(ctx, c, x2 - 2, y1, 3, 1); R(ctx, c, x2, y1, 1, 3);
  R(ctx, c, x1, y2, 3, 1); R(ctx, c, x1, y2 - 2, 1, 3); R(ctx, c, x2 - 2, y2, 3, 1); R(ctx, c, x2, y2 - 2, 1, 3);
}

export function kDrawLib(){
  const recoil = K.throwT > 0 ? -1 : K.hurt > 0 ? 1 : 0;
  const breath = RM ? 0 : (Math.sin(G.clk * 2.4) > .65 ? -1 : 0);
  const x = K_LIB.x + recoil, y = K_LIB.y + (K.hurt > 0 ? -1 : 0);
  drawLibShadowHD2D();
  drawAuraPixels(x, y - 13, getAuraInfo().level, false);
  drawHeroine(x, y, { facing: -1, mood: K.hurt > 0 ? 'angry' : K.combo >= 3 ? 'happy' : 'ok',
    hold: G.state === 'end' && K.win ? 'books' : null, books: ['#c46b8a', '#3d6fb6'] });
  if (K.throwT > 0){
    R(ctx, AGENT.shirt, x - 10, y - 15 + breath, 2, 3); R(ctx, shade(AGENT.shirt, .22), x - 10, y - 15 + breath, 2, 1);
    R(ctx, AGENT.skin, x - 11, y - 18 + breath, 2, 3);
  }
}

// Chariot rouge 16-bit 4 tons avec livres biseautés, halo sur la pile sélectionnée, poignée chromée et roulettes
export function kDrawBin(){
  const bx = 297, by = 126;
  R(ctx, 'rgba(20,10,18,.38)', bx - 1, by + 19, 20, 3);
  // Poignée tubulaire chromée sur le côté droit du chariot
  R(ctx, '#465260', bx + 18, by + 3, 2, 6); R(ctx, '#dce6f0', bx + 18, by + 3, 1, 5);
  BOOKS.forEach((b, i) => {
    const sel = b.id === K.sel && G.state === 'play' ? -1 : 0;
    const n = K_MAX, tx = bx + 2 + i * 3, ty = by + 6 - n * 2 + sel;
    R(ctx, '#1e1018', tx - 1, ty - 1, 5, n * 2 + 3);
    R(ctx, b.color, tx, ty, 3, n * 2 + 2);
    R(ctx, shade(b.color, .28), tx, ty, 1, n * 2 + 1);
    R(ctx, shade(b.color, -.24), tx + 2, ty, 1, n * 2 + 1);
    R(ctx, '#fffaf0', tx + 1, ty + 1, 1, 2);
  });
  drawSelectedBinGlow(bx, by);
  R(ctx, '#7e2018', bx - 1, by + 5, 20, 14);
  R(ctx, '#dc4e3a', bx, by + 6, 18, 12);
  R(ctx, '#ff9278', bx, by + 6, 18, 1); R(ctx, '#f26a52', bx, by + 7, 18, 2);
  R(ctx, '#b43424', bx, by + 15, 18, 3); R(ctx, '#8c2218', bx, by + 17, 18, 1);
  R(ctx, '#9e2a1e', bx + 2, by + 9, 14, 5); R(ctx, '#dc4e3a', bx + 3, by + 10, 12, 3);
  R(ctx, '#fffaf0', bx + 7, by + 9, 4, 4); R(ctx, '#e8b644', bx + 8, by + 10, 2, 2); R(ctx, '#fff4a8', bx + 8, by + 10, 1, 1);
  for (const wx of [bx + 2, bx + 13]){
    R(ctx, '#1a1016', wx, by + 18, 3, 3); R(ctx, '#b8c6d8', wx + 1, by + 19, 1, 1);
  }
}
