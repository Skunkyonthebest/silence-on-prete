import { W } from '../data/level1-config.js';
import { D5_BOOK_Y, D5_PLAYER_Y, D5_WAVES } from '../data/level5-config.js';
import { P } from '../data/palette.js';
import { SFX } from '../engine/audio.js';
import { getAuraInfo } from '../engine/aura.js';
import { sqActive } from '../engine/quests.js';
import { LEVEL } from '../engine/runtime.js';
import { RM, clamp, pick, rnd } from '../engine/utils.js';
import { float } from './level1-effects.js';
import { d5End } from './level5-loop.js';
import { d5Burst } from './level5-waves.js';
import { D5, D5_IN, G } from './state.js';
import { cv } from '../render/canvas.js';

export function d5Shoot(){
  if (LEVEL !== 5 || G.state !== 'play' || D5.fireCd > 0) return;
  const aura = getAuraInfo().level;
  const aliveTargets = D5.enemies.filter(e => !e.dead && e.y >= 6);
  if (D5.bonusQueue.length && aliveTargets.length){
    const bonus = D5.bonusQueue.shift();
    D5.fireCd = .26;
    D5.recoil = .14;
    D5.shots++;
    if (bonus === 'laser') d5FireLaser(aliveTargets);
    else d5FireBomb(aliveTargets);
    return;
  }
  const dbl = D5.doubleT > 0 || sqActive('necro');
  D5.fireCd = (dbl ? .17 : .21) * (aura >= 2 ? .82 : 1);
  D5.recoil = .1;
  SFX.spray();
  const sy = D5_PLAYER_Y - 30;
  if (dbl){
    D5.sprays.push({ x: D5.x - 8, y: sy + 4, vy: -215, w: 3, h: 7 }, { x: D5.x + 8, y: sy + 4, vy: -215, w: 3, h: 7 });
    D5.shots += 2;
  } else {
    D5.sprays.push({ x: D5.x, y: sy, vy: -215, w: 3, h: 7 });
    D5.shots++;
  }
  d5Burst(D5.x, sy, '#a9f3e2', 3);
}
export function d5Hepa(){
  if (LEVEL !== 5 || G.state !== 'play') return;
  if (D5.hepa <= 0 || D5.hepaCd > 0) return;
  D5.hepa--;
  D5.hepaCd = 1.6;
  D5.hepaUsed++;
  D5.waves.push({ x: D5.x, y: D5_PLAYER_Y - 28, vy: -185, hw: 56 + getAuraInfo().level * 10 });
  D5.shake = RM ? 0 : .18;
  SFX.hepa();
  float('Souffleur HEPA !', D5.x, D5_PLAYER_Y - 32, '#9fd3e6', 5);
}
export function d5FireLaser(alive){
  D5.laserUsed++;
  D5.hits++;
  // Vise la ligne du champignon devant le spray, sinon la ligne la plus basse
  const aimed = alive.filter(e => Math.abs(e.x - D5.x) <= 22).sort((a, b) => b.y - a.y)[0];
  const target = aimed || alive.reduce((best, e) => (!best || e.y > best.y ? e : best), null);
  const rowY = clamp(target.y, 16, D5_BOOK_Y - 10);
  D5.laserFx.push({ x: D5.x, y: rowY, t: 0, dur: .46 });
  D5.shake = RM ? 0 : .22;
  SFX.laser();
  let hits = 0;
  for (const e of alive){
    if (Math.abs(e.y - rowY) <= 11){
      hits++;
      if (e.kind === 'boss'){
        e.hp -= 4; e.hitT = .25;
        d5Burst(e.x, e.y, '#ff66b2', 10);
        if (e.hp <= 0){ e.dead = true; d5KillEnemy(e, true); }
      } else {
        e.dead = true;
        d5KillEnemy(e, true);
      }
    }
  }
  D5.enemies = D5.enemies.filter(e => !e.dead);
  for (const sp of D5.spores){
    if (Math.abs(sp.y - rowY) <= 12 || Math.abs(sp.x - D5.x) <= 7){
      sp.dead = true; d5Burst(sp.x, sp.y, '#ff85c2', 3);
    }
  }
  D5.spores = D5.spores.filter(sp => !sp.dead);
  float(`TIR LASER (${hits}) !`, D5.x, Math.max(24, rowY - 10), '#ff78be', 5.2);
  D5.hint = `Tir Laser déclenché : toute la ligne éliminée (${hits} champignon${hits > 1 ? 's' : ''}) !`;
  D5.hintCls = 'tip';
}
export function d5FireBomb(alive){
  D5.bombUsed++;
  D5.hits++;
  D5.shake = RM ? 0 : .34;
  D5.flash = .25;
  SFX.bomb();
  // Priorise les champignons en piqué puis les plus proches du bas, jusqu'à 5 cibles
  const targets = [...alive]
    .sort((a, b) => (b.mode === 'dive' ? 1 : 0) - (a.mode === 'dive' ? 1 : 0) || b.y - a.y)
    .slice(0, 5);
  const cx = targets.reduce((s, e) => s + e.x, 0) / targets.length;
  const cy = targets.reduce((s, e) => s + e.y, 0) / targets.length;
  D5.bombFx.push({ x: cx, y: cy, t: 0, dur: .5, maxR: 86 });
  let hits = 0;
  for (const e of targets){
    hits++;
    d5Burst(e.x, e.y, '#ffb84d', 10);
    if (e.kind === 'boss'){
      e.hp -= 5; e.hitT = .28;
      if (e.hp <= 0){ e.dead = true; d5KillEnemy(e, true); }
    } else {
      e.dead = true;
      d5KillEnemy(e, true);
    }
  }
  D5.enemies = D5.enemies.filter(e => !e.dead);
  for (const sp of D5.spores){
    if (Math.hypot(sp.x - cx, sp.y - cy) <= 90){ sp.dead = true; d5Burst(sp.x, sp.y, '#ffd36a', 3); }
  }
  D5.spores = D5.spores.filter(sp => !sp.dead);
  float(`BOMBE ×${hits} !`, clamp(cx, 54, W - 54), Math.max(24, cy - 10), '#ffb84d', 5.4);
  D5.hint = `Bombe antifongique : ${hits} adversaire${hits > 1 ? 's' : ''} éliminé${hits > 1 ? 's' : ''} d’un coup !`;
  D5.hintCls = 'tip';
}
export function d5HurtSuit(reason){
  if (D5.invT > 0) return;
  D5.suit = Math.max(0, D5.suit - 1);
  D5.invT = 1.4;
  D5.combo = 1;
  D5.streak = 0;
  D5.shake = RM ? 0 : .3;
  SFX.err();
  d5Burst(D5.x, D5_PLAYER_Y - 12, '#ff8e72', 12);
  float(reason, D5.x, D5_PLAYER_Y - 30, P.red, 5.2);
  D5.hint = 'Votre combinaison a été touchée ! Abritez-vous derrière les ouvrages.';
  D5.hintCls = 'err';
  if (D5.suit <= 0) d5End(false, 'Votre combinaison de cosmonaute est saturée de spores !');
}
export function d5HurtBook(book){
  if (!book || !book.alive) return;
  book.hp = Math.max(0, (book.hp ?? 1) - 1);
  book.hurtT = .55;
  if (book.hp > 0){
    SFX.tap();
    d5Burst(book.x, D5_BOOK_Y + 2, '#d6c896', 7);
    float(`${book.code} · ${book.hp}/${book.maxHp}`, clamp(book.x, 36, W - 36), D5_BOOK_Y - 6, '#ffe078', 4.6);
    return;
  }
  book.alive = false;
  D5.shake = RM ? 0 : .22;
  SFX.err();
  d5Burst(book.x, D5_BOOK_Y + 2, '#90e060', 14);
  float(book.name + ' détruit !', clamp(book.x, 48, W - 48), D5_BOOK_Y - 8, P.red, 4.8);
  D5.hint = book.name + ' a cédé sous les spores ! Vous pouvez continuer, protégez votre combinaison !';
  D5.hintCls = 'err';
}
export function d5KillEnemy(e, viaHepa){
  D5.cleared++;
  D5.streak++;
  if (D5.streak % 3 === 0){
    D5.combo = Math.min(3.0, Math.round((D5.combo + .2) * 10) / 10);
    D5.bestCombo = Math.max(D5.bestCombo, D5.combo);
  }
  const ptsMap = { boss: 600, lsd: 180, mexican: 140, amanita: 120, psilocybe: 80, merule: 50 };
  const colMap = { boss: '#9eff6a', lsd: '#ff66e8', mexican: '#ffd34d', amanita: '#ff7060', psilocybe: '#c88aff', merule: '#e6a24c' };
  const basePts = ptsMap[e.kind] || 50;
  const pts = Math.round(basePts * D5.combo);
  D5.rawScore += pts;
  D5.score = Math.round(D5.rawScore);
  SFX.sporePop();
  d5Burst(e.x, e.y, colMap[e.kind] || '#8cff6a', e.kind === 'boss' ? 18 : 9);
  float('+' + pts, e.x, e.y - 4, viaHepa ? '#9fd3e6' : '#ffd36a', 4.8);
  // Capsules bonus généreuses (jusqu'à 4 par vague : Tir Laser, Bombe, Double-Jet, HEPA)
  D5.waveKills++;
  const spec = D5_WAVES[D5.wave];
  const bonusKinds = ['laser', 'bomb', 'laser', 'bomb', 'double', 'hepa'];
  const isSpecial = e.kind === 'amanita' || e.kind === 'psilocybe' || e.kind === 'lsd' || e.kind === 'mexican';
  if (D5.waveCaps < 4 && (D5.waveKills === 2 || (spec.dropDouble && D5.waveCaps === 0 && isSpecial) || (!viaHepa && rnd() < .3))){
    D5.waveCaps++;
    D5.capDropped = true;
    const kind = D5.waveKills === 2 ? (D5.wave % 2 === 0 ? 'laser' : 'bomb') : (spec.dropDouble && D5.waveCaps === 1) ? 'double' : pick(bonusKinds);
    D5.caps.push({ x: clamp(e.x, 26, W - 26), y: e.y, vy: 46, kind });
  }
}
export function d5UpdatePtr(e){
  const r = cv.getBoundingClientRect();
  if (!r.width) return;
  D5_IN.ptrX = clamp(((e.clientX - r.left) / r.width) * W, 20, W - 20);
}
