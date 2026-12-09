import { H1, NECRO, W, Y1_OFF } from '../data/level1-config.js';
import { P } from '../data/palette.js';
import { SFX, audio } from './audio.js';
import { unlockMedal } from './aura.js';
import { kPick, kThrow } from './collisions-l2.js';
import { sqTryClickCanvas } from './quests-world.js';
import { sqProgress, sqSpawnAsh } from './quests.js';
import { LEVEL } from './runtime.js';
import { setLevel, show, toTitle } from './screens.js';
import { fireNecroPower } from './superpowers-necro.js';
import { $, pick } from './utils.js';
import { float, necroWake } from '../entities/level1-effects.js';
import { kPet, kReset } from '../entities/level2-kids.js';
import { start2 } from '../entities/level2-loop.js';
import { qGo, qReset, qWant } from '../entities/level3-actors.js';
import { start3 } from '../entities/level3-loop.js';
import { mMeow, mPaintZone } from '../entities/level4-coloring.js';
import { mPickScene, mReset, start4 } from '../entities/level4-meeting.js';
import { d5Hepa, d5Shoot, d5UpdatePtr } from '../entities/level5-actors.js';
import { start5 } from '../entities/level5-loop.js';
import { d5Reset } from '../entities/level5-waves.js';
import { p6Reset } from '../entities/level6-cups.js';
import { p6ClickCanvas, p6HoverCanvas, start6 } from '../entities/level6-loop.js';
import { D5_IN, G, K, M, P3, P6, Q, SQ } from '../entities/state.js';
import { cv } from '../render/canvas.js';

