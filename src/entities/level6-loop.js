import { H, W } from '../data/level1-config.js';
import { P6_BASE_Y, P6_LIVES, P6_ROUNDS } from '../data/level6-config.js';
import { SFX, audio } from '../engine/audio.js';
import { notifyParentMedals, syncMedalsFromProgress, unlockMedal } from '../engine/aura.js';
import { sqProgress } from '../engine/quests.js';
import { LEVEL, setLast } from '../engine/runtime.js';
import { setLevel, show } from '../engine/screens.js';
import { $, RM, clamp, fr, store } from '../engine/utils.js';
import { float, updateFloats } from './level1-effects.js';
import { p6PickSlot, p6QueueNextSwap, p6Reset, p6StartRound } from './level6-cups.js';
import { G, P6 } from './state.js';
import { cv } from '../render/canvas.js';
import { banner } from '../render/ui/hud-l1.js';
import { p6Hud, p6SyncUI } from '../render/ui/hud-levels.js';
import { starsHTML } from '../render/ui/icons.js';

export function p6AdvanceAfterReveal(){
  if (P6.phase !== 'reveal') return;
  if (P6.lastResult === 'win'){
    if (P6.round + 1 >= P6_ROUNDS.length){
      p6End(true);
    } else {
      p6StartRound(P6.round + 1, true);
    }
  } else {
    if (P6.lives <= 0){
      p6End(false);
    } else {
      p6StartRound(P6.round, true);
    }
  }
}
export function p6SlotAt(e){
  const r = cv.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width * W;
  const y = (e.clientY - r.top) / r.height * H;
  const touch = e.pointerType === 'touch';
  if (y < (touch ? 74 : 86) || y > (touch ? 160 : 152)) return -1;
  let best = -1, bestD = touch ? 28 : 22;
  for (const c of P6.cups){
    const d = Math.abs(x - c.x);
    if (d < bestD){ bestD = d; best = c.slot; }
  }
  return best;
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
  if (P6.phase === 'reveal' && P6.phaseT < 1.35){
    p6AdvanceAfterReveal();
    return;
  }
  if (P6.phase !== 'pick') return;
  const s = p6SlotAt(e);
  if (s >= 0) p6PickSlot(s);
}
export function p6HoverCanvas(e){
  if (LEVEL !== 6 || G.state !== 'play' || P6.phase !== 'pick'){ P6.hoverSlot = -1; return; }
  P6.hoverSlot = p6SlotAt(e);
}
export function p6Update(dt){
  G.clk += dt;
  if (G.state !== 'pause') updateFloats(dt);
  if (P6.shake > 0) P6.shake = Math.max(0, P6.shake - dt);
  if (P6.flash > 0) P6.flash = Math.max(0, P6.flash - dt);
  if (P6.catPurr > 0) P6.catPurr = Math.max(0, P6.catPurr - dt);
  for (const p of P6.confetti){
    p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 120 * dt; p.t -= dt;
  }
  P6.confetti = P6.confetti.filter(p => p.t > 0);

  // Interpolation douce de la hauteur des gobelets
  for (const c of P6.cups){
    const want = (P6.phase === 'pick' && c.slot === P6.hoverSlot) ? 3.5 : c.targetLift;
    c.lift += (want - c.lift) * Math.min(1, dt * 14);
  }

  if (G.state !== 'play'){ p6Hud(); return; }

  const spec = P6_ROUNDS[P6.round];
  if (P6.phase === 'show'){
    P6.phaseT -= dt;
    if (P6.phaseT <= 0){
      for (const c of P6.cups) c.targetLift = 0;
      P6.phase = 'lower';
      P6.phaseT = .38;
      SFX.cupLift();
    }
  } else if (P6.phase === 'lower'){
    P6.phaseT -= dt;
    if (P6.phaseT <= 0){
      P6.phase = 'shuffle';
      P6.speech = 'Suivez bien le Sceau d’Or des yeux…';
      P6.hint = `Mélange de ${spec.cups} gobelets en cours…`;
      P6.hintCls = 'warn';
      p6QueueNextSwap();
      p6SyncUI();
    }
  } else if (P6.phase === 'shuffle'){
    let allDone = true;
    for (const sw of P6.activeSwaps){
      sw.t += dt;
      const u = clamp(sw.t / sw.dur, 0, 1);
      const e = u * u * (3 - 2 * u);
      const s = Math.sin(u * Math.PI);
      const ax = sw.ax0 + (sw.ax1 - sw.ax0) * e;
      const ay = P6_BASE_Y - s * sw.arc;
      const bx = sw.bx0 + (sw.bx1 - sw.bx0) * e;
      const by = P6_BASE_Y + s * sw.arc;
      if (!RM){
        sw.a.trail = sw.a.trail || [];
        sw.b.trail = sw.b.trail || [];
        sw.a.trail.push({ x: sw.a.x, y: sw.a.y }); if (sw.a.trail.length > 3) sw.a.trail.shift();
        sw.b.trail.push({ x: sw.b.x, y: sw.b.y }); if (sw.b.trail.length > 3) sw.b.trail.shift();
      }
      sw.a.x = ax; sw.a.y = ay;
      sw.b.x = bx; sw.b.y = by;
      if (u < 1) allDone = false;
    }
    if (allDone){
      for (const sw of P6.activeSwaps){
        sw.a.slot = sw.s2; sw.a.x = sw.ax1; sw.a.y = P6_BASE_Y; sw.a.trail = [];
        sw.b.slot = sw.s1; sw.b.x = sw.bx1; sw.b.y = P6_BASE_Y; sw.b.trail = [];
      }
      P6.activeSwaps = [];
      P6.swapsLeft--;
      if (P6.swapsLeft > 0){
        p6QueueNextSwap();
      } else {
        P6.phase = 'pick';
        P6.speech = `Alors, où se cache le Sceau pour « ${spec.short} » ?`;
        P6.hint = `Cliquez sur un des ${spec.cups} gobelets (ou appuyez sur 1 à ${spec.cups}).`;
        P6.hintCls = 'tip';
        SFX.bell();
        p6SyncUI();
      }
    }
  } else if (P6.phase === 'reveal'){
    for (const c of P6.cups) if (c.trail && c.trail.length) c.trail = [];
    P6.phaseT -= dt;
    if (P6.phaseT <= 0) p6AdvanceAfterReveal();
  } else {
    for (const c of P6.cups) if (c.trail && c.trail.length) c.trail = [];
  }
  p6Hud();
}
// Trame damier façon Sega Mega Drive / Genesis (dithering 50 % sur pixels entiers)
export function start6(){
  audio(); setLevel(6); p6Reset(); G.state = 'play'; show(null);
  banner('Manche 1 / 5 · Promotion nulle (2 gobelets)'); setLast(performance.now());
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
  $('endTitle').textContent = fr(win ? 'Promotion suprême accordée !' : 'Dossier ajourné sine die…');
  $('endStars').innerHTML = starsHTML(stars);
  $('endMsg').textContent = fr(win
    ? [
      '',
      `Promue « ${P6.grade.rank} » ! Malgré quelques recours, votre regard a percé les gobelets de la Commission.`,
      `Superbe coup d’œil ! Vous accédez au rang d’« ${P6.grade.rank} » avec les félicitations du procès-verbal.`,
      `Sans-faute légendaire jusqu’aux 6 gobelets ! Le Président range ses gobelets et vous nomme « ${P6.grade.rank} » !`
    ][stars]
    : `La Commission a levé la séance à la manche ${P6.round + 1} (${P6_ROUNDS[P6.round].cups} gobelets). Vous conservez votre grade : « ${P6.grade.rank} ».`);
  const st = [
    ['Score', P6.score.toLocaleString('fr-FR') + (record && P6.score ? ' · record' : '')],
    ['Grade atteint', P6.grade.rank],
    ['Promotions décrochées', `${P6.promoted} / ${P6_ROUNDS.length}`],
    ['Gobelets vaincus', P6.promoted ? `Jusqu’à ${P6_ROUNDS[P6.promoted - 1].cups} gobelets` : 'Aucun'],
    ['Erreurs de bonneteau', P6.mistakes],
    ['Recours restants', `${P6.lives} / ${P6_LIVES}`],
    ['Meilleure série', P6.bestStreak]
  ];
  $('endStats').innerHTML = st.map(([k, v]) => `<div><dt>${fr(k)}</dt><dd>${fr(String(v))}</dd></div>`).join('');
  const g = $('endGoal'); g.className = 'goal ' + (win ? 'ok' : 'ko');
  g.textContent = fr(win
    ? `Objectif rempli : les 5 promotions (2 à 6 gobelets) décrochées avec ${P6.mistakes} erreur${P6.mistakes > 1 ? 's' : ''}.`
    : `Objectif manqué : ${P6.promoted} / ${P6_ROUNDS.length} promotions décrochées avant l’épuisement des recours.`);
  $('endNext').innerHTML = fr(win ? 'Fin de la campagne (6 niveaux). Merci d’avoir joué !' : 'C’est le dernier niveau du jeu : retentez votre chance devant la Commission !');
  $('btnNext').hidden = true;
  banner(win ? 'Archiviste-Plénipotentiaire !' : 'Séance ajournée…');
  SFX.end();
  setTimeout(() => { if (G.state === 'end' && LEVEL === 6) show('ovEnd'); }, 1400);
}
