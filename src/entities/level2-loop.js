import { K_CALM, K_DAY, K_SHH_RECHARGE } from '../data/level2-config.js';
import { P } from '../data/palette.js';
import { SFX, audio, noise, tone } from '../engine/audio.js';
import { getAuraInfo, notifyParentMedals, syncMedalsFromProgress, unlockMedal } from '../engine/aura.js';
import { kHit } from '../engine/collisions-l2.js';
import { sqActive } from '../engine/quests.js';
import { LEVEL, setLast } from '../engine/runtime.js';
import { setLevel, show } from '../engine/screens.js';
import { $, fr, rnd, store } from '../engine/utils.js';
import { float, updateFloats } from './level1-effects.js';
import { kCaw, kReset, kSpawner, kTip, kUpdateKids } from './level2-kids.js';
import { G, K } from './state.js';
import { K_CAT } from '../render/level2/ambient.js';
import { banner } from '../render/ui/hud-l1.js';
import { kHud } from '../render/ui/hud-levels.js';
import { starsHTML } from '../render/ui/icons.js';

export function kUpdate(dt){
  G.clk += dt;
  if (G.state === 'play'){
    K.t += dt;
    kSpawner(dt);
    if (K.cool > 0) K.cool -= dt;
    if (K.freeze > 0) K.freeze -= dt;
    else if (K.shhCharge < 1){
      const rech = K_SHH_RECHARGE * [1, .85, .75, .65][getAuraInfo().level];
      K.shhCharge = Math.min(1, K.shhCharge + dt * (sqActive('necro') ? 1.35 : 1) / rech);
      if (K.shhCharge >= 1) kTip('SHH');
    }
    for (const b of K.books){ b.t += dt; if (b.t >= b.dur && !b.done){ b.done = true; kHit(b.kid, b.type); } }
    K.books = K.books.filter(b => !b.done);
    if (!K.b1 && K.t >= 140){ K.b1 = true; banner('16 h 20 · Plus que dix minutes !'); }
    if (K.t >= K_DAY) kEnd(true);
  }
  if (G.state !== 'pause'){
    kUpdateKids(dt); updateFloats(dt);
    for (const t of K.tossed){ t.t += dt; t.vy += 220 * dt; t.x += t.vx * dt; t.y += t.vy * dt; }
    K.tossed = K.tossed.filter(t => t.t < .9);
    for (const sp of K.sparks) sp.t += dt;
    K.sparks = K.sparks.filter(sp => sp.t < .45);
    if (K.ghostX !== null){ K.ghostX -= 260 * dt; if (K.ghostX < -24) K.ghostX = null; }
    for (const key of ['throwT', 'hurt', 'shake', 'catWake', 'purr', 'ravenSay', 'ravenFlap', 'tentT']) if (K[key] > 0) K[key] = Math.max(0, K[key] - dt);
    K.nextCaw -= dt; if (K.nextCaw <= 0) kCaw();
    K.nextTent -= dt; if (K.nextTent <= 0){ K.tentT = 2.6; K.nextTent = 22 + rnd() * 14; }
    K.nextMeow -= dt;
    if (K.nextMeow <= 0){ K.nextMeow = 30 + rnd() * 20; K.catWake = 2; float('Miaou', K_CAT.x + 3, K_CAT.y - 6, P.paper, 4.5); SFX.meow(); }
  }
  kHud();
}
export function start2(){
  audio(); setLevel(2); kReset(); G.state = 'play'; show(null);
  banner('14 h 00 · Mercredi après-midi'); setLast(performance.now());
}
export function kEnd(win){
  if (G.state !== 'play') return;
  G.state = 'end'; K.win = win; K.freeze = 0; K.books = [];
  for (const k of K.kids) if (k.state === 'run' || k.state === 'sulk' || k.state === 'grab'){ k.state = 'story'; k.book = null; k.ty = k.y; }
  const stars = win ? 1 + (K.score >= 2400 ? 1 : 0) + (K.score >= 3800 && K.calm >= 4 ? 1 : 0) : 0;
  const best = store.get('sop.n2') || { stars: 0, score: 0 }, record = K.score > (best.score || 0);
  store.set('sop.n2', { stars: Math.max(stars, best.stars || 0), score: Math.max(K.score, best.score || 0) });
  if (win && (K.calm >= 5 || K.bestCombo >= 6)) unlockMedal('chut_imperial');
  syncMedalsFromProgress(); notifyParentMedals();
  $('endCote').textContent = 'N2 · JEU'; $('endEyebrow').textContent = 'Bilan de l’après-midi'; $('endSecret').hidden = true;
  $('endTitle').textContent = fr(win ? '16 h 30, l’heure du conte !' : 'Les enfants ont gagné…');
  $('endStars').innerHTML = starsHTML(stars);
  $('endMsg').textContent = fr([
    'Vous avez perdu votre calme. Un grand verre d’eau, et on y retourne !',
    'Vous avez tenu jusqu’à l’heure du conte. Au programme : « Le Petit Cthulhu ».',
    'Bel après-midi : l’espace jeunesse est sous contrôle. Même le corbeau se tait.',
    'Magique ! Tous les enfants lisent, on entendrait une plume de corbeau tomber.'
  ][stars]);
  const st = [
    ['Score', K.score.toLocaleString('fr-FR') + (record && K.score ? ' · record' : '')], ['Enfants calmés', K.calmed],
    ['Livres lancés (dont mauvais)', K.thrown + ' (' + K.wrong + ')'], ['Agrippages', K.grabs], ['Chuuut ! utilisés', K.shhUsed], ['Caresses à Pluton, le chat noir', K.pets],
    ['Meilleur combo', K.bestCombo], ['Calme restant', Math.max(0, K.calm) + ' / ' + K_CALM]
  ];
  $('endStats').innerHTML = st.map(([k, v]) => `<div><dt>${fr(k)}</dt><dd>${fr(String(v))}</dd></div>`).join('');
  const g = $('endGoal'); g.className = 'goal ' + (win ? 'ok' : 'ko');
  g.textContent = fr(win ? `Objectif rempli : vous avez tenu avec ${K.calm} ${K.calm > 1 ? 'cœurs' : 'cœur'} de calme.` : `Objectif manqué : les enfants vous ont agrippé ${K.grabs} fois avant 16 h 30.`);
  $('endNext').innerHTML = fr('Niveau suivant : <b>Le 8e sous-sol</b>, le dernier.'); $('btnNext').hidden = false;
  banner(win ? 'L’heure du conte commence !' : 'Vous avez perdu votre calme…');
  SFX.end();
  setTimeout(() => { if (G.state === 'end' && LEVEL === 2) show('ovEnd'); }, 1400);
}
SFX.throw = () => tone(480, .09, 'triangle', .045, 520);
SFX.pop = () => { tone(880, .06, 'square', .035); tone(1320, .12, 'triangle', .05, 0, .06); };
SFX.boing = () => tone(320, .32, 'triangle', .08, -220);
SFX.rustle = () => noise(.6, 'bandpass', 2200, .1, 0, 900, true);
SFX.purr = () => { for (let i = 0; i < 10; i++) tone(52 + (i % 2) * 7, .09, 'sawtooth', .03, 0, i * .1); };
