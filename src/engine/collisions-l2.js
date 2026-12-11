import { H, W } from '../data/level1-config.js';
import { K_CALM, K_FREEZE, K_LIB, K_READS, K_REGEN, K_TIPS } from '../data/level2-config.js';
import { P } from '../data/palette.js';
import { SFX } from './audio.js';
import { getAuraInfo } from './aura.js';
import { isNightMode } from './jukebox.js';
import { sqActive, sqProgress } from './quests.js';
import { openDarkPrompt } from './screens.js';
import { clamp, pick, rnd } from './utils.js';
import { float } from '../entities/level1-effects.js';
import { kHint, kMult, kSpark, kTip } from '../entities/level2-kids.js';
import { G, K } from '../entities/state.js';
import { cv } from '../render/canvas.js';
import { kSyncButtons } from '../render/ui/hud-levels.js';

export function kFront(){ let best = null; for (const k of K.kids) if (!k.cthulhuGrabbed && !k.venomBlown && (k.state === 'run' || k.state === 'grab') && (!best || k.x > best.x)) best = k; return best; }
export function kThrow(k){
  if (!k || k.cthulhuGrabbed || k.venomBlown || G.state !== 'play' || (k.state !== 'run' && k.state !== 'grab')) return;
  if (k.kind === 'ALIEN' && !k._sqAlien){ k._sqAlien = true; sqProgress('ufo', k.x, k.y - 18, 'Alien repéré !'); }
  if (K.cool > 0) return;                                            // livres illimités
  K.cool = .2; K.thrown++; K.throwT = .22;
  K.books.push({ kid: k, type: K.sel, x0: K_LIB.x - 6, y0: K_LIB.y - 20, t: 0, dur: .38 });
  SFX.throw();
}
export function kHit(k, type){
  if (k.cthulhuGrabbed || k.venomBlown || (k.state !== 'run' && k.state !== 'grab')) return; // déjà occupé : le livre tombe à côté
  if (k.state === 'grab') k.ty = k.y;
  if (type === k.wish){
    k.state = 'read'; k.t = 14 + rnd() * 6; k.book = type;
    K.combo++; K.bestCombo = Math.max(K.bestCombo, K.combo);
    const askDark = !K.darkOffered && !isNightMode() && K.combo >= 10;
    if (askDark) K.darkOffered = true;
    const nightBonus = isNightMode() && (k.kind === 'VAMPIRE' || k.kind === 'WEREWOLF') ? 35 : 0;
    const pts = Math.round(100 * kMult() * (sqActive('cat') ? 1.15 : 1)) + nightBonus; K.score += pts; K.calmed++;
    if (K.calmed % K_REGEN === 0 && K.calm < K_CALM){ K.calm++; float('+1 cœur', K_LIB.x, K_LIB.y - 34, '#ff8fa3', 5.5); kHint(K_TIPS.REGEN); }
    float('+' + pts, k.x, k.y - 22, P.green, 6.5);
    if (nightBonus) float(k.kind === 'WEREWOLF' ? 'Aouuuh ! +35' : 'Mini-vampire +35', k.x + 4, k.y - 31, '#ff7ee6', 4.8);
    else if (K.combo >= 3) float('Combo ×' + kMult().toFixed(1).replace('.', ','), k.x + 4, k.y - 31, P.brass, 5);
    else if (k.kind === 'ALIEN') float(pick(['Bip bip !', 'Livre terrien !', 'Merci, Terre !']), k.x + 4, k.y - 31, '#9fffb8', 5);
    else if (type === 'FRISSON' || rnd() < .45) float('« ' + pick(K_READS[type]) + ' »', clamp(k.x + 4, 62, 256), k.y - 31, '#e3b8ff', 4.6);
    SFX.pop();
    if (askDark) openDarkPrompt();
  } else {
    k.state = 'sulk'; k.t = 3.5; k.book = type; K.combo = 0; K.wrong++;
    float(k.kind === 'ALIEN' ? pick(['Bzzt ?!', 'Erreur 404 !', 'Pas terrien…']) : pick(['Pas celui-là !', 'Bof…', 'J’en veux pas !']), k.x, k.y - 22, '#ff9a55', 5.5);
    SFX.err(); kTip('WRONG');
  }
}
export function kSelect(id){
  if (K.sel === id){
    if (G.state === 'play' && (window.innerWidth <= 680 || matchMedia('(pointer: coarse)').matches)) kThrow(kFront());
    return;
  }
  K.sel = id; SFX.click(); kSyncButtons();
}
export function kShh(){
  if (G.state !== 'play') return;
  if (K.shhCharge < 1){ float('Pas encore…', 160, 60, P.paper, 5); return; }
  const aura = getAuraInfo().level;
  K.freeze = K_FREEZE + aura * .7; K.shhCharge = 0; K.ghostX = 330; K.ghostHit = false; K.shhUsed++; SFX.shush(); K.nextCaw = Math.min(K.nextCaw, .9);
  if (aura >= 1){
    let shown = 0;
    for (const k of K.kids){
      if (k.state === 'run' || k.state === 'grab'){
        if (k.state === 'grab') k.state = 'run';
        k.x = Math.max(8, k.x - (10 + aura * 7));
        kSpark(k.x, k.y - 9);
        if (shown < 2){ shown++; float(pick(['Pardon !', 'Chuuut…', 'Oui m’dame !']), k.x, k.y - 26, '#ffd36a', 4.6); }
      }
    }
    float('Aura · Chuuut !', K_LIB.x - 10, K_LIB.y - 34, '#ffd36a', 5.5);
  }
}

export function kPick(e){
  const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H;
  const touch = e.pointerType === 'touch' || window.innerWidth <= 700, mx = touch ? 38 : 11, my = touch ? 28 : 17;
  let best = null, bd = 1e9;
  for (const k of K.kids){
    if (k.state !== 'run' && k.state !== 'grab') continue;
    const top = k.top ?? k.y - 16, cy = (top - 10 + k.y) / 2, dx = Math.abs(x - k.x), dy = Math.abs(y - cy);
    if (dx < mx && dy < my){ const d = dx + dy * .7; if (d < bd){ bd = d; best = k; } }
  }
  return best;
}
