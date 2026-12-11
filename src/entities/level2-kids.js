import { H, W } from '../data/level1-config.js';
import { BOOKS, KID_HAIR, K_CALM, K_DAY, K_GRAB_X, K_LANES, K_LIB, K_SPEED, K_TIPS } from '../data/level2-config.js';
import { P } from '../data/palette.js';
import { SFX, tone } from '../engine/audio.js';
import { unlockMedal } from '../engine/aura.js';
import { isNightMode } from '../engine/jukebox.js';
import { sqActive, sqProgress } from '../engine/quests.js';
import { $, RM, clamp, fr, pick, rint, rnd, shade } from '../engine/utils.js';
import { float } from './level1-effects.js';
import { kEnd } from './level2-loop.js';
import { G, K } from './state.js';
import { cv } from '../render/canvas.js';
import { K_CAT } from '../render/level2/ambient.js';
import { banner } from '../render/ui/hud-l1.js';

export const BOOK = Object.fromEntries(BOOKS.map(b => [b.id, b]));
export function kReset(){
  Object.assign(K, {
    t: 0, score: 0, calmed: 0, wrong: 0, grabs: 0, thrown: 0, shhUsed: 0, combo: 0, bestCombo: 0,
    calm: K_CALM, kids: [], books: [], tossed: [], pending: [], sel: 'DINO',
    cool: 0, shhCharge: 1, freeze: 0, ghostX: null, nextSpawn: 1, idc: 0, hover: null,
    throwT: 0, hurt: 0, shake: 0, seen: {}, wave: false, b1: false, first: true, win: false,
    catWake: 0, purr: 0, pets: 0, nextMeow: 22, sparks: [],
    ravenSay: 0, ravenFlap: 0, nextCaw: 24, tentT: 0, nextTent: 14, darkOffered: false
  });
  G.floats = [];
  kHint(K_TIPS.START);
}
export const kMult = () => 1 + Math.min(Math.max(K.combo - 1, 0), 5) * .1;
export function kHint(text){ const h = $('k2Hint'); if (h) h.textContent = fr(text); }
export function kTip(key){ if (!K.seen[key]){ K.seen[key] = true; kHint(K_TIPS[key]); } }

