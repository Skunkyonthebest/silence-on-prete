import { H, W } from '../data/level1-config.js';
import { P6_LIVES, P6_ROUNDS } from '../data/level6-config.js';
import { SFX, audio } from '../engine/audio.js';
import { notifyParentMedals, syncMedalsFromProgress, unlockMedal } from '../engine/aura.js';
import { scheduleLevelEnd } from '../engine/cutscenes.js';
import { sqProgress } from '../engine/quests.js';
import { LEVEL, setLast } from '../engine/runtime.js';
import { setLevel, show } from '../engine/screens.js';
import { $, fr, store } from '../engine/utils.js';
import { float, updateFloats } from './level1-effects.js';
import { p6EnterDarkLibrary, p6Reset, p6Rounds, p6StartRound } from './level6-cups.js';
import { G, P6 } from './state.js';
import { cv } from '../render/canvas.js';
import { banner } from '../render/ui/hud-l1.js';
import { p6Hud } from '../render/ui/hud-levels.js';
import { starsHTML } from '../render/ui/icons.js';

export function p6AdvanceAfterReveal(){
  if (P6.phase !== 'reveal') return;
  if (P6.lastResult === 'win'){
    if (P6.round + 1 >= p6Rounds().length){
      p6End(true);
    } else {
      p6StartRound(P6.round + 1, true);
    }
  } else {
    if (P6.lives <= 0){
      if (!P6.darkOral) p6EnterDarkLibrary();
      else p6End(false);
    } else {
      p6StartRound(P6.round, true);
    }
  }
}
export function p6ClickCanvas(e){
  if (LEVEL !== 6 || G.state !== 'play') return;
  const r = cv.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width * W;
  const y = (e.clientY - r.top) / r.height * H;
  // Clic bonus sur Pluton à droite du tapis vert
  if (x >= 286 && x <= 316 && y >= 118 && y <= 156){
    P6.catPets++;
    P6.catPurr = 1.6;
    P6.score += 10;
    SFX.meow(P6.catPets > 1 ? 'happy' : 'normal');
    float(P6.catPets > 1 ? 'Miaou ♥' : 'Miaou !', 298, 118, '#f4e8c8', 5);
    if (P6.catPets >= 3) unlockMedal('ami_betes');
    sqProgress('cat', 298, 108, 'Pluton !');
    p6Hud();
    return;
  }
  if (P6.phase === 'reveal') p6AdvanceAfterReveal();
}
export function p6HoverCanvas(){}
export function p6Update(dt){
  G.clk += dt;
  if (G.state !== 'pause') updateFloats(dt);
  if (P6.shake > 0) P6.shake = Math.max(0, P6.shake - dt);
  if (P6.flash > 0) P6.flash = Math.max(0, P6.flash - dt);
  if (P6.catPurr > 0) P6.catPurr = Math.max(0, P6.catPurr - dt);
  if (P6.sealPulse > 0) P6.sealPulse = Math.max(0, P6.sealPulse - dt);
  if (P6.gavelT > 0) P6.gavelT = Math.max(0, P6.gavelT - dt);
  for (const p of P6.confetti){
    p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 120 * dt; p.t -= dt;
  }
  P6.confetti = P6.confetti.filter(p => p.t > 0);
  p6Hud();
}
export function start6(){
  audio(); setLevel(6); G.state = 'play'; p6Reset(); show(null);
  banner('Échelon 1 / 5 · Promotion nulle'); setLast(performance.now());
}
export function p6End(win){
  if (G.state !== 'play') return;
  G.state = 'end'; P6.win = win;
  if (win) P6.score += P6.lives * 250;
  const stars = win ? 1 + (P6.mistakes <= 1 ? 1 : 0) + (P6.mistakes === 0 ? 1 : 0) : 0;
  const best = store.get('sop.n6') || { stars: 0, score: 0 }, record = P6.score > (best.score || 0);
  store.set('sop.n6', { stars: Math.max(stars, best.stars || 0), score: Math.max(P6.score, best.score || 0) });
  if (win && P6.mistakes === 0) unlockMedal('as_promotion');
  syncMedalsFromProgress(); notifyParentMedals();
  p6Hud();
  $('endCote').textContent = 'N6 · PRO'; $('endEyebrow').textContent = 'Procès-verbal de la Commission';
  $('endSecret').hidden = !win;
  const rounds = p6Rounds();
  $('endTitle').textContent = fr(win ? (P6.darkOral ? 'Promotion occulte accordée !' : 'Promotion suprême accordée !') : 'Oral ajourné sine die…');
  $('endStars').innerHTML = starsHTML(stars);
  $('endMsg').textContent = fr(win
    ? (P6.darkOral
      ? `Sauvée par la Dark Library ! Votre culture en littérature et cinéma d’horreur a conquis le jury : vous voilà « ${P6.grade.rank} » !`
      : [
        '',
        `Promue « ${P6.grade.rank} » ! Malgré quelques pièges de concours, vous avez convaincu le jury.`,
        `Solide maîtrise des finances locales, des marchés publics et des bibliothèques ! Vous voilà « ${P6.grade.rank} ».`,
        `Sans-faute magistral à l’oral de concours ! Le Président s’incline et vous nomme « ${P6.grade.rank} » !`
      ][stars])
    : `Le jury a levé la séance à l’échelon ${P6.round + 1} (${rounds[P6.round].tag}). Vous conservez votre grade : « ${P6.grade.rank} ».`);
  const st = [
    ['Score', P6.score.toLocaleString('fr-FR') + (record && P6.score ? ' · record' : '')],
    ['Grade atteint', P6.grade.rank],
    ['Registre final', P6.darkOral ? '🌙 Dark Library (Horreur)' : 'Oral FPT classique'],
    ['Échelons validés', `${P6.promoted} / ${rounds.length}`],
    ['Erreurs d’oral', P6.mistakes],
    ['Recours restants', `${P6.lives} / ${P6_LIVES}`],
    ['Meilleure série', P6.bestStreak]
  ];
  $('endStats').innerHTML = st.map(([k, v]) => `<div><dt>${fr(k)}</dt><dd>${fr(String(v))}</dd></div>`).join('');
  const g = $('endGoal'); g.className = 'goal ' + (win ? 'ok' : 'ko');
  g.textContent = fr(win
    ? `Objectif rempli : les 5 échelons validés${P6.darkOral ? ' (en mode Dark Library)' : ''} avec ${P6.mistakes} erreur${P6.mistakes > 1 ? 's' : ''}.`
    : `Objectif manqué : ${P6.promoted} / ${rounds.length} échelons validés avant l’épuisement des recours.`);
  $('endNext').innerHTML = fr(win ? 'Fin de la campagne (6 niveaux). Merci d’avoir joué !' : 'C’est le dernier niveau du jeu : retentez l’oral devant la Commission !');
  $('btnNext').hidden = true;
  banner(win ? (P6.darkOral ? '🌙 Archiviste de R’lyeh !' : 'Archiviste-Plénipotentiaire !') : 'Oral ajourné…');
  SFX.end();
  scheduleLevelEnd(6, win, 1100, () => show('ovEnd'), { stars, darkOral: P6.darkOral });
}
