import { W5 } from '../data/level1-config.js';
import { D5_BONUS_KINDS, D5_BOOK_Y, D5_DROP, D5_PLAYER_Y, D5_WEAPONS } from '../data/level5-config.js';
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

export function d5ActiveWeapon(){
  const w = D5.weapon || 'single';
  return w === 'single' && sqActive('necro') ? 'double' : w;
}
export function d5PickBonus(){
  const others = D5_BONUS_KINDS.filter(k => k !== D5.weapon);
  return others.length && rnd() < .82 ? pick(others) : pick(D5_BONUS_KINDS);
}
export function d5Shoot(){
  if (LEVEL !== 5 || G.state !== 'play' || D5.fireCd > 0) return;
  const w = d5ActiveWeapon();
  const auraMul = getAuraInfo().level >= 2 ? .82 : 1;
  D5.fireCd = (D5_WEAPONS[w]?.cd || .21) * auraMul;
  const sy = D5_PLAYER_Y - 30;
  if (w === 'laser'){
    D5.recoil = .14;
    D5.shots++;
    d5FireLaser();
    return;
  }
  if (w === 'bomb'){
    D5.recoil = .12;
    D5.shots++;
    SFX.spray();
    D5.sprays.push({ x: D5.x, y: sy, vy: -190, w: 5, h: 7, kind: 'bomb' });
    d5Burst(D5.x, sy, '#ffb84d', 3);
    return;
  }
  D5.recoil = .1;
  SFX.spray();
  if (w === 'double'){
    D5.sprays.push({ x: D5.x - 8, y: sy + 4, vy: -215, w: 3, h: 7, kind: 'spray' }, { x: D5.x + 8, y: sy + 4, vy: -215, w: 3, h: 7, kind: 'spray' });
    D5.shots += 2;
  } else {
    D5.sprays.push({ x: D5.x, y: sy, vy: -215, w: 3, h: 7, kind: 'spray' });
    D5.shots++;
  }
  d5Burst(D5.x, sy, '#a9f3e2', 3);
}
export function d5FireLaser(){
  D5.laserUsed++;
  SFX.laser();
  const yBot = D5_PLAYER_Y - 30;
  const blocked = D5.books.some(b => b.alive && Math.abs(D5.x - b.x) <= 14);
  if (blocked){
    D5.laserFx.push({ x: D5.x, yTop: D5_BOOK_Y + 8, yBot, t: 0, dur: .22 });
    d5Burst(D5.x, D5_BOOK_Y + 8, '#ff78be', 4);
    return;
  }
  const { hw, bossDmg } = D5_WEAPONS.laser;
  D5.laserFx.push({ x: D5.x, yTop: 0, yBot, t: 0, dur: .34 });
  D5.shake = RM ? 0 : .14;
  let hits = 0;
  for (const e of D5.enemies){
    if (e.dead || e.y < 4) continue;
    const er = e.kind === 'boss' ? 11 : 6;
    if (Math.abs(e.x - D5.x) <= hw + er){
      hits++;
      if (e.kind === 'boss'){
        e.hp -= bossDmg; e.hitT = .22;
        d5Burst(e.x, e.y, '#ff66b2', 8);
        if (e.hp <= 0){ e.dead = true; d5KillEnemy(e, true); }
      } else {
        e.dead = true;
        d5Burst(e.x, e.y, '#ff66b2', 6);
        d5KillEnemy(e, true);
      }
    }
  }
  if (hits > 0) D5.hits++;
  D5.enemies = D5.enemies.filter(e => !e.dead);
  for (const sp of D5.spores){
    if (Math.abs(sp.x - D5.x) <= hw && sp.y <= yBot){
      sp.dead = true; d5Burst(sp.x, sp.y, '#ff85c2', 3);
    }
  }
  D5.spores = D5.spores.filter(sp => !sp.dead);
}
export function d5ExplodeBomb(cx, cy, hitEnemy){
  D5.bombUsed++;
  D5.shake = RM ? 0 : .26;
  D5.flash = .16;
  SFX.bomb();
  const { radius, bossDmg } = D5_WEAPONS.bomb;
  D5.bombFx.push({ x: cx, y: cy, t: 0, dur: .42, maxR: radius });
  for (const e of D5.enemies){
    if (e.dead) continue;
    if (e === hitEnemy || Math.hypot(e.x - cx, e.y - cy) <= radius){
      d5Burst(e.x, e.y, '#ffb84d', 9);
      if (e.kind === 'boss'){
        e.hp -= bossDmg; e.hitT = .28;
        if (e.hp <= 0){ e.dead = true; d5KillEnemy(e, true); }
      } else {
        e.dead = true;
        d5KillEnemy(e, true);
      }
    }
  }
  for (const sp of D5.spores){
    if (Math.hypot(sp.x - cx, sp.y - cy) <= radius){
      sp.dead = true; d5Burst(sp.x, sp.y, '#ffd36a', 3);
    }
  }
  D5.spores = D5.spores.filter(sp => !sp.dead);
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
    float(`${book.code} · ${book.hp}/${book.maxHp}`, clamp(book.x, 36, W5 - 36), D5_BOOK_Y - 6, '#ffe078', 4.6);
    return;
  }
  book.alive = false;
  D5.shake = RM ? 0 : .22;
  SFX.err();
  d5Burst(book.x, D5_BOOK_Y + 2, '#90e060', 14);
  float(book.name + ' détruit !', clamp(book.x, 48, W5 - 48), D5_BOOK_Y - 8, P.red, 4.8);
  D5.hint = book.name + ' a cédé sous les spores ! Vous pouvez continuer, protégez votre combinaison !';
  D5.hintCls = 'err';
}
export function d5KillEnemy(e, viaSpecial){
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
  float('+' + pts, e.x, e.y - 4, viaSpecial ? '#ffb8df' : '#ffd36a', 4.8);
  D5.waveKills++;
  if (D5.waveCaps < D5_DROP.maxPerWave && (D5.waveKills === D5_DROP.guaranteedKill || rnd() < D5_DROP.chance)){
    D5.waveCaps++;
    D5.capDropped = true;
    D5.caps.push({ x: clamp(e.x, 26, W5 - 26), y: e.y, vy: 46, kind: d5PickBonus() });
  }
}
export function d5UpdatePtr(e){
  const r = cv.getBoundingClientRect();
  if (!r.width) return;
  D5_IN.ptrX = clamp(((e.clientX - r.left) / r.width) * W5, 22, W5 - 22);
}
