// Super-pouvoir Niveau 2 : 😱 Shuut ! (bouche géante façon Venom soufflant les enfants agités hors de l'écran)
import { K_CALM, K_LIB, K_REGEN } from '../data/level2-config.js';
import { audio, noise, sqSfxPower, tone } from './audio.js';
import { isNightMode } from './jukebox.js';
import { sqHas, sqProgress, sqSpawnAsh, sqSyncUI } from './quests.js';
import { LEVEL } from './runtime.js';
import { RM, clamp, rnd } from './utils.js';
import { float } from '../entities/level1-effects.js';
import { G, K, SQ } from '../entities/state.js';
import { banner } from '../render/ui/hud-l1.js';

const venomNightCd = () => Math.round(SQ.venomMax * .75);

export function sqSfxVenom(){
  audio();
  // 1. Rugissement grave de symbiote (la bouche s'ouvre)
  tone(62, .95, 'sawtooth', .11, -22, 0);
  tone(93, .8, 'square', .05, -30, .03);
  // 2. Énorme « SHHHHUUUUT !! » sifflant (chuintement géant)
  noise(1.45, 'highpass', 2600, .24, .06, 0, true);
  noise(1.25, 'bandpass', 3800, .15, .12, 2200, true);
  // 3. Bourrasque qui emporte les enfants
  noise(1.15, 'lowpass', 420, .32, .45, 1700, false);
  // 4. « Wiiiz ! » des enfants qui s'envolent hors de l'écran
  tone(600, .6, 'sine', .045, 900, .75);
  tone(760, .55, 'triangle', .03, 1100, .9);
}

export function fireVenomPower(fromUnlock){
  if (G.state !== 'play' || LEVEL !== 2 || (!sqHas('venom') && !fromUnlock)) return;
  if (!isNightMode()){
    float('Mode Nuit requis ! Lancez la musique 🎧', 160, 46, '#ff8ca0', 5.2);
    banner('🌙 Pouvoir en veille : lancez la musique 🎧 (Dark Library) pour réveiller Shuut !');
    return;
  }
  if (!fromUnlock && SQ.venomCd > 0){
    float(`Shuut ! prêt dans ${Math.ceil(SQ.venomCd)} s`, K_LIB.x - 18, 92, '#ff8ca0', 5);
    return;
  }
  if (SQ.venomAnim) return;

  const targets = (K.kids || []).filter(k =>
    (k.state === 'run' || k.state === 'sulk' || k.state === 'grab') && !k.zombified && !k.cthulhuGrabbed && !k.venomBlown
  );
  if (!targets.length){
    float('Aucun enfant agité à souffler…', K_LIB.x - 24, 92, '#ff9aa8', 5);
    return;
  }

  SQ.venomCd = venomNightCd();
  K.shake = RM ? 0 : .55;
  sqSfxVenom();

  const entries = targets.map(k => {
    k.venomBlown = true;
    k.book = null;
    k.spinA = 0;
    return {
      kid: k,
      vx: -(210 + rnd() * 115),
      vy: -(92 + rnd() * 68),
      spin: (rnd() < .5 ? -1 : 1) * (10 + rnd() * 6),
      scored: false
    };
  });

  const pages = [];
  for (let i = 0; i < 14; i++){
    pages.push({
      x: K_LIB.x - 12 - rnd() * 24,
      y: K_LIB.y - 16 + (rnd() - .5) * 26,
      vx: -(160 + rnd() * 140),
      vy: (rnd() - .5) * 90,
      ph: rnd() * 6.28
    });
  }

  SQ.venomAnim = { t: 0, dur: 1.65, entries, pages };
  sqSyncUI();
}

export function sqUpdateVenom(dt){
  if (SQ.venomTapCd > 0) SQ.venomTapCd = Math.max(0, SQ.venomTapCd - dt);
  const anim = SQ.venomAnim;
  if (!anim) return;
  if (LEVEL !== 2 || G.state !== 'play'){
    if (LEVEL !== 2) SQ.venomAnim = null;
    return;
  }

  anim.t += dt;
  for (const p of anim.pages){
    if (anim.t > .2){
      p.x += p.vx * dt;
      p.y += (p.vy + Math.sin(G.clk * 14 + p.ph) * 26) * dt;
    }
  }

  if (anim.t >= .26){
    for (const e of anim.entries){
      const k = e.kid;
      if (e.scored) continue;
      k.x += e.vx * dt;
      k.y += e.vy * dt;
      e.vy += 155 * dt;
      k.spinA = (k.spinA || 0) + e.spin * dt;
      if (k.x < -18 || k.y < -22 || anim.t >= anim.dur - .15){
        e.scored = true;
        k.x = -99;
        k.venomBlown = false;
        K.score += 120;
        K.calmed++;
        if (K.calmed % K_REGEN === 0 && K.calm < K_CALM) K.calm++;
        sqSpawnAsh(14, clamp(k.y, 30, 145), 10, ['#181020', '#ff3458', '#ffffff', '#b82040']);
      }
    }
  }

  if (anim.t >= anim.dur){
    K.kids = (K.kids || []).filter(k => k.x > -24);
    SQ.venomAnim = null;
  }
}

export function sqTryClickVenom(x, y){
  const onUsher = x >= 38 && x <= 82 && y >= 58 && y <= 108;
  const onPump = x >= 216 && x <= 236 && y >= 66 && y <= 84;
  const onLib = sqHas('venom') && isNightMode() && SQ.venomCd <= 0 && !SQ.venomAnim
    && x >= K_LIB.x - 14 && x <= K_LIB.x + 14 && y >= K_LIB.y - 32 && y <= K_LIB.y + 4;
  if (!onUsher && !onPump && !onLib) return false;
  if (onLib){ fireVenomPower(false); return true; }

  const cx = onPump ? 226 : 60, cy = onPump ? 74 : 80;
  sqSpawnAsh(cx, cy + 4, 12, ['#140e1c', '#e82a4c', '#ffffff', '#ff9448']);
  if (!sqHas('venom')){
    if (SQ.venomTapCd <= 0){
      SQ.venomTapCd = .35;
      sqSfxPower();
      K.score += 20;
      sqProgress('venom', cx, Math.max(18, cy - 8), onPump ? 'Citrouille !' : 'Maison Usher !');
    }
    return true;
  }
  if (isNightMode() && SQ.venomCd <= 0 && !SQ.venomAnim){
    fireVenomPower(false);
    return true;
  }
  if (SQ.venomCd > 0 && SQ.venomTapCd <= 0){
    SQ.venomTapCd = 4;
    SQ.venomCd = Math.max(0, SQ.venomCd - 5);
    sqSfxPower();
    float('Shuut ! −5 s · 😱', cx, Math.max(18, cy - 8), '#ff8ca0', 5);
  } else if (!isNightMode()){
    float('Mode Nuit requis 🎧', cx, Math.max(18, cy - 8), '#ff9aa8', 5);
  }
  return true;
}
