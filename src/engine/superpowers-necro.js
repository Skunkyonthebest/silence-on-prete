import { LANE, W } from '../data/level1-config.js';
import { M4_ZONES } from '../data/level4-config.js';
import { audio, sqSfxDust, sqSfxNecro } from './audio.js';
import { isNightMode, toggleMusicMenu } from './jukebox.js';
import { sqHas, sqSpawnAsh, sqSpawnDustFall, sqSyncUI } from './quests.js';
import { LEVEL } from './runtime.js';
import { RM, clamp } from './utils.js';
import { float, sendToLost } from '../entities/level1-effects.js';
import { mEnd } from '../entities/level4-meeting.js';
import { d5KillEnemy } from '../entities/level5-actors.js';
import { D5, G, K, M, Q, SQ } from '../entities/state.js';
import { weirdLook } from '../render/level1/weird-patrons.js';
import { mSyncColoringUI } from '../render/level4/coloring-svg.js';
import { banner, dlgBye, renderSigb, toggleSpaces, updateHighlight } from '../render/ui/hud-l1.js';
import { mHud } from '../render/ui/hud-levels.js';

const necroNightCd = () => Math.round(SQ.necroMax * .75);

export function sqUpdateCurses(dt){
  if (SQ.necroFlash > 0) SQ.necroFlash = Math.max(0, SQ.necroFlash - dt);
  if (SQ.necroClickCd > 0) SQ.necroClickCd = Math.max(0, SQ.necroClickCd - dt);
  for (const d of SQ.dustPiles) d.t += dt;
  SQ.dustPiles = SQ.dustPiles.filter(d => d.t < d.dur);
  if (!SQ.zCurses.length || G.state !== 'play') return;
  const keep = [];
  for (const c of SQ.zCurses){
    c.t -= dt;
    if (c.t > 0){ keep.push(c); continue; }
    // Fin de la paralysie : les zombies tombent en poussière !
    sqSfxDust();
    if (c.lvl === 1 && LEVEL === 1){
      let count = 0;
      for (const p of c.targets){
        const qi = G.queue.indexOf(p);
        const li = G.leaving.indexOf(p);
        if (qi < 0 && li < 0) continue;
        if (qi >= 0) G.queue.splice(qi, 1);
        if (li >= 0) G.leaving.splice(li, 1);
        if (G.counterArm === p.id){ G.counterArm = null; sendToLost('arm', 208, 119, .6); }
        if (p.trail){ p.trail = false; sendToLost('roll', p.x - 6, LANE - 2, .2); }
        sqSpawnDustFall(p.x, p.y, 40);
        if (qi >= 0){
          count++;
          const pts = Math.round((100 + (p.wasNight ? 35 : 0)) * (sqHas('cat') ? 1.15 : 1));
          G.score += pts; G.served++; G.combo++; G.bestCombo = Math.max(G.bestCombo, G.combo);
          G.notes.push(100);
          float(`EN POUSSIÈRE ! +${pts}`, clamp(p.x, 46, W - 46), p.y - 30 - (count % 2) * 9, '#9cf07c', 5.4);
          if (G.cur === p){
            G.cur = null; toggleSpaces(false);
            dlgBye(p, '… *tombe en poussière de zombie* …');
            renderSigb(); updateHighlight();
          }
        }
      }
      if (count > 0) G.shake = RM ? 0 : .22;
    } else if (c.lvl === 2 && LEVEL === 2){
      let count = 0;
      for (const k of c.targets){
        const idx = K.kids.indexOf(k);
        if (idx < 0) continue;
        K.kids.splice(idx, 1);
        sqSpawnDustFall(k.x, k.y, 28);
        count++;
        const bonus = (k.kind === 'VAMPIRE' || k.kind === 'WEREWOLF') ? 25 : 0;
        const pts = Math.round((70 + bonus) * (sqHas('cat') ? 1.15 : 1));
        K.calmed++; K.combo++; K.bestCombo = Math.max(K.bestCombo, K.combo);
        K.score += pts;
        float(`EN POUSSIÈRE ! +${pts}`, clamp(k.x, 46, W - 46), k.y - 20, '#9cf07c', 5.2);
      }
      if (count > 0) K.shake = RM ? 0 : .2;
    } else if (c.lvl === 5 && LEVEL === 5){
      let count = 0;
      for (const e of c.targets){
        if (e.dead) continue;
        sqSpawnDustFall(e.x, e.y + 8, 20);
        count++;
        if (e.kind === 'boss'){ e.hp -= 6; e.hitT = .3; if (e.hp <= 0){ e.dead = true; d5KillEnemy(e, true); } }
        else { e.dead = true; d5KillEnemy(e, true); }
      }
      D5.enemies = D5.enemies.filter(e => !e.dead);
      if (count > 0){ D5.shake = RM ? 0 : .22; float(`POUSSIÈRE ×${count} !`, 160, 76, '#9cf07c', 5.6); }
    }
  }
  SQ.zCurses = keep;
}
export function fireNecroPower(fromUnlock){
  if (G.state !== 'play' || LEVEL === 2 || (!sqHas('necro') && !fromUnlock)) return;
  if (!isNightMode()){
    if (!fromUnlock){
      float('🌙 Lancez la musique pour le Necronomicon !', 160, 48, '#b8ff9a', 5.2);
      setTimeout(() => toggleMusicMenu(), 0);
    }
    return;
  }
  if (!fromUnlock && SQ.necroCd > 0){
    float(`Necronomicon prêt dans ${Math.ceil(SQ.necroCd)} s`, 160, 48, '#9cf07c', 5);
    return;
  }
  audio();
  if (LEVEL === 1){
    const targets = [...G.queue, ...G.leaving].filter(p => !p.zombified);
    if (!targets.length){
      if (!fromUnlock) float('Aucun usager à zombifier !', 190, 92, '#b8f4a0', 5.2);
      return;
    }
    SQ.necroCd = necroNightCd();
    SQ.necroFlash = .85;
    G.shake = RM ? 0 : .26;
    sqSfxNecro();
    for (const p of targets){
      p.wasNight = !!p.weird;
      p.zombified = true;
      p.moving = false;
      p.weird = 'ZOMBIE';
      p.look = Object.assign({}, weirdLook('ZOMBIE'), { hair: p.look && p.look.hair || '#3a3028' });
      sqSpawnAsh(p.x, p.y, 14, ['#7ef078', '#429e50', '#c8ffb0']);
      float('GRRR… ZOMBIE !', clamp(p.x, 46, W - 46), p.y - 34, '#9cf07c', 5.2);
    }
    SQ.zCurses.push({ lvl: 1, t: 1.15, targets });
    if (!fromUnlock) banner('Malédiction du Necronomicon : Zombification !');
    sqSyncUI();
    return;
  }
  if (LEVEL === 2){
    const targets = K.kids.filter(k => (k.state === 'run' || k.state === 'grab') && !k.zombified);
    if (!targets.length){
      if (!fromUnlock) float('Aucun enfant à zombifier !', 180, 92, '#b8f4a0', 5);
      return;
    }
    SQ.necroCd = necroNightCd();
    SQ.necroFlash = .85;
    K.shake = RM ? 0 : .22;
    sqSfxNecro();
    for (const k of targets){
      k.zombified = true;
      k.look = Object.assign({}, k.look, { skin: '#8eb07c', skinS: '#6a8a5a', shirt: '#5d6b52', shirtS: '#424e3a' });
      sqSpawnAsh(k.x, k.y, 12, ['#7ef078', '#429e50', '#c8ffb0']);
      float('ZOMBIE !', clamp(k.x, 42, W - 42), k.y - 22, '#9cf07c', 5);
    }
    SQ.zCurses.push({ lvl: 2, t: 1.05, targets });
    sqSyncUI();
    return;
  }
  if (LEVEL === 3){
    SQ.necroCd = necroNightCd(); SQ.necroFlash = .8; sqSfxNecro();
    let n = 0;
    for (const g of Q.ghosts) if (g.mode !== 'home'){
      sqSpawnDustFall(g.x * 8 + 4, g.y * 8 + 8, 22);
      Object.assign(g, { x: g.home.x, y: g.home.y, dir: [0, -1], want: null, mode: 'home', release: Q.missionT + 9 });
      n++;
    }
    Q.score += 180;
    float(n ? `FANTÔMES EN POUSSIÈRE ×${n} !` : 'MALÉDICTION OCCULTE !', 160, 44, '#9cf07c', 5.4);
    sqSyncUI();
    return;
  }
  if (LEVEL === 4){
    const uncolored = M4_ZONES.filter(z => !M.filled[z.id]).slice(0, 2);
    if (!uncolored.length){ if (!fromUnlock) float('Chat déjà terminé !', 160, 80, '#b8f4a0', 5); return; }
    SQ.necroCd = necroNightCd(); SQ.necroFlash = .7; sqSfxNecro();
    for (const z of uncolored){
      M.filled[z.id] = true; M.colored++; M.streak++;
      M.rawScore += 125; M.score = Math.round(M.rawScore);
    }
    sqSpawnDustFall(248, 178, 18);
    float(`NECRONOMICON ×${uncolored.length} !`, 160, 74, '#9cf07c', 5.6);
    mSyncColoringUI(); mHud();
    if (M.colored >= M4_ZONES.length) mEnd(true);
    sqSyncUI();
    return;
  }
  if (LEVEL === 5){
    const targets = D5.enemies.filter(e => !e.dead && e.y >= 4).sort((a, b) => b.y - a.y).slice(0, 8);
    if (!targets.length){ if (!fromUnlock) float('Aucun champignon !', D5.x, 106, '#b8f4a0', 5); return; }
    SQ.necroCd = necroNightCd(); SQ.necroFlash = .8; sqSfxNecro();
    for (const e of targets) sqSpawnAsh(e.x, e.y + 6, 8, ['#7ef078', '#429e50']);
    SQ.zCurses.push({ lvl: 5, t: .85, targets });
    float('MALÉDICTION ZOMBIE !', 160, 62, '#9cf07c', 5.6);
    sqSyncUI();
    return;
  }
  if (LEVEL === 6){
    SQ.necroCd = necroNightCd(); SQ.necroFlash = .75; SQ.xrayT = 3.0; sqSfxNecro();
    float('MALÉDICTION DU SCEAU !', 160, 68, '#9cf07c', 5.8);
    sqSyncUI();
  }
}
