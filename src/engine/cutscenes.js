import { CUTSCENES } from '../data/cutscenes.js';
import { SFX } from './audio.js';
import { LEVEL } from './runtime.js';
import { $, fr } from './utils.js';
import { COOL, G } from '../entities/state.js';
import { renderCutsceneCanvas, syncCutsceneDOM } from '../render/cutscenes/player.js';

export const CS = {
  active: false,
  level: 1,
  beat: 0,
  beatT: 0,
  t: 0,
  shown: 0,
  fade: 0,
  dark: false,
  darkOral: false,
  stars: 1,
  onDone: null,
  lastWin: null
};

export function isCutsceneActive(){
  return CS.active;
}

function playBeatSfx(name){
  if (!name) return;
  try {
    if (typeof SFX[name] === 'function') SFX[name]();
  } catch {}
}

export function getCutsceneBeatText(spec, beat){
  if (!beat) return '';
  if (CS.darkOral && beat.darkText) return beat.darkText;
  return beat.text || '';
}

export function startCutscene(level, opts = {}, onDone = null){
  const spec = CUTSCENES[level];
  if (!spec){
    if (onDone) onDone();
    return;
  }
  CS.active = true;
  CS.level = level;
  CS.beat = 0;
  CS.beatT = 0;
  CS.t = 0;
  CS.shown = 0;
  CS.fade = 1;
  CS.darkOral = Boolean(opts.darkOral);
  CS.dark = Boolean(opts.dark || CS.darkOral || COOL.playingLv > 0);
  CS.stars = opts.stars || 1;
  CS.onDone = onDone;

  const ov = $('ovCutscene');
  if (ov) ov.hidden = false;
  syncCutsceneDOM(spec, CS);
  playBeatSfx(spec.beats[0] && spec.beats[0].sfx);
  renderCutsceneCanvas(CS);
}

export function finishCutscene(){
  if (!CS.active) return;
  CS.active = false;
  const ov = $('ovCutscene');
  if (ov) ov.hidden = true;
  const cb = CS.onDone;
  CS.onDone = null;
  if (cb) cb();
}

export function advanceCutscene(){
  if (!CS.active) return;
  const spec = CUTSCENES[CS.level];
  if (!spec) return finishCutscene();
  const cur = spec.beats[CS.beat];
  const fullText = fr(getCutsceneBeatText(spec, cur));
  if (CS.shown < fullText.length){
    CS.shown = fullText.length;
    syncCutsceneDOM(spec, CS);
    return;
  }
  if (CS.beat + 1 < spec.beats.length){
    CS.beat++;
    CS.beatT = 0;
    CS.shown = 0;
    SFX.click();
    playBeatSfx(spec.beats[CS.beat].sfx);
    syncCutsceneDOM(spec, CS);
  } else {
    SFX.click();
    finishCutscene();
  }
}

export function skipCutscene(){
  if (!CS.active) return;
  SFX.click();
  finishCutscene();
}

export function updateCutscene(dt){
  if (!CS.active) return;
  const spec = CUTSCENES[CS.level];
  if (!spec) return finishCutscene();
  CS.t += dt;
  CS.beatT += dt;
  if (CS.fade > 0) CS.fade = Math.max(0, CS.fade - dt * 2.4);

  const cur = spec.beats[CS.beat];
  const fullText = fr(getCutsceneBeatText(spec, cur));
  if (CS.shown < fullText.length){
    CS.shown = Math.min(fullText.length, CS.shown + dt * 44);
    const el = $('csText');
    if (el) el.textContent = fullText.slice(0, Math.floor(CS.shown));
  }
  const dur = (cur && cur.dur) || 4.8;
  if (CS.beatT >= dur){
    if (CS.beat + 1 < spec.beats.length){
      CS.beat++;
      CS.beatT = 0;
      CS.shown = 0;
      playBeatSfx(spec.beats[CS.beat].sfx);
      syncCutsceneDOM(spec, CS);
    } else if (CS.beatT >= dur + 0.6){
      finishCutscene();
      return;
    }
  }
  renderCutsceneCanvas(CS);
}

export function scheduleLevelEnd(level, won, delayMs, showEndFn, opts = {}){
  const replayBtn = $('btnReplayCutscene');
  if (won){
    CS.lastWin = { level, opts };
    if (replayBtn) replayBtn.hidden = false;
  } else {
    CS.lastWin = null;
    if (replayBtn) replayBtn.hidden = true;
  }
  setTimeout(() => {
    if (G.state !== 'end' || LEVEL !== level) return;
    if (won){
      startCutscene(level, opts, () => {
        if (G.state === 'end' && LEVEL === level) showEndFn();
      });
    } else {
      showEndFn();
    }
  }, delayMs);
}

export function replayLastCutscene(showEndFn){
  if (!CS.lastWin) return;
  const { level, opts } = CS.lastWin;
  const ovEnd = $('ovEnd');
  if (ovEnd) ovEnd.hidden = true;
  startCutscene(level, opts, () => {
    if (G.state === 'end') showEndFn();
  });
}
