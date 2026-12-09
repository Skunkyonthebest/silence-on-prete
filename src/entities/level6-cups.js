import { P6_BASE_GRADE, P6_BASE_Y, P6_BOOBIES, P6_LIVES, P6_ROUNDS } from '../data/level6-config.js';
import { P } from '../data/palette.js';
import { SFX, audio } from '../engine/audio.js';
import { getAuraInfo } from '../engine/aura.js';
import { LEVEL } from '../engine/runtime.js';
import { RM, clamp, pick, rnd } from '../engine/utils.js';
import { mult } from './level1-desk.js';
import { float } from './level1-effects.js';
import { p6AdvanceAfterReveal } from './level6-loop.js';
import { G, P6 } from './state.js';
import { banner } from '../render/ui/hud-l1.js';
import { p6Hud, p6SyncUI } from '../render/ui/hud-levels.js';

export function p6SlotX(slot, count){
  const spans = { 2: 92, 3: 72, 4: 60, 5: 52, 6: 46 };
  const step = spans[count] || 46;
  return 160 + (slot - (count - 1) / 2) * step;
}
export function p6Reset(){
  for (const _k in P6) delete P6[_k]; Object.assign(P6, {
    round: 0,
    grade: P6_BASE_GRADE,
    promoted: 0,
    lives: P6_LIVES,
    score: 0,
    streak: 0,
    bestStreak: 0,
    mistakes: 0,
    attempts: 0,
    phase: 'show',         // show | lower | shuffle | pick | reveal
    phaseT: 0,
    cups: [],
    swapsLeft: 0,
    activeSwaps: [],       // [{ a, b, ax0, ax1, bx0, bx1, arc, t, dur }]
    lastPairKey: '',
    hoverSlot: -1,
    pickedCup: null,
    lastResult: null,      // 'win' | 'miss' | null
    speech: P6_ROUNDS[0].intro,
    hint: 'Repérez bien le Sceau d’Or avant que le gobelet ne se referme !',
    hintCls: 'tip',
    confetti: [],
    shake: 0,
    flash: 0,
    catPurr: 0,
    catPets: 0,
    heroMood: 'ok',
    presMood: 'ok',
    win: false
  });
  G.floats = [];
  p6StartRound(0, false);
  p6Hud();
}
export function p6StartRound(idx, announce = true){
  const spec = P6_ROUNDS[idx];
  P6.round = idx;
  P6.phase = 'show';
  P6.phaseT = 1.45;
  P6.activeSwaps = [];
  P6.lastPairKey = '';
  P6.hoverSlot = -1;
  P6.pickedCup = null;
  P6.lastResult = null;
  P6.heroMood = 'ok';
  P6.presMood = 'ok';
  const sealSlot = Math.floor(rnd() * spec.cups);
  P6.cups = [];
  for (let i = 0; i < spec.cups; i++){
    P6.cups.push({
      id: i,
      slot: i,
      x: p6SlotX(i, spec.cups),
      y: P6_BASE_Y,
      lift: i === sealSlot ? 18 : 0,
      targetLift: i === sealSlot ? 18 : 0,
      hasSeal: i === sealSlot,
      booby: P6_BOOBIES[(idx + i) % P6_BOOBIES.length]
    });
  }
  P6.swapsLeft = spec.swaps;
  P6.speech = spec.intro;
  P6.hint = `Repérez le Sceau d’Or sous le gobelet n° ${sealSlot + 1} (${spec.cups} gobelets · ${spec.tag}).`;
  P6.hintCls = 'tip';
  if (announce){
    banner(`Manche ${idx + 1} / ${P6_ROUNDS.length} · ${spec.cups} gobelets (${spec.tag})`);
    SFX.cupLift();
  }
  p6SyncUI();
}
export function p6QueueNextSwap(){
  const spec = P6_ROUNDS[P6.round];
  const n = spec.cups;
  const auraSlow = getAuraInfo().level >= 3 ? 1.1 : 1;
  const dur = Math.max(.18, spec.dur * auraSlow * (.94 + rnd() * .12));
  const used = new Set();
  const pickPair = () => {
    const avail = [];
    for (let s = 0; s < n; s++) if (!used.has(s)) avail.push(s);
    if (avail.length < 2) return null;
    for (let tries = 0; tries < 14; tries++){
      const s1 = avail[Math.floor(rnd() * avail.length)];
      let s2 = avail[Math.floor(rnd() * avail.length)];
      if (s1 === s2) continue;
      // pour 5-6 gobelets, éviter trop de sauts d'un bout à l'autre pour garder un suivi lisible
      if (n >= 5 && Math.abs(s1 - s2) > 3 && tries < 8) continue;
      const key = s1 < s2 ? `${s1}-${s2}` : `${s2}-${s1}`;
      if (n > 2 && key === P6.lastPairKey && tries < 10) continue;
      used.add(s1); used.add(s2);
      P6.lastPairKey = key;
      const a = P6.cups.find(c => c.slot === s1);
      const b = P6.cups.find(c => c.slot === s2);
      if (!a || !b) return null;
      const dist = Math.abs(p6SlotX(s2, n) - p6SlotX(s1, n));
      return {
        a, b,
        s1, s2,
        ax0: p6SlotX(s1, n), ax1: p6SlotX(s2, n),
        bx0: p6SlotX(s2, n), bx1: p6SlotX(s1, n),
        arc: clamp(10 + dist * .11, 12, 22) * (rnd() < .5 ? 1 : -1),
        t: 0, dur
      };
    }
    return null;
  };
  P6.activeSwaps = [];
  const first = pickPair();
  if (first) P6.activeSwaps.push(first);
  // Échange simultané occasionnel à partir de 4 gobelets
  if (n >= 4 && P6.swapsLeft > 1 && rnd() < spec.dblChance){
    const second = pickPair();
    if (second) P6.activeSwaps.push(second);
  }
  SFX.cupSlide();
}
export function p6PickSlot(slot){
  if (LEVEL !== 6 || G.state !== 'play') return;
  if (P6.phase === 'reveal' && P6.phaseT < 1.25){
    p6AdvanceAfterReveal();
    return;
  }
  if (P6.phase !== 'pick') return;
  const cup = P6.cups.find(c => c.slot === slot);
  if (!cup) return;
  audio();
  P6.attempts++;
  P6.pickedCup = cup;
  P6.phase = 'reveal';
  cup.targetLift = 21;
  SFX.cupLift();
  const spec = P6_ROUNDS[P6.round];
  if (cup.hasSeal){
    P6.lastResult = 'win';
    P6.phaseT = 1.9;
    P6.promoted = Math.max(P6.promoted, P6.round + 1);
    P6.grade = spec;
    P6.streak++;
    P6.bestStreak = Math.max(P6.bestStreak, P6.streak);
    const aura = getAuraInfo().level;
    const mult = 1 + Math.min(1.5, (P6.streak - 1) * .25);
    const pts = Math.round((200 + P6.round * 140) * mult * [1, 1.15, 1.3, 1.45][aura]);
    P6.score += pts;
    P6.heroMood = 'happy';
    P6.presMood = 'happy';
    P6.speech = spec.winLine;
    P6.hint = P6.round < P6_ROUNDS.length - 1
      ? `Grade obtenu (+${pts} pts) ! Préparez-vous pour ${P6_ROUNDS[P6.round + 1].cups} gobelets (ou Espace).`
      : `Promotion suprême décrochée (+${pts} pts) !`;
    P6.hintCls = 'tip';
    SFX.promo();
    float(`+${pts}`, cup.x, cup.y - 30, '#ffd36a', 6);
    float('PROMUE !', 160, 74, '#a8f09c', 6.5);
    for (let i = 0; i < 22; i++){
      const ang = rnd() * Math.PI * 2, spd = 24 + rnd() * 54;
      P6.confetti.push({
        x: cup.x, y: cup.y - 6,
        vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 36,
        c: pick(['#ffd36a', '#e0b04a', '#a8f09c', '#ff9a8a', '#fffaf0']),
        t: .9 + rnd() * .6
      });
    }
  } else {
    P6.lastResult = 'miss';
    P6.phaseT = 2.2;
    P6.lives = Math.max(0, P6.lives - 1);
    P6.mistakes++;
    P6.streak = 0;
    P6.shake = RM ? 0 : .26;
    P6.flash = .28;
    P6.heroMood = 'angry';
    P6.presMood = 'smug';
    const sealCup = P6.cups.find(c => c.hasSeal);
    if (sealCup) sealCup.targetLift = 19;
    SFX.err();
    float('RATÉ !', cup.x, cup.y - 30, P.red, 5.8);
    if (sealCup) float('ICI !', sealCup.x, sealCup.y - 30, '#ffd36a', 5.2);
    P6.speech = cup.booby.msg;
    P6.hint = P6.lives > 0
      ? `Il vous reste ${P6.lives} recours : même manche (${spec.cups} gobelets) dans un instant…`
      : 'Plus aucun recours gracieux ! La Commission lève la séance…';
    P6.hintCls = 'err';
  }
  p6SyncUI();
  p6Hud();
}
