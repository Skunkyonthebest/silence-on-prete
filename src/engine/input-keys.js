import { ACTIONS, SPACES } from '../data/level1-config.js';
import { BOOKS } from '../data/level2-config.js';
import { SFX, audio } from './audio.js';
import { getMusicVol, getSfxVol, setMusicVol, setSfxVol } from './audio-fx.js';
import { setQuestsTab } from './aura.js';
import { kFront, kSelect, kThrow } from './collisions-l2.js';
import { advanceCutscene, isCutsceneActive, replayLastCutscene, skipCutscene } from './cutscenes.js';
import { closeMusicMenu, coolSyncUI, syncMusicVolume, toggleMusicMenu } from './jukebox.js';
import { closeQuests, openQuests, sqHas } from './quests.js';
import { LEVEL, muted, qHeld, setMuted, setQHeld, setQPad } from './runtime.js';
import { answerDarkPrompt, pause, resume, setLevel, show, start, toTitle } from './screens.js';
import { fireCthulhuPower } from './superpowers-cthulhu.js';
import { fireLaserPower } from './superpowers-laser.js';
import { fireNecroPower } from './superpowers-necro.js';
import { fireVenomPower } from './superpowers-venom.js';
import { $, fr } from './utils.js';
import { refit, resize } from './viewport.js';
import { act, callBoris } from '../entities/level1-desk.js';
import { start2 } from '../entities/level2-loop.js';
import { qGo, qStamp, qWant } from '../entities/level3-actors.js';
import { start3 } from '../entities/level3-loop.js';
import { mMeow, mSelectColor } from '../entities/level4-coloring.js';
import { start4 } from '../entities/level4-meeting.js';
import { d5Shoot } from '../entities/level5-actors.js';
import { start5 } from '../entities/level5-loop.js';
import { d5ClearInput } from '../entities/level5-waves.js';
import { p6PickSlot } from '../entities/level6-cups.js';
import { p6AdvanceAfterReveal, start6 } from '../entities/level6-loop.js';
import { D5_IN, G, M, P3, P6, Q } from '../entities/state.js';
import { toggleSpaces } from '../render/ui/hud-l1.js';

