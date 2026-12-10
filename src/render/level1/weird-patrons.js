import { BORIS, B_CALL, B_GONE, B_WALK, B_X, B_Y } from '../../data/level1-config.js';
import { BUBBLE, P } from '../../data/palette.js';
import { coolBeatHz } from '../../engine/jukebox.js';
import { frame } from '../../engine/loop.js';
import { last } from '../../engine/runtime.js';
import { RM, clamp, lerp, pick, rnd, shade } from '../../engine/utils.js';
import { borisPhase } from '../../entities/level1-desk.js';
import { COOL, G } from '../../entities/state.js';
import { R, T, ctx } from '../canvas.js';
import { drawPerson } from './characters.js';
import { drawPatronMoodFX, drawPatronShadowHD2D } from './hd2d-actors.js';

export function weirdLook(kind){
  if (kind === 'PUNK'){ const skin = pick(P.skins); return { kind, skin, shave: shade(skin, -.2), hair: pick(['#e0409a', '#6cc26a', '#3d9fe0', '#f2a93b']), hairStyle: 'mohawk', shirt: '#1f1f26', shirtS: '#121217', pants: '#3d5fa0', shoes: '#15151a', legH: 6 }; }
  if (kind === 'MUMMY') return { kind, skin: '#e6dcc2', hair: '#e6dcc2', hairStyle: 'none', shirt: '#e6dcc2', shirtS: '#cfc3a4', pants: '#ddd2b4', shoes: '#cfc3a4', legH: 6, armsOut: true };
  if (kind === 'ZOMBIE') return { kind, skin: '#9db38a', hair: '#3a3028', hairStyle: 'shaggy', shirt: '#7a7560', shirtS: '#5e5a48', pants: '#4a4a52', shoes: '#3a2a22', legH: 6, armsOut: true };
  if (kind === 'VAMPIRE') return { kind, skin: '#ece6f6', hair: '#15101e', hairStyle: 'short', shirt: '#221428', shirtS: '#120a18', pants: '#1a1222', shoes: '#120b14', legH: 7, tall: true };
  if (kind === 'WEREWOLF') return { kind, skin: '#7d624c', hair: '#3e2b1e', hairStyle: 'shaggy', shirt: '#5e2236', shirtS: '#3b1322', pants: '#343c52', shoes: '#241a18', legH: 6, tall: true };
  return { kind, skin: '#d8c77e', hair: '#161219', hairStyle: 'long', shirt: '#3b3542', shirtS: '#2a2530', pants: '#2b2b33', shoes: '#1a1418', legH: 8, tall: true };
}
export function bodyExtras(L, x0, tt, bodyH, lt, Y){
  switch (L.kind){
    case 'PUNK':
      R(ctx, '#d9523f', x0 + 3, tt + 1, 2, bodyH - 2);
      for (const sx of [0, 2, 5, 7]) R(ctx, '#c3ccd3', x0 + sx, tt + 1, 1, 1);
      R(ctx, L.skin, x0 + 2, lt + 1, 1, 1); R(ctx, L.skin, x0 + 5, lt + 2, 1, 1);
      R(ctx, L.shoes, x0 + 1, Y - 2, 3, 1); R(ctx, L.shoes, x0 + 4, Y - 2, 3, 1);
      break;
    case 'MUMMY':
      for (let y = tt; y < tt + bodyH; y += 2) R(ctx, '#bcae8c', x0 + ((y >> 1) % 2), y, 7, 1);
      R(ctx, '#bcae8c', x0 + 1, lt + 1, 6, 1); R(ctx, '#bcae8c', x0 + 2, lt + 3, 5, 1);
      R(ctx, L.skin, x0 - 1, tt + 4, 1, 5);
      break;
    case 'ZOMBIE':
      R(ctx, L.skin, x0 + 1, tt + 3, 2, 2); R(ctx, L.skin, x0 + 5, tt + 5, 1, 2);
      R(ctx, '#6b3a2a', x0 + 4, tt + 1, 2, 1);
      R(ctx, L.skin, x0 + 1, tt + bodyH - 1, 1, 1); R(ctx, L.skin, x0 + 4, tt + bodyH - 1, 2, 1);
      R(ctx, L.skin, x0 + 1, Y - 3, 2, 1); R(ctx, L.skin, x0 + 5, Y - 4, 1, 2);
      break;
    case 'VAMPIRE':
      // Cape gothique noire doublée cramoisi + col haut + médaillon or
      R(ctx, '#120a1a', x0 - 2, tt - 2, 2, bodyH + 5); R(ctx, '#120a1a', x0 + 8, tt - 2, 2, bodyH + 5);
      R(ctx, '#a81c3a', x0 - 1, tt - 2, 1, bodyH + 3); R(ctx, '#a81c3a', x0 + 8, tt - 2, 1, bodyH + 3);
      R(ctx, '#ff4672', x0 - 1, tt - 2, 1, 2); R(ctx, '#ff4672', x0 + 8, tt - 2, 1, 2);
      R(ctx, '#d42048', x0 + 3, tt + 1, 2, 5); R(ctx, '#ffd864', x0 + 3, tt + 1, 2, 1);
      break;
    case 'WEREWOLF':
      // Fourrure au torse, chemise déchirée, queue touffue
      R(ctx, '#8e725a', x0 + 2, tt, 4, 3); R(ctx, '#5a4230', x0 + 3, tt + 1, 2, 2);
      R(ctx, '#8e725a', x0 + 1, tt + 6, 2, 2); R(ctx, '#8e725a', x0 + 5, lt + 1, 2, 1);
      R(ctx, '#3e2b1e', x0 - 3, lt - 1, 3, 2); R(ctx, '#8e725a', x0 - 3, lt - 1, 2, 1);
      break;
    case 'CREATURE':
      R(ctx, '#6b4a3a', x0 + 1, tt + 2, 2, 2); R(ctx, '#4a5a3a', x0 + 5, tt + 5, 2, 3);
      R(ctx, '#a89a70', x0 + 1, tt + 4, 2, 1); R(ctx, '#a89a70', x0 + 4, tt + 6, 1, 1);
      R(ctx, L.shoes, x0 + 1, Y - 2, 3, 1); R(ctx, L.shoes, x0 + 4, Y - 2, 3, 1);
      break;
  }
}
export function headExtras(L, hx, hy, ex, ey, mx, my){
  if (L.kind === 'MUMMY'){
    const b = '#bcae8c';
    R(ctx, L.skin, mx - 1, my - 1, 4, 2);
    R(ctx, b, hx + 2, hy + 1, 6, 1); R(ctx, b, hx, hy + 3, 10, 1); R(ctx, b, hx + 1, hy + 6, 9, 1); R(ctx, b, hx + 1, hy + 8, 7, 1);
    R(ctx, '#2a2218', hx + 1, ey, 8, 2);
    R(ctx, '#ffd24a', ex, ey, 1, 1); R(ctx, '#ffd24a', ex + 4, ey, 1, 1);
  } else if (L.kind === 'ZOMBIE'){
    R(ctx, '#f2f0dc', ex + 3, ey - 1, 3, 3); R(ctx, P.ink, ex + 4, ey, 1, 1);
    R(ctx, '#3a1a1a', mx, my - 1, 2, 2); R(ctx, '#f2f0dc', mx, my - 1, 1, 1);
    R(ctx, '#6b3a2a', hx + 1, hy + 2, 2, 1);
  } else if (L.kind === 'VAMPIRE'){
    R(ctx, '#15101e', hx + 4, hy + 1, 2, 2); // pointe de veuve
    R(ctx, '#ff2a58', ex, ey, 1, 1); R(ctx, '#ff2a58', ex + 4, ey, 1, 1);
    R(ctx, '#ffffff', mx, my + 1, 1, 1); R(ctx, '#ffffff', mx + 2, my + 1, 1, 1); // crocs
    // Mini chauve-souris familière volant au-dessus
    const bx = hx + 5 + Math.round(Math.sin(G.clk * 5 + hx) * 4), by = hy - 5 + Math.round(Math.cos(G.clk * 7) * 1.5);
    const fl = Math.floor(G.clk * 12) % 2;
    R(ctx, '#1a0c24', bx - 2, by + (fl ? 0 : 1), 2, 1); R(ctx, '#1a0c24', bx + 1, by + (fl ? 0 : 1), 2, 1);
    R(ctx, '#ff46a6', bx, by, 1, 1);
  } else if (L.kind === 'WEREWOLF'){
    // Oreilles pointues + museau + yeux dorés luisants + crocs
    R(ctx, '#3e2b1e', hx + 1, hy - 3, 2, 3); R(ctx, '#b88a72', hx + 1, hy - 2, 1, 1);
    R(ctx, '#3e2b1e', hx + 7, hy - 3, 2, 3); R(ctx, '#b88a72', hx + 8, hy - 2, 1, 1);
    R(ctx, 'rgba(255,224,72,.35)', ex - 1, ey - 1, 3, 3); R(ctx, 'rgba(255,224,72,.35)', ex + 3, ey - 1, 3, 3);
    R(ctx, '#ffe44c', ex, ey, 1, 1); R(ctx, '#ffe44c', ex + 4, ey, 1, 1);
    R(ctx, '#1e1210', mx, my - 1, 2, 1);
    R(ctx, '#ffffff', mx - 1, my + 1, 1, 1); R(ctx, '#ffffff', mx + 2, my + 1, 1, 1);
  } else if (L.kind === 'CREATURE'){
    const s = '#5a4632';
    R(ctx, s, hx + 2, hy + 3, 6, 1); R(ctx, s, hx + 3, hy + 2, 1, 1); R(ctx, s, hx + 5, hy + 2, 1, 1); R(ctx, s, hx + 7, hy + 2, 1, 1);
    R(ctx, s, hx + 8, hy + 5, 1, 3); R(ctx, s, hx + 7, hy + 6, 3, 1);
    R(ctx, '#bcd6e0', ex, ey + 1, 1, 1); R(ctx, '#bcd6e0', ex + 4, ey + 1, 1, 1);
    R(ctx, P.ink, mx - 1, my, 4, 1);
  } else if (L.kind === 'PUNK'){
    R(ctx, '#c3ccd3', hx, hy + 5, 1, 1); R(ctx, '#c3ccd3', hx + 9, hy + 5, 1, 1);
  }
}

