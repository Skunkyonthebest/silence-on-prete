import { W } from '../data/level1-config.js';
import { SIDE_QUESTS } from '../data/quests.js';
import { audio, sqSfxPower } from './audio.js';
import { getMedalStats, renderMedalsModal, setQuestsTab, unlockMedal, updateAuraHud } from './aura.js';
import { isNightMode } from './jukebox.js';
import { LEVEL, setLast } from './runtime.js';
import { OVERLAYS, show } from './screens.js';
import { fireCthulhuPower } from './superpowers-cthulhu.js';
import { fireNecroPower } from './superpowers-necro.js';
import { fireVenomPower } from './superpowers-venom.js';
import { $, clamp, fr, pick, rnd, store } from './utils.js';
import { float } from '../entities/level1-effects.js';
import { d5ClearInput } from '../entities/level5-waves.js';
import { G, SQ } from '../entities/state.js';
import { banner } from '../render/ui/hud-l1.js';

export function sqLoad(){
  const saved = store.get('sop.quests');
  if (saved && typeof saved === 'object'){
    SQ.data.ufo = clamp(Number(saved.ufo) || 0, 0, 5);
    SQ.data.cat = clamp(Number(saved.cat) || 0, 0, 5);
    SQ.data.raven = clamp(Number(saved.raven) || 0, 0, 5);
    SQ.data.necro = clamp(Number(saved.necro) || 0, 0, 5);
    SQ.data.cthulhu = clamp(Number(saved.cthulhu) || 0, 0, 5);
    SQ.data.venom = clamp(Number(saved.venom) || 0, 0, 5);
  }
}
export function sqSave(){ store.set('sop.quests', SQ.data); }
export function sqCount(id){
  if (id === 'animals') return Math.min(5, SQ.data.cat || 0) + Math.min(5, SQ.data.raven || 0);
  return SQ.data[id] || 0;
}
export function sqHas(power){
  if (power === 'cat') return (SQ.data.cat || 0) >= 5 && (SQ.data.raven || 0) >= 5;
  const q = SIDE_QUESTS.find(x => x.power === power);
  return q ? sqCount(q.id) >= q.goal : false;
}
export const sqActive = power => isNightMode() && sqHas(power);
export function sqUnlockedCount(){ return SIDE_QUESTS.filter(q => sqHas(q.power)).length; }
function syncPowerBtn(btn, showBtn, night, cd, icon, label, nightTitle){
  if (!btn) return;
  btn.hidden = !showBtn;
  if (!showBtn) return;
  btn.classList.toggle('ready', night && cd <= 0 && G.state === 'play');
  btn.classList.toggle('cooling', night && cd > 0);
  btn.classList.toggle('dormant', !night);
  btn.textContent = !night ? `🌙 ${label}` : cd > 0 ? `${icon} ${Math.ceil(cd)}s` : `${icon} ${label}`;
  btn.title = fr(night ? nightTitle : 'En veille (Bibliothèque normale) · cliquez ou lancez une musique 🎧 pour passer en Mode Nuit');
}
export function sqSyncUI(){
  const unlocked = sqUnlockedCount(), night = isNightMode(), med = getMedalStats();
  const cnt = $('sqTitleCount'), hint = $('sqTitleHint'), qBtn = $('btnQuests');
  if (cnt) cnt.textContent = `${unlocked}/${SIDE_QUESTS.length} ★ · ${med.count}/${med.total} 🏅`;
  if (hint){
    hint.textContent = fr(unlocked === 0
      ? 'Cliquez sur les soucoupes, Pluton, le Corbeau, le Necronomicon, Cthulhu et Usher !'
      : night
        ? `🌙 Mode Nuit actif : ${unlocked} super-pouvoir${unlocked > 1 ? 's' : ''} éveillé${unlocked > 1 ? 's' : ''} !`
        : `${unlocked} pouvoir${unlocked > 1 ? 's' : ''} débloqué${unlocked > 1 ? 's' : ''} · lancez la musique 🎧 pour passer en Mode Nuit !`);
  }
  if (qBtn){ qBtn.hidden = LEVEL === 3; qBtn.textContent = unlocked > 0 ? `★ ${unlocked}` : '★'; }
  syncPowerBtn($('btnLaser'), LEVEL !== 2 && LEVEL !== 3 && LEVEL !== 6 && sqHas('laser'), night, SQ.laserCd, '⚡', 'Laser', 'Rayons laser façon Superman — Mode Nuit (−25 % recharge · touche L)');
  syncPowerBtn($('btnNecro'), LEVEL !== 2 && LEVEL !== 3 && LEVEL !== 6 && sqHas('necro'), night, SQ.necroCd, '📖', 'Necro', 'Malédiction du Necronomicon — Mode Nuit (−25 % recharge · touche N)');
  syncPowerBtn($('btnCthulhu'), LEVEL === 2 && sqHas('cthulhu'), night, SQ.cthulhuCd, '🐙', 'Cthulhu', 'Call of Cthulhu — Mode Nuit (−25 % recharge · touche C ou clic sur l’affiche)');
  syncPowerBtn($('btnVenom'), LEVEL === 2 && sqHas('venom'), night, SQ.venomCd, '😱', 'Shuut !', 'Shuut ! façon Venom — Mode Nuit (−25 % recharge · touche S ou clic sur la bibliothécaire)');
}
export function sqRenderModal(){
  const list = $('sqList'); if (!list) return;
  const night = isNightMode();
  const tabQ = $('sqTabQuests');
  if (tabQ) tabQ.textContent = `★ Quêtes (${sqUnlockedCount()}/${SIDE_QUESTS.length})`;
  list.innerHTML = SIDE_QUESTS.map(q => {
    const n = sqCount(q.id), done = sqHas(q.power), pct = Math.round(n / q.goal * 100);
    const badge = done
      ? (night ? 'ACTIF 🌙' : 'DÉBLOQUÉ (NUIT)')
      : q.id === 'animals'
        ? `Pluton ${SQ.data.cat}/5 · Corbeau ${SQ.data.raven}/5`
        : `${n} / ${q.goal}`;
    return `<div class="sq-card${done ? ' done' : ''}">
      <div class="sq-head"><b>${q.icon} ${fr(q.title)}</b><span class="sq-badge">${fr(badge)}</span></div>
      <div class="sq-bar"><i style="width:${pct}%"></i></div>
      <p class="sq-clue">${fr(q.clue)}</p>
      <p class="sq-power"><strong>${fr(q.powerName)}</strong> — ${fr(q.desc)} <em>(S’éveille en Mode Nuit 🌙, recharge −25 %.)</em></p>
    </div>`;
  }).join('');
}
export function openQuests(tab){
  audio();
  SQ.prevState = G.state;
  SQ.prevOv = OVERLAYS.find(id => !$(id).hidden) || null;
  if (G.state === 'play'){
    G.state = 'pause';
    if (LEVEL === 5 && typeof d5ClearInput === 'function') d5ClearInput();
  }
  sqRenderModal();
  renderMedalsModal();
  setQuestsTab(tab === 'medals' ? 'medals' : 'quests');
  show('ovQuests');
}
export function closeQuests(){
  if (SQ.prevState === 'play'){
    G.state = 'play'; show(null); setLast(performance.now());
  } else {
    show(SQ.prevOv || 'ovTitle');
  }
  SQ.prevState = null; SQ.prevOv = null;
  sqSyncUI();
}
export function sqProgress(id, fx, fy, label){
  const tx = fx ?? 160, ty = fy ?? 46;
  if (id === 'cat' || id === 'raven'){
    const wasDone = sqHas('cat');
    const cur = SQ.data[id] || 0;
    if (cur >= 5) return false;
    if ((SQ.tapCd[id] || 0) > 0) return false;
    SQ.tapCd[id] = 2.5;
    SQ.data[id] = cur + 1;
    sqSave();
    const n = SQ.data[id];
    const nowDone = sqHas('cat');
    if (nowDone && !wasDone){
      sqSfxPower();
      unlockMedal('ami_betes', true);
      SQ.allyCd = 5.0;
      float('🐾 L’Ami des Animaux !', clamp(tx, 72, W - 72), Math.max(20, ty), '#ffe878', 5.8);
      banner(isNightMode() ? 'SUPER-POUVOIR ÉVEILLÉ : 🐾 L’Ami des Animaux !' : 'POUVOIR DÉBLOQUÉ : 🐾 L’Ami des Animaux (lancez la musique 🎧 pour le Mode Nuit !)');
    } else {
      const tag = id === 'cat' ? `Pluton ♥ (${n}/5)` : `Corbeau 🪶 (${n}/5)`;
      float(tag, clamp(tx, 58, W - 58), Math.max(18, ty), id === 'cat' ? '#ffd98a' : '#c9a6ff', 5.2);
    }
    sqSyncUI();
    updateAuraHud();
    return true;
  }
  const q = SIDE_QUESTS.find(x => x.id === id); if (!q) return false;
  const cur = sqCount(id);
  if (cur >= q.goal) return false;
  SQ.data[id] = cur + 1;
  sqSave();
  const n = SQ.data[id];
  if (n >= q.goal){
    sqSfxPower();
    if (id === 'ufo') SQ.laserCd = 0;
    if (id === 'necro'){
      SQ.necroCd = 0;
      if (isNightMode()){ if (LEVEL !== 1 && LEVEL !== 2) banner(`SUPER-POUVOIR ÉVEILLÉ : ${q.powerName} !`); fireNecroPower(true); }
      else banner(`POUVOIR DÉBLOQUÉ : ${q.powerName} (lancez la musique 🎧 pour le Mode Nuit !)`);
    } else if (id === 'cthulhu'){
      SQ.cthulhuCd = 0;
      if (isNightMode()) fireCthulhuPower(true);
      else banner(`POUVOIR DÉBLOQUÉ : ${q.powerName} (lancez la musique 🎧 pour le Mode Nuit !)`);
    } else if (id === 'venom'){
      SQ.venomCd = 0;
      if (isNightMode()) fireVenomPower(true);
      else banner(`POUVOIR DÉBLOQUÉ : ${q.powerName} (lancez la musique 🎧 pour le Mode Nuit !)`);
    } else {
      float(`${q.powerName} !`, clamp(tx, 68, W - 68), Math.max(20, ty), '#ffe878', 5.8);
      banner(isNightMode() ? `SUPER-POUVOIR ÉVEILLÉ : ${q.powerName} !` : `POUVOIR DÉBLOQUÉ : ${q.powerName} (lancez la musique 🎧 pour le Mode Nuit !)`);
    }
  } else {
    float(`${label || q.title} (${n}/${q.goal})`, clamp(tx, 58, W - 58), Math.max(18, ty), '#8cffd0', 5.2);
  }
  sqSyncUI();
  updateAuraHud();
  return true;
}
export function sqSpawnAsh(cx, cy, count = 34, cols){
  const pal = cols || ['#ff324e', '#ff7048', '#ffe478', '#fffaf0', '#706072', '#382a3a'];
  for (let i = 0; i < count; i++){
    SQ.ash.push({
      x: cx + (rnd() - .5) * 14,
      y: cy - rnd() * 24,
      vx: (rnd() - .5) * 34,
      vy: -14 - rnd() * 38,
      t: 0,
      dur: .55 + rnd() * .65,
      s: rnd() < .45 ? 2 : 1,
      c: pick(pal)
    });
  }
}
export function sqSpawnDustFall(cx, cy, count = 36){
  const cols = ['#8da87c', '#6e8268', '#a6b29a', '#c9cfb8', '#525e4c', '#3c4238'];
  for (let i = 0; i < count; i++){
    SQ.ash.push({
      x: cx + (rnd() - .5) * 12,
      y: cy - 2 - rnd() * 24,
      vx: (rnd() - .5) * 20,
      vy: 12 + rnd() * 28,
      t: 0,
      dur: .65 + rnd() * .6,
      s: rnd() < .5 ? 2 : 1,
      c: pick(cols)
    });
  }
  SQ.dustPiles.push({ x: Math.round(cx), y: Math.round(cy), t: 0, dur: 6.5 });
}
export function sqSpawnNote(x, y, col){
  SQ.notes.push({
    x: x + (rnd() - .5) * 12,
    y: y + (rnd() - .5) * 6,
    vx: (rnd() - .5) * 14,
    vy: -18 - rnd() * 14,
    t: 0,
    dur: 1.05 + rnd() * .5,
    glyph: rnd() < .5 ? '♪' : '♫',
    c: col || pick(['#ffe875', '#7ef8e8', '#ffb2d4', '#fffaf0'])
  });
}
export function sqResetLevel(){
  SQ.ufo = null;
  SQ.ufoNext = 14 + rnd() * 8;
  SQ.beam = null;
  SQ.ash = [];
  SQ.notes = [];
  SQ.tapCd = { cat: 0, raven: 0 };
  SQ.laserCd = sqHas('laser') ? 12 : 0;
  SQ.necroCd = sqHas('necro') ? 12 : 0;
  SQ.cthulhuCd = sqHas('cthulhu') ? 12 : 0;
  SQ.cthulhuTapCd = 0;
  SQ.cthulhuPulse = 0;
  SQ.cthulhuAnim = null;
  SQ.venomCd = sqHas('venom') ? 12 : 0;
  SQ.venomTapCd = 0;
  SQ.venomAnim = null;
  SQ.zCurses = [];
  SQ.dustPiles = [];
  SQ.necroFlash = 0;
  SQ.necroClickCd = 0;
  SQ.necroTapChain = 0;
  SQ.xrayT = 0;
  SQ.towerCd = 0;
  SQ.grimoireHit = {};
  SQ.allyRaven = null;
  SQ.allyCd = 12;
  SQ.p6HintRound = -1;
  SQ.p6PawT = 0;
  sqSyncUI();
}
