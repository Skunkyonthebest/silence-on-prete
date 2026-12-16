import { BOOKS, K_DAY, K_FREEZE, K_OPEN } from '../../data/level2-config.js';
import { Q_LIVES, Q_STAMPS } from '../../data/level3-config.js';
import { M4_ZONES, M_DAY, M_END, M_OPEN } from '../../data/level4-config.js';
import { D5_BOOKS, D5_SUIT, D5_WAVES } from '../../data/level5-config.js';
import { P6_LIVES, P6_ROUNDS } from '../../data/level6-config.js';
import { updateAuraHud } from '../../engine/aura.js';
import { isNightMode } from '../../engine/jukebox.js';
import { $, fr, hhmm, mmss } from '../../engine/utils.js';
import { mult } from '../../entities/level1-desk.js';
import { kMult } from '../../entities/level2-kids.js';
import { mMult, mRenderBubbles } from '../../entities/level4-meeting.js';
import { p6PickSlot, p6Rounds } from '../../entities/level6-cups.js';
import { p6AdvanceAfterReveal } from '../../entities/level6-loop.js';
import { D5, G, HC, K, M, P6, Q } from '../../entities/state.js';
import { setT, setW } from './hud-l1.js';
import { heartsHTML } from './icons.js';

export function kHud(){
  setT('hTime', hhmm(K_OPEN + Math.min(K.t, K_DAY)));
  setT('hScore', K.score.toLocaleString('fr-FR')); setT('k2Calmed', String(K.calmed));
  setT('hCombo', '×' + kMult().toFixed(1).replace('.', ','));
  if (HC.hearts !== K.calm){ HC.hearts = K.calm; $('k2Hearts').innerHTML = heartsHTML(K.calm); }
  let lbl, pr;
  if (K.freeze > 0){ lbl = 'Chuuut ! Tout le monde est figé'; pr = K.freeze / K_FREEZE; }
  else { const left = Math.max(0, Math.ceil(K_DAY - K.t)); lbl = G.state === 'play' ? `Heure du conte dans ${left} min` : 'Mercredi après-midi'; pr = Math.min(1, K.t / K_DAY); }
  setT('k2Lbl', fr(lbl)); setW('k2Bar', Math.round(pr * 100) + '%');
  const sig = K.sel;
  if (HC.k2sig !== sig){ HC.k2sig = sig; kSyncButtons(); }
  updateAuraHud();
}
export function kSyncButtons(){
  for (const b of BOOKS){
    const el = $('kb-' + b.id); if (!el) continue;
    el.classList.toggle('sel', K.sel === b.id);
    el.setAttribute('aria-pressed', String(K.sel === b.id));
  }
}
export function qHud(){
  setT('hTime', mmss(Q.t || 0)); setT('hScore', (Q.score || 0).toLocaleString('fr-FR')); setT('q3Done', (Q.mission || 0) + ' / 3');
  if (HC.q3l !== Q.lives){ HC.q3l = Q.lives; $('q3Lives').innerHTML = heartsHTML(Math.max(0, Q.lives || 0), Q_LIVES); }
  let st = { brief: '8e sous-sol', intro: 'Il parle…', run: Q.carrying ? 'Il attend son livre' : 'Il patiente', caught: 'Il soupire', deliver: 'Il tamponne', done: 'Il range' }[Q.phase] || '8e sous-sol';
  if (Q.phase === 'run' && Q.fright > 0) st = `Lanterne : ${Math.ceil(Q.fright)} s`;
  if (Q.phase === 'run' && Q.freeze > 0) st = 'Tout est tamponné';
  setT('q3State', fr(st));
  if ($('q3StampN')) setT('q3StampN', String(Q.stamps ?? Q_STAMPS));
  const noStamp = !(Q.stamps > 0);
  if ($('q3Stamp') && HC.q3ns !== noStamp){ HC.q3ns = noStamp; $('q3Stamp').classList.toggle('empty', noStamp); }
  updateAuraHud();
}

