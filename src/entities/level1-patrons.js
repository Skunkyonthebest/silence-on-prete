import { DESK_X, GAP, LANE, MAXQ, SPACES, STEPS } from '../data/level1-config.js';
import { ANGRY, ASK, LINES, NAMES, NIGHT_ASK, NIGHT_CREATURES, NIGHT_LINES, NIGHT_TITLES, THANKS, TIPS, TITLES, WEIRD } from '../data/level1-patrons.js';
import { P } from '../data/palette.js';
import { SFX } from '../engine/audio.js';
import { getAuraInfo } from '../engine/aura.js';
import { isNightMode } from '../engine/jukebox.js';
import { sqActive } from '../engine/quests.js';
import { $, TODAY, addDays, fr, lerp, pick, rint, rnd } from '../engine/utils.js';
import { lightning, syncNet } from './level1-desk.js';
import { float, fly, later, sendToLost } from './level1-effects.js';
import { D, G } from './state.js';
import { randLook } from '../render/level1/characters.js';
import { weirdLook } from '../render/level1/weird-patrons.js';
import { banner, dlgBye, dlgIdle, renderChips, renderSigb, setHint, syncL1Bubble, toggleSpaces, updateHighlight } from '../render/ui/hud-l1.js';

export function reset(){
  Object.assign(G, {
    t: 0, score: 0, served: 0, angry: 0, errors: 0, combo: 0, bestCombo: 0, notes: [],
    queue: [], leaving: [], cur: null, chariot: 0, inFlight: 0,
    busy: 0, busyMax: 0, busyKind: null, onBusyEnd: null,
    away: 0, awayMax: 0, awayN: 0, awayDone: false,
    nextSpawn: .8, idc: 0, floats: [], flies: [], door: 0,
    catWake: 0, shake: 0, bell: 0, agentSad: 0, idleT: 0,
    seen: {}, script: ['PRET', 'RETOUR', 'ORIENT'],
    lent: 0, returned: 0, trips: 0,
    cartTip: false, b1: false, b2: false, b3: false, spacesOpen: false,
    weirdCount: {}, weirdTotal: 0, weirdServed: 0, lastWeird: false, weirdTip: false,
    flash: 0, nextBolt: 8, ravenSay: 0, ravenFlap: 0, nextCaw: 16, tentT: 0, nextTent: 9,
    timers: [], gagArm: false, gagRoll: false, gagWig: 0, counterArm: null, catWig: null, lost: [], lostN: 0,
    gust: 0, ghost: null, nextGhost: 20, cartGhost: null, cartGhostCd: 1.2, book: null, nextBook: 30, necroT: 0, nextNecro: 22 + rnd() * 15,
    netDown: false, netT: 0, netCount: 0, netFixed: 0, nextNet: 62 + rnd() * 22, boris: null, auraGazeCd: 0, darkOffered: false, darkPrompt: false
  });
  toggleSpaces(false); syncNet();
  dlgIdle('La médiathèque ouvre à 9 h.');
  renderSigb();
}

