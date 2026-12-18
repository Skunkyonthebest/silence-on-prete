import { DESK_X, GAP, GOAL_N, GOAL_SAT } from '../data/level1-config.js';
import { SFX, audio, thunder } from './audio.js';
import { getAuraInfo, getMaxAuraUnlocked, notifyParentMedals, syncMedalsFromProgress, unlockMedal, updateAuraHud } from './aura.js';
import { finishCutscene, scheduleLevelEnd } from './cutscenes.js';
import { coolPlayTrack, coolStop, coolSyncUI } from './jukebox.js';
import { sqResetLevel, sqSyncUI } from './quests.js';
import { LEVEL, setLast, setLevelVar } from './runtime.js';
import { $, fr, store } from './utils.js';
import { refit } from './viewport.js';
import { syncNet } from '../entities/level1-desk.js';
import { makePatron, reset } from '../entities/level1-patrons.js';
import { d5ClearInput } from '../entities/level5-waves.js';
import { COOL, G, HC } from '../entities/state.js';
import { cv } from '../render/canvas.js';
import { banner, dlgIdle, renderSigb, satisfaction, toggleSpaces, updateHighlight } from '../render/ui/hud-l1.js';
import { starsHTML } from '../render/ui/icons.js';

/* =========================================================
   Écrans et déroulement
   ========================================================= */
