import { DAY, EXIT } from '../data/level1-config.js';
import { P } from '../data/palette.js';
import { updateAmbience } from './ambience.js';
import { SFX } from './audio.js';
import { d5Update } from './collisions-l5.js';
import { updateCutscene } from './cutscenes.js';
import { sqUpdate } from './quests-world.js';
import { LEVEL, last, setLast } from './runtime.js';
import { endDay } from './screens.js';
import { $, clamp, pick, rnd } from './utils.js';
import { updateCartGhost } from '../entities/level1-cart-ghost.js';
import { caw, lightning, updateBoris } from '../entities/level1-desk.js';
import { necroWake, updateFlies, updateFloats } from '../entities/level1-effects.js';
import { spawner, updateAway, updateQueue } from '../entities/level1-patrons.js';
import { kUpdate } from '../entities/level2-loop.js';
import { qUpdate } from '../entities/level3-loop.js';
import { mUpdate } from '../entities/level4-meeting.js';
import { p6Update } from '../entities/level6-loop.js';
import { D, G } from '../entities/state.js';
import { ctx } from '../render/canvas.js';
import { render } from '../render/level1/scene.js';
import { kRender } from '../render/level2/scene.js';
import { qRender } from '../render/level3/scene.js';
import { mRender } from '../render/level4/scene.js';
import { d5Render } from '../render/level5/scene.js';
import { p6Render } from '../render/level6/scene.js';
import { banner, hud, updateHighlight } from '../render/ui/hud-l1.js';

export function update(dt){
  G.clk += dt;
  if (G.state === 'play'){
    G.t += dt;
    if (G.auraGazeCd > 0) G.auraGazeCd = Math.max(0, G.auraGazeCd - dt);
    spawner(dt);
    if (G.timers.length){ for (const tm of G.timers) tm.t -= dt; const due = G.timers.filter(tm => tm.t <= 0); G.timers = G.timers.filter(tm => tm.t > 0); due.forEach(tm => tm.fn()); }
    if (G.busy > 0){ G.busy -= dt; if (G.busy <= 0){ G.busy = 0; const fn = G.onBusyEnd; G.onBusyEnd = null; G.busyKind = null; if (fn) fn(); updateHighlight(); } }
    updateAway(dt);
    updateCartGhost(dt);
    updateBoris(dt);
    updateQueue(dt);
    if (!G.b1 && G.t >= 55){ G.b1 = true; banner('10 h · Lisez bien les dossiers !'); }
    if (!G.b2 && G.t >= 120){ G.b2 = true; banner('Affluence avant midi !'); }
    if (!G.b3 && G.t >= 171.5){ G.b3 = true; banner('12 h 20 · Fermeture dans 10 minutes'); }
    if (!G.cartTip && G.chariot >= 7){ G.cartTip = true; banner('Le chariot se remplit : videz-le avec C'); }
    if (G.t >= DAY) endDay();
  }
  if (G.state !== 'pause'){
    updateLeaving(dt); updateFlies(dt); updateFloats(dt);
    const near = G.queue.some(p => p.x < 48) || G.leaving.some(p => p.x < 48);
    G.door = clamp(G.door + (near ? 4 : -3) * dt, 0, 1);
    if (G.queue.some(p => p.trail)) G.door = Math.max(G.door, .35);      // la bandelette bloque la porte
    for (const k of ['waveT', 'catWake', 'shake', 'bell', 'agentSad', 'flash', 'ravenSay', 'ravenFlap', 'tentT', 'gust', 'necroT']) if (G[k] > 0) G[k] = Math.max(0, G[k] - dt);
    G.nextNecro -= dt; if (G.nextNecro <= 0){ G.nextNecro = 35 + rnd() * 25; if (G.state === 'play') necroWake(pick(['… Iä… Iä…', '… fhtagn…', 'Prochaine séance du club : minuit.'])); }
    // le fantôme de l'ancienne bibliothécaire
    G.nextGhost -= dt; if (G.nextGhost <= 0 && !G.ghost){ G.ghost = { x: 330, shh: false }; G.nextGhost = 45 + rnd() * 30; }
    if (G.ghost){ G.ghost.x -= 24 * dt; if (!G.ghost.shh && G.ghost.x < 200){ G.ghost.shh = true; SFX.shush(); } if (G.ghost.x < -20) G.ghost = null; }
    // un livre qui s'envole tout seul
    G.nextBook -= dt; if (G.nextBook <= 0 && !G.book){ G.book = { sx: 78 + Math.floor(rnd() * 56), sy: pick([63, 81, 99]), color: pick(P.spines), t: 3.2, dur: 3.2 }; G.nextBook = 28 + rnd() * 20; }
    if (G.book){ G.book.t -= dt; if (G.book.t <= 0) G.book = null; }
    G.nextBolt -= dt; if (G.nextBolt <= 0) lightning(false);
    G.nextCaw -= dt; if (G.nextCaw <= 0) caw();
    G.nextTent -= dt; if (G.nextTent <= 0){ G.tentT = 2.6; G.nextTent = 12 + rnd() * 14; }
  }
  if (D.text && D.shown < D.text.length){ D.shown = Math.min(D.text.length, D.shown + dt * 60); $('dSpeech').textContent = D.text.slice(0, Math.floor(D.shown)); }
  hud();
}
export function updateLeaving(dt){
  for (const p of G.leaving){
    if (p.zombified){ p.moving = false; continue; }
    p.anim += dt; p.moving = true; p.facing = -1;
    if (p.y < EXIT) p.y = Math.min(EXIT, p.y + 35 * dt);
    p.x -= (p.speed ? p.speed * (p.happy ? 1 : 1.4) : p.happy ? 46 : 60) * dt;
    if (p.bubbleT > 0) p.bubbleT -= dt;
  }
  G.leaving = G.leaving.filter(p => p.x > -20);
}
export function frame(now){
  requestAnimationFrame(frame);
  try {
    const dt = Math.min(.05, Math.max(0, (now - last) / 1000)); setLast(now);
    updateAmbience(dt);
    sqUpdate(dt);
    updateCutscene(dt);
    if (LEVEL === 1){ update(dt); render(); }
    else if (LEVEL === 2){ kUpdate(dt); kRender(); }
    else if (LEVEL === 3){ qUpdate(dt); qRender(); }
    else if (LEVEL === 4){ mUpdate(dt); mRender(); }
    else if (LEVEL === 5){ d5Update(dt); d5Render(); }
    else { p6Update(dt); p6Render(); }
  } catch (err) {
    try { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; } catch {}
    console.error('[Silence, on prête !]', err);
  }
}
