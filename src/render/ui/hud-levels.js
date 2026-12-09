import { BOOKS, K_DAY, K_FREEZE, K_OPEN } from '../../data/level2-config.js';
import { Q_LIVES, Q_STAMPS } from '../../data/level3-config.js';
import { M4_ZONES, M_DAY, M_END, M_OPEN } from '../../data/level4-config.js';
import { D5_BOOKS, D5_SUIT, D5_WAVES } from '../../data/level5-config.js';
import { P6_LIVES, P6_ROUNDS } from '../../data/level6-config.js';
import { updateAuraHud } from '../../engine/aura.js';
import { $, fr, hhmm, mmss } from '../../engine/utils.js';
import { mult } from '../../entities/level1-desk.js';
import { kMult } from '../../entities/level2-kids.js';
import { mMult, mRenderBubbles } from '../../entities/level4-meeting.js';
import { p6PickSlot } from '../../entities/level6-cups.js';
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
  setW('k2ShhFill', Math.round(K.shhCharge * 100) + '%');
  const ready = K.shhCharge >= 1 && G.state === 'play';
  if (HC.k2ready !== ready){ HC.k2ready = ready; $('k2Shh').classList.toggle('ready', ready); }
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
  const fb = $('d5Fire'), fs = $('d5SpraySub');
  if (fb && fs){
    const sub = nextB === 'laser' ? 'Prochain : Laser !' : nextB === 'bomb' ? 'Prochain : Bombe ×5 !' : D5.doubleT > 0 ? 'Double-Jet actif' : 'Antifongique';
    setT('d5SpraySub', sub);
    const fcls = 'act spray' + (nextB === 'laser' ? ' bonus-laser' : nextB === 'bomb' ? ' bonus-bomb' : '');
    if (HC.d5fclsBtn !== fcls){ HC.d5fclsBtn = fcls; fb.className = fcls; }
  }
  const hb = $('d5Hepa'), hn = $('d5HepaN');
  if (hb && hn){
    const txt = D5.hepa > 0 ? `${D5.hepa} charge${D5.hepa > 1 ? 's' : ''}` : 'épuisé';
    setT('d5HepaN', txt);
    const cls = 'act hepa' + (D5.hepa <= 0 ? ' empty' : D5.hepaCd <= 0 ? ' ready' : '');
    if (HC.d5hclsBtn !== cls){ HC.d5hclsBtn = cls; hb.className = cls; }
  }
  const shelf = $('d5Shelf');
  if (shelf && D5.books){
    const skey = D5.books.map(b => b.alive ? '1' : '0').join('');
    if (HC.d5shelf !== skey){
      HC.d5shelf = skey;
      shelf.innerHTML = D5.books.map(b =>
        `<div class="d5card${b.gold ? ' gold' : ''}${b.alive ? '' : ' ko'}">`
        + `<span class="d5card-top"><i class="d5card-dot" style="background:${b.alive ? b.col : '#6b9445'}"></i>${fr(b.alive ? b.code : 'Contaminé')}</span>`
        + `<span class="d5card-title">${fr(b.name)}</span></div>`
      ).join('');
    }
  }
  updateAuraHud();
}
export function p6SyncUI(){
  const spec = P6_ROUNDS[P6.round] || P6_ROUNDS[0];
  setT('p6GradeIdx', fr(P6.grade.indice));
  setT('p6GradeName', fr(P6.grade.rank));
  setT('p6GradePerk', fr(P6.grade.perk));
  // Échelle des 5 promotions
  const lad = $('p6Ladder');
  if (lad){
    const key = `${P6.round}|${P6.promoted}`;
    if (HC.p6lad !== key){
      HC.p6lad = key;
      lad.innerHTML = P6_ROUNDS.map((r, i) => {
        const cls = i < P6.promoted ? 'done' : i === P6.round ? 'cur' : 'todo';
        return `<div class="p6step ${cls}" title="${fr(r.rank)}"><b>${i < P6.promoted ? '✓ ' : ''}${r.cups} gob.</b><small>${fr(r.short)}</small></div>`;
      }).join('');
    }
  }
  // Boutons gobelets 1..N
  const box = $('p6CupBtns');
  if (box){
    const canPick = P6.phase === 'pick' && G.state === 'play';
    const bKey = `${spec.cups}|${canPick ? 1 : 0}`;
    if (HC.p6btns !== bKey){
      HC.p6btns = bKey;
      box.innerHTML = '';
      for (let i = 0; i < spec.cups; i++){
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'p6cup-btn';
        b.disabled = !canPick;
        b.innerHTML = `<span class="key">${i + 1}</span><b>Gobelet ${i + 1}</b><small>${canPick ? 'Choisir' : 'Mélange…'}</small>`;
        b.addEventListener('click', () => p6PickSlot(i));
        b.addEventListener('pointerenter', () => { if (P6.phase === 'pick') P6.hoverSlot = i; });
        b.addEventListener('pointerleave', () => { if (P6.hoverSlot === i) P6.hoverSlot = -1; });
        box.appendChild(b);
      }
    }
  }
}
export function p6Hud(){
  const spec = P6_ROUNDS[P6.round] || P6_ROUNDS[0];
  setT('hTime', `${P6.round + 1} / ${P6_ROUNDS.length}`);
  setT('hScore', P6.score.toLocaleString('fr-FR'));
  setT('p6CupsN', `${spec.cups} gobelets`);
  const mult = 1 + Math.min(1.5, Math.max(0, P6.streak - 1) * .25);
  setT('hCombo', '×' + mult.toFixed(1).replace('.', ','));
  const hEl = $('p6Hearts');
  if (hEl && HC.p6h !== P6.lives){
    HC.p6h = P6.lives;
    hEl.innerHTML = heartsHTML(Math.max(0, P6.lives || 0), P6_LIVES);
  }
  const phaseTxt = P6.phase === 'show' || P6.phase === 'lower' ? 'Observez le Sceau'
    : P6.phase === 'shuffle' ? 'Mélange en cours…'
    : P6.phase === 'pick' ? 'Choisissez un gobelet !'
    : P6.lastResult === 'win' ? 'Promotion accordée !' : 'Recours consommé';
  setT('p6Lbl', fr(`Manche ${P6.round + 1} / ${P6_ROUNDS.length} · ${spec.tag} (${spec.cups} gobelets) — ${phaseTxt}`));
  const bar = $('p6Bar');
  if (bar) bar.style.width = Math.round((P6.promoted / P6_ROUNDS.length) * 100) + '%';
  setT('p6State', fr(`${spec.cups} gobelets · ${spec.tag}`));
  setT('p6Speech', fr(P6.speech || ''));
  const ph = $('p6Hint');
  if (ph && (HC.p6hint !== P6.hint || HC.p6hcls !== P6.hintCls)){
    HC.p6hint = P6.hint; HC.p6hcls = P6.hintCls;
    ph.textContent = fr(P6.hint || '');
    ph.className = 'hint ' + (P6.hintCls || '');
  }
  updateAuraHud();
}
