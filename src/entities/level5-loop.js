import { D5_SUIT, D5_WEAPONS } from '../data/level5-config.js';
import { SFX, audio } from '../engine/audio.js';
import { notifyParentMedals, syncMedalsFromProgress, unlockMedal } from '../engine/aura.js';
import { scheduleLevelEnd } from '../engine/cutscenes.js';
import { LEVEL, setLast } from '../engine/runtime.js';
import { setLevel, show } from '../engine/screens.js';
import { $, clamp, fr, store } from '../engine/utils.js';
import { d5ClearInput, d5Reset } from './level5-waves.js';
import { D5, G } from './state.js';
import { banner } from '../render/ui/hud-l1.js';
import { starsHTML } from '../render/ui/icons.js';

export function start5(){
  audio(); setLevel(5); d5Reset(); G.state = 'play'; show(null);
  banner('Vague 1 / 6 · Protégez les livres !'); setLast(performance.now());
}
export function d5End(win, msg){
  if (G.state !== 'play') return;
  G.state = 'end'; D5.win = win;
  d5ClearInput();
  const booksAlive = D5.books.filter(b => b.alive).length;
  const mulhouseAlive = !!(D5.books.find(b => b.gold) || {}).alive;
  if (win) D5.score += booksAlive * 250 + D5.suit * 150;
  const stars = win ? 1 + (booksAlive >= 4 || D5.score >= 2800 ? 1 : 0) + (booksAlive === 5 && D5.suit >= 2 ? 1 : 0) : 0;
  const best = store.get('sop.n5') || { stars: 0, score: 0 }, record = D5.score > (best.score || 0);
  store.set('sop.n5', { stars: Math.max(stars, best.stars || 0), score: Math.max(D5.score, best.score || 0) });
  if (win && booksAlive === 5) unlockMedal('sauveuse_archives');
  syncMedalsFromProgress(); notifyParentMedals();
  $('endCote').textContent = 'N5 · PAT'; $('endEyebrow').textContent = 'Bilan du dépoussiérage';
  $('endSecret').hidden = true;
  $('endTitle').textContent = fr(win ? 'Réserve patrimoniale sauvée !' : 'Alerte mycologique critique…');
  $('endStars').innerHTML = starsHTML(stars);
  $('endMsg').textContent = fr(win
    ? [
      '',
      'Les manuscrits ont survécu à la tempête de spores ! Un petit dépoussiérage de finition s’impose.',
      'Superbe réflexe stérile : les trésors patrimoniaux brillent comme au premier jour.',
      'Parfait ! Aucun champignon n’a effleuré Mulhouse en or ni les autres précieux ouvrages : vous êtes la gardienne absolue du patrimoine !'
    ][stars]
    : (msg || 'Les champignons ont eu raison des manuscrits… enfilez une nouvelle combinaison !'));
  const acc = D5.shots ? Math.round(clamp(D5.hits / D5.shots, 0, 1) * 100) : 0;
  const wLbl = (D5_WEAPONS[D5.weapon] || D5_WEAPONS.single).label;
  const st = [
    ['Score', D5.score.toLocaleString('fr-FR') + (record && D5.score ? ' · record' : '')],
    ['Livres patrimoniaux intacts', booksAlive + ' / 5'],
    ['Dont « Mulhouse en or »', mulhouseAlive ? 'Intact ★' : 'Contaminé'],
    ['Champignons éliminés', D5.cleared],
    ['Précision du spray', acc + ' %'],
    ['Meilleur combo', '×' + D5.bestCombo.toFixed(1).replace('.', ',')],
    ['Arme finale', wLbl],
    ['Intégrité combinaison', D5.suit + ' / ' + D5_SUIT]
  ];
  $('endStats').innerHTML = st.map(([k, v]) => `<div><dt>${fr(k)}</dt><dd>${fr(String(v))}</dd></div>`).join('');
  const g = $('endGoal'); g.className = 'goal ' + (win ? 'ok' : 'ko');
  g.textContent = fr(win
    ? `Objectif rempli : ${booksAlive} / 5 ouvrages préservés face aux 5 vagues et au Grand Mycelium.`
    : msg);
  $('endNext').innerHTML = fr(win ? 'Niveau suivant : <b>La promotion</b>, l’oral de concours.' : 'Encore un effort : la Commission d’avancement vous attend !');
  $('btnNext').hidden = !win;
  banner(win ? 'Archives purifiées !' : 'Contamination…');
  SFX.end();
  scheduleLevelEnd(5, win, 1200, () => show('ovEnd'), { stars });
}