export function initPointerInput() {
  const toBrief2 = () => { audio(); setLevel(2); kReset(); G.state = 'brief'; show('ovBrief2'); };
  const toBrief3 = () => { audio(); setLevel(3); qReset(); G.state = 'brief'; show('ovBrief3'); };
  const toBrief4 = () => { audio(); setLevel(4); mReset(); G.state = 'brief'; show('ovBrief4'); };
  const toBrief5 = () => { audio(); setLevel(5); d5Reset(); G.state = 'brief'; show('ovBrief5'); };
  const toBrief6 = () => { audio(); setLevel(6); p6Reset(); G.state = 'brief'; show('ovBrief6'); };
  $('btnPlay2').addEventListener('click', toBrief2);
  $('btnPlay3').addEventListener('click', toBrief3);
  $('btnPlay4').addEventListener('click', toBrief4);
  $('btnPlay5').addEventListener('click', toBrief5);
  $('btnPlay6').addEventListener('click', toBrief6);
  $('btnNext').addEventListener('click', () => { if (LEVEL === 1) toBrief2(); else if (LEVEL === 2) toBrief3(); else if (LEVEL === 3) toBrief4(); else if (LEVEL === 4) toBrief5(); else toBrief6(); });
  $('btnBack3').addEventListener('click', () => toTitle());
  $('btnGo3').addEventListener('click', start3);
  $('btnBack4').addEventListener('click', () => toTitle());
  $('btnGo4').addEventListener('click', start4);
  $('btnBack5').addEventListener('click', () => toTitle());
  $('btnGo5').addEventListener('click', start5);
  $('btnBack6').addEventListener('click', () => toTitle());
  $('btnGo6').addEventListener('click', start6);
  const d5Hold = (el, key) => {
    if (!el) return;
    let activeId = null;
    el.addEventListener('pointerdown', e => {
      e.preventDefault();
      activeId = e.pointerId;
      try { el.setPointerCapture(e.pointerId); } catch {}
      audio();
      D5_IN[key] = true;
      if (key === 'fire') d5Shoot();
    });
    if (key === 'left' || key === 'right'){
      el.addEventListener('pointermove', e => {
        if (activeId !== e.pointerId) return;
        e.preventDefault();
        const lr = $('d5Left').getBoundingClientRect(), rr = $('d5Right').getBoundingClientRect();
        const mid = (lr.right + rr.left) / 2;
        D5_IN.left = e.clientX < mid;
        D5_IN.right = e.clientX >= mid;
      });
    }
    const release = e => {
      if (activeId !== null && e && e.pointerId !== undefined && e.pointerId !== activeId) return;
      activeId = null;
      if (key === 'left' || key === 'right'){ D5_IN.left = false; D5_IN.right = false; }
      else D5_IN[key] = false;
    };
    for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(ev, release);
  };
  d5Hold($('d5Left'), 'left');
  d5Hold($('d5Right'), 'right');
  d5Hold($('d5Fire'), 'fire');
  $('d5Hepa').addEventListener('click', () => { audio(); d5Hepa(); });
  let swipe = null;
  cv.addEventListener('pointerdown', e => {
    if (LEVEL !== 3 || G.state !== 'play') return;
    e.preventDefault();
    try { cv.setPointerCapture(e.pointerId); } catch {}
    audio();
    swipe = { x: e.clientX, y: e.clientY, moved: false };
    if (Q.phase === 'intro' && Q.introT > .6) qGo();
  });
  cv.addEventListener('pointermove', e => {
    if (LEVEL !== 3 || !swipe || G.state !== 'play') return;
    const dx = e.clientX - swipe.x, dy = e.clientY - swipe.y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) >= 16){
      e.preventDefault();
      P3.auto = true;
      qWant(Math.abs(dx) > Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)]);
      swipe.x = e.clientX; swipe.y = e.clientY; swipe.moved = true;
    }
  });
  cv.addEventListener('pointerup', e => {
    if (LEVEL !== 3 || !swipe) return;
    const dx = e.clientX - swipe.x, dy = e.clientY - swipe.y, moved = swipe.moved;
    swipe = null;
    if (!moved){
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 14){ P3.auto = false; return; }        // un toucher : on s'arrête
      P3.auto = true; qWant(Math.abs(dx) > Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)]);
    }
  });
  cv.addEventListener('pointercancel', () => { if (LEVEL === 3) swipe = null; });
  $('btnBack2').addEventListener('click', () => toTitle());
  $('btnGo2').addEventListener('click', start2);
  cv.addEventListener('pointerdown', e => {
    if (LEVEL !== 1 || G.state !== 'play') return;
    if (sqTryClickCanvas(e)){ e.preventDefault(); return; }
    const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H1 - Y1_OFF;
    if (x >= 254 && x <= 294 && y >= 96 && y <= 130){
      audio(); G.catWake = 2.2; SFX.meow('normal'); float('Miaou !', 274, 102, P.paper, 5);
      sqSpawnAsh(274, 118, 10, ['#ffd98a', '#ff9ec0', '#fffaf0']);
      sqProgress('cat', 274, 90, 'Pluton !');
      return;
    }
    if (SQ.necroClickCd <= 0 && x >= NECRO.x - 8 && x <= NECRO.x + 18 && y >= NECRO.y - 8 && y <= NECRO.y + 14){
      SQ.necroClickCd = .6;
      audio();
      unlockMedal('lecteur_necro');
      sqSpawnAsh(NECRO.x + 5, NECRO.y + 4, 10, ['#9cf07c', '#4fa858', '#d8ffbe']);
      if (!sqProgress('necro', NECRO.x + 5, NECRO.y - 8, 'Necronomicon 📖')){
        SQ.necroTapChain++;
        if (SQ.necroTapChain >= 5){
          SQ.necroTapChain = 0;
          fireNecroPower(false);
        } else {
          float(`Incantation (${SQ.necroTapChain}/5)`, NECRO.x + 10, NECRO.y - 8, '#9cf07c', 4.8);
        }
      }
      if (G.necroT <= 0){
        necroWake(pick(['Club de lecture du Necronomicon : bienvenue.', 'Necronomicon, exemplaire unique… le deuxième.', 'Chapitre 3 : ne pas lire à voix haute.', 'Ne l’ouvrez pas avant midi.']));
      }
    }
  });
  cv.addEventListener('pointermove', e => { if (LEVEL === 2) K.hover = kPick(e); if (LEVEL === 5 && G.state === 'play') d5UpdatePtr(e); if (LEVEL === 6) p6HoverCanvas(e); });
  cv.addEventListener('pointerleave', () => { if (LEVEL === 2) K.hover = null; if (LEVEL === 6 && typeof P6 !== 'undefined') P6.hoverSlot = -1; });
  cv.addEventListener('pointerdown', e => { if (LEVEL !== 2 || G.state !== 'play') return; e.preventDefault(); audio(); if (sqTryClickCanvas(e)) return; const k = kPick(e); if (k) kThrow(k); else kPet(e); });
  cv.addEventListener('pointerdown', e => {
    if (G.state !== 'play') return;
    if (LEVEL === 3 && sqTryClickCanvas(e)){ swipe = null; return; }
    if (LEVEL === 4){ audio(); if (sqTryClickCanvas(e)) return; mPickScene(e); }
    if (LEVEL === 5){ e.preventDefault(); audio(); if (sqTryClickCanvas(e)) return; try { cv.setPointerCapture(e.pointerId); } catch {} d5UpdatePtr(e); D5_IN.ptrDown = true; d5Shoot(); }
    if (LEVEL === 6){ e.preventDefault(); audio(); if (sqTryClickCanvas(e)) return; p6ClickCanvas(e); }
  });
  cv.addEventListener('pointerup', () => { if (LEVEL === 5) D5_IN.ptrDown = false; });
  cv.addEventListener('pointercancel', () => { if (LEVEL === 5) D5_IN.ptrDown = false; });
  cv.addEventListener('lostpointercapture', () => { if (LEVEL === 5) D5_IN.ptrDown = false; });
  { const mb = $('m4MeowBtn'); if (mb) mb.addEventListener('click', () => { if (LEVEL === 4 && G.state === 'play') mMeow('normal', 'Miaou !', true); }); }
  { const svg4 = $('m4CatSvg');
    if (svg4){
      const hitZone = e => {
        const el = document.elementFromPoint(e.clientX, e.clientY);
        const zEl = el && el.closest ? el.closest('[data-z]') : null;
        if (zEl) mPaintZone(zEl.getAttribute('data-z'));
      };
      svg4.addEventListener('pointerdown', e => {
        if (LEVEL !== 4 || G.state !== 'play') return;
        e.preventDefault();
        audio();
        M.paintDown = true;
        M.paintFresh = true;
        hitZone(e);
        M.paintFresh = false;
      });
      svg4.addEventListener('pointermove', e => {
        if (LEVEL !== 4 || G.state !== 'play' || !M.paintDown) return;
        e.preventDefault();
        hitZone(e);
      });
      for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) svg4.addEventListener(ev, () => { M.paintDown = false; M.paintFresh = false; });
    }
  }
  addEventListener('pointerup', () => { if (typeof M !== 'undefined') M.paintDown = false; });
}
