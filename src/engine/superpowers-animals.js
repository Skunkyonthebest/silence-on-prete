import { CART_X, W } from '../data/level1-config.js';
import { M4_ZONES } from '../data/level4-config.js';
import { SFX } from './audio.js';
import { kFront, kHit } from './collisions-l2.js';
import { isNightMode } from './jukebox.js';
import { sqHas, sqSpawnAsh } from './quests.js';
import { LEVEL } from './runtime.js';
import { clamp, lerp } from './utils.js';
import { float } from '../entities/level1-effects.js';
import { BOOK } from '../entities/level2-kids.js';
import { mMeow } from '../entities/level4-coloring.js';
import { mEnd } from '../entities/level4-meeting.js';
import { d5KillEnemy } from '../entities/level5-actors.js';
import { D5, G, K, M, P6, Q, SQ } from '../entities/state.js';
import { mSyncColoringUI } from '../render/level4/coloring-svg.js';
import { mHud } from '../render/ui/hud-levels.js';

export function sqLaunchAllyRaven(x0, y0, tx, ty, carryColor, onHit){
  SQ.allyRaven = {
    x0, y0, tx, ty,
    ex: tx < 160 ? -24 : W + 24,
    ey: Math.max(10, y0 - 6),
    x: x0, y: y0,
    t: 0, durIn: .65, durOut: .65,
    hitDone: false,
    carryColor: carryColor || null,
    onHit
  };
  try { SFX.caw(); } catch {}
}
export function sqUpdateAnimals(dt){
  if (SQ.p6PawT > 0) SQ.p6PawT = Math.max(0, SQ.p6PawT - dt);
  if (SQ.allyRaven){
    const r = SQ.allyRaven;
    r.t += dt;
    if (r.t < r.durIn){
      const u = r.t / r.durIn, e = 1 - Math.pow(1 - u, 2);
      r.x = lerp(r.x0, r.tx, e);
      r.y = lerp(r.y0, r.ty, e) - Math.sin(u * Math.PI) * 14;
    } else {
      if (!r.hitDone){
        r.hitDone = true;
        r.carryColor = null;
        sqSpawnAsh(r.tx, r.ty + 10, 14, ['#6a4cc8', '#b896ff', '#ffe680', '#2b1d4a']);
        if (r.onHit) r.onHit();
      }
      const u = clamp((r.t - r.durIn) / r.durOut, 0, 1);
      r.x = lerp(r.tx, r.ex, u);
      r.y = lerp(r.ty, r.ey, u) - Math.sin(u * Math.PI) * 16;
      if (u >= 1) SQ.allyRaven = null;
    }
  }
  if (!sqHas('cat') || !isNightMode() || G.state !== 'play') return;
  // Niveau 3 : les rats deviennent instantanément vos alliés en Mode Nuit !
  if (LEVEL === 3 && typeof Q !== 'undefined' && Q.rats){
    for (const r of Q.rats) if (!r.ally) r.ally = true;
  }
  // Niveau 6 : Pluton flaire le Sceau d'Or au début de chaque phase de choix
  if (LEVEL === 6 && typeof P6 !== 'undefined' && P6.phase === 'pick'){
    const key = P6.round * 100 + P6.attempts;
    if (SQ.p6HintRound !== key){
      SQ.p6HintRound = key;
      SQ.p6PawT = 2.4;
      P6.catPurr = 1.6;
      try { SFX.meow('happy'); } catch {}
      float('Pluton flaire le Sceau ! 🐾', 160, 66, '#ffe680', 5.2);
    }
  }
  if (SQ.allyRaven) return;
  SQ.allyCd -= dt;
  if (SQ.allyCd > 0) return;

  if (LEVEL === 1){
    if (G.chariot >= 2){
      SQ.allyCd = 13.5;
      G.ravenFlap = .9;
      sqLaunchAllyRaven(75, 6, CART_X, 114, '#e0b04a', () => {
        if (G.chariot > 0){
          G.chariot--; G.score += 30;
          float('Corbeau range le chariot ! +30', CART_X - 24, 96, '#ffe680', 5);
        }
      });
    } else if (G.queue.length){
      const p = G.queue.reduce((a, b) => (a.pat / a.maxP < b.pat / b.maxP ? a : b));
      SQ.allyCd = 15.0;
      G.ravenFlap = .9;
      sqLaunchAllyRaven(75, 6, p.x, p.y - 22, '#ff8fa3', () => {
        if (G.queue.includes(p)){
          p.pat = Math.min(p.maxP, p.pat + p.maxP * .45);
          G.score += 25;
          float('Corbeau calme la file ! ♥', p.x, p.y - 36, '#ffd98a', 5);
        }
      });
    } else SQ.allyCd = 4.0;
  } else if (LEVEL === 2){
    const k = kFront();
    if (k && (k.state === 'run' || k.state === 'grab')){
      SQ.allyCd = 12.8;
      K.ravenFlap = .9;
      const bCol = BOOK[k.wish] ? BOOK[k.wish].color : '#e0b04a';
      sqLaunchAllyRaven(276, 10, k.x, k.y - 14, bCol, () => {
        if (K.kids.includes(k) && (k.state === 'run' || k.state === 'grab')){
          kHit(k, k.wish);
          float('Corbeau livreur ! ♥', clamp(k.x, 54, W - 54), k.y - 34, '#ffe680', 5);
        }
      });
    } else SQ.allyCd = 4.0;
  } else if (LEVEL === 3){
    const g = Q.ghosts && Q.ghosts.find(gh => gh.mode !== 'home');
    if (g){
      SQ.allyCd = 16.5;
      sqLaunchAllyRaven(160, 12, g.x * 8 + 4, g.y * 8 + 4, null, () => {
        if (g.mode !== 'home'){
          Object.assign(g, { x: g.home.x, y: g.home.y, dir: [0, -1], want: null, mode: 'home', release: Q.missionT + 7 });
          Q.score += 75;
          float('Corbeau chasse un fantôme !', 160, 32, '#c9a6ff', 5.2);
        }
      });
    } else SQ.allyCd = 4.0;
  } else if (LEVEL === 4){
    const z = M4_ZONES.find(item => !M.filled[item.id]);
    if (z && !M.win){
      SQ.allyCd = 15.0;
      M.filled[z.id] = true; M.colored++; M.streak++;
      const pts = Math.round(115 * 1.15);
      M.rawScore += pts; M.score = Math.round(M.rawScore);
      sqSpawnAsh(40, 152, 14, ['#ffe680', '#ff9ec0', '#fffaf0']);
      mMeow('happy', 'Pluton colorie ♥', true);
      float(`Pluton aide ! +${pts}`, 160, 74, '#ffd98a', 5.4);
      mSyncColoringUI(); mHud();
      if (M.colored >= M4_ZONES.length) mEnd(true);
    } else SQ.allyCd = 4.0;
  } else if (LEVEL === 5){
    const target = D5.enemies.filter(e => !e.dead && e.y >= 6)
      .sort((a, b) => (b.mode === 'dive' ? 1 : 0) - (a.mode === 'dive' ? 1 : 0) || b.y - a.y)[0];
    if (target){
      SQ.allyCd = 10.5;
      sqLaunchAllyRaven(target.x < 160 ? -12 : W + 12, 16, target.x, target.y, null, () => {
        if (!target.dead){
          if (target.kind === 'boss'){ target.hp -= 4; target.hitT = .25; if (target.hp <= 0){ target.dead = true; d5KillEnemy(target, true); } }
          else { target.dead = true; d5KillEnemy(target, true); }
          D5.enemies = D5.enemies.filter(e => !e.dead);
          float('Corbeau ! 🪶', clamp(target.x, 42, W - 42), Math.max(18, target.y - 10), '#c9a6ff', 5.2);
        }
      });
    } else SQ.allyCd = 4.0;
  } else {
    SQ.allyCd = 6.0;
  }
}