export const phase = () => G.t < 55 ? 1 : G.t < 120 ? 2 : 3;
export const randName = () => (rnd() < .5 ? 'Mme ' : 'M. ') + pick(NAMES);
export const cardNo = () => rint(1000, 9999) + ' ' + rint(1000, 9999);
export function pickType(){
  const ph = phase();
  const w = ph === 1 ? { PRET: 3, RETOUR: 3, ORIENT: 3, INSCR: 1.2 }
        : ph === 2 ? { PRET: 2.5, RETOUR: 2.5, ORIENT: 2.5, INSCR: 1, RESA: 2, EXPIRE_PRET: 1.6, RETOUR_PRET: 1.6, RENOUV: 1 }
        : { PRET: 2, RETOUR: 2, ORIENT: 2.5, INSCR: .8, INSCR_PRET: 1, RESA: 1.8, EXPIRE_PRET: 1.8, RETOUR_PRET: 1.8, RENOUV: 1, RESA_RETOUR: 1.2 };
  let tot = 0; for (const k in w) tot += w[k];
  let x = rnd() * tot; for (const k in w){ x -= w[k]; if (x <= 0) return k; }
  return 'PRET';
}
export function makePatron(type, tuto){
  const ph = phase(), night = isNightMode();
  const maxP = tuto ? 70 : (ph === 1 ? 62 : ph === 2 ? 54 : 46) + rnd() * 8 - 4;
  const p = {
    id: ++G.idc, type, tuto: !!tuto, look: randLook(), name: randName(), steps: STEPS[type].slice(), done: [],
    errors: 0, x: -14, y: LANE, facing: 1, moving: true, anim: rnd(), pat: maxP, maxP, rang: false,
    card: { st: 'ok', date: addDays(TODAY, rint(30, 400)) }, no: cardNo(), loans: rint(0, 5),
    resa: null, borrow: 0, ret: 0, space: null, hold: null, books: [], errT: 0, bubble: null, bubbleT: 0
  };
  switch (type){
    case 'PRET': p.borrow = tuto ? 1 : rint(1, 4); break;
    case 'EXPIRE_PRET': p.borrow = rint(1, 3); p.card = { st: 'exp', date: addDays(TODAY, -rint(3, 120)) }; break;
    case 'RETOUR': p.ret = tuto ? 2 : rint(1, 4); p.loans = Math.max(p.loans, p.ret); break;
    case 'RETOUR_PRET': p.ret = rint(1, 3); p.borrow = rint(1, 2); p.loans = Math.max(p.loans, p.ret); break;
    case 'INSCR': p.card = { st: 'none' }; p.loans = 0; p.hold = 'id'; break;
    case 'INSCR_PRET': p.card = { st: 'none' }; p.loans = 0; p.borrow = 1; break;
    case 'RENOUV': p.card = rnd() < .5 ? { st: 'soon', date: addDays(TODAY, rint(1, 12)) } : { st: 'exp', date: addDays(TODAY, -rint(2, 60)) }; break;
    case 'RESA': p.resa = makeResa(); p.hold = 'phone'; break;
    case 'RESA_RETOUR': p.ret = rint(1, 3); p.loans = Math.max(p.loans, p.ret); p.resa = makeResa(); break;
    case 'ORIENT': p.space = pick(SPACES).id; p.card = { st: 'na' }; break;
  }
  const n = p.borrow + p.ret;
  if (n){ p.hold = 'books'; for (let i = 0; i < n; i++) p.books.push(pick(P.spines)); }
  const askPool = night ? NIGHT_ASK : ASK, linePool = night ? NIGHT_LINES : LINES;
  p.speech = type === 'ORIENT' ? pick(askPool[p.space]) : pick(linePool[type]);
  return p;
}
export function makeResa(){
  const titre = pick(isNightMode() ? NIGHT_TITLES : TITLES), necro = titre.startsWith('Le Necronomicon');
  let casier = 'C2';
  if (!necro) do { casier = pick('ABCDE') + rint(1, 3); } while (casier === 'C2');
  return { casier, titre, color: necro ? '#3a2448' : pick(P.spines) };
}
export function pickWeird(){
  if (!isNightMode()) return null;
  if (G.t < 4 || rnd() > .76) return null;
  const unseen = NIGHT_CREATURES.filter(k => !G.weirdCount[k]);
  return pick(unseen.length ? unseen : NIGHT_CREATURES);
}
export function refreshQueueRequestsForNight(){
  for (const p of G.queue){
    if (p === G.cur || p.weird) continue;
    p.speech = p.type === 'ORIENT' ? pick(NIGHT_ASK[p.space]) : pick(NIGHT_LINES[p.type]);
    if (p.resa && !p.resa.done) p.resa.titre = pick(NIGHT_TITLES);
  }
}
export function makeWeird(kind){
  const w = WEIRD[kind], req = pick(w.reqs);
  const p = makePatron(req.type);
  p.weird = kind; p.look = weirdLook(kind); p.name = pick(w.names); p.speech = req.line; p.note = w.note;
  p.maxP = p.pat = p.maxP * w.patience; p.speed = w.speed;
  if (w.sigbName) p.sigbName = w.sigbName;
  if (req.space) p.space = req.space;
  if (req.dateTxt) p.card.dateTxt = req.dateTxt;
  if (req.borrow){ p.borrow = req.borrow; p.books = []; for (let i = 0; i < p.borrow + p.ret; i++) p.books.push(pick(P.spines)); p.hold = 'books'; }
  if (w.books) p.books = p.books.map(() => pick(w.books));
  return p;
}

