import { W5 } from '../data/level1-config.js';
import { D5_BOOKS, D5_BOOK_HP, D5_SUIT, D5_WAVES } from '../data/level5-config.js';
import { SFX } from '../engine/audio.js';
import { getAuraInfo } from '../engine/aura.js';
import { rnd } from '../engine/utils.js';
import { float } from './level1-effects.js';
import { D5, D5_IN, G } from './state.js';
import { banner } from '../render/ui/hud-l1.js';

export function d5ClearInput(){
  D5_IN.left = false; D5_IN.right = false; D5_IN.fire = false; D5_IN.ptrDown = false; D5_IN.ptrX = null;
}
export function d5Reset(){
  d5ClearInput();
  const aura = getAuraInfo().level;
  Object.assign(D5, {
    t: 0, wave: 0, waveT: 0, bannerT: 0, score: 0, rawScore: 0,
    combo: 1, bestCombo: 1, streak: 0,
    suit: D5_SUIT, invT: 0, x: W5 / 2, vx: 0, fireCd: 0, recoil: 0,
    doubleT: 0, hepa: 2 + (aura >= 2 ? 1 : 0), hepaCd: 0, hepaUsed: 0,
    bonusQueue: [], laserUsed: 0, bombUsed: 0,
    cleared: 0, shots: 0, hits: 0, capDropped: false, waveCaps: 0, waveKills: 0,
    diveCd: 1.6, shake: 0, flash: 0, win: false,
    speech: D5_WAVES[0].msg,
    hint: 'Abritez-vous derrière les 5 ouvrages (3 coups chacun) et sortez entre eux pour tirer !',
    hintCls: 'tip',
    books: D5_BOOKS.map(b => ({ ...b, alive: true, hp: D5_BOOK_HP, maxHp: D5_BOOK_HP, hurtT: 0 })),
    enemies: [], sprays: [], spores: [], caps: [], waves: [], laserFx: [], bombFx: [], parts: []
  });
  G.floats = [];
  d5SpawnWave(0);
}
export function d5SpawnWave(idx){
  D5.wave = idx;
  D5.waveT = 0;
  D5.bannerT = 1.6;
  D5.capDropped = false;
  D5.waveCaps = 0;
  D5.waveKills = 0;
  const spec = D5_WAVES[idx];
  D5.diveCd = spec.diveCd;
  D5.speech = spec.msg;
  D5.enemies = [];
  D5.spores = [];
  const aura = getAuraInfo().level, mid = W5 / 2;
  let id = 1;
  if (spec.boss){
    D5.enemies.push({
      id: id++, kind: 'boss', hp: 12, maxHp: 12,
      fx: mid, fy: 24, x: mid, y: -18,
      mode: 'enter', enterT: 0, enterDur: 1.0, sx: mid, sy: -20,
      diveT: 0, tx: mid, sporeCd: 1.2, hitT: 0, phase: 0
    });
  }
  const startY = spec.boss ? 48 : 26;
  spec.rows.forEach((row, rIdx) => {
    const n = row.length, span = Math.min(370, (n - 1) * 58);
    const x0 = mid - span / 2;
    row.forEach((kind, cIdx) => {
      const fx = n === 1 ? mid : x0 + (span * cIdx) / (n - 1);
      const fy = startY + rIdx * 22;
      const hp = kind === 'lsd' ? 4 : (kind === 'amanita' || kind === 'mexican') ? 3 : kind === 'psilocybe' ? 2 : 1;
      const side = (cIdx % 2 === 0 ? -1 : 1);
      D5.enemies.push({
        id: id++, kind, hp, maxHp: hp,
        fx, fy, x: fx + side * 64, y: -16 - rIdx * 12 - cIdx * 3,
        mode: 'enter', enterT: 0, enterDur: .75 + rIdx * .14 + cIdx * .05,
        sx: mid + side * 220, sy: -14 - rIdx * 10,
        diveT: 0, tx: fx, sporeCd: 1.4 + rnd() * 1.4, hitT: 0,
        phase: (rIdx + cIdx) * .7
      });
    });
  });
  if (idx > 0){
    SFX.pickup();
    if (aura >= 3 && D5.suit < D5_SUIT && idx === 3){ D5.suit++; float('+1 Intégrité (Aura)', D5.x, 114, '#7dff8a', 4.8); }
  }
  banner(spec.title);
}
export function d5Burst(x, y, col, n = 8){
  for (let i = 0; i < n; i++){
    const a = (Math.PI * 2 * i) / n + rnd() * .5, sp = 24 + rnd() * 52;
    D5.parts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 10, t: 0, dur: .35 + rnd() * .25, col, r: 1 + Math.floor(rnd() * 2) });
  }
}
