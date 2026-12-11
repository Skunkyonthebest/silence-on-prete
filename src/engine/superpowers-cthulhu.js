// Super-pouvoir Niveau 2 : 🐙 Call of Cthulhu (l'affiche « Le Petit Cthulhu » s'anime et enlève les enfants agités)
import { K_CALM, K_REGEN } from '../data/level2-config.js';
import { noise, tone } from './audio.js';
import { isNightMode } from './jukebox.js';
import { sqHas, sqSpawnAsh, sqSpawnNote, sqSyncUI } from './quests.js';
import { LEVEL } from './runtime.js';
import { RM, clamp, lerp, pick, rnd } from './utils.js';
import { float } from '../entities/level1-effects.js';
import { G, K, SQ } from '../entities/state.js';
import { banner } from '../render/ui/hud-l1.js';

const cthulhuNightCd = () => Math.round(SQ.cthulhuMax * .75);

export function sqSfxCthulhu(){
  // Grondement abyssal profond + bulles marines comiques
  tone(92, .55, 'sawtooth', .065, -34, 0);
  tone(138, .48, 'triangle', .05, -48, .06);
  noise(.42, 'lowpass', 420, .06, .04, 180, false);
  for (let i = 0; i < 4; i++) tone(320 + i * 115, .08, 'sine', .035, 190, .28 + i * .11);
  tone(640, .14, 'sine', .04, -260, 1.35);
}

export function fireCthulhuPower(fromUnlock){
  if (G.state !== 'play' || LEVEL !== 2 || !sqHas('cthulhu')) return;
  if (!isNightMode()){
    float('Mode Nuit requis ! Lancez la musique 🎧', 160, 46, '#9cf0c8', 5.2);
    banner('🌙 Pouvoir en veille : lancez la musique 🎧 (Dark Library) pour réveiller Cthulhu !');
    return;
  }
  if (!fromUnlock && SQ.cthulhuCd > 0){
    float(`Cthulhu prêt dans ${Math.ceil(SQ.cthulhuCd)} s`, 191, 62, '#8effb8', 5);
    return;
  }
  if (SQ.cthulhuAnim) return;

  const targets = (K.kids || []).filter(k => (k.state === 'run' || k.state === 'grab') && !k.zombified && !k.cthulhuGrabbed);
  if (!targets.length){
    float('Aucun enfant agité à attraper…', 191, 64, '#9cf0c8', 5);
    return;
  }

  SQ.cthulhuCd = cthulhuNightCd();
  SQ.cthulhuPulse = 2.2;
  K.shake = RM ? 0 : .36;
  sqSfxCthulhu();

  const entries = targets.map((k, i) => {
    k.cthulhuGrabbed = true;
    k.book = null;
    const slot = targets.length === 1 ? .5 : i / (targets.length - 1);
    return {
      kid: k,
      sx: k.x,
      sy: k.y,
      px: Math.round(lerp(168, 214, slot)),
      py: 45 + (i % 2) * 3,
      delay: Math.min(.22, i * .06),
      taken: false
    };
  });

  const bubbles = [];
  for (let i = 0; i < 16; i++){
    bubbles.push({
      x: 164 + rnd() * 54,
      y: 44 + rnd() * 10,
      vy: -12 - rnd() * 18,
      vx: (rnd() - .5) * 14,
      r: rnd() < .35 ? 2 : 1,
      t: rnd() * .4
    });
  }

  SQ.cthulhuAnim = { t: 0, dur: 2.05, entries, bubbles };
  float('Ph’nglui… Chuuut !', 191, 13, '#88ffb8', 5.6);
  banner('🐙 CALL OF CTHULHU ! L’affiche aspire les enfants agités !');
  sqSyncUI();
}

export function sqUpdateCthulhu(dt){
  if (SQ.cthulhuTapCd > 0) SQ.cthulhuTapCd = Math.max(0, SQ.cthulhuTapCd - dt);
  if (SQ.cthulhuPulse > 0) SQ.cthulhuPulse = Math.max(0, SQ.cthulhuPulse - dt);
  const anim = SQ.cthulhuAnim;
  if (!anim) return;
  if (LEVEL !== 2 || G.state !== 'play'){
    if (LEVEL !== 2) SQ.cthulhuAnim = null;
    return;
  }

  anim.t += dt;
  for (const b of anim.bubbles){
    b.t += dt;
    b.x += (b.vx + Math.sin(G.clk * 6 + b.t * 4) * 5) * dt;
    b.y += b.vy * dt;
    if (b.y < 14){ b.y = 47 + rnd() * 6; b.x = 165 + rnd() * 52; }
  }

  for (const e of anim.entries){
    const lt = Math.max(0, anim.t - e.delay);
    if (lt >= .46 && lt < 1.56 && !e.taken){
      const k = e.kid;
      if (lt < .70){
        // Petit sursaut / gigotement pendant l'enroulement du tentacule
        const w = Math.sin(lt * 42) * 1.6;
        k.x = e.sx + w;
        k.y = e.sy - Math.sin((lt - .46) / .24 * Math.PI) * 3;
      } else {
        // Aspiration vers le portail marin de l'affiche « Le Petit Cthulhu »
        const u = clamp((lt - .70) / .84, 0, 1);
        const ease = u * u * (3 - 2 * u);
        k.x = lerp(e.sx, e.px, ease) + Math.sin(u * Math.PI * 3) * (1 - u) * 5;
        k.y = lerp(e.sy, e.py + 8, ease) - Math.sin(u * Math.PI) * 10;
      }
    } else if (lt >= 1.56 && !e.taken){
      e.taken = true;
      const k = e.kid;
      k.x = -99;
      k.cthulhuGrabbed = false;
      K.score += 120;
      K.calmed++;
      if (K.calmed % K_REGEN === 0 && K.calm < K_CALM){
        K.calm++;
        float('+1 cœur', 274, 110, '#ff8fa3', 5.4);
      }
      sqSpawnAsh(e.px, e.py, 14, ['#6cc26a', '#9ce892', '#66d6d0', '#ffc0d4', '#fffdf5']);
      sqSpawnNote(e.px, e.py - 4, pick(['#88ffb8', '#66e8e0', '#ffc0d4']));
      float('+120 🐙', clamp(e.px, 162, 224), 18 + rnd() * 8, '#88ffb8', 5.2);
    }
  }

  if (anim.t >= anim.dur){
    K.kids = (K.kids || []).filter(k => k.x > -24);
    SQ.cthulhuAnim = null;
  }
}