/* ---------- File d'attente ---------- */
export function spawner(dt){
  if (G.t > 168) return;
  G.nextSpawn -= dt;
  if (G.nextSpawn > 0) return;
  if (G.queue.length >= MAXQ){ G.nextSpawn = 1.5; return; }
  const tuto = G.script.length > 0 && !isNightMode(), wk = pickWeird();
  const p = wk ? makeWeird(wk) : makePatron(tuto ? G.script.shift() : pickType(), tuto);
  G.queue.push(p);
  G.lastWeird = !!wk;
  SFX.door();
  if (wk){ G.weirdCount[wk] = (G.weirdCount[wk] || 0) + 1; G.weirdTotal++; lightning(true); banner(WEIRD[wk].intro); }
  // gag : la momie se prend dans la porte et se déroule jusqu'au guichet
  if (wk === 'MUMMY' && (!G.gagRoll || rnd() < .5)){ G.gagRoll = true; p.trail = true; later(2.6, () => banner('La momie s’est prise dans la porte… elle se déroule !')); }
  // gag : un courant d'air emporte la perruque d'un monsieur
  if (!wk && !tuto && G.gagWig < 2 && G.t > 35 && p.name.startsWith('M. ') && ['short', 'curly'].includes(p.look.hairStyle) && (!G.gagWig || rnd() < .15)){ G.gagWig++; p.wigGag = true; }
  const ph = phase();
  G.nextSpawn = G.script.length && !isNightMode() ? 6.5 : ph === 1 ? 7 + rnd() * 2.2 : ph === 2 ? 6.2 + rnd() * 2 : 5 + rnd() * 1.8;
}
export function updateQueue(dt){
  const gone = [];
  G.queue.forEach((p, i) => {
    if (p.zombified){ p.moving = false; return; }
    const tx = DESK_X - i * GAP, dx = tx - p.x;
    if (Math.abs(dx) > .3){ p.x += Math.sign(dx) * Math.min(Math.abs(dx), (p.speed || 46) * dt); p.moving = true; p.facing = Math.sign(dx); }
    else { p.x = tx; p.moving = false; p.facing = 1; }
    p.anim += dt;
    if (p.wigGag && !p.wigGone && p.x > 46){
      p.wigGone = true; const hc = p.look.hair; p.look.hairStyle = 'bald';
      G.gust = 1; SFX.whoosh();
      if (G.catWig) sendToLost('wig', 271, 110, 1.2, G.catWig);
      fly(p.x, p.y - 24, 271, 110, hc, 0, 1.4, false, 'wig', () => { G.catWig = hc; G.catWake = 3; float('Miaou ?', 274, 100, P.paper, 5); SFX.meow('short'); }, 42);
      banner('Courant d’air ! Une perruque s’envole…');
      p.speech = 'Vous n’auriez pas vu ma perruque ? Bon, tant pis. ' + p.speech;
    }
    if (p.errT > 0) p.errT -= dt;
    const aura = getAuraInfo().level;
    const patMul = [1, .88, .78, .68][aura];
    p.pat -= (i === 0 && G.busy > 0 ? .3 : 1) * patMul * (sqActive('cat') ? .75 : 1) * dt;
    if (aura >= 1 && !p.auraFeared && p.pat / p.maxP < .28 && G.auraGazeCd <= 0 && !p.moving){
      p.auraFeared = true;
      p.pat = Math.min(p.maxP, p.pat + p.maxP * (.22 + aura * .06));
      p.rang = false;
      G.auraGazeCd = 22 - aura * 3;
      SFX.shush();
      float('Regard noir !', 228, 86, '#ffd36a', 5.2);
      float(pick(['Pardon… j’attends !', 'Excusez-moi !', 'Oups, j’ai rien dit…']), p.x, p.y - 38, '#bfe0ff', 4.8);
    }
    if (i === 0 && !p.moving && !p.rang && p.pat / p.maxP < .3){
      p.rang = true;
      if (aura < 3){ G.bell = .35; SFX.bell(); }
      else float('…', p.x + 2, p.y - 38, '#dcc9a0', 5);
    }
    if (p.pat <= 0) gone.push(p);
  });
  gone.forEach(leaveAngry);
  const f = G.queue[0];
  if (f && !f.moving && f.x === DESK_X && G.cur !== f) arrive(f);
  if (!G.cur && G.idleT > 0){ G.idleT -= dt; if (G.idleT <= 0) dlgIdle('Personne au guichet pour l’instant.'); }
}
export function arrive(p){
  G.cur = p; if (G.state === 'play') G.waveT = 1;
  $('dName').textContent = p.name; $('dState').textContent = 'Au guichet';
  const s = $('dSpeech'); s.classList.remove('muted'); s.textContent = '';
  D.text = fr('« ' + p.speech + ' »'); D.shown = 0;
  renderChips(p);
  if (p.weird && !G.weirdTip){ G.weirdTip = true; G.seen[p.type] = true; setHint('Créature de la nuit : sa demande reste classique. Bien servie en Mode Nuit, elle rapporte +75 points !', 'tip'); }
  else if (!G.seen[p.type]){ G.seen[p.type] = true; setHint(TIPS[p.type] || '', 'tip'); } else setHint('', '');
  if (G.netDown && !G.boris) setHint('Panne réseau : appelez Boris (touche B) avant de le servir.', 'warn');
  renderSigb(); updateHighlight(); syncL1Bubble(p);
  // gag : le zombie perd un bras sur le comptoir
  if (p.weird === 'ZOMBIE' && G.state === 'play' && (!G.gagArm || rnd() < .4)){
    later(1.4, () => {
      if (G.cur !== p || p.noArm) return;
      G.gagArm = true; p.noArm = true; SFX.splat();
      fly(p.x + 6, p.y - 12, 208, 119, null, 0, .45, false, 'arm', () => { if (G.queue.includes(p)) G.counterArm = p.id; else sendToLost('arm', 208, 119, 0); }, 8);
      float('Plop !', 206, 108, '#9db38a', 5);
      banner('Oups… le zombie a perdu un bras sur le comptoir.');
    });
  }
}
export function leave(p, happy){
  const i = G.queue.indexOf(p); if (i >= 0) G.queue.splice(i, 1);
  p.happy = happy; p.bubble = happy ? 'heart' : '#'; p.bubbleT = 1.6;
  G.leaving.push(p);
  const w = p.weird && WEIRD[p.weird];
  let line = happy ? pick(w ? w.thanks : THANKS) : pick(w ? w.angry : ANGRY);
  if (happy && p.noArm) line = 'Grrr… bras… offert… au… club…';
  if (happy && p.trail) line = 'Merci. Gardez la bandelette, j’en ai d’autres.';
  if (happy && p.wigGone) line = 'Merci. Et si vous retrouvez ma perruque…';
  if (G.counterArm === p.id){ G.counterArm = null; sendToLost('arm', 208, 119, .6); }
  if (p.trail){ p.trail = false; sendToLost('roll', p.x - 6, LANE - 2, .2); }
  if (G.cur === p){ G.cur = null; toggleSpaces(false); dlgBye(p, line); renderSigb(); updateHighlight(); }
}
export function leaveAngry(p){
  G.angry++; G.notes.push(0); G.combo = 0; G.score = Math.max(0, G.score - 50);
  G.agentSad = 1.5; float('Réclamation !', p.x, p.y - 36, P.red, 6); SFX.angry();
  leave(p, false);
}