/* ---------- Les enfants ---------- */
export const ALIEN_SKINS = [['#8fd46a', '#68ad48'], ['#b9a0ea', '#9078c8'], ['#79d6c6', '#52ae9e']];
SFX.warp = () => { tone(520, .14, 'sine', .035, 1100); tone(1600, .12, 'sine', .02, -900, .1); };
SFX.beam = () => { tone(260, 1.1, 'sine', .03, 700); tone(390, 1.1, 'triangle', .015, 1000, .05); };
export function kidLook(kind, hair){
  const shirt = pick(P.cloth);
  const L = { skin: pick(P.skins), hair: hair || pick(KID_HAIR), style: pick(['short', 'pig', 'bun', 'curly', 'short', 'pig']), shirt, shirtS: shade(shirt, -.2), pants: pick(P.pants), skirt: rnd() < .3, shoes: pick(['#231a14', '#d9523f', '#3d6fb6', '#efe3c8']) };
  if (kind === 'VAMPIRE') Object.assign(L, { skin: '#e8e2f0', hair: '#15121a', style: 'vamp', shirt: '#2a2530', shirtS: '#1a161f', pants: '#2a2530', skirt: false });
  if (kind === 'WEREWOLF') Object.assign(L, { skin: '#8c6d56', hair: '#4a3526', style: 'wolf', shirt: '#5e2238', shirtS: '#3c1424', pants: '#2c2632', shoes: '#221818', skirt: false });
  if (kind === 'BEBE') Object.assign(L, { style: 'tuft', skirt: false });
  if (kind === 'ALIEN'){ const [sk, skS] = pick(ALIEN_SKINS); Object.assign(L, { skin: sk, skinS: skS, style: 'alien', shirt: '#c9d3dc', shirtS: '#9aa8b5', pants: '#b8c4cf', shoes: '#5a6678', skirt: false }); }
  return L;
}
export function kMakeKid(kind, lane, opts = {}){
  let wish, speed;
  switch (kind){
    case 'AGITE': wish = pick(['DINO', 'BD']); speed = 24 + rnd() * 4; break;
    case 'BEBE': wish = 'IMAGIER'; speed = 9 + rnd() * 2; break;
    case 'ALIEN': wish = pick(BOOKS.map(b => b.id)); speed = 15 + rnd() * 4; break;
    case 'VAMPIRE': case 'FANTOME': wish = 'FRISSON'; speed = 21 + rnd() * 4; break;
    case 'WEREWOLF': wish = pick(['FRISSON', 'FRISSON', 'CONTE']); speed = 22 + rnd() * 4; break;
    default: wish = opts.wish || (isNightMode() ? pick(['FRISSON', 'FRISSON', 'CONTE']) : pick(['DINO', 'CONTE', 'BD'])); speed = 14 + rnd() * 5;
  }
  speed *= K_SPEED;                                                          // tous les enfants un peu moins vite
  return { id: ++K.idc, kind, look: kidLook(kind, opts.hair), wish, speed, lane, x: opts.x ?? -10, y: K_LANES[lane], ty: K_LANES[lane],
    state: 'run', t: 0, anim: rnd() * 2, laneT: .8 + rnd(), burst: 0, pause: 0, book: null, tp: 1.8 + rnd() * 1.2, beam: 0 };
}
export function kPhase(){ return K.t < 35 ? 1 : K.t < 70 ? 2 : K.t < 115 ? 3 : 4; }
export function kSpawner(dt){
  if (K.pending.length){ const due = K.pending.filter(p => p.at <= K.t); K.pending = K.pending.filter(p => p.at > K.t); due.forEach(p => K.kids.push(kMakeKid(p.kind, rint(0, 2)))); }
  if (!K.wave && K.t >= 70){
    K.wave = true;
    const night = isNightMode();
    banner(night ? '🌙 15 h 10 · La colo des mini-monstres débarque !' : '15 h 10 · Le centre de loisirs arrive !');
    const pool = night ? ['VAMPIRE', 'WEREWOLF', 'VAMPIRE', 'WEREWOLF', 'FANTOME'] : ['NORMAL', 'NORMAL', 'AGITE', 'BEBE', 'ALIEN'];
    for (let i = 0; i < 5; i++) K.pending.push({ at: K.t + .6 + i * 1.5, kind: pick(pool) });
  }
  if (K.t > K_DAY - 6) return;
  K.nextSpawn -= dt; if (K.nextSpawn > 0) return;
  const ph = kPhase(), roll = rnd(), night = isNightMode();
  let kind = 'NORMAL';
  if (night && !K.first && roll < .62){
    kind = pick(['VAMPIRE', 'WEREWOLF', 'VAMPIRE', 'WEREWOLF', 'FANTOME']);
  } else {
    if (ph >= 2){ if (roll < .22) kind = 'BEBE'; else if (roll < .42) kind = 'AGITE'; else if (roll < .52) kind = 'ALIEN'; }
    if (ph >= 3 && roll > .72) kind = 'FRATRIE';
    if (ph >= 2 && K.t >= 42 && !K.seen.ALIEN) kind = 'ALIEN';
  }
  if (kind === 'FRATRIE'){
    const lane = rint(0, 2), hair = pick(KID_HAIR), wishes = ['DINO', 'CONTE', 'BD'].sort(() => rnd() - .5);
    for (let i = 0; i < 3; i++) K.kids.push(kMakeKid('NORMAL', lane, { x: -10 - i * 13, hair, wish: wishes[i] }));
    kTip('FRATRIE');
  } else {
    const k = kMakeKid(kind, K.first ? 1 : rint(0, 2), K.first ? { wish: 'DINO' } : {});
    K.first = false; K.kids.push(k);
    if (kind === 'BEBE') kTip('BEBE'); else if (kind === 'AGITE') kTip('AGITE'); else if (kind === 'ALIEN') kTip('ALIEN'); else if (kind !== 'NORMAL') kTip('COSTUME');
  }
  K.nextSpawn = ph === 1 ? 4.4 + rnd() * 1.2 : ph === 2 ? 3.6 + rnd() * 1 : ph === 3 ? 3.9 + rnd() * 1.1 : 3.25 + rnd() * 1;
}
export function kUpdateKids(dt){
  for (const k of K.kids){
    if (k.zombified || k.cthulhuGrabbed || k.venomBlown) continue;
    k.anim += dt;
    if (k.state === 'run'){
      if (K.freeze > 0 || G.state !== 'play') continue;
      let sp = k.speed;
      if (k.kind === 'BEBE'){                                  // à quatre pattes, par à-coups
        if (k.pause > 0){ k.pause -= dt; sp = 0; }
        else if (k.burst > 0){ k.burst -= dt; sp = 22 * K_SPEED; }
        else if (rnd() < dt * .6){ if (rnd() < .5) k.pause = .8 + rnd() * 1.2; else k.burst = .5 + rnd() * .5; }
      }
      if (k.kind === 'AGITE'){                                 // change de couloir sans prévenir
        k.laneT -= dt;
        if (k.laneT <= 0){ k.laneT = 1.3 + rnd() * 1.2; k.lane = clamp(k.lane + (k.lane === 0 ? 1 : k.lane === 2 ? -1 : rnd() < .5 ? -1 : 1), 0, 2); k.ty = K_LANES[k.lane]; }
      }
      if (k.kind === 'ALIEN'){                                 // se téléporte dans un autre couloir
        k.tp -= dt;
        if (k.tp <= 0){
          kSpark(k.x, k.y - 9);
          k.lane = pick([0, 1, 2].filter(l => l !== k.lane)); k.y = k.ty = K_LANES[k.lane];
          kSpark(k.x, k.y - 9); k.tp = 2.4 + rnd() * 1.4; SFX.warp();
        }
      }
      k.x += sp * (sqActive('cat') ? .85 : 1) * dt;
      if (Math.abs(k.ty - k.y) > .2) k.y += Math.sign(k.ty - k.y) * Math.min(Math.abs(k.ty - k.y), 45 * dt);
      if (k.x >= K_GRAB_X) kGrab(k);
    } else if (k.state === 'read' || k.state === 'grab'){
      k.t -= dt; if (k.t <= 0) kLeave(k);
    } else if (k.state === 'sulk'){
      k.t -= dt;
      if (k.t <= 0){
        K.tossed.push({ x: k.x - 3, y: k.y - 6, vx: -40 - rnd() * 30, vy: -70, t: 0, color: BOOK[k.book].color });
        k.book = null; if (k.x >= K_GRAB_X - 6) kLeave(k); else k.state = 'run';
      }
    } else if (k.state === 'leave' && k.kind === 'ALIEN'){          // rappelé par sa soucoupe
      k.beam += dt;
      if (k.beam > .6) k.y -= 50 * dt;
      if (k.y < -14) k.x = -99;
    } else if (k.state === 'leave'){
      k.x -= 30 * dt;
      if (Math.abs(k.ty - k.y) > .2) k.y += Math.sign(k.ty - k.y) * Math.min(Math.abs(k.ty - k.y), 30 * dt);
    }
  }
  K.kids = K.kids.filter(k => k.x > -24);
}
export function kLeave(k){ k.state = 'leave'; k.book = null; if (k.kind === 'ALIEN'){ k.beam = 0; SFX.beam(); } }
export function kSpark(x, y){ K.sparks.push({ x: Math.round(x), y: Math.round(y), t: 0 }); }
export function kGrab(k){
  k.state = 'grab'; k.t = 2.6; k.x = K_LIB.x - 9; k.ty = K_LIB.y + 1; k.y = K_LIB.y + 1;
  K.calm--; K.grabs++; K.combo = 0; K.hurt = .9; K.shake = RM ? 0 : .25; K.catWake = 2;
  float('Aïe !', K_LIB.x, K_LIB.y - 30, P.red, 6); SFX.boing(); kTip('GRAB');
  if (K.calm <= 0) kEnd(false);
}

/* ---------- Lancer de livres ---------- */
export function kCaw(){ K.ravenSay = 2.6; K.ravenFlap = .6; K.nextCaw = 40 + rnd() * 20; SFX.caw(); }

export function kPet(e){
  const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H;
  if (x < K_CAT.x - 3 || x > K_CAT.x + 16 || y < K_CAT.y - 7 || y > K_CAT.y + 10) return;
  K.catWake = 2.5; K.purr = 2.5; K.pets++;
  if (K.pets >= 3) unlockMedal('ami_betes');
  sqProgress('cat', K_CAT.x + 7, K_CAT.y - 16, 'Pluton !');
  if (K.pets % 2 === 1){ float('Miaou ♥', K_CAT.x + 7, K_CAT.y - 8, P.paper, 5); SFX.meow('happy'); }
  else { float('Rrrr…', K_CAT.x + 7, K_CAT.y - 8, P.paper, 5); SFX.purr(); }
}