export function mHud(){
  const m = M_OPEN + Math.min(M.t, M_DAY) * (M_END - M_OPEN) / M_DAY;
  setT('hTime', hhmm(m));
  setT('hScore', M.score.toLocaleString('fr-FR'));
  const total = M4_ZONES.length;
  const pct = Math.round((M.colored / total) * 100);
  const leftSec = Math.max(0, Math.ceil(M_DAY - M.t));
  setT('m4Done', `${M.colored} / ${total}`);
  setT('m4Left', `${leftSec} s`);
  setT('m4SheetPct', `${M.colored} / ${total}`);
  setT('hCombo', '×' + mMult().toFixed(1).replace('.', ','));
  const leftMin = Math.max(0, Math.ceil((M_DAY - M.t) * (M_END - M_OPEN) / M_DAY));
  setT('m4Lbl', G.state === 'play' ? `Fin de réunion dans ${leftMin} min (${leftSec} s)` : 'Réunion mensuelle');
  setW('m4Bar', Math.round(Math.min(1, M.t / M_DAY) * 100) + '%');
  setT('m4Speaker', M.speaker || 'Direction');
  setT('m4State', M.stateLbl || 'En cours');
  setT('m4Speech', fr(M.speech || ''));
  const mh = $('m4Hint');
  if (HC.m4hint !== M.hint || HC.m4hcls !== M.hintCls){
    HC.m4hint = M.hint; HC.m4hcls = M.hintCls;
    mh.textContent = fr(M.hint || '');
    mh.className = 'hint ' + (M.hintCls || '');
  }
  setT('m4ProgTxt', pct + ' %');
  setW('m4ProgBar', pct + '%');
  const pb = $('m4ProgBar');
  const pcol = pct >= 100 ? 'var(--green)' : leftSec <= 12 && pct < 75 ? 'var(--red)' : 'var(--brass)';
  if (pb && HC.m4pc !== pcol){ HC.m4pc = pcol; pb.style.background = pcol; }
  setT('m4ErrTxt', String(M.mistakes || 0));
  const cw = $('m4ColorWrap'), wp = $('m4WatchPill');
  const wSig = `${M.watchPhase || 'idle'}|${M.watchCaught ? 1 : 0}|${M.watchWho || ''}`;
  if (cw && HC.m4w !== wSig){
    HC.m4w = wSig;
    const isWarn = M.watchPhase === 'warn', isLook = M.watchPhase === 'look';
    cw.classList.toggle('watch-warn', isWarn);
    cw.classList.toggle('watch-look', isLook);
    cw.classList.toggle('watch-caught', isLook && !!M.watchCaught);
    if (wp){
      wp.hidden = !isWarn && !isLook;
      wp.textContent = fr(isLook ? (M.watchCaught ? '🚨 GRILLÉE ! −4 s' : `👀 ${M.watchWho} regarde !`) : isWarn ? `⚠️ ${M.watchWho}…` : '');
    }
  }
  mRenderBubbles();
  updateAuraHud();
}
export function d5Hud(){
  const alive = D5.books ? D5.books.filter(b => b.alive).length : 5;
  setT('hTime', (D5.wave + 1) + ' / ' + D5_WAVES.length);
  setT('hScore', (D5.score || 0).toLocaleString('fr-FR'));
  setT('d5Books', alive + ' / ' + D5_BOOKS.length);
  setT('hCombo', '×' + (D5.combo || 1).toFixed(1).replace('.', ','));
  if (HC.d5hearts !== D5.suit){ HC.d5hearts = D5.suit; $('d5Hearts').innerHTML = heartsHTML(D5.suit, D5_SUIT); }
  const left = D5.enemies ? D5.enemies.length : 0;
  setT('d5Lbl', `Vague ${D5.wave + 1} / ${D5_WAVES.length} · ${left} champignon${left > 1 ? 's' : ''}`);
  setW('d5Bar', Math.round(((D5.wave + (left === 0 ? 1 : 0)) / D5_WAVES.length) * 100) + '%');
  const nextB = D5.bonusQueue && D5.bonusQueue[0];
  setT('d5State', alive + ' / 5 intacts' + (nextB === 'laser' ? ' · Prochain tir : LASER !' : nextB === 'bomb' ? ' · Prochain tir : BOMBE ×5 !' : D5.doubleT > 0 ? ' · Double-Jet !' : ''));
  setT('d5Speech', fr(D5.speech || ''));
  const dh = $('d5Hint');
  if (HC.d5hint !== D5.hint || HC.d5hcls !== D5.hintCls){
    HC.d5hint = D5.hint; HC.d5hcls = D5.hintCls;
    dh.textContent = fr(D5.hint || '');
    dh.className = 'hint ' + (D5.hintCls || '');
  }
  const shelf = $('d5Shelf');
  if (shelf && D5.books){
    const skey = D5.books.map(b => b.alive ? String(b.hp ?? 3) : '0').join('');
    if (HC.d5shelf !== skey){
      HC.d5shelf = skey;
      shelf.innerHTML = D5.books.map(b =>
        `<div class="d5card${b.gold ? ' gold' : ''}${b.alive ? '' : ' ko'}">`
        + `<span class="d5card-top"><i class="d5card-dot" style="background:${b.alive ? b.col : '#6b9445'}"></i>${fr(b.alive ? `${b.code} · ${b.hp ?? 3}/${b.maxHp ?? 3}` : 'Détruit')}</span>`
        + `<span class="d5card-title">${fr(b.name)}</span></div>`
      ).join('');
    }
  }
  updateAuraHud();
}
export function p6SyncUI(){
  const rounds = p6Rounds();
  setT('p6GradeIdx', fr(P6.grade.indice));
  setT('p6GradeName', fr(P6.grade.rank));
  setT('p6GradePerk', fr(P6.grade.perk));
  // Échelle des 5 promotions
  const lad = $('p6Ladder');
  if (lad){
    const key = `${P6.round}|${P6.promoted}|${P6.darkOral ? 1 : 0}`;
    if (HC.p6lad !== key){
      HC.p6lad = key;
      lad.innerHTML = rounds.map((r, i) => {
        const cls = i < P6.promoted ? 'done' : i === P6.round ? 'cur' : 'todo';
        return `<div class="p6step ${cls}" title="${fr(r.rank)}"><b>${i < P6.promoted ? '✓ ' : ''}Éch. ${i + 1}</b><small>${fr(r.short)}</small></div>`;
      }).join('');
    }
  }
  // 4 propositions de réponse A–D + bouton Suivant en phase reveal
  const box = $('p6CupBtns');
  if (box && P6.choices){
    const canPick = P6.phase === 'pick' && G.state === 'play';
    const elimSig = P6.choices.map(c => c.eliminated ? '1' : '0').join('');
    const bKey = `${P6.round}|${P6.attempts}|${P6.phase}|${canPick ? 1 : 0}|${P6.pickedIdx}|${elimSig}|${P6.lives}|${P6.darkOral ? 1 : 0}`;
    if (HC.p6btns !== bKey){
      HC.p6btns = bKey;
      box.innerHTML = '';
      P6.choices.forEach((c, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        let cls = 'p6cup-btn p6ans-btn';
        if (c.eliminated && P6.phase === 'pick') cls += ' elim';
        if (P6.phase === 'reveal'){
          if (c.ok) cls += ' ok';
          else if (i === P6.pickedIdx) cls += ' ko';
        }
        b.className = cls;
        b.disabled = !canPick || c.eliminated;
        b.innerHTML = `<span class="key">${c.letter}</span><span class="p6ans-txt">${fr(c.text)}</span>`;
        b.addEventListener('click', () => p6PickSlot(i));
        box.appendChild(b);
      });
      if (P6.phase === 'reveal' && G.state === 'play'){
        const nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'btn primary p6next-btn';
        nextBtn.textContent = fr(
          P6.lastResult === 'win'
            ? (P6.round + 1 >= rounds.length ? 'Recevoir le titre suprême →' : 'Échelon suivant →')
            : (P6.lives <= 0
              ? (!P6.darkOral ? '🌙 Basculer en mode Dark Library →' : 'Voir le procès-verbal →')
              : 'Nouvelle question pour cet échelon →')
        );
        nextBtn.addEventListener('click', () => p6AdvanceAfterReveal());
        box.appendChild(nextBtn);
      }
    }
  }
}
export function p6Hud(){
  const rounds = p6Rounds();
  const spec = rounds[P6.round] || rounds[0];
  setT('hTime', `${P6.round + 1} / ${rounds.length}`);
  setT('hScore', P6.score.toLocaleString('fr-FR'));
  setT('p6CupsN', `Échelon ${P6.round + 1} / ${rounds.length}`);
  const mult = 1 + Math.min(1.5, Math.max(0, P6.streak - 1) * .25);
  setT('hCombo', '×' + mult.toFixed(1).replace('.', ','));
  const hEl = $('p6Hearts');
  if (hEl && HC.p6h !== P6.lives){
    HC.p6h = P6.lives;
    hEl.innerHTML = heartsHTML(Math.max(0, P6.lives || 0), P6_LIVES);
  }
  const cat = P6.q ? P6.q.cat : 'Oral de concours';
  const phaseTxt = P6.phase === 'pick' ? cat : (P6.lastResult === 'win' ? 'Bonne réponse !' : (!P6.darkOral && P6.lives <= 0 ? '🌙 Dark Library' : 'Recours consommé'));
  setT('p6Lbl', fr(`${P6.darkOral ? '🌙 ' : ''}Échelon ${P6.round + 1} / ${rounds.length} · ${spec.tag} — ${phaseTxt}`));
  const bar = $('p6Bar');
  if (bar) bar.style.width = Math.round((P6.promoted / rounds.length) * 100) + '%';
  setT('p6Name', fr((P6.darkOral || isNightMode()) ? 'Jury Frankenstein' : 'Jury d’oral'));
  setT('p6State', fr((P6.darkOral ? '🌙 ' : '') + cat));
  setT('p6Speech', fr(P6.speech || ''));
  const ph = $('p6Hint');
  if (ph && (HC.p6hint !== P6.hint || HC.p6hcls !== P6.hintCls)){
    HC.p6hint = P6.hint; HC.p6hcls = P6.hintCls;
    ph.textContent = fr(P6.hint || '');
    ph.className = 'hint ' + (P6.hintCls || '');
  }
  p6SyncUI();
  updateAuraHud();
}
