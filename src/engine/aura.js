import { AURA_RANKS, AURA_TRACKS, MEDAL_LIST, MEDAL_NAMES } from '../data/aura.js';
import { sqSfxPower } from './audio.js';
import { coolSyncUI } from './jukebox.js';
import { sqUnlockedCount } from './quests.js';
import { LEVEL } from './runtime.js';
import { $, RM, fr, store } from './utils.js';
import { COOL, D5, G, HC, K, M, P6, Q } from '../entities/state.js';
import { R, ctx } from '../render/canvas.js';
import { banner } from '../render/ui/hud-l1.js';

export function getTotalStars(){
  let s = 0;
  for (const k of ['sop.n1', 'sop.n2', 'sop.n3', 'sop.n4', 'sop.n5', 'sop.n6']){
    const b = store.get(k);
    if (b && b.stars) s += b.stars;
  }
  return s;
}
export function getAuraInfo(){
  const stars = getTotalStars();
  const starLv = stars >= 7 ? 3 : stars >= 5 ? 2 : stars >= 2 ? 1 : 0;
  const questLv = typeof sqUnlockedCount === 'function' ? Math.min(3, sqUnlockedCount()) : 0;
  const base = Math.max(starLv, questLv);
  let boost = 0;
  if (typeof LEVEL !== 'undefined'){
    if (LEVEL === 1 && typeof G !== 'undefined' && G.state === 'play' && G.combo >= 5) boost = 1;
    else if (LEVEL === 2 && typeof K !== 'undefined' && G.state === 'play' && (K.combo >= 6 || K.calmed >= 14)) boost = 1;
    else if (LEVEL === 3 && typeof Q !== 'undefined' && G.state === 'play' && ((Q.mission >= 1 && Q.pagesGot >= 4) || Q.pagesGot >= 7 || Q.mission >= 2)) boost = 1;
    else if (LEVEL === 4 && typeof M !== 'undefined' && G.state === 'play' && (M.streak >= 4 || M.colored >= 10)) boost = 1;
    else if (LEVEL === 5 && typeof D5 !== 'undefined' && G.state === 'play' && (D5.combo >= 6 || D5.cleared >= 20)) boost = 1;
    else if (LEVEL === 6 && typeof P6 !== 'undefined' && G.state === 'play' && (P6.streak >= 3 || P6.round >= 3)) boost = 1;
  }
  const level = Math.min(3, base + boost);
  return { level, base, boost, stars, questLv, ...AURA_RANKS[level] };
}
export function getMaxAuraUnlocked(){
  const lv = getAuraInfo().level;
  if (lv > COOL.maxLv){
    COOL.maxLv = lv;
    store.set('sop.auraMax', COOL.maxLv);
  }
  return COOL.maxLv;
}
export function notifyParentMedals(){
  try { if (window.parent && window.parent !== window) window.parent.postMessage({ type: 'sop:medals' }, '*'); } catch (e) {}
}
export function unlockMedal(id, silent){
  const m = store.get('sop.medals') || {};
  if (m[id]) return false;
  m[id] = Date.now();
  store.set('sop.medals', m);
  notifyParentMedals();
  if (!silent && MEDAL_NAMES[id]){
    banner('Médaille débloquée : ' + MEDAL_NAMES[id] + ' !');
  }
  return true;
}
export function syncMedalsFromProgress(){
  const n1 = (store.get('sop.n1') || {}).stars || 0;
  const n2 = (store.get('sop.n2') || {}).stars || 0;
  const n3 = (store.get('sop.n3') || {}).stars || 0;
  const n4 = (store.get('sop.n4') || {}).stars || 0;
  const n5 = (store.get('sop.n5') || {}).stars || 0;
  const n6 = (store.get('sop.n6') || {}).stars || 0;
  if (n1 + n2 + n3 + n4 + n5 + n6 >= 7) unlockMedal('bibliothecaire_mythique', true);
  if (n1 >= 1 && n2 >= 1 && n3 >= 1 && n4 >= 1 && n5 >= 1 && n6 >= 1) unlockMedal('legendaire', true);
}
export function updateAuraHud(){
  const info = getAuraInfo();
  if (info.level > COOL.maxLv){
    const prev = COOL.maxLv;
    COOL.maxLv = info.level;
    store.set('sop.auraMax', COOL.maxLv);
    const tr = AURA_TRACKS[info.level - 1];
    if (tr && G.state === 'play' && prev < info.level){
      try { sqSfxPower(); } catch {}
      banner(`🎧 Aura de Cool Attitude Nv. ${info.level} : « ${tr.title} » débloqué !`);
    }
  }
  if (info.level >= 3) unlockMedal('bibliothecaire_mythique');
  const txt = $('hAuraTxt'), pip = $('hAuraPip'), stat = $('auraStat');
  if (!txt || !pip || !stat) return;
  const label = 'Nv. ' + info.level + (info.boost && info.level > info.base ? '★' : '');
  if (HC.auraTxt !== label){ HC.auraTxt = label; txt.textContent = label; }
  if (HC.auraLv !== info.level){
    HC.auraLv = info.level;
    pip.className = 'aura-pip' + (info.level > 0 ? ' lv' + info.level : '');
    stat.title = fr('Aura de Cool Attitude : ' + info.name + ' (' + info.stars + '/18 ★) — ' + info.desc + ' · Cliquez pour ouvrir le Juke-box');
  }
  coolSyncUI();
}
export function drawAuraPixels(cx, cy, lvl, small){
  if (lvl <= 0) return;
  const X = Math.round(cx), Y = Math.round(cy);
  const pulse = RM ? .7 : (.55 + .45 * Math.sin(G.clk * (2.5 + lvl)));
  const r = small ? (4 + lvl) : (10 + lvl * 2);
  if (lvl >= 2){
    R(ctx, `rgba(255,211,106,${(0.12 * lvl * pulse).toFixed(3)})`, X - r, Y - r, r * 2, r * 2);
  }
  const count = lvl * 2 + (small ? 0 : 2);
  for (let i = 0; i < count; i++){
    const a = (RM ? 0 : G.clk * (1.8 + lvl * .5)) + i * (Math.PI * 2 / count);
    const sx = X + Math.round(Math.cos(a) * r), sy = Y + Math.round(Math.sin(a) * (small ? r * .8 : r * .9));
    const col = i % 2 === 0 ? `rgba(255,220,110,${(.55 + .35 * pulse).toFixed(2)})` : `rgba(205,165,255,${(.45 + .35 * pulse).toFixed(2)})`;
    R(ctx, col, sx, sy, 1, 1);
  }
}
export function getMedalStats(){
  const map = store.get('sop.medals') || {};
  const count = MEDAL_LIST.filter(m => !!map[m.id]).length;
  return { count, total: MEDAL_LIST.length, map };
}
export function renderMedalsModal(){
  const box = $('sqMedalsList');
  if (!box) return;
  const { count, total, map } = getMedalStats();
  const tabM = $('sqTabMedals');
  if (tabM) tabM.textContent = `🏅 Médailles (${count}/${total})`;
  box.innerHTML = MEDAL_LIST.map(m => {
    const got = !!map[m.id];
    const hiddenSecret = !got && m.secret;
    const title = hiddenSecret ? 'Médaille secrète' : m.name;
    const icon = hiddenSecret ? '🔒' : m.icon;
    const desc = hiddenSecret ? 'Accomplissez un exploit majeur de la campagne pour la révéler.' : m.hint;
    const badge = got ? 'OBTENUE ✓' : (m.secret ? 'SECRET' : m.lvl);
    return `<div class="medal-card${got ? ' unlocked' : ''}${hiddenSecret ? ' secret' : ''}">`
      + `<div class="sq-head"><b>${icon} ${fr(title)}</b><span class="sq-badge">${fr(badge)}</span></div>`
      + `<p class="sq-clue">${fr(desc)}</p></div>`;
  }).join('');
}
export function setQuestsTab(tab){
  const isMedals = tab === 'medals';
  const qList = $('sqList'), mList = $('sqMedalsList');
  const tQ = $('sqTabQuests'), tM = $('sqTabMedals');
  if (qList) qList.hidden = isMedals;
  if (mList) mList.hidden = !isMedals;
  if (tQ){ tQ.classList.toggle('active', !isMedals); tQ.setAttribute('aria-selected', String(!isMedals)); }
  if (tM){ tM.classList.toggle('active', isMedals); tM.setAttribute('aria-selected', String(isMedals)); }
}