export const OVERLAYS = ['ovTitle', 'ovBrief', 'ovBrief2', 'ovBrief3', 'ovBrief4', 'ovBrief5', 'ovBrief6', 'ovPause', 'ovDark', 'ovCutscene', 'ovEnd', 'ovQuests'];
export function setLevel(n){
  finishCutscene();
  setLevelVar(n);
  G.darkPrompt = false;
  if (n === 3 && COOL.playingLv > 0) coolStop(false, true);
  const bn = $('banner'); if (bn) bn.hidden = true;
  const pg = $('page');
  pg.classList.toggle('lvl1', n === 1); pg.classList.toggle('lvl2', n === 2); pg.classList.toggle('lvl3', n === 3); pg.classList.toggle('lvl4', n === 4); pg.classList.toggle('lvl5', n === 5); pg.classList.toggle('lvl6', n === 6);
  cv.classList.toggle('aim', n === 2);
  $('brandSub').textContent = ['', 'Niveau 1 · L’accueil', 'Niveau 2 · L’espace jeunesse', 'Niveau 3 · Le 8e sous-sol', 'Niveau 4 · La réunion', 'Niveau 5 · Le dépoussiérage', 'Niveau 6 · La promotion'][n];
  $('hTimeLbl').textContent = n === 6 ? 'Échelon' : n === 5 ? 'Vague' : n === 3 ? 'Temps' : 'Heure';
  cv.setAttribute('aria-label', ['', 'Le hall de la médiathèque et la banque d’accueil', 'L’espace jeunesse de la médiathèque', 'Le labyrinthe du 8e sous-sol', 'La salle de réunion de la médiathèque', 'La réserve patrimoniale et les manuscrits anciens', 'La table du jury de la Commission d’avancement'][n]);
  for (const k in HC) delete HC[k];
  sqResetLevel();
  coolSyncUI();
  refit();
}
export function show(id){
  OVERLAYS.forEach(o => { $(o).hidden = o !== id; });
  if (id){ const btn = $(id).querySelector('.btn.primary'); if (btn) setTimeout(() => { try { btn.focus({ preventScroll: true }); } catch (e) {} }, 30); }
}
const LEVEL_NAMES = ['', 'Niveau 1 · L’accueil', 'Niveau 2 · L’espace jeunesse', 'Niveau 3 · Le 8e sous-sol', 'Niveau 4 · La réunion', 'Niveau 5 · Le dépoussiérage', 'Niveau 6 · La promotion'];
export function getResumeLevel(){
  for (let i = 1; i <= 6; i++){
    const best = store.get('sop.n' + i);
    if (!best || !best.stars) return i;
  }
  return 1;
}
export function refreshBest(){
  for (const [key, id] of [['sop.n1', 'bestStars'], ['sop.n2', 'bestStars2'], ['sop.n3', 'bestStars3'], ['sop.n4', 'bestStars4'], ['sop.n5', 'bestStars5'], ['sop.n6', 'bestStars6']]){
    const best = store.get(key) || { stars: 0, score: 0 };
    $(id).innerHTML = starsHTML(best.stars || 0) + (best.score ? `<span class="best">record ${best.score.toLocaleString('fr-FR')}</span>` : '');
  }
  const targetLv = getResumeLevel(), wSub = $('welcomeSub');
  if (wSub){
    const hasProgress = [1, 2, 3, 4, 5, 6].some(i => (store.get('sop.n' + i) || {}).stars > 0);
    wSub.textContent = fr(hasProgress && targetLv > 1 ? `Reprendre au ${LEVEL_NAMES[targetLv]}` : LEVEL_NAMES[targetLv]);
  }
  syncMedalsFromProgress();
  const info = getAuraInfo(), maxLv = getMaxAuraUnlocked(), box = $('titleAura');
  if (box){
    const nextHint = info.level < 3
      ? `Enchaînez un combo ×5 (N1) ou ×10 (N2) sans erreur pour activer la Dark Library · 🎧 ${maxLv}/3 musiques`
      : `Rang maximal atteint (${info.stars}/18 ★) · 🎧 3/3 musiques Dark Library débloquées !`;
    box.innerHTML = `<div class="aura-head"><b>Dark Library · ${fr(info.name)}</b><span class="aura-tag">Nv. ${info.level} / 3 · 🎧 ${maxLv}/3</span></div>`
      + `<div>${fr(info.desc)}</div><small>${fr(nextHint)}</small>`;
  }
  updateAuraHud();
  sqSyncUI();
}
export function toTitle(){
  setLevel(1); G.state = 'title'; reset(); refreshBest();
  // quelques usagers de décor pour l'écran titre
  [['RETOUR', 0], ['ORIENT', 1], ['PRET', 2]].forEach(([t, i]) => { const p = makePatron(t); p.x = DESK_X - i * GAP; p.moving = false; G.queue.push(p); });
  show('ovTitle');
}
export function start(){
  audio(); setLevel(1); reset(); G.state = 'play'; show(null);
  dlgIdle('Les portes s’ouvrent…'); renderSigb();
  banner('9 h 00 · Ouverture des portes'); setLast(performance.now());
}
export function pause(){
  if (G.state !== 'play') return;
  G.state = 'pause';
  if (LEVEL === 5 && typeof d5ClearInput === 'function') d5ClearInput();
  $('pauseEyebrow').textContent = ['', 'Pause café', 'Pause goûter', 'Pause', 'Suspension de séance', 'Sas de décontamination', 'Suspension de commission'][LEVEL];
  $('pauseTitle').textContent = ['', 'Le guichet est en pause', 'Tout le monde goûte', 'Le sous-sol retient son souffle', 'La réunion est suspendue', 'Dépoussiérage en pause', 'L’oral est suspendu'][LEVEL];
  $('pauseLede').textContent = fr(['', 'Les usagers attendent sagement. Personne ne perd patience tant que la pause dure.',
    'Les enfants mangent leur goûter. Personne ne bouge tant que la pause dure.',
    'Les fantômes et les rats vous attendent. Personne ne bouge tant que la pause dure.',
    'Le vidéoprojecteur ronronne au ralenti. Le débat et votre coloriage restent figés pendant la pause.',
    'Les champignons et les spores restent figés dans la réserve pendant la pause.',
    'Le Président repose son maillet sur le tapis vert. L’oral reste suspendu tant que la pause dure.'][LEVEL]);
  show('ovPause');
}
export function resume(){ if (G.state !== 'pause' || G.darkPrompt) return; G.state = 'play'; show(null); setLast(performance.now()); }
export function openDarkPrompt(){
  if (G.state !== 'play') return;
  G.state = 'pause';
  G.darkPrompt = true;
  const minLv = LEVEL >= 2 ? 2 : 1;
  if (COOL.maxLv < minLv){ COOL.maxLv = minLv; store.set('sop.auraMax', COOL.maxLv); }
  const eb = $('darkEyebrow'), lede = $('darkLede');
  if (eb) eb.textContent = fr(LEVEL === 2 ? 'Combo ×10 sans erreur !' : 'Combo ×5 sans erreur !');
  if (lede){
    lede.innerHTML = fr(LEVEL === 2
      ? 'Dix enfants calmés sans la moindre erreur… Les lumières vacillent, les éclairs grondent derrière la fenêtre et la musique gothique s’éveille. Osez-vous activer le mode <b>Dark Library</b>, ou ça vous fait trop peur ?'
      : 'Cinq usagers servis sans la moindre faute… Les lumières vacillent, les éclairs grondent derrière la verrière et la musique gothique s’éveille. Osez-vous activer le mode <b>Dark Library</b>, ou ça vous fait trop peur ?');
  }
  coolSyncUI();
  try { thunder(.38); } catch {}
  show('ovDark');
}
export function answerDarkPrompt(enter){
  if (!G.darkPrompt) return;
  G.darkPrompt = false;
  G.state = 'play';
  show(null);
  setLast(performance.now());
  if (enter){
    audio();
    const minLv = LEVEL >= 2 ? 2 : 1;
    if (COOL.maxLv < minLv){ COOL.maxLv = minLv; store.set('sop.auraMax', COOL.maxLv); }
    coolPlayTrack(LEVEL === 2 ? 2 : 1);
  } else {
    SFX.click();
    banner('☀️ Trop effrayant ! Mode Bibliothèque normale conservé.');
  }
}
export function endDay(){
  G.state = 'end';
  G.queue.forEach(p => { p.happy = true; p.bubble = null; p.bubbleT = 0; G.leaving.push(p); });
  G.queue = []; G.cur = null; G.busy = 0; G.busyKind = null; G.onBusyEnd = null; G.away = 0; G.netDown = false; G.boris = null;
  toggleSpaces(false); syncNet(); updateHighlight();
  dlgIdle('La médiathèque est fermée. À demain !'); renderSigb();
  const sat = satisfaction(), goal = G.served >= GOAL_N && sat >= GOAL_SAT;
  let stars = 0; if (goal){ stars = 1; if (G.score >= 2000) stars = 2; if (G.score >= 3200 && G.angry <= 2) stars = 3; }
  const best = store.get('sop.n1') || { stars: 0, score: 0 };
  const record = G.score > (best.score || 0);
  store.set('sop.n1', { stars: Math.max(stars, best.stars || 0), score: Math.max(G.score, best.score || 0) });
  if (goal && G.errors === 0 && G.angry === 0) unlockMedal('sans_faute');
  syncMedalsFromProgress(); notifyParentMedals();
  $('endCote').textContent = 'N1 · ACC'; $('endEyebrow').textContent = 'Bilan de la matinée'; $('endSecret').hidden = true;
  $('endTitle').textContent = fr('12 h 30, on ferme !');
  $('endNext').innerHTML = fr('Niveau suivant : <b>L’espace jeunesse</b>.'); $('btnNext').hidden = false;
  $('endStars').innerHTML = starsHTML(stars);
  $('endMsg').textContent = fr([
    'La matinée a été rude. Un café, et on retente !',
    'Objectif atteint : la matinée s’est bien passée.',
    'Très belle matinée à l’accueil, les usagers repartent contents.',
    'Service impeccable. On parlera de vous à la prochaine réunion d’équipe !'
  ][stars]);
  const st = [
    ['Score', G.score.toLocaleString('fr-FR') + (record && G.score ? ' · record' : '')], ['Satisfaction', G.notes.length ? sat + ' %' : '—'],
    ['Usagers servis', G.served], ['Réclamations', G.angry], ['Erreurs', G.errors], ['Meilleur combo', G.bestCombo],
    ['Documents prêtés / rendus', G.lent + ' / ' + G.returned], ['Chariots rangés', G.trips], ['Usagers insolites servis', G.weirdServed], ['Objets perdus par les usagers', G.lostN + (G.catWig ? 1 : 0)], ['Pannes réseau (réparées par Boris)', G.netCount + ' (' + G.netFixed + ')']
  ];
  $('endStats').innerHTML = st.map(([k, v]) => `<div><dt>${k}</dt><dd>${fr(String(v))}</dd></div>`).join('');
  const g = $('endGoal'); g.className = 'goal ' + (goal ? 'ok' : 'ko');
  g.textContent = fr(goal
    ? `Objectif rempli : ${G.served} usagers servis, ${sat} % de satisfaction.`
    : `Objectif manqué : il fallait servir ${GOAL_N} usagers (vous : ${G.served}) avec au moins ${GOAL_SAT} % de satisfaction (vous : ${G.notes.length ? sat : 0} %).`);
  SFX.end();
  scheduleLevelEnd(1, goal, 900, () => show('ovEnd'), { stars });
}
