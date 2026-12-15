import { LANE, W } from '../data/level1-config.js';
import { K_LIB } from '../data/level2-config.js';
import { M4_ZONES } from '../data/level4-config.js';
import { audio, sqSfxLaser } from './audio.js';
import { isNightMode, toggleMusicMenu } from './jukebox.js';
import { sqHas, sqSpawnAsh, sqSyncUI } from './quests.js';
import { LEVEL } from './runtime.js';
import { RM, clamp } from './utils.js';
import { float, sendToLost } from '../entities/level1-effects.js';
import { agentState } from '../entities/level1-patrons.js';
import { mEnd } from '../entities/level4-meeting.js';
import { d5KillEnemy } from '../entities/level5-actors.js';
import { D5, G, K, M, P3, P6, Q, SQ } from '../entities/state.js';
import { mSyncColoringUI } from '../render/level4/coloring-svg.js';
import { dlgIdle, renderSigb, toggleSpaces, updateHighlight } from '../render/ui/hud-l1.js';
import { mHud } from '../render/ui/hud-levels.js';

const laserNightCd = () => Math.round(SQ.laserMax * .75);

export function fireLaserPower(){
  if (G.state !== 'play' || LEVEL === 2 || LEVEL === 3 || !sqHas('laser')) return;
  if (!isNightMode()){
    float('🌙 Lancez la musique pour éveiller le Laser !', 160, 48, '#ff7ee6', 5.2);
    setTimeout(() => toggleMusicMenu(), 0);
    return;
  }
  if (SQ.laserCd > 0){
    float(`Laser prêt dans ${Math.ceil(SQ.laserCd)} s`, 160, 48, '#ff9aa8', 5);
    return;
  }
  audio();
  if (LEVEL === 1){
    if (!G.queue.length) return;
    const ag = agentState();
    const eyeY = ag.y - 20, e1 = [ag.x - 5, eyeY], e2 = [ag.x + 1, eyeY];
    const victims = G.queue.slice(0, 2);
    const targets = victims.map(p => [p.x, p.y - 16]);
    SQ.beam = { t: .62, dur: .62, from: [e1, e2], targets };
    SQ.laserCd = laserNightCd();
    G.shake = RM ? 0 : .32; G.flash = RM ? 0 : .38;
    sqSfxLaser();
    victims.forEach(p => {
      const i = G.queue.indexOf(p); if (i >= 0) G.queue.splice(i, 1);
      if (G.counterArm === p.id){ G.counterArm = null; sendToLost('arm', 208, 119, .6); }
      if (p.trail){ p.trail = false; sendToLost('roll', p.x - 6, LANE - 2, .2); }
      sqSpawnAsh(p.x, p.y, 38);
      const pts = Math.round((120 + (p.weird ? 35 : 0)) * (sqHas('cat') ? 1.15 : 1));
      G.score += pts; G.served++; G.combo++; G.bestCombo = Math.max(G.bestCombo, G.combo);
      G.notes.push(100);
      if (G.cur === p){
        G.cur = null; toggleSpaces(false);
        dlgIdle('');
        renderSigb(); updateHighlight();
      }
    });
    sqSyncUI();
    return;
  }
  if (LEVEL === 2){
    const victims = K.kids.filter(k => k.state === 'run' || k.state === 'grab').sort((a, b) => b.x - a.x).slice(0, 3);
    if (!victims.length){ float('Aucun enfant à vaporiser !', 200, 96, '#ffe4a0', 5); return; }
    const from = [[K_LIB.x - 5, K_LIB.y - 20], [K_LIB.x + 1, K_LIB.y - 20]];
    SQ.beam = { t: .58, dur: .58, from, targets: victims.map(k => [k.x, k.y - 10]) };
    SQ.laserCd = laserNightCd();
    K.shake = RM ? 0 : .28;
    sqSfxLaser();
    for (const k of victims){
      sqSpawnAsh(k.x, k.y, 28);
      const idx = K.kids.indexOf(k); if (idx >= 0) K.kids.splice(idx, 1);
      K.calmed++; K.combo++; K.bestCombo = Math.max(K.bestCombo, K.combo);
      const bonus = (k.kind === 'VAMPIRE' || k.kind === 'WEREWOLF') ? 30 : 0;
      const pts = Math.round((80 + bonus) * (sqHas('cat') ? 1.15 : 1));
      K.score += pts;
      float(`ZAP ! +${pts}`, k.x, k.y - 18, '#ff5c72', 5.5);
    }
    sqSyncUI();
    return;
  }
  if (LEVEL === 3){
    const px = P3.x * 8 + 4, py = P3.y * 8 + 2;
    const targets = [];
    for (const g of Q.ghosts) if (g.mode !== 'home'){
      targets.push([g.x * 8 + 4, g.y * 8 + 4]);
      sqSpawnAsh(g.x * 8 + 4, g.y * 8 + 10, 20);
      Object.assign(g, { x: g.home.x, y: g.home.y, dir: [0, -1], want: null, mode: 'home', release: Q.missionT + 7 });
    }
    for (const r of Q.rats) if (r.state === 'out' && !r.ally){
      targets.push([r.x * 8 + 4, r.y * 8 + 4]);
      sqSpawnAsh(r.x * 8 + 4, r.y * 8 + 10, 14);
      r.state = 'hidden'; r.t = 7;
    }
    if (!targets.length) targets.push([px + 32, py], [px - 32, py]);
    SQ.beam = { t: .56, dur: .56, from: [[px - 2, py], [px + 2, py]], targets };
    SQ.laserCd = laserNightCd();
    sqSfxLaser();
    Q.score += 180;
    float('RAYONS LASER ! +180', px, py - 12, '#ff5c72', 5.8);
    sqSyncUI();
    return;
  }
  if (LEVEL === 4){
    const uncolored = M4_ZONES.filter(z => !M.filled[z.id]).slice(0, 3);
    if (!uncolored.length){ float('Chat déjà terminé !', 160, 80, '#ffe4a0', 5); return; }
    SQ.beam = { t: .55, dur: .55, from: [[245, 134], [251, 134]], targets: [[248, 178]] };
    SQ.laserCd = laserNightCd();
    sqSfxLaser();
    for (const z of uncolored){
      M.filled[z.id] = true; M.colored++; M.streak++;
      const pts = Math.round(125 * (sqHas('cat') ? 1.15 : 1));
      M.rawScore += pts; M.score = Math.round(M.rawScore);
    }
    sqSpawnAsh(248, 178, 22);
    float(`COLORIAGE LASER ×${uncolored.length} !`, 160, 74, '#ff5c72', 5.8);
    mSyncColoringUI(); mHud();
    if (M.colored >= M4_ZONES.length) mEnd(true);
    sqSyncUI();
    return;
  }
  if (LEVEL === 5){
    const victims = D5.enemies.filter(e => !e.dead && e.y >= 4).sort((a, b) => b.y - a.y).slice(0, 6);
    if (!victims.length){ float('Aucun champignon en vue !', D5.x, 108, '#ffe4a0', 5); return; }
    SQ.beam = { t: .58, dur: .58, from: [[D5.x - 3, 122], [D5.x + 3, 122]], targets: victims.map(e => [e.x, e.y]) };
    SQ.laserCd = laserNightCd();
    D5.shake = RM ? 0 : .28;
    sqSfxLaser();
    for (const e of victims){
      sqSpawnAsh(e.x, e.y + 8, 18);
      if (e.kind === 'boss'){ e.hp -= 6; e.hitT = .3; if (e.hp <= 0){ e.dead = true; d5KillEnemy(e, true); } }
      else { e.dead = true; d5KillEnemy(e, true); }
    }
    D5.enemies = D5.enemies.filter(e => !e.dead);
    float(`RAYONS LASER ×${victims.length} !`, clamp(D5.x, 60, W - 60), 92, '#ff5c72', 5.8);
    sqSyncUI();
    return;
  }
  if (LEVEL === 6){
    SQ.beam = { t: .55, dur: .55, from: [[157, 46], [163, 46]], targets: [[160, 110]] };
    SQ.xrayT = 3.2;
    SQ.laserCd = laserNightCd();
    sqSfxLaser();
    if (P6.phase === 'pick' && P6.choices){
      const wrongs = P6.choices.filter(c => !c.ok && !c.eliminated);
      for (let i = 0; i < Math.min(2, wrongs.length); i++) wrongs[i].eliminated = true;
      const box = document.getElementById('p6CupBtns');
      if (box) box.querySelectorAll('.p6ans-btn').forEach((btn, i) => {
        if (P6.choices[i] && P6.choices[i].eliminated){ btn.classList.add('elim'); btn.disabled = true; }
      });
    }
    float('RAYONS X · 2 PIÈGES ÉLIMINÉS !', 160, 68, '#ff5c72', 5.4);
    sqSyncUI();
  }
}