export function drawBubble(x, y, kind, color){
  const pat = BUBBLE[kind], w = pat[0].length + 4, h = pat.length + 4;
  const bx = Math.round(x), by = Math.round(y) - h - 2;
  R(ctx, 'rgba(18,10,10,.32)', bx + 2, by + 2, w - 1, h - 1);
  R(ctx, '#fffdf5', bx + 1, by + 1, w - 2, h - 2);
  R(ctx, '#eadbc0', bx + 1, by + h - 2, w - 2, 1);
  R(ctx, P.ink, bx + 1, by, w - 2, 1); R(ctx, P.ink, bx + 1, by + h - 1, w - 2, 1);
  R(ctx, P.ink, bx, by + 1, 1, h - 2); R(ctx, P.ink, bx + w - 1, by + 1, 1, h - 2);
  R(ctx, P.ink, bx + 1, by + h, 1, 1); R(ctx, P.ink, bx, by + h + 1, 1, 1);
  pat.forEach((row, j) => { for (let i = 0; i < row.length; i++) if (row[i] === '#') R(ctx, color, bx + 2 + i, by + 2 + j, 1, 1); });
}

export function drawPuff(x, y, a){
  const r = 3 + a * 12, al = (1 - a).toFixed(2);
  for (let i = 0; i < 12; i++){
    const an = i / 12 * Math.PI * 2 + a, px = Math.round(x + Math.cos(an) * r), py = Math.round(y + Math.sin(an) * r * .8);
    R(ctx, i % 3 ? `rgba(190,150,240,${al})` : `rgba(255,226,122,${al})`, px - 1, py - 1, i % 3 ? 3 : 2, i % 3 ? 3 : 2);
  }
  R(ctx, `rgba(220,200,255,${(al * .6).toFixed(2)})`, x - 4, y - 5, 8, 10);
}
export function drawBolt(x1, y1, x2, y2){
  let px = x1, py = y1;
  for (let i = 1; i <= 7; i++){
    const u = i / 7, last = i === 7;
    const nx = lerp(x1, x2, u) + (last ? 0 : (rnd() * 2 - 1) * 2.5), ny = lerp(y1, y2, u) + (last ? 0 : (rnd() * 2 - 1) * 1.2);
    const n = Math.max(1, Math.round(Math.max(Math.abs(nx - px), Math.abs(ny - py))));
    for (let k = 0; k <= n; k++){
      const xx = Math.round(lerp(px, nx, k / n)), yy = Math.round(lerp(py, ny, k / n));
      R(ctx, 'rgba(165,110,255,.26)', xx - 2, yy - 1, 5, 3);
      R(ctx, 'rgba(110,205,255,.45)', xx - 1, yy, 3, 1); R(ctx, 'rgba(110,205,255,.45)', xx, yy - 1, 1, 3);
      R(ctx, '#ffffff', xx, yy, 1, 1);
    }
    px = nx; py = ny;
  }
}
export function drawBoris(){
  const b = G.boris; if (!b || b.t < B_CALL) return;
  const ph = borisPhase(), X = B_X, Y = B_Y;
  const shown = b.t > B_CALL + .2 && b.t < B_GONE - .35;
  if (shown){
    const casting = ph === 'fix';
    const hy = drawPerson(BORIS, X, Y, { facing: -1, arms: casting ? 'up' : null, mood: ph === 'bye' ? 'happy' : 'ok' });
    T(ctx, 'Boris', X, hy - 4, 4, '#e3b8ff', 'center', P.ink, '700');
    if (casting){
      const tt = Y - 14, hl = { x: X - 7, y: tt - 6 }, hr = { x: X + 6, y: tt - 6 };
      // Aura arcanique autour des mains de Boris
      R(ctx, 'rgba(180,120,255,.25)', hl.x - 2, hl.y - 2, 5, 5);
      R(ctx, 'rgba(180,120,255,.25)', hr.x - 2, hr.y - 2, 5, 5);
      for (let i = 0; i < 8; i++) R(ctx, i % 2 ? '#ffe27a' : '#bfe9ff', Math.round((i % 2 ? hr.x : hl.x) + (rnd() * 2 - 1) * 5), Math.round(hl.y + (rnd() * 2 - 1) * 4), 1, 1);
      if (Math.floor(G.clk * 14) % 3){ drawBolt(hl.x, hl.y, 254, 109); drawBolt(hr.x, hr.y, 261, 107); }
    }
  }
  if (b.t < B_WALK) drawPuff(X, Y - 12, clamp((b.t - B_CALL) / (B_WALK - B_CALL), 0, 1));
  else if (b.t > B_GONE - .6) drawPuff(X, Y - 12, clamp((b.t - (B_GONE - .6)) / .6, 0, 1));
}
export function patronMood(p){ if (p.errT > 0) return 'angry'; const r = p.pat / p.maxP; return r > .6 ? 'happy' : r > .3 ? 'ok' : 'angry'; }
export function drawPatron(p, leaving){
  const dancing = COOL.playingLv > 0 && !p.zombified && !leaving;
  const impatient = !leaving && G.state === 'play' && p.pat / p.maxP < .35;
  let frame = 0;
  if (dancing) frame = 1 + (Math.floor(G.clk * 8 + (p.id || 0)) % 2);
  else if (p.moving) frame = 1 + (Math.floor(p.anim * 7) % 2);
  else if (impatient) frame = Math.floor(G.clk * 7 + (p.id || 0)) % 2;
  const mood = dancing ? 'happy' : leaving ? (p.happy ? 'happy' : 'angry') : G.state === 'play' ? patronMood(p) : 'ok';
  const facing = dancing ? (Math.floor(G.clk * 3.5 + (p.id || 0)) % 2 ? 1 : -1) : p.facing;
  const hop = dancing ? Math.round(Math.abs(Math.sin(G.clk * coolBeatHz() + (p.id || 0))) * 3.8) : 0;
  const recoil = !RM && p.errT > .85 ? -2 : (!RM && p.errT > .6 ? -1 : 0);
  drawPatronShadowHD2D(p, hop);
  p.hy = drawPerson(p.look, p.x + recoil, p.y - hop, { facing, frame, mood, hold: p.hold, books: p.books, noArm: p.noArm });
  drawPatronMoodFX(p, leaving);
}
export function drawPatronUI(p, leaving){
  const hy = p.hy; if (hy === undefined) return;
  if (leaving){ if (p.bubbleT > 0 && p.bubble) drawBubble(p.x + 2, hy - 1, p.bubble, P.red); return; }
  const r = clamp(p.pat / p.maxP, 0, 1);
  const col = r > .6 ? '#4dd462' : r > .3 ? '#f2ba3c' : '#ef4636';
  const hi  = r > .6 ? '#c2ffa8' : r > .3 ? '#fff2a4' : '#ffaa96';
  const dk  = r > .6 ? '#26783a' : r > .3 ? '#9a6814' : '#941c14';
  const fw = Math.max(1, Math.round(14 * r));
  const jx = (!RM && r < .25 && Math.floor(G.clk * 16) % 2) ? 1 : 0;
  const bx = Math.round(p.x) - 8 + jx, by = hy - 7;
  // Jauge pixel-art arrondie et biseautée avec ombre
  R(ctx, 'rgba(12,6,10,.38)', bx + 1, by + 4, 14, 1);
  R(ctx, '#140c16', bx + 1, by, 14, 1); R(ctx, '#140c16', bx + 1, by + 3, 14, 1);
  R(ctx, '#140c16', bx, by + 1, 16, 2);
  R(ctx, '#2b202a', bx + 1, by + 1, 14, 2);
  R(ctx, col, bx + 1, by + 1, fw, 2);
  R(ctx, hi, bx + 1, by + 1, fw, 1);
  R(ctx, dk, bx + 1, by + 2, fw, 1);
  let b = null, bc = P.ink;
  if (p.errT > 0){ b = '?'; bc = P.red; }
  else if (r < .3){ b = '!'; bc = P.red; }
  else if (p.type === 'ORIENT' && G.cur !== p) b = '?';
  if (b) drawBubble(p.x + 3, hy - 7, b, bc);
}