export const Q_KEYS = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], z: [0, -1], w: [0, -1], s: [0, 1], q: [-1, 0], a: [-1, 0], d: [1, 0] };
export function initKeyInput() {
  addEventListener('keyup', e => {
    if (LEVEL === 2 && G.state === 'play' && (e.key === ' ' || e.key === 'Enter')) e.preventDefault();
    if (LEVEL === 3){ const k = e.key.length === 1 ? e.key.toLowerCase() : e.key; setQHeld(qHeld.filter(h => h.k !== k)); }
    if (LEVEL === 5){
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (k === 'ArrowLeft' || k === 'q' || k === 'a') D5_IN.left = false;
      if (k === 'ArrowRight' || k === 'd') D5_IN.right = false;
      if (k === ' ' || k === 'ArrowUp' || k === 'z' || k === 'w') D5_IN.fire = false;
    }
  });
  addEventListener('blur', () => { setQHeld([]); setQPad(null); if (typeof M !== 'undefined') M.paintDown = false; d5ClearInput(); });
  $('btnPlay').addEventListener('click', () => { audio(); setLevel(1); G.state = 'brief'; show('ovBrief'); });
  $('btnBack').addEventListener('click', () => toTitle());
  $('btnGo').addEventListener('click', start);
  $('btnResume').addEventListener('click', resume);
  $('btnDarkYes').addEventListener('click', () => answerDarkPrompt(true));
  $('btnDarkNo').addEventListener('click', () => answerDarkPrompt(false));
  $('btnQuit').addEventListener('click', () => toTitle());
  $('btnRetry').addEventListener('click', () => { if (LEVEL === 6) start6(); else if (LEVEL === 5) start5(); else if (LEVEL === 4) start4(); else if (LEVEL === 3) start3(); else if (LEVEL === 2) start2(); else start(); });
  $('btnMenu').addEventListener('click', () => toTitle());
  if ($('btnCsNext')) $('btnCsNext').addEventListener('click', advanceCutscene);
  if ($('btnCsSkip')) $('btnCsSkip').addEventListener('click', skipCutscene);
  if ($('csStage')) $('csStage').addEventListener('click', advanceCutscene);
  if ($('btnReplayCutscene')) $('btnReplayCutscene').addEventListener('click', () => replayLastCutscene(() => show('ovEnd')));
  $('btnPause').addEventListener('click', () => { if (G.state === 'play') pause(); else if (G.state === 'pause') resume(); });
  $('btnLaser').addEventListener('click', fireLaserPower);
  $('btnNecro').addEventListener('click', () => fireNecroPower(false));
  if ($('btnCthulhu')) $('btnCthulhu').addEventListener('click', () => fireCthulhuPower(false));
  if ($('btnVenom')) $('btnVenom').addEventListener('click', () => fireVenomPower(false));
  $('btnMusic').addEventListener('click', toggleMusicMenu);
  $('auraStat').addEventListener('click', toggleMusicMenu);
  $('auraStat').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); toggleMusicMenu(e); } });
  if ($('titleAura')) $('titleAura').addEventListener('click', toggleMusicMenu);
  const closeSoundMenu = () => { const sm = $('soundMenu'), bs = $('btnSound'); if (sm) sm.hidden = true; if (bs) bs.setAttribute('aria-expanded', 'false'); };
  document.addEventListener('click', e => {
    const menu = $('coolMenu'), wrap = $('coolWrap');
    if (menu && !menu.hidden && wrap && !wrap.contains(e.target) && e.target !== $('auraStat') && !$('auraStat').contains(e.target)){
      closeMusicMenu();
    }
    const sm = $('soundMenu'), sw = $('soundWrap');
    if (sm && !sm.hidden && sw && !sw.contains(e.target)) closeSoundMenu();
  });
  $('btnQuests').addEventListener('click', () => openQuests('quests'));
  $('btnQuestsTitle').addEventListener('click', () => openQuests('quests'));
  $('btnCloseQuests').addEventListener('click', closeQuests);
  if ($('sqTabQuests')) $('sqTabQuests').addEventListener('click', () => setQuestsTab('quests'));
  if ($('sqTabMedals')) $('sqTabMedals').addEventListener('click', () => setQuestsTab('medals'));
  {
    const bs = $('btnSound'), sm = $('soundMenu'), bm = $('btnSoundMute'), vm = $('volMusic'), vs = $('volSfx');
    const syncSoundUI = () => {
      if (bs){ bs.textContent = fr(muted ? 'Son : non' : 'Son : oui'); bs.setAttribute('aria-pressed', String(!muted)); }
      if (bm) bm.textContent = muted ? 'Activer' : 'Couper';
      if (vm) vm.value = String(Math.round(getMusicVol() * 100));
      if (vs) vs.value = String(Math.round(getSfxVol() * 100));
    };
    syncSoundUI();
    bs.addEventListener('click', e => {
      e.stopPropagation();
      if (!sm){ setMuted(!muted); if (!muted) audio(); coolSyncUI(); syncSoundUI(); return; }
      const open = sm.hidden;
      closeMusicMenu();
      sm.hidden = !open;
      bs.setAttribute('aria-expanded', String(open));
      if (open){ audio(); syncSoundUI(); }
    });
    if (bm) bm.addEventListener('click', () => { setMuted(!muted); if (!muted) audio(); coolSyncUI(); syncSoundUI(); });
    if (vm) vm.addEventListener('input', () => { setMusicVol(+vm.value / 100); if (muted && +vm.value > 0) setMuted(false); syncMusicVolume(); coolSyncUI(); syncSoundUI(); });
    if (vs) vs.addEventListener('input', () => { setSfxVol(+vs.value / 100); if (muted && +vs.value > 0) setMuted(false); audio(); syncSoundUI(); });
  }
  { const bf = $('btnFull'), docEl = document.documentElement;
    const reqFs = docEl.requestFullscreen || docEl.webkitRequestFullscreen;
    const exitFs = document.exitFullscreen || document.webkitExitFullscreen;
    if (bf && reqFs && (document.fullscreenEnabled !== false)){
      bf.hidden = false;
      const syncFs = () => {
        const on = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
        bf.setAttribute('aria-pressed', String(on));
        bf.textContent = on ? '✕' : '⛶';
        bf.title = on ? 'Quitter le plein écran' : 'Plein écran';
        refit();
      };
      bf.addEventListener('click', () => {
        try {
          if (document.fullscreenElement || document.webkitFullscreenElement) exitFs && exitFs.call(document);
          else reqFs.call(docEl);
        } catch {}
      });
      document.addEventListener('fullscreenchange', syncFs);
      document.addEventListener('webkitfullscreenchange', syncFs);
    }
  }
  addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if ($('soundMenu') && !$('soundMenu').hidden && k === 'Escape'){ e.preventDefault(); closeSoundMenu(); return; }
    if ($('coolMenu') && !$('coolMenu').hidden && (k === 'Escape' || k === 'm')){
      e.preventDefault(); closeMusicMenu(); return;
    }
    if (isCutsceneActive()){
      if (k === 'Escape'){ e.preventDefault(); skipCutscene(); }
      else if (k === ' ' || k === 'Enter' || k === 'ArrowRight'){ e.preventDefault(); advanceCutscene(); }
      return;
    }
    if (!$('ovQuests').hidden){
      if (k === 'Escape'){ e.preventDefault(); closeQuests(); }
      return;
    }
    if (k === 'm' && LEVEL !== 3 && (G.state === 'play' || G.state === 'title')){
      e.preventDefault();
      toggleMusicMenu();
      return;
    }
    if (G.state === 'play' && LEVEL !== 2 && LEVEL !== 3 && LEVEL !== 6 && k === 'l' && sqHas('laser')){
      e.preventDefault();
      fireLaserPower();
      return;
    }
    if (G.state === 'play' && LEVEL !== 2 && LEVEL !== 3 && LEVEL !== 6 && k === 'n' && sqHas('necro')){
      e.preventDefault();
      fireNecroPower(false);
      return;
    }
    if (G.state === 'play' && LEVEL === 2 && k === 'c' && sqHas('cthulhu')){
      e.preventDefault();
      fireCthulhuPower(false);
      return;
    }
    if (LEVEL === 6){
      if (G.state === 'play'){
        if (k === 'p' || k === 'Escape'){ e.preventDefault(); pause(); }
        else if (P6.phase === 'pick' && k.length === 1 && ((k >= '1' && k <= '4') || 'abcd'.includes(k.toLowerCase()))){
          const idx = k >= '1' && k <= '4' ? +k - 1 : 'abcd'.indexOf(k.toLowerCase());
          if (P6.choices && idx < P6.choices.length){ e.preventDefault(); p6PickSlot(idx); }
        } else if ((k === ' ' || k === 'Enter') && P6.phase === 'reveal'){
          e.preventDefault(); p6AdvanceAfterReveal();
        }
      } else if (G.state === 'pause' && (k === 'p' || k === 'Escape')){ e.preventDefault(); resume(); }
      return;
    }
    if (LEVEL === 5){
      if (G.state === 'play'){
        if (k === 'ArrowLeft' || k === 'q' || k === 'a'){ e.preventDefault(); D5_IN.left = true; }
        else if (k === 'ArrowRight' || k === 'd'){ e.preventDefault(); D5_IN.right = true; }
        else if (k === ' ' || k === 'ArrowUp' || k === 'z' || k === 'w'){ e.preventDefault(); audio(); D5_IN.fire = true; d5Shoot(); }
        else if (k === 'p' || k === 'Escape'){ e.preventDefault(); pause(); }
      } else if (G.state === 'pause' && (k === 'p' || k === 'Escape')){ e.preventDefault(); resume(); }
      return;
    }
    if (LEVEL === 4){
      if (G.state === 'play'){
        if (k === 'p' || k === 'Escape'){ e.preventDefault(); pause(); }
        else if (k >= '1' && k <= '6' && k.length === 1){ e.preventDefault(); audio(); mSelectColor(+k); }
        else if (k === 'm'){ e.preventDefault(); mMeow('normal', 'Miaou !', true); }
      } else if (G.state === 'pause' && (k === 'p' || k === 'Escape')){ e.preventDefault(); resume(); }
      return;
    }
    if (LEVEL === 3){
      if (G.state === 'play'){
        const d = Q_KEYS[k];
        if (d){ e.preventDefault(); if (!qHeld.some(h => h.k === k)) qHeld.push({ k, d }); P3.auto = false; qWant(d); }
        else if (k === 'p' || k === 'Escape'){ e.preventDefault(); pause(); }
        else if (k === ' ' || k === 'Enter' || k === 't'){ e.preventDefault(); if (Q.phase === 'intro') qGo(); else qStamp(); }
      } else if (G.state === 'pause' && (k === 'p' || k === 'Escape')){ e.preventDefault(); resume(); }
      return;
    }
    if (LEVEL === 2){
      if (G.state === 'play'){
        if (k === 'p' || k === 'Escape'){ e.preventDefault(); pause(); }
        else if (k >= '1' && k <= '5' && k.length === 1){ e.preventDefault(); kSelect(BOOKS[+k - 1].id); }
        else if (k === 's' && sqHas('venom')){ e.preventDefault(); fireVenomPower(false); }
        else if (k === ' ' || k === 'Enter'){ e.preventDefault(); kThrow(kFront()); }
      } else if (G.state === 'pause' && (k === 'p' || k === 'Escape')){ e.preventDefault(); resume(); }
      return;
    }
    if (G.state === 'play'){
      if (k === 'p'){ e.preventDefault(); pause(); return; }
      if (k === 'Escape'){ e.preventDefault(); if (G.spacesOpen){ SFX.click(); toggleSpaces(false); } else pause(); return; }
      if (k >= '1' && k <= '6' && k.length === 1){ e.preventDefault(); if (G.spacesOpen) act('ORIENT', SPACES[+k - 1].id); else act(ACTIONS[+k - 1].id); return; }
      if (k === 'c'){ e.preventDefault(); act('CART'); }
      if (k === 'b'){ e.preventDefault(); callBoris(); }
    } else if (G.state === 'pause' && (k === 'p' || k === 'Escape')){ e.preventDefault(); resume(); }
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
  try { new ResizeObserver(() => resize()).observe($('stage')); } catch (e) { addEventListener('resize', () => resize()); }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { resize(true); refit(); });
  addEventListener('resize', refit);
  addEventListener('orientationchange', () => { refit(); setTimeout(refit, 120); });
}
