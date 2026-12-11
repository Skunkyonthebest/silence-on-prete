import { H, H1, H4, W, Y1_OFF } from '../data/level1-config.js';
import { SFX, sqSfxPower, sqSfxUfo } from './audio.js';
import { isNightMode } from './jukebox.js';
import { sqHas, sqProgress, sqSpawnAsh, sqSpawnNote, sqSyncUI } from './quests.js';
import { LEVEL } from './runtime.js';
import { sqUpdateAnimals } from './superpowers-animals.js';
import { fireCthulhuPower, sqUpdateCthulhu } from './superpowers-cthulhu.js';
import { sqUpdateCurses } from './superpowers-necro.js';
import { sqTryClickVenom, sqUpdateVenom } from './superpowers-venom.js';
import { clamp, pick, rnd } from './utils.js';
import { float } from '../entities/level1-effects.js';
import { kCaw } from '../entities/level2-kids.js';
import { COOL, D5, G, K, M, P3, P6, Q, SQ } from '../entities/state.js';
import { cv } from '../render/canvas.js';
import { updateNightFx } from '../render/overlays/night-fx.js';
import { getNightRavenPos } from '../render/overlays/night-raven.js';

export function sqUpdate(dt){
  if (LEVEL === 3){ SQ.ufo = null; sqSyncUI(); return; }
  updateNightFx(dt);
  if (SQ.towerCd > 0) SQ.towerCd = Math.max(0, SQ.towerCd - dt);
  if (SQ.xrayT > 0) SQ.xrayT = Math.max(0, SQ.xrayT - dt);
  if (SQ.tapCd){
    if (SQ.tapCd.cat > 0) SQ.tapCd.cat = Math.max(0, SQ.tapCd.cat - dt);
    if (SQ.tapCd.raven > 0) SQ.tapCd.raven = Math.max(0, SQ.tapCd.raven - dt);
  }
  if (SQ.beam){ SQ.beam.t -= dt; if (SQ.beam.t <= 0) SQ.beam = null; }
  for (const a of SQ.ash){ a.t += dt; a.x += a.vx * dt; a.y += a.vy * dt; a.vy += 18 * dt; }
  SQ.ash = SQ.ash.filter(a => a.t < a.dur);
  for (const n of SQ.notes){ n.t += dt; n.x += (n.vx + Math.sin(G.clk * 6 + n.t * 4) * 5) * dt; n.y += n.vy * dt; }
  SQ.notes = SQ.notes.filter(n => n.t < n.dur);
  sqUpdateCurses(dt);
  sqUpdateAnimals(dt);
  sqUpdateCthulhu(dt);
  sqUpdateVenom(dt);
  if (G.state !== 'play'){ sqSyncUI(); return; }
  if (SQ.laserCd > 0){ SQ.laserCd = Math.max(0, SQ.laserCd - dt); }
  if (SQ.necroCd > 0){ SQ.necroCd = Math.max(0, SQ.necroCd - dt); }
  if (SQ.cthulhuCd > 0){ SQ.cthulhuCd = Math.max(0, SQ.cthulhuCd - dt); }
  if (SQ.venomCd > 0){ SQ.venomCd = Math.max(0, SQ.venomCd - dt); }
  // Notes darkwave / EBM qui flottent tant que le Juke-box Aura de Cool Attitude joue !
  if (COOL.playingLv > 0){
    COOL.noteCd -= dt;
    if (COOL.noteCd <= 0){
      COOL.noteCd = .36;
      const gCol = pick(['#e696ff', '#ff64b4', '#b47cff', '#ffe875']);
      if (LEVEL === 1 && G.queue && G.queue.length){
        const p = pick(G.queue);
        sqSpawnNote(p.x, p.y - 30, gCol);
      } else if (LEVEL === 2 && K.kids && K.kids.length){
        const k = pick(K.kids);
        sqSpawnNote(k.x, k.y - 22, gCol);
      } else if (LEVEL === 3){
        const outs = (Q.rats || []).filter(r => r.state === 'out');
        const gs = (Q.ghosts || []).filter(g => g.mode !== 'home');
        if (outs.length && rnd() < .5){ const r = pick(outs); sqSpawnNote(r.x * 8 + 4, Math.max(12, r.y * 8 - 4), gCol); }
        else if (gs.length){ const g = pick(gs); sqSpawnNote(g.x * 8 + 4, Math.max(12, g.y * 8 - 4), gCol); }
        else sqSpawnNote(P3.x * 8 + 4, Math.max(12, P3.y * 8 - 8), gCol);
      } else if (LEVEL === 4){
        sqSpawnNote(70 + rnd() * 180, 68 + rnd() * 52, gCol);
      } else if (LEVEL === 5 && D5.enemies && D5.enemies.length){
        const alive = D5.enemies.filter(e => !e.dead);
        if (alive.length){ const e = pick(alive); sqSpawnNote(e.x, e.y - 8, gCol); }
      } else if (LEVEL === 6 && P6.cups && P6.cups.length){
        const c = pick(P6.cups);
        sqSpawnNote(c.x, c.y - 24, gCol);
      }
    }
  }
  // Soucoupe volante furtive traversant le haut de la scène (apparitions rares, cliquable dans tous les niveaux)
  if (!SQ.ufo){
    SQ.ufoNext -= dt;
    if (SQ.ufoNext <= 0){
      const dir = rnd() < .5 ? 1 : -1;
      const yBase = LEVEL === 1 ? 30 : LEVEL === 4 ? 22 : LEVEL === 5 ? 18 : 26;
      SQ.ufo = { x: dir > 0 ? -16 : W + 16, y: yBase + rnd() * 14, dir, vx: (36 + rnd() * 16) * dir, hit: false, t: 0 };
      SQ.ufoNext = 22 + rnd() * 12;
    }
  } else {
    const u = SQ.ufo;
    u.t += dt;
    if (u.hit){
      u.y -= 75 * dt; u.x += u.vx * 1.6 * dt;
      if (u.y < -24) SQ.ufo = null;
    } else {
      u.x += u.vx * dt;
      if ((u.dir > 0 && u.x > W + 22) || (u.dir < 0 && u.x < -22)) SQ.ufo = null;
    }
  }
  sqSyncUI();
}
export function sqTryClickCanvas(e){
  if (G.state !== 'play' || LEVEL === 3) return false;
  const r = cv.getBoundingClientRect();
  if (!r.width || !r.height) return false;
  const curH = LEVEL === 4 ? H4 : LEVEL === 1 ? H1 : H;
  const x = (e.clientX - r.left) / r.width * W;
  const y = (e.clientY - r.top) / r.height * curH - (LEVEL === 1 ? Y1_OFF : 0);
  const pad = (e.pointerType === 'touch' || window.innerWidth <= 700) ? 22 : 14;
  // 0. Le Corbeau d'Edgar Poe cliquable aux Niveaux 1 & 2 (sur son perchoir ou sur l'épaule en Dark Library)
  if (LEVEL === 1 || LEVEL === 2){
    const rp = getNightRavenPos();
    if (Math.abs(x - (rp.x + 3)) <= 16 && Math.abs(y - (rp.y + 3)) <= 14){
      if (LEVEL === 1){ G.ravenFlap = .9; G.ravenSay = 2.4; try { SFX.caw(); } catch {} }
      else kCaw();
      sqSpawnAsh(rp.x + 3, rp.y + 5, 12, ['#4b3a80', '#8c74d6', '#ffe680', '#181020']);
      const fy = rp.onShoulder ? rp.y + 12 : rp.y + 4;
      if (!sqProgress('raven', rp.x + 4, fy, 'Corbeau')) float('Croa ♥', rp.x + 4, fy, '#c9a6ff', 5);
      return true;
    }
  }
  // 1. Soucoupe volante furtive (tous niveaux)
  if (SQ.ufo && !SQ.ufo.hit){
    const uy = SQ.ufo.y + Math.sin(SQ.ufo.t * 5) * 2.5;
    if (Math.abs(x - SQ.ufo.x) <= pad + 6 && Math.abs(y - uy) <= pad){
      SQ.ufo.hit = true;
      sqSfxUfo();
      sqSpawnAsh(SQ.ufo.x, uy + 8, 18);
      if (LEVEL === 1) G.score += 40;
      else if (LEVEL === 2) K.score += 40;
      else if (LEVEL === 3) Q.score += 40;
      else if (LEVEL === 4){ M.rawScore += 40; M.score = Math.round(M.rawScore); }
      else if (LEVEL === 5) D5.score += 40;
      else if (LEVEL === 6) P6.score += 40;
      if (!sqProgress('ufo', SQ.ufo.x, uy, 'OVNI capturé !')){
        if (SQ.laserCd > 0) SQ.laserCd = Math.max(0, SQ.laserCd - 5);
        float('OVNI +40 · ⚡', clamp(SQ.ufo.x, 42, W - 42), Math.max(18, uy), '#8cffd0', 5.2);
      }
      return true;
    }
  }
  // 2. Niveau 1 : soucoupe de la Tour de l'Europe derrière la fenêtre
  if (LEVEL === 1 && SQ.towerCd <= 0 && x >= 156 && x <= 198 && y >= 24 && y <= 58){
    SQ.towerCd = 10;
    sqSfxUfo();
    sqSpawnAsh(177, 42, 16);
    G.score += 30;
    if (!sqProgress('ufo', 177, 36, 'Soucoupe Tour !')){
      if (SQ.laserCd > 0) SQ.laserCd = Math.max(0, SQ.laserCd - 5);
      float('Œil de la Tour +30 · ⚡', 177, 36, '#8cffd0', 5);
    }
    return true;
  }
  // 3. Niveau 2 : soucoupe derrière la fenêtre (kAmbient)
  if (LEVEL === 2){
    const cyc = (G.clk + 12) % 26;
    if (cyc < 3.2 && SQ.towerCd <= 0){
      const u = cyc / 3.2, sx = 232 + u * 58, sy = 36 + Math.sin(u * 9) * 3;
      if (Math.abs(x - sx) <= pad + 4 && Math.abs(y - sy) <= pad){
        SQ.towerCd = 6;
        sqSfxUfo();
        sqSpawnAsh(sx, sy + 8, 16);
        K.score += 40;
        if (!sqProgress('ufo', sx, sy, 'OVNI fenêtre !')){
          if (SQ.laserCd > 0) SQ.laserCd = Math.max(0, SQ.laserCd - 5);
          float('OVNI +40 · ⚡', sx, sy, '#8cffd0', 5);
        }
        return true;
      }
    }
  }
  // 4. Grimoire caché (N2 & N5)
  if (!SQ.grimoireHit[LEVEL]){
    const gPos = LEVEL === 2 ? { x: 156, y: 66 } : LEVEL === 5 ? { x: 22, y: 126 } : null;
    if (gPos && Math.abs(x - (gPos.x + 3)) <= pad && Math.abs(y - (gPos.y + 2)) <= pad){
      SQ.grimoireHit[LEVEL] = true;
      sqSfxPower();
      sqSpawnAsh(gPos.x + 3, gPos.y + 10, 14);
      if (!sqProgress('necro', gPos.x + 3, gPos.y - 4, 'Grimoire !')){
        float('Necronomicon !', gPos.x + 3, gPos.y - 4, '#9cf07c', 5);
      }
      return true;
    }
  }
  // 5. Fantômes cliquables (N1, N2, N3) -> points pour le pouvoir Necronomicon !
  const hitGhost = (gx, gy, label) => {
    sqSfxPower();
    sqSpawnAsh(gx, gy + 6, 16, ['#9cf07c', '#cfe6ff', '#7ac8ff', '#4b8a58']);
    if (LEVEL === 1) G.score += 30; else if (LEVEL === 2) K.score += 30; else if (LEVEL === 3) Q.score += 30;
    if (!sqProgress('necro', gx, gy - 6, label)){
      if (SQ.necroCd > 0) SQ.necroCd = Math.max(0, SQ.necroCd - 5);
      float('Fantôme +30 · 📖', clamp(gx, 52, W - 52), Math.max(18, gy - 6), '#9cf07c', 5.2);
    }
    return true;
  };
  if (LEVEL === 1 && G.ghost && !G.ghost.necroHit){
    const gx = G.ghost.x + 6, gy = 63 + Math.sin(G.clk * 2) * 3;
    if (Math.abs(x - gx) <= pad + 4 && Math.abs(y - gy) <= pad + 4){ G.ghost.necroHit = true; return hitGhost(gx, gy, 'Fantôme !'); }
  }
  if (LEVEL === 1 && G.cartGhost && !G.cartGhost.necroHit && G.cartGhost.phase !== 'shelve'){
    const gx = G.cartGhost.x + 6, gy = G.cartGhost.y + 8;
    if (Math.abs(x - gx) <= pad + 5 && Math.abs(y - gy) <= pad + 6){ G.cartGhost.necroHit = true; return hitGhost(gx, gy, 'Fantôme rangeur !'); }
  }
  if (LEVEL === 2){
    if (K.ghostX !== null && !K.ghostHit && Math.abs(x - (K.ghostX + 6)) <= pad + 6 && Math.abs(y - 63) <= pad + 6){
      K.ghostHit = true; return hitGhost(K.ghostX + 6, 63, 'Fantôme !');
    }
    if (K.ghostX === null) K.ghostHit = false;
    const fk = (K.kids || []).find(k => k.kind === 'FANTOME' && !k._sqGhost && Math.abs(x - k.x) <= pad + 2 && Math.abs(y - (k.y - 9)) <= pad + 2);
    if (fk){ fk._sqGhost = true; return hitGhost(fk.x, fk.y - 12, 'Petit fantôme !'); }
  }
  if (LEVEL === 3 && Q.ghosts){
    const qg = Q.ghosts.find(g => g.mode !== 'home' && !g._sqGhost && Math.abs(x - (g.x * 8 + 4)) <= pad + 2 && Math.abs(y - (g.y * 8 + 4)) <= pad + 2);
    if (qg){ qg._sqGhost = true; return hitGhost(qg.x * 8 + 4, qg.y * 8 + 2, 'Fantôme du sous-sol !'); }
  }
  // 6. Niveau 2 : affiche « Le Petit Cthulhu » (x=160..222, y=19..57) ou tentacule du chariot rouge -> quête & pouvoir Call of Cthulhu
  if (LEVEL === 2){
    const onPoster = x >= 158 && x <= 224 && y >= 17 && y <= 59;
    const onTent = K.tentT > 0 && x >= 294 && x <= 318 && y >= 112 && y <= 136;
    if (onPoster || onTent){
      const cx = onPoster ? 191 : 306, cy = onPoster ? 38 : 122;
      SQ.cthulhuPulse = Math.max(SQ.cthulhuPulse || 0, .85);
      sqSpawnAsh(cx, cy + 6, 12, ['#6cc26a', '#9ce892', '#66d6d0', '#ffc0d4']);
      if (!sqHas('cthulhu')){
        if (SQ.cthulhuTapCd <= 0){
          SQ.cthulhuTapCd = .35;
          sqSfxPower();
          K.score += 20;
          sqProgress('cthulhu', cx, Math.max(18, cy - 6), onTent ? 'Tentacule !' : 'Petit Cthulhu !');
        }
        return true;
      }
      if (isNightMode() && SQ.cthulhuCd <= 0 && !SQ.cthulhuAnim){
        fireCthulhuPower(false);
        return true;
      }
      if (SQ.cthulhuCd > 0 && SQ.cthulhuTapCd <= 0){
        SQ.cthulhuTapCd = 4;
        SQ.cthulhuCd = Math.max(0, SQ.cthulhuCd - 5);
        sqSfxPower();
        float('Cthulhu −5 s · 🐙', cx, Math.max(18, cy - 6), '#88ffb8', 5);
      } else if (!isNightMode()){
        float('Mode Nuit requis 🎧', cx, Math.max(18, cy - 6), '#9cf0c8', 5);
      }
      return true;
    }
    if (sqTryClickVenom(x, y)) return true;
  }
  return false;
}
