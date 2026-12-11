// Le Corbeau d'Edgar Poe vole se percher sur l'épaule de la bibliothécaire en mode Dark Library (N1 & N2)
import { K_LIB } from '../../data/level2-config.js';
import { coolBeatHz, isNightMode } from '../../engine/jukebox.js';
import { LEVEL } from '../../engine/runtime.js';
import { RM, clamp, lerp } from '../../engine/utils.js';
import { agentState } from '../../entities/level1-patrons.js';
import { COOL, G, K, SQ } from '../../entities/state.js';
import { R, T, ctx } from '../canvas.js';

export function updateNightRaven(dt){
  const target = isNightMode() && (LEVEL === 1 || LEVEL === 2) ? 1 : 0;
  const cur = COOL.ravenFly || 0;
  if (cur === target) return;
  const spd = RM ? 8 : 1.35;
  COOL.ravenFly = target > cur ? Math.min(1, cur + dt * spd) : Math.max(0, cur - dt * spd);
}

export function getNightRavenPos(){
  const u = clamp(COOL.ravenFly || 0, 0, 1);
  const ease = u * u * (3 - 2 * u);
  let x0, y0, sx, sy;
  if (LEVEL === 1){
    x0 = 73; y0 = 3;
    const ag = agentState();
    const hDance = isNightMode() && !ag.moving && G.state === 'play';
    const hHop = hDance ? Math.round(Math.abs(Math.sin(G.clk * coolBeatHz())) * 2.5) : 0;
    const hBusy = !RM && G.busy > 0 ? Math.round(Math.sin(G.clk * 14) * .6) : 0;
    sx = ag.x + 6;
    sy = ag.y - 19 - hHop + hBusy;
  } else {
    x0 = 276; y0 = 8;
    const recoil = K.throwT > 0 ? -1 : K.hurt > 0 ? 1 : 0;
    const venomOff = SQ.venomAnim ? 6 : 0;
    sx = K_LIB.x + 6 + recoil + venomOff;
    sy = K_LIB.y - 19 + (K.hurt > 0 ? -1 : 0) - (SQ.venomAnim ? 4 : 0);
  }
  const arc = Math.sin(Math.PI * ease) * 14;
  const bob = u > .95 && !RM ? Math.round(Math.sin(G.clk * coolBeatHz()) * .8) : 0;
  return {
    x: Math.round(lerp(x0, sx, ease)),
    y: Math.round(lerp(y0, sy, ease) - arc) + bob,
    flying: u > .02 && u < .98,
    onShoulder: u > .02
  };
}

export function drawNightRaven(){
  if ((LEVEL !== 1 && LEVEL !== 2) || (COOL.ravenFly || 0) <= .02) return;
  const pos = getNightRavenPos();
  const x = pos.x, y = pos.y;
  const k = '#181128', mid = '#342660', hi = '#7862c8';
  const blink = (G.clk % 4.5) < .14;
  const flap = pos.flying || (LEVEL === 1 ? G.ravenFlap > 0 : K.ravenFlap > 0) || Boolean(SQ.venomAnim);
  const up = flap && Math.floor(G.clk * 14) % 2 === 0;

  // Petit halo améthyste discret en vol / sur l'épaule
  R(ctx, 'rgba(156,120,232,.22)', x - 2, y - 1, 11, 8);
  // Corps, tête, bec & œil doré lumineux
  R(ctx, k, x + 2, y + 2, 5, 4); R(ctx, mid, x + 2, y + 2, 4, 3); R(ctx, hi, x + 3, y + 2, 2, 1);
  R(ctx, k, x, y, 3, 3); R(ctx, mid, x + 1, y, 2, 2);
  R(ctx, '#c8902a', x - 2, y + 1, 2, 2); R(ctx, '#ffe07c', x - 2, y + 1, 2, 1);
  R(ctx, blink ? k : '#ffe878', x + 1, y + 1, 1, 1);
  // Queue & pattes posées sur l'épaule
  R(ctx, k, x + 6, y + 5, 3, 1); R(ctx, '#429a98', x + 7, y + 6, 2, 1);
  if (!pos.flying){ R(ctx, '#e4b850', x + 3, y + 6, 1, 1); R(ctx, '#e4b850', x + 5, y + 6, 1, 1); }
  // Ailes battantes en vol ou lors d'un croassement
  if (up){
    R(ctx, k, x + 2, y - 3, 6, 3); R(ctx, mid, x + 3, y - 3, 4, 2); R(ctx, hi, x + 4, y - 3, 2, 1);
  } else if (pos.flying){
    R(ctx, k, x + 2, y + 4, 6, 2); R(ctx, mid, x + 3, y + 4, 4, 1);
  }
}

export function drawNightRavenSay(){
  if ((LEVEL !== 1 && LEVEL !== 2) || (COOL.ravenFly || 0) <= .02) return;
  const say = LEVEL === 1 ? G.ravenSay : K.ravenSay;
  if (say <= 0) return;
  const pos = getNightRavenPos();
  const txt = LEVEL === 1 ? 'Jamais plus.' : 'Jamais plus… de bruit !';
  const bw = LEVEL === 1 ? 38 : 58;
  const bx = clamp(pos.x - bw - 2, 4, 316 - bw), by = Math.max(2, pos.y - 14);
  R(ctx, 'rgba(14,8,20,.38)', bx + 1, by + 1, bw, 10);
  R(ctx, '#1e101c', bx, by, bw, 10); R(ctx, '#fffdf5', bx + 1, by + 1, bw - 2, 8);
  T(ctx, txt, bx + bw / 2, by + 5.3, 4, '#241418', 'center', null, '700');
}
