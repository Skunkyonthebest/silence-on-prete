import { H4, W } from '../data/level1-config.js';
import { M4_WATCH, M4_ZONES, M_DAY, M_DEBATE } from '../data/level4-config.js';
import { SFX, audio } from '../engine/audio.js';
import { notifyParentMedals, syncMedalsFromProgress, unlockMedal } from '../engine/aura.js';
import { scheduleLevelEnd } from '../engine/cutscenes.js';
import { sqProgress } from '../engine/quests.js';
import { LEVEL, setLast } from '../engine/runtime.js';
import { setLevel, show } from '../engine/screens.js';
import { $, clamp, fr, pick, rnd, store } from '../engine/utils.js';
import { float, updateFloats } from './level1-effects.js';
import { mMeow } from './level4-coloring.js';
import { G, HC, M } from './state.js';
import { cv } from '../render/canvas.js';
import { mBuildColoring, mSyncColoringUI } from '../render/level4/coloring-svg.js';
import { banner } from '../render/ui/hud-l1.js';
import { mHud } from '../render/ui/hud-levels.js';
import { starsHTML } from '../render/ui/icons.js';

export function mReset(){
  const [d0, d1] = M4_WATCH.firstDelay;
  Object.assign(M, {
    t: 0, score: 0, rawScore: 0, combo: 1, bestCombo: 1, streak: 0, mistakes: 0,
    colored: 0, selColor: 1, filled: {}, paintDown: false,
    beatIdx: 0, prevIdx: -1, curBeat: M_DEBATE[0],
    speaker: M_DEBATE[0].spk, stateLbl: 'Bulle 1 / ' + M_DEBATE.length,
    speech: '« ' + M_DEBATE[0].line + ' »',
    hint: 'Choisissez un crayon (1 à 6) et coloriez les 20 zones du chat avant 18 h 30 !',
    hintCls: 'tip',
    borisAtProj: false, heroAct: null, heroActT: 0,
    watchPhase: 'idle', watchWho: 'Direction', watchT: d0 + rnd() * (d1 - d0),
    watchCaught: false, watchSafe: 0, watchHits: 0,
    shake: 0, flash: 0, catPurr: 0, catMeow: 0, catPets: 0, paintFresh: false, win: false
  });
  const sayEl = $('m4CatSay');
  if (sayEl) sayEl.hidden = true;
  G.floats = [];
  HC.m4bub = '';
  HC.m4pal = '';
  const mb = $('m4Bubbles');
  if (mb) mb.innerHTML = '';
  mBuildColoring();
  mSyncColoringUI();
}
export const mMult = () => clamp(M.combo || 1, 1, 2.5);
export function mSpeakerPos(spk){
  if (spk === 'Direction') return { x: 86, cls: 'dir' };
  if (spk === 'Le conservateur') return { x: 158, cls: 'con' };
  if (spk === 'Collègue') return { x: 224, cls: 'col' };
  if (spk === 'Pluton') return { x: 40, cls: 'plu' };
  return { x: M.borisAtProj ? 112 : 68, cls: 'bor' };
}
export function mBubbleLayout(beat){
  const pos = mSpeakerPos(beat.spk);
  const bx = clamp(pos.x, 102, W - 102);
  const tailPct = clamp(50 + ((pos.x - bx) / 192) * 100, 10, 90);
  const topPct = beat.spk === 'Pluton' ? 32 : beat.spk === 'Boris' && !M.borisAtProj ? 22 : 2;
  return { pos, bx, leftPct: (bx / W) * 100, tailPct, topPct };
}
export function mRenderBubbles(){
  const box = $('m4Bubbles');
  if (!box) return;
  const visible = LEVEL === 4 && G.state === 'play';
  box.hidden = !visible;
  if (!visible) return;
  const cur = M.curBeat || M_DEBATE[0];
  const curLay = mBubbleLayout(cur);
  const prev = M.prevIdx >= 0 ? M_DEBATE[M.prevIdx] : null;
  const prevLay = prev ? mBubbleLayout(prev) : null;
  const showPrev = !!(prevLay && Math.abs(prevLay.bx - curLay.bx) >= 145 && cur.spk !== 'Pluton' && prev.spk !== 'Pluton');
  const key = `${M.beatIdx}|${showPrev ? M.prevIdx : -1}`;
  if (HC.m4bub === key) return;
  HC.m4bub = key;
  const mk = (beat, lay, isPrev) =>
    `<div class="m4bubble${isPrev ? ' prev' : ''}" style="left:${lay.leftPct.toFixed(1)}%; top:${lay.topPct}%; --tail:${lay.tailPct.toFixed(1)}%">`
    + `<span class="bspk ${lay.pos.cls}">${fr(beat.spk)}</span>`
    + `<p>${fr(beat.line)}</p></div>`;
  box.innerHTML = (showPrev ? mk(prev, prevLay, true) : '') + mk(cur, curLay, false);
}
export function mPickScene(e){
  if (LEVEL !== 4 || G.state !== 'play') return;
  const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H4;
  // Clic bonus sur Pluton (gauche) ou sur le tableau « Le Château » de Kafka
  if (x >= 24 && x <= 56 && y >= 136 && y <= 174){
    M.catPets++; M.rawScore += 15; M.score = Math.round(M.rawScore);
    mMeow(M.catPets > 1 ? 'happy' : 'normal', M.catPets > 1 ? 'Miaou ♥' : 'Miaou !', false);
    if (M.catPets >= 3) unlockMedal('ami_betes');
    sqProgress('cat', 40, 140, 'Pluton !');
    return;
  }
  if (x >= 56 && x <= 86 && y >= 26 && y <= 78){
    M.rawScore += 10; M.score = Math.round(M.rawScore);
    SFX.click();
    float(pick(['Le Château : dossier en cours…', 'Formulaire B-12 requis !', 'L’arpenteur K. attend toujours']), 71, 24, '#e0b04a', 4.5);
  }
}
export function mUpdate(dt){
  G.clk += dt;
  if (G.state !== 'pause') updateFloats(dt);
  for (const k of ['shake', 'flash', 'catPurr', 'catMeow', 'heroActT']) if (M[k] > 0) M[k] = Math.max(0, M[k] - dt);
  if (M.heroActT <= 0) M.heroAct = null;
  if (G.state !== 'play'){ mHud(); return; }

  M.t += dt;

  // Avancement lent du dialogue BD (5 bulles réparties sur M_DAY = 75 s, soit 15 s par bulle)
  const nextBeat = Math.min(M_DEBATE.length - 1, Math.floor((M.t / M_DAY) * M_DEBATE.length));
  if (nextBeat !== M.beatIdx){
    M.prevIdx = M.beatIdx;
    M.beatIdx = nextBeat;
    const b = M_DEBATE[nextBeat];
    M.curBeat = b;
    M.speaker = b.spk;
    M.stateLbl = 'Bulle ' + (nextBeat + 1) + ' / ' + M_DEBATE.length;
    M.speech = '« ' + b.line + ' »';
    M.borisAtProj = b.chart === 'hdmi';
    if (b.spk === 'Pluton'){ SFX.meow('normal'); M.catMeow = 1.4; M.catPurr = 1.8; }
    else if (b.chart === 'hdmi') SFX.netErr();
    else if (b.intense) SFX.bip();
    else SFX.page();
  }

  // Cycle de vigilance : la Direction ou le conservateur jette un œil vers le carnet !
  M.watchT -= dt;
  if (M.watchPhase === 'idle' && M.watchT <= 0 && M.t < M_DAY - 4 && !M.win){
    M.watchPhase = 'warn';
    M.watchWho = rnd() < .6 ? 'Direction' : 'Le conservateur';
    M.watchT = M4_WATCH.warnDur;
    M.watchCaught = false;
    SFX.bip();
    M.hint = `⚠️ ${M.watchWho} tourne la tête vers vous… posez le crayon !`;
    M.hintCls = 'err';
  } else if (M.watchPhase === 'warn' && M.watchT <= 0){
    M.watchPhase = 'look';
    M.watchT = M4_WATCH.lookDur;
    M.hint = `👀 ${M.watchWho} vous observe ! Ne coloriez pas !`;
    M.hintCls = 'err';
  } else if (M.watchPhase === 'look' && M.watchT <= 0){
    const [g0, g1] = M4_WATCH.gap;
    M.watchPhase = 'idle';
    M.watchT = g0 + rnd() * (g1 - g0);
    if (!M.watchCaught){
      M.watchSafe++;
      M.rawScore += M4_WATCH.safeBonus; M.score = Math.round(M.rawScore);
      M.heroAct = 'happy'; M.heroActT = .55;
      float(`Discrète ! +${M4_WATCH.safeBonus}`, 248, 146, '#7dff8a', 5.0);
      M.hint = 'Ouf, personne n’a rien vu ! Reprenez votre coloriage.';
      M.hintCls = 'tip';
    }
  }

  if (M.t >= M_DAY && !M.win){
    mEnd(false);
    return;
  }
  mHud();
}
export function start4(){
  audio(); setLevel(4); mReset(); G.state = 'play'; mSyncColoringUI(); show(null);
  banner('17 h 00 · Coloriez le chat !'); setLast(performance.now());
}
export function mEnd(win){
  if (G.state !== 'play') return;
  G.state = 'end'; M.win = win;
  M.paintDown = false;
  M.watchPhase = 'idle';
  const total = M4_ZONES.length;
  const timeUsed = Math.min(M_DAY, Math.round(M.t));
  const timeLeft = Math.max(0, Math.round(M_DAY - M.t));
  const stars = win ? 1 + (M.mistakes <= 3 || timeLeft >= 14 ? 1 : 0) + (M.mistakes === 0 && timeLeft >= 18 ? 1 : 0) : 0;
  const best = store.get('sop.n4') || { stars: 0, score: 0 }, record = M.score > (best.score || 0);
  store.set('sop.n4', { stars: Math.max(stars, best.stars || 0), score: Math.max(M.score, best.score || 0) });
  if (win && (M.mistakes <= 1 || timeLeft >= 15)) unlockMedal('as_reunion');
  syncMedalsFromProgress(); notifyParentMedals();
  mHud();
  $('endCote').textContent = 'N4 · RÉU'; $('endEyebrow').textContent = 'Bilan de la réunion';
  $('endSecret').hidden = true;
  $('endTitle').textContent = fr(win ? 'Chat colorié avant 18 h 30 !' : '18 h 30, la séance est levée…');
  $('endStars').innerHTML = starsHTML(stars);
  $('endMsg').textContent = fr(win
    ? [
      '',
      'Votre petit chat est terminé juste à temps ! Personne n’a remarqué vos crayons pendant le vote du CGCT.',
      'Joli coup de crayon : même l’incident HDMI de Boris ne vous a pas ralentie.',
      'Chef-d’œuvre absolu ! Pas une erreur de crayon et le dossier bouclé bien avant la fin de séance.'
    ][stars]
    : `Il restait ${total - M.colored} zone${total - M.colored > 1 ? 's' : ''} à colorier quand la cloche de 18 h 30 a sonné !`);
  const st = [
    ['Score', M.score.toLocaleString('fr-FR') + (record && M.score ? ' · record' : '')],
    ['Zones coloriées', `${M.colored} / ${total}`],
    ['Temps utilisé', `${timeUsed} s`],
    ['Temps restant', `${timeLeft} s`],
    ['Erreurs de crayon', M.mistakes],
    ['Regards esquivés', `${M.watchSafe || 0}${M.watchHits ? ` (${M.watchHits} grillée${M.watchHits > 1 ? 's' : ''})` : ''}`],
    ['Meilleur combo', '×' + M.bestCombo.toFixed(1).replace('.', ',')]
  ];
  $('endStats').innerHTML = st.map(([k, v]) => `<div><dt>${fr(k)}</dt><dd>${fr(String(v))}</dd></div>`).join('');
  const g = $('endGoal'); g.className = 'goal ' + (win ? 'ok' : 'ko');
  g.textContent = fr(win
    ? `Objectif rempli : 20 / 20 zones coloriées en ${timeUsed} s (${M.mistakes} erreur${M.mistakes > 1 ? 's' : ''}).`
    : `Objectif manqué : ${M.colored} / ${total} zones coloriées à 18 h 30.`);
  $('endNext').innerHTML = fr(win ? 'Niveau suivant : <b>Le dépoussiérage patrimonial</b>.' : 'Encore un effort : le dépoussiérage patrimonial vous attend.');
  $('btnNext').hidden = !win;
  banner(win ? 'Coloriage terminé !' : '18 h 30 · Temps écoulé !');
  SFX.end();
  scheduleLevelEnd(4, win, 1200, () => show('ovEnd'), { stars });
}
