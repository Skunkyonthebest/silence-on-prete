import { M4_COLORS, M4_WATCH, M4_ZONES, M_DAY } from '../data/level4-config.js';
import { P } from '../data/palette.js';
import { SFX, audio } from '../engine/audio.js';
import { getAuraInfo } from '../engine/aura.js';
import { LEVEL } from '../engine/runtime.js';
import { $, RM, pick } from '../engine/utils.js';
import { float } from './level1-effects.js';
import { mEnd, mMult } from './level4-meeting.js';
import { G, M } from './state.js';
import { mSyncColoringUI } from '../render/level4/coloring-svg.js';
import { mHud } from '../render/ui/hud-levels.js';

export function mSelectColor(id){
  if (LEVEL !== 4 || G.state !== 'play') return;
  const col = M4_COLORS.find(c => c.id === id);
  if (!col) return;
  M.selColor = id;
  SFX.click();
  M.hint = `Crayon ${col.id} (${col.name}) sélectionné : coloriez toutes les zones portant le n° ${col.id}.`;
  M.hintCls = 'tip';
  mSyncColoringUI();
  mHud();
}
let m4SayTimer = null;
export function mMeow(kind = 'normal', label = 'Miaou !', onSheet = false){
  audio();
  SFX.meow(kind);
  if (LEVEL === 4){
    M.catMeow = 1.15;
    M.catPurr = Math.max(M.catPurr || 0, 1.4);
    if (!onSheet) float(label, 40, 136, '#f4e8c8', 5);
  }
  const sayEl = $('m4CatSay');
  if (sayEl && onSheet){
    sayEl.textContent = label;
    sayEl.hidden = true;
    void sayEl.offsetWidth;
    sayEl.hidden = false;
    clearTimeout(m4SayTimer);
    m4SayTimer = setTimeout(() => { sayEl.hidden = true; }, 1100);
  }
}
export function mPaintZone(zoneId){
  if (LEVEL !== 4 || G.state !== 'play' || M.win) return;
  if (M.watchPhase === 'look'){
    if (!M.watchCaught){
      M.watchCaught = true;
      M.watchHits = (M.watchHits || 0) + 1;
      M.mistakes++; M.streak = 0; M.combo = 1;
      M.t = Math.min(M_DAY - .2, M.t + M4_WATCH.penSec);
      M.shake = RM ? 0 : .32; M.flash = .4; M.heroAct = 'oops'; M.heroActT = .85; M.paintDown = false;
      SFX.err();
      float('GRILLÉE ! −4 s', 248, 142, P.red, 5.6);
      M.hint = `${M.watchWho} : « ${pick(M4_WATCH.caughtLines)} »`;
      M.hintCls = 'err';
      mHud();
    }
    return;
  }
  const z = M4_ZONES.find(item => item.id === zoneId);
  if (!z) return;
  if (M.filled && M.filled[z.id]){
    if (M.paintFresh){
      M.paintFresh = false;
      mMeow('happy', 'Miaou ♥', true);
    }
    return;
  }
  M.paintFresh = false;
  if (z.c === M.selColor){
    M.filled[z.id] = true;
    M.colored++;
    M.streak++;
    M.combo = Math.min(2.5, Math.round((1 + M.streak * .1) * 10) / 10);
    M.bestCombo = Math.max(M.bestCombo, M.combo);
    const aura = getAuraInfo().level;
    const pts = Math.round(100 * mMult() * [1, 1.15, 1.3, 1.45][aura]);
    M.rawScore += pts;
    M.score = Math.round(M.rawScore);
    M.heroAct = 'happy';
    M.heroActT = .65;
    SFX.ok();
    const col = M4_COLORS[z.c - 1];
    float(`+${pts}`, 248, 148, col.hex === '#2e2936' ? '#ffd36a' : col.hex, 5.2);
    if (M.colored >= M4_ZONES.length){
      const leftSec = Math.max(0, M_DAY - M.t);
      const bonus = Math.round(leftSec * 25);
      M.rawScore += bonus;
      M.score = Math.round(M.rawScore);
      M.hint = `Bravo ! Chat terminé avec ${Math.round(leftSec)} s d’avance (+${bonus} pts) !`;
      M.hintCls = 'tip';
      mSyncColoringUI();
      mHud();
      mMeow('happy', 'Miaou ♪', true);
      mEnd(true);
      return;
    }
    if (z.id === 'nose' || z.id === 'muzzle' || z.id === 'bell'){
      setTimeout(() => { if (LEVEL === 4 && G.state === 'play' && !M.win) mMeow('short', 'Miaou !', true); }, 110);
    }
    const leftSame = M4_ZONES.filter(item => item.c === M.selColor && !M.filled[item.id]).length;
    M.hint = leftSame > 0
      ? `${z.name} colorié ! Encore ${leftSame} zone${leftSame > 1 ? 's' : ''} n° ${M.selColor} (${col.name}).`
      : `Toutes les zones n° ${M.selColor} (${col.name}) sont terminées ! Choisissez un autre crayon.`;
    M.hintCls = 'tip';
    mSyncColoringUI();
    mHud();
  } else {
    M.mistakes++;
    M.streak = 0;
    M.combo = 1;
    M.shake = RM ? 0 : .22;
    M.heroAct = 'oops';
    M.heroActT = .55;
    M.paintDown = false;
    SFX.err();
    const need = M4_COLORS[z.c - 1];
    float(`Crayon ${z.c} !`, 248, 148, P.red, 5);
    M.hint = `Mauvais crayon ! « ${z.name} » demande le n° ${z.c} (${need.name}).`;
    M.hintCls = 'err';
    mHud();
  }
}
