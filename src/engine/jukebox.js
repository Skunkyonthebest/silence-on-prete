import { AURA_TRACKS } from '../data/aura.js';
import { audio, noise, tone } from './audio.js';
import { getMaxAuraUnlocked } from './aura.js';
import { sqSpawnNote, sqSyncUI } from './quests.js';
import { muted } from './runtime.js';
import { $, fr, pick, rnd } from './utils.js';
import { refreshQueueRequestsForNight } from '../entities/level1-patrons.js';
import { COOL } from '../entities/state.js';
import { banner } from '../render/ui/hud-l1.js';

export const isNightMode = () => COOL.playingLv > 0;

export function coolBeatHz(){
  if (COOL.playingLv <= 0) return 11;
  const tr = AURA_TRACKS[COOL.playingLv - 1];
  return (tr ? tr.bpm : 124) / 60 * Math.PI;
}
export function coolSyncUI(){
  const night = isNightMode();
  const btn = $('btnMusic'), menu = $('coolMenu'), pg = $('page');
  const maxLv = getMaxAuraUnlocked();
  if (pg) pg.classList.toggle('night-mode', night);
  document.body.classList.toggle('night-mode', night);
  if (btn){
    btn.classList.toggle('playing', night);
    btn.textContent = night ? '🌙 ♪' : maxLv > 0 ? `🎧 ${maxLv}/3` : '🎧';
    btn.title = fr(night
      ? `🌙 Monde de la Nuit : ${AURA_TRACKS[COOL.playingLv - 1].title} — pouvoirs & créatures actifs ! (touche M)`
      : `Mode Normal · Musiques Cool Attitude (${maxLv}/3 débloquées · touche M)`);
    if (menu) btn.setAttribute('aria-expanded', String(!menu.hidden));
  }
  const aud = $('auraAudio');
  if (aud) aud.muted = muted;
  if (typeof sqSyncUI === 'function') sqSyncUI();
}
export function coolStopSynth(){
  if (COOL.timer){ clearInterval(COOL.timer); COOL.timer = null; }
}
export function coolStop(fromEnd){
  const wasNight = isNightMode();
  coolStopSynth();
  const aud = $('auraAudio');
  if (aud){ aud.onended = null; try { aud.pause(); aud.currentTime = 0; } catch {} }
  const frEl = $('auraYtFrame');
  if (frEl) frEl.src = 'about:blank';
  COOL.playingLv = 0;
  COOL.mode = null;
  COOL.bats = [];
  coolSyncUI();
  if (wasNight && typeof banner === 'function'){
    banner(fromEnd ? '☀️ Fin de la chanson — retour en mode Bibliothèque normale.' : '☀️ Retour en mode Bibliothèque normale.');
  }
  if ($('coolMenu') && !$('coolMenu').hidden) coolRenderMenu();
}
export function coolAnnounceDance(tr){
  COOL.nightFlash = 1;
  COOL.bolt = { t: .55, dur: .55, sx: .34, side: 1 };
  COOL.nextBolt = 5.5;
  if (typeof refreshQueueRequestsForNight === 'function') refreshQueueRequestsForNight();
  if (typeof sqSpawnNote === 'function'){
    for (let i = 0; i < 12; i++) sqSpawnNote(45 + rnd() * 230, 56 + rnd() * 64, pick(['#d93860', '#d8cce8', '#cfa86a', '#9c6ec4']));
  }
  if (typeof banner === 'function') banner(`🌙 MONDE DE LA NUIT · « ${tr.title} » — ambiance gothique, horreur & fantastique !`);
}
const audioBlobCache = {};
function resolveAudioSrc(src){
  if (!src) return src;
  if (audioBlobCache[src]) return audioBlobCache[src];
  let dataUri = src.startsWith('data:') ? src : null;
  if (!dataUri){
    const tag = document.querySelector(`script[data-audio="${src}"]`);
    if (tag){
      const mime = tag.getAttribute('data-mime') || 'audio/mp4';
      const b64 = (tag.textContent || '').replace(/\s+/g, '');
      if (b64) dataUri = `data:${mime};base64,${b64}`;
    }
  }
  if (!dataUri) return src;
  try {
    const [head, b64] = dataUri.split(',');
    const mime = (head.match(/^data:([^;]+)/) || [])[1] || 'audio/mp4';
    const bin = atob(b64), bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    audioBlobCache[src] = URL.createObjectURL(new Blob([bytes], { type: mime }));
    return audioBlobCache[src];
  } catch { return dataUri; }
}
export function coolPlayTrack(lvl){
  const maxLv = getMaxAuraUnlocked();
  if (lvl > maxLv) return;
  if (COOL.playingLv === lvl && (COOL.mode === 'yt' || COOL.mode === 'mp3')){
    coolStop(); closeMusicMenu(); return;
  }
  const tr = AURA_TRACKS.find(t => t.lvl === lvl); if (!tr) return;
  coolStopSynth();
  const aud = $('auraAudio'), frEl = $('auraYtFrame');
  if (tr.mp3 && aud){
    if (frEl) frEl.src = 'about:blank';
    COOL.playingLv = lvl;
    COOL.mode = 'mp3';
    aud.loop = false;
    aud.volume = .85;
    aud.onended = () => {
      if (COOL.mode === 'mp3' && COOL.playingLv === lvl) coolStop(true);
    };
    aud.onerror = () => {
      if (COOL.mode === 'mp3' && COOL.playingLv === lvl && tr.ytId && frEl){
        COOL.mode = 'yt';
        frEl.src = `https://www.youtube.com/embed/${tr.ytId}?autoplay=1&rel=0`;
      }
    };
    aud.src = resolveAudioSrc(tr.mp3);
    aud.muted = muted;
    aud.play().catch(() => {});
  } else {
    if (aud){ aud.onended = null; try { aud.pause(); } catch {} }
    COOL.playingLv = lvl;
    COOL.mode = 'yt';
    if (frEl){
      frEl.src = `https://www.youtube.com/embed/${tr.ytId}?autoplay=1&rel=0`;
    }
  }
  coolAnnounceDance(tr);
  coolSyncUI();
  closeMusicMenu();
}
export function coolPlaySynth(lvl){
  const maxLv = getMaxAuraUnlocked();
  if (lvl > maxLv) return;
  if (COOL.playingLv === lvl && COOL.mode === 'synth'){
    coolStop(); closeMusicMenu(); return;
  }
  const tr = AURA_TRACKS.find(t => t.lvl === lvl); if (!tr) return;
  audio();
  const aud = $('auraAudio'), frEl = $('auraYtFrame');
  if (aud){ aud.onended = null; try { aud.pause(); } catch {} }
  if (frEl) frEl.src = 'about:blank';
  coolStopSynth();
  COOL.playingLv = lvl;
  COOL.mode = 'synth';
  COOL.step = 0;
  const stepMs = Math.round(60000 / tr.bpm / 2), maxSteps = 256;
  const tick = () => {
    if (COOL.mode !== 'synth' || COOL.playingLv !== lvl) return;
    if (COOL.step >= maxSteps){ coolStop(true); return; }
    if (!muted){
      const i = COOL.step % tr.bass.length;
      const bf = tr.bass[i], lf = tr.lead[i];
      try {
        tone(bf, .16, 'sawtooth', .055, -8);
        if (COOL.step % 2 === 0) tone(bf * 2, .07, 'square', .022, 0);
        if (COOL.step % 4 === 2) noise(.06, 'highpass', 2400, .028, 0, -400, true);
        if (lf > 0) tone(lf, .22, 'triangle', .036, 4);
      } catch {}
    }
    COOL.step++;
  };
  tick();
  COOL.timer = setInterval(tick, stepMs);
  coolAnnounceDance(tr);
  coolSyncUI();
  closeMusicMenu();
}
export function coolRenderMenu(){
  const menu = $('coolMenu'); if (!menu) return;
  const maxLv = getMaxAuraUnlocked(), night = isNightMode();
  const rows = AURA_TRACKS.map(tr => {
    const unlocked = tr.lvl <= maxLv;
    const playing = COOL.playingLv === tr.lvl;
    const icon = !unlocked ? '🔒' : playing ? '▶' : '♪';
    const synthBtn = unlocked
      ? `<button class="cool-synth-btn${playing && COOL.mode === 'synth' ? ' active' : ''}" type="button" data-cool-synth="${tr.lvl}" title="Version synthé EBM intégrée (hors ligne)">🎹</button>`
      : '';
    return `<div class="cool-row">
      <button class="cool-item${playing ? ' active' : ''}" type="button" role="menuitem" data-cool-play="${tr.lvl}" ${unlocked ? '' : 'disabled'} title="${fr(unlocked ? tr.title + ' ' + tr.tags + ' — active le Monde de la Nuit' : 'Débloqué à l’Aura Cool Attitude Nv. ' + tr.lvl)}">
        <span class="cool-item-t">${icon} ${fr(tr.title)}</span>
        <span class="cool-item-lv">Nv.${tr.lvl}</span>
      </button>${synthBtn}
    </div>`;
  }).join('');
  const stopRow = night
    ? '<button class="cool-stop" type="button" role="menuitem" data-cool-stop="1">☀️ Retour Bibliothèque normale</button>'
    : `<div class="cool-mode-hint">${fr(maxLv > 0 ? '🌙 Lancez une piste pour activer le Monde de la Nuit !' : '🔒 Débloquez l’Aura Nv. 1 (étoiles ou quêtes) pour ouvrir la Nuit.')}</div>`;
  menu.innerHTML = `<div class="cool-menu-hd"><span>${night ? '🌙 Monde de la Nuit' : '☀️ Bibliothèque normale'}</span><span>${maxLv}/3</span></div>${rows}${stopRow}`;
  menu.querySelectorAll('[data-cool-play]').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); coolPlayTrack(+b.dataset.coolPlay); }));
  menu.querySelectorAll('[data-cool-synth]').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); coolPlaySynth(+b.dataset.coolSynth); }));
  menu.querySelectorAll('[data-cool-stop]').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); coolStop(); closeMusicMenu(); }));
}
export function closeMusicMenu(){
  const menu = $('coolMenu');
  if (menu) menu.hidden = true;
  coolSyncUI();
}
export function toggleMusicMenu(e){
  if (e) e.stopPropagation();
  const menu = $('coolMenu'); if (!menu) return;
  if (!menu.hidden){ closeMusicMenu(); return; }
  coolRenderMenu();
  menu.hidden = false;
  coolSyncUI();
}