export function updateAway(dt){
  if (G.away <= 0) return;
  G.away -= dt * (sqActive('necro') ? 2 : 1);
  const p = 1 - Math.max(G.away, 0) / G.awayMax;
  if (!G.awayDone && p >= .5){ G.awayDone = true; G.trips++; G.chariot = 0; }
  if (G.away <= 0){ G.away = 0; SFX.click(); updateHighlight(); }
}
export function agentState(){
  if (G.away <= 0) return { x: 236, y: 127, face: G.busyKind === 'RESA' ? 1 : -1, off: 0, moving: false };
  const p = 1 - G.away / G.awayMax;
  if (p < .25) return { x: lerp(236, 300, p / .25), y: 127, face: 1, off: 0, moving: true };
  if (p < .45){ const o = (p - .25) / .2 * 64; return { x: 300 + o, y: 127, face: 1, off: o, moving: true }; }
  if (p < .55) return { x: 400, y: 127, face: 1, off: 64, moving: false };
  if (p < .75){ const o = (1 - (p - .55) / .2) * 64; return { x: 300 + o, y: 127, face: -1, off: o, moving: true }; }
  return { x: lerp(300, 236, (p - .75) / .25), y: 127, face: -1, off: 0, moving: true };
}

/* ---------- Effets : livres volants, textes flottants ---------- */
