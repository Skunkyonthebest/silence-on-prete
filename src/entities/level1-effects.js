import { CLOSE, DAY, OPEN } from '../data/level1-config.js';
import { P } from '../data/palette.js';
import { noise, tone } from '../engine/audio.js';
import { clamp, fr } from '../engine/utils.js';
import { G } from './state.js';

export const gameMin = () => OPEN + (G.t || 0) * (CLOSE - OPEN) / DAY;
export const later = (t, fn) => G.timers.push({ t, fn });
export function fly(x0, y0, x1, y1, color, delay = 0, dur = .5, cart = false, kind = null, onLand = null, arc = 12){ G.flies.push({ x0, y0, x1, y1, color, t: -delay, dur, cart, kind, onLand, arc }); if (cart) G.inFlight++; }
export function updateFlies(dt){
  for (const f of G.flies){ f.t += dt; if (f.t >= f.dur && !f.done){ f.done = true; if (f.cart) G.inFlight = Math.max(0, G.inFlight - 1); if (f.onLand) f.onLand(); } }
  G.flies = G.flies.filter(f => !f.done);
}
export const lostSlot = i => ({ x: 58 + (i % 2) * 6, y: 90 - Math.floor(i / 2) * 3 });
export function sendToLost(kind, x, y, delay = .3, color = null){
  const i = G.lostN++, s = lostSlot(i);
  fly(x, y, s.x, s.y, color, delay, .9, false, kind, () => { G.lost.push({ kind, i, color }); float('Offrande au club +1', 58, 84, P.paper, 4.5); }, 22);
}
export function necroWake(line){
  G.necroT = 1.6; float(line, 96, 70, '#9be07a', 4.8);
  tone(98, .8, 'sawtooth', .025, -20); noise(.9, 'bandpass', 900, .06, 0, 300, true);
}
export function float(text, x, y, color, size = 6){ G.floats.push({ text: fr(text), x: clamp(x, 34, 286), y, color, size, life: 1.4 }); }
export function updateFloats(dt){ for (const f of G.floats){ f.y -= 9 * dt; f.life -= dt; } G.floats = G.floats.filter(f => f.life > 0); }
