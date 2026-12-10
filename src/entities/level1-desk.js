import { B_CALL, B_FIX, B_GONE, B_WALK, B_X, B_Y, CAP, CART_X, DESK_X, NEEDS_SIGB, SPELLS } from '../data/level1-config.js';
import { P } from '../data/palette.js';
import { SFX, thunder } from '../engine/audio.js';
import { unlockMedal } from '../engine/aura.js';
import { isNightMode } from '../engine/jukebox.js';
import { sqActive } from '../engine/quests.js';
import { LEVEL } from '../engine/runtime.js';
import { openDarkPrompt } from '../engine/screens.js';
import { $, RM, TODAY, addDays, clamp, pick, rnd } from '../engine/utils.js';
import { float, fly } from './level1-effects.js';
import { cardNo, leave } from './level1-patrons.js';
import { G } from './state.js';
import { casierPos } from '../render/canvas.js';
import { banner, renderChips, renderSigb, setHint, toggleSpaces, updateHighlight } from '../render/ui/hud-l1.js';

export const mult = () => 1 + Math.min(Math.max(G.combo - 1, 0), 10) * .1;
export const canAct = () => G.state === 'play' && G.busy <= 0 && G.away <= 0;

export function act(a, arg){
  if (!canAct()) return;
  if (a === 'CART') return emptyCart();
  if (a === 'ORIENT' && arg === undefined){ SFX.click(); toggleSpaces(true); return; }
  if (G.netDown && NEEDS_SIGB.includes(a)){
    float('Le SIGB ne répond plus…', 236, 96, P.red, 5.5); SFX.err();
    setHint('Panne réseau : impossible de prêter, de rendre ou d’inscrire. Appelez Boris (touche B) !', 'warn');
    return;
  }
  const p = G.cur;
  toggleSpaces(false);
  if (!p){ float('Personne au guichet', 150, 104, P.paper, 6); SFX.click(); return; }
  const rem = p.steps;
  const blocked = s => s === 'PRET' && (rem.includes('INSCR') || rem.includes('RENOUV'));
  if (rem.includes(a) && !blocked(a) && (a !== 'ORIENT' || arg === p.space)){
    if (a === 'RETOUR' && G.chariot + p.ret > CAP){
      float('Chariot plein !', 298, 96, P.red, 6); SFX.err();
      setHint('Le chariot est plein : videz-le (touche C) avant de prendre ce retour.', 'warn');
      return;
    }
    doStep(p, a);
  } else wrong(p, a);
}
export function whyWrong(p, a){
  const rem = p.steps;
  switch (a){
    case 'PRET':
      if (rem.includes('RENOUV')) return 'Prêt bloqué : la carte de ce lecteur est expirée.';
      if (rem.includes('INSCR')) return 'Impossible de prêter : ce lecteur n’a pas encore de dossier.';
      if (p.borrow) return 'Le prêt est déjà enregistré.';
      return 'Cet usager ne veut rien emprunter.';
    case 'RETOUR': return p.ret ? 'Le retour est déjà fait.' : 'Cet usager n’a rien à rendre.';
    case 'INSCR':
      if (p.done.includes('INSCR')) return 'L’inscription est déjà faite.';
      return p.card.st === 'na' ? 'Il pose juste une question, pas besoin de l’inscrire.' : 'Ce lecteur a déjà un dossier dans le SIGB.';
    case 'RENOUV':
      if (p.card.st === 'none') return 'Pas de carte à renouveler : il faut d’abord une inscription.';
      if (p.card.st === 'na') return 'Il pose juste une question, sa carte n’est pas en jeu.';
      return 'La carte est encore valide, pas besoin de la renouveler.';
    case 'RESA': return p.resa ? 'La réservation est déjà remise.' : 'Aucune réservation disponible à ce nom.';
    case 'ORIENT': return p.space ? 'Ce n’est pas le bon espace. Relisez sa question.' : 'Il ne cherche pas un espace : relisez sa demande.';
  }
  return 'Ce n’est pas sa demande.';
}
export function wrong(p, a){
  p.errors++; p.pat -= 3; p.errT = 1.2; G.errors++; G.combo = 0; G.darkStreak = 0;
  G.score = Math.max(0, G.score - 20);
  G.catWake = 1.4; G.shake = RM ? 0 : .22; G.agentSad = 1.2;
  float('Erreur −20', p.x, p.y - 36, P.red, 6); SFX.err();
  setHint('✗ ' + whyWrong(p, a), 'err');
  if (rnd() < .35) caw();
}
export function caw(){ G.ravenSay = 2.2; G.ravenFlap = .6; G.nextCaw = 35 + rnd() * 25; SFX.caw(); }
export function lightning(big){ G.flash = .5; G.nextBolt = 25 + rnd() * 25; thunder(big ? .15 : .4 + rnd() * .5); }
export function doStep(p, a){
  const dur = { PRET: .35 + .28 * p.borrow, RETOUR: .35 + .28 * p.ret, INSCR: 1.5, RENOUV: .9, RESA: 1.2, ORIENT: .6 }[a];
  G.busy = G.busyMax = dur; G.busyKind = a;
  if (a === 'PRET') for (let i = 0; i < p.borrow; i++) SFX.bip(.15 + i * .28);
  if (a === 'RETOUR'){
    for (let i = 0; i < p.ret; i++) SFX.bip(.15 + i * .28);
    p.books.splice(0, p.ret).forEach((c, i) => { const slot = G.chariot + i; fly(DESK_X + 1, 128 - i * 2, CART_X + 4 + (slot % 5) * 5, slot < 5 ? 118 : 130, c, i * .14, .5, true); });
    G.chariot += p.ret;
    p.hold = p.books.length ? 'books' : null;
  }
  if (a === 'RESA'){
    const c = casierPos(p.resa.casier); fly(c.x, c.y, 204, 114, p.resa.color, .2, .8);
    if (p.resa.casier === 'C2'){ G.tentT = 2.6; float('Il se débat un peu…', 268, 52, '#9be07a', 5); }
  }
  if (a === 'INSCR'){ SFX.print(); fly(256, 108, DESK_X + 2, 128, '#fffaf0', 1.05, .4); }
  if (a === 'RENOUV') SFX.print();
  updateHighlight();
  G.onBusyEnd = () => {
    if (!G.queue.includes(p)) return;
    p.steps.splice(p.steps.indexOf(a), 1); p.done.push(a);
    if (a === 'PRET'){ p.loans += p.borrow; G.lent += p.borrow; }
    if (a === 'RETOUR'){ p.loans = Math.max(0, p.loans - p.ret); G.returned += p.ret; }
    if (a === 'INSCR'){ p.card = { st: 'ok', date: addDays(TODAY, 365), fresh: true }; p.no = cardNo(); }
    if (a === 'RENOUV') p.card = { st: 'ok', date: addDays(TODAY, 365), renewed: true };
    if (a === 'RESA'){ p.resa.done = true; p.books.push(p.resa.color); p.hold = 'books'; }
    renderSigb(); renderChips(p);
    if (!p.steps.length) serve(p);
    else SFX.click();
  };
}
export function serve(p){
  const ratio = clamp(p.pat / p.maxP, 0, 1);
  let askDark = false;
  if (p.errors === 0){
    G.combo++; G.bestCombo = Math.max(G.bestCombo, G.combo);
    if (!isNightMode()){
      G.darkStreak = (G.darkStreak || 0) + 1;
      if (G.darkStreak >= 5){ G.darkStreak = 0; askDark = true; }
    }
  } else { G.combo = 0; G.darkStreak = 0; }
  const pts = Math.round((100 + 50 * ratio) * mult() * (sqActive('cat') ? 1.15 : 1));
  G.score += pts; G.served++;
  G.notes.push(Math.round(clamp(55 + 45 * ratio - 15 * p.errors, 10, 100)));
  float('+' + pts, p.x, p.y - 36, P.green, 7);
  if (p.weird){
    const bonus = isNightMode() ? 75 : 50;
    G.score += bonus; G.weirdServed++;
    float(`${isNightMode() ? 'Créature de la nuit' : 'Usager insolite'} +${bonus}`, p.x + 6, p.y - 46, '#ff7ee6', 5.5);
  }
  else if (G.combo >= 3) float('Combo ×' + mult().toFixed(1).replace('.', ','), p.x + 6, p.y - 46, P.brass, 5.5);
  SFX.ok();
  leave(p, true);
  if (askDark) openDarkPrompt();
}
export function emptyCart(){
  toggleSpaces(false);
  if (G.cartGhost && G.cartGhost.phase !== 'leave'){ float('Le fantôme range déjà le chariot !', 268, 98, '#d8ecff', 5.2); SFX.click(); return; }
  if (G.chariot === 0){ float('Le chariot est déjà vide', 272, 100, P.paper, 5.5); SFX.click(); return; }
  G.away = G.awayMax = 2.2 + .25 * G.chariot; G.awayN = G.chariot; G.awayDone = false;
  SFX.cart(); updateHighlight();
}
export function syncNet(){
  const a = $('actions'), bl = $('busyline');
  if (a) a.classList.toggle('netdown', !!G.netDown);
  if (bl) bl.classList.toggle('netdown', !!G.netDown && !G.boris);
}
export function borisPhase(){ const b = G.boris; return !b ? 'wait' : b.t < B_CALL ? 'call' : b.t < B_WALK ? 'appear' : b.t < B_FIX ? 'fix' : 'bye'; }
export function netOutage(){
  G.netDown = true; G.netT = 0; G.netCount++;
  toggleSpaces(false); syncNet(); renderSigb();
  banner('Panne réseau ! Le SIGB ne répond plus.'); SFX.netErr(); G.shake = RM ? 0 : .2;
  setHint(G.netCount === 1 ? 'Panne réseau : sans SIGB, impossible de prêter, de rendre ou d’inscrire. Appelez Boris (touche B) !' : 'Encore une panne réseau : appelez Boris (touche B) !', 'warn');
}
export function netRestore(byBoris){
  G.netDown = false;
  G.nextNet = G.netCount < 2 && G.t < 120 && rnd() < .5 ? G.t + 40 + rnd() * 15 : 1e9;      // parfois, une seconde panne
  if (byBoris){
    G.netFixed++; G.score += 30;
    unlockMedal('reflexe_boris');
    float('Et voilà !', B_X, B_Y - 34, '#fffdf5', 5.5); float('Réflexe Boris +30', 236, 78, '#9be07a', 5);
    banner('Les Grands Anciens ont parlé : le réseau est rétabli !'); G.flash = RM ? 0 : .5; thunder(0); SFX.ok();
  } else { banner('Le réseau revient enfin. La prochaine fois, appelez Boris !'); SFX.click(); }
  setHint('', ''); syncNet(); renderSigb();
}
export function callBoris(){
  if (LEVEL !== 1 || G.state !== 'play') return;
  if (G.boris){ float('Boris est déjà là, patience…', 236, 96, P.paper, 5); return; }
  if (!G.netDown){ float('Tout marche : pas besoin de Boris !', 236, 96, P.paper, 5); SFX.click(); return; }
  if (G.busy > 0 || G.away > 0) return;
  toggleSpaces(false);
  G.boris = { t: 0, x: B_X, ph: 'call', tap: 0, zap: 0, spell: pick([0, 1, 2, 3, 5, 6]) };
  G.busy = G.busyMax = B_CALL; G.busyKind = 'BORIS'; G.onBusyEnd = null;
  float('Allô, Boris ? Le réseau est tombé !', 236, 96, '#fffdf5', 5); SFX.ring(); syncNet();
  setHint('Boris, le magicien du réseau, arrive…', 'tip'); renderSigb(); updateHighlight();
}
export function updateBoris(dt){
  if (G.netDown && !G.boris){ G.netT += dt; if (G.netT > 32) netRestore(false); }
  if (!G.netDown && !G.boris && G.t >= G.nextNet && G.busy <= 0 && G.away <= 0 && G.t < 165) netOutage();
  const b = G.boris; if (!b) return;
  const t0 = b.t; b.t += dt;
  if (t0 < B_CALL && b.t >= B_CALL) SFX.poof();                                         // pouf ! il apparaît
  if (b.t >= B_WALK && b.t < B_FIX){
    if (b.t - b.tap > .9){ b.tap = b.t; float(SPELLS[b.spell++ % SPELLS.length], 178, 94, '#e3b8ff', 5); }
    if (b.t - b.zap > .3){ b.zap = b.t; SFX.zap(); }
  }
  if (b.t >= B_FIX && G.netDown) netRestore(true);
  if (t0 < B_GONE - .5 && b.t >= B_GONE - .5) SFX.poof();                              // … et disparaît
  if (b.t >= B_GONE){ G.boris = null; syncNet(); return; }
  const ph = borisPhase(); if (b.ph !== ph){ b.ph = ph; if (G.netDown) renderSigb(); if (ph === 'fix') setHint('Boris lance une incantation…', 'tip'); }
}
