// Fantôme auxiliaire du Mode Musique : range automatiquement le chariot à livres (Niveau 1)
import { CART_X } from '../data/level1-config.js';
import { SFX } from '../engine/audio.js';
import { isNightMode } from '../engine/jukebox.js';
import { lerp } from '../engine/utils.js';
import { updateHighlight } from '../render/ui/hud-l1.js';
import { float } from './level1-effects.js';
import { G } from './state.js';

export function cartGhostOff(){
  return G.cartGhost ? G.cartGhost.off : 0;
}

export function updateCartGhost(dt){
  const cg = G.cartGhost;
  if (cg){
    cg.t += dt;
    if (cg.phase === 'arrive'){
      const u = Math.min(1, cg.t / .85);
      const e = 1 - (1 - u) * (1 - u);
      cg.x = lerp(324, CART_X - 8, e);
      cg.y = lerp(74, 108, e);
      cg.alpha = Math.min(1, u * 1.6);
      if (u >= 1){
        if (G.chariot <= 0 || G.away > 0){
          cg.phase = 'leave'; cg.t = 0;
        } else {
          cg.taken = Math.max(1, G.chariot - G.inFlight);
          cg.phase = 'push'; cg.t = 0;
          SFX.cart();
          float('Le fantôme range le chariot !', CART_X - 28, 95, '#d8ecff', 5);
        }
      }
    } else if (cg.phase === 'push'){
      const u = Math.min(1, cg.t / 1.0);
      cg.off = lerp(0, 56, u * u * (3 - 2 * u));
      cg.x = CART_X - 8 + cg.off; cg.y = 108; cg.alpha = 1;
      if (u >= 1){
        cg.phase = 'shelve'; cg.t = 0;
        G.chariot = Math.max(0, G.chariot - cg.taken);
        G.trips++;
        updateHighlight();
      }
    } else if (cg.phase === 'shelve'){
      cg.off = 56; cg.x = CART_X + 48; cg.y = 108;
      if (cg.t >= .45){ cg.phase = 'return'; cg.t = 0; }
    } else if (cg.phase === 'return'){
      const u = Math.min(1, cg.t / .95);
      cg.off = lerp(56, 0, u * u * (3 - 2 * u));
      cg.x = CART_X - 8 + cg.off; cg.y = 108; cg.alpha = 1;
      if (u >= 1){ cg.off = 0; cg.phase = 'leave'; cg.t = 0; SFX.click(); }
    } else {
      const u = Math.min(1, cg.t / .75);
      cg.off = 0;
      cg.x = CART_X - 8 + u * 20;
      cg.y = 108 - u * 44;
      cg.alpha = 1 - u;
      if (u >= 1){ G.cartGhost = null; G.cartGhostCd = 2.0; }
    }
    return;
  }

  if (!isNightMode() || G.away > 0 || G.chariot <= 0 || G.inFlight > 0){
    G.cartGhostCd = Math.min(G.cartGhostCd || 1.2, 1.2);
    return;
  }
  G.cartGhostCd -= dt;
  if (G.cartGhostCd <= 0){
    G.cartGhost = { phase: 'arrive', t: 0, x: 324, y: 74, off: 0, alpha: 0, taken: 0, necroHit: false };
  }
}
