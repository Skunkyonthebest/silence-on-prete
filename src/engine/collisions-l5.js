import { H5, W } from '../data/level1-config.js';
import { D5_BOOK_Y, D5_PLAYER_Y, D5_WAVES } from '../data/level5-config.js';
import { SFX } from './audio.js';
import { getAuraInfo } from './aura.js';
import { coolBeatHz } from './jukebox.js';
import { clamp, lerp, pick, rint, rnd } from './utils.js';
import { float, updateFloats } from '../entities/level1-effects.js';
import { d5HurtBook, d5HurtSuit, d5KillEnemy, d5Shoot } from '../entities/level5-actors.js';
import { d5End } from '../entities/level5-loop.js';
import { d5Burst, d5SpawnWave } from '../entities/level5-waves.js';
import { COOL, D5, D5_IN, G } from '../entities/state.js';
import { d5Hud } from '../render/ui/hud-levels.js';

export function d5Update(dt){
  G.clk += dt;
  if (G.state !== 'pause') updateFloats(dt);
  for (const k of ['invT', 'fireCd', 'recoil', 'doubleT', 'hepaCd', 'shake', 'flash', 'bannerT']) if (D5[k] > 0) D5[k] = Math.max(0, D5[k] - dt);
  for (const b of D5.books) if (b.hurtT > 0) b.hurtT = Math.max(0, b.hurtT - dt);
  D5.parts = D5.parts.filter(p => { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 45 * dt; return p.t < p.dur; });
  D5.laserFx = D5.laserFx.filter(l => { l.t += dt; return l.t < l.dur; });
  D5.bombFx = D5.bombFx.filter(b => { b.t += dt; return b.t < b.dur; });
  if (G.state !== 'play'){ d5Hud(); return; }

  D5.t += dt;
  D5.waveT += dt;
  const spec = D5_WAVES[D5.wave];
  const aura = getAuraInfo().level;
  const py = D5_PLAYER_Y - 12;

  // Déplacement horizontal de la bibliothécaire cosmonaute
  const dir = (D5_IN.right ? 1 : 0) - (D5_IN.left ? 1 : 0);
  if (dir !== 0){
    D5_IN.ptrX = null;
    D5.x = clamp(D5.x + dir * 138 * dt, 20, W - 20);
  } else if (D5_IN.ptrX !== null){
    const dx = D5_IN.ptrX - D5.x;
    D5.x = clamp(D5.x + Math.sign(dx) * Math.min(Math.abs(dx), 175 * dt), 20, W - 20);
  }
  if (D5_IN.fire || D5_IN.ptrDown) d5Shoot();

  // Sprays montants (bloqués par les ouvrages-abris sans les endommager)
  for (const s of D5.sprays){
    s.y += s.vy * dt;
    if (s.y <= D5_BOOK_Y + 9 && s.y >= D5_BOOK_Y - 2 && D5.books.some(b => b.alive && Math.abs(s.x - b.x) <= 13)){
      s.dead = true; d5Burst(s.x, D5_BOOK_Y + 9, '#9ff7df', 2);
    }
  }
  D5.sprays = D5.sprays.filter(s => s.y > -10 && !s.dead);

  // Ondes HEPA montantes
  for (const w of D5.waves) w.y += w.vy * dt;
  D5.waves = D5.waves.filter(w => w.y > -14);

  // Capsules bonus (Tir Laser / Bombe au prochain tir, Double-Jet, Souffleur HEPA)
  for (const c of D5.caps){
    c.y += c.vy * dt;
    if (Math.abs(c.x - D5.x) <= 13 && Math.abs(c.y - py) <= 14){
      c.dead = true;
      SFX.pickup();
      if (c.kind === 'laser'){
        D5.bonusQueue.push('laser');
        float('Prochain tir : LASER !', D5.x, 108, '#ff78be', 5);
        D5.hint = 'Bonus Tir Laser prêt : votre prochain tir éliminera toute une ligne !';
      } else if (c.kind === 'bomb'){
        D5.bonusQueue.push('bomb');
        float('Prochain tir : BOMBE ×5 !', D5.x, 108, '#ffb84d', 5);
        D5.hint = 'Bonus Bombe prêt : votre prochain tir éliminera 5 adversaires d’un coup !';
      } else if (c.kind === 'hepa'){
        D5.hepa = Math.min(5, D5.hepa + 1);
        float('+1 Souffleur HEPA !', D5.x, 108, '#9fd3e6', 5);
        D5.hint = 'Cartouche HEPA récupérée (+1 souffle · touche S) !';
      } else {
        D5.doubleT = 9.0;
        float('Double-Jet actif !', D5.x, 108, '#7dffb8', 5);
        D5.hint = 'Double-Jet activé pendant 9 secondes : double flux antifongique !';
      }
      D5.hintCls = 'tip';
    }
  }
  D5.caps = D5.caps.filter(c => !c.dead && c.y < H5 + 8);

  // Formation Galaga & piqués des champignons
  const formOffX = Math.sin(D5.waveT * (1.15 + D5.wave * .18)) * 26;
  const formOffY = Math.sin(D5.waveT * .7) * 3;
  const divers = D5.enemies.filter(e => e.mode === 'dive').length;
  D5.diveCd -= dt;
  if (D5.diveCd <= 0 && divers < spec.maxDivers && D5.waveT > 1.2){
    const pool = D5.enemies.filter(e => e.mode === 'form');
    if (pool.length){
      const e = pick(pool);
      const liveBooks = D5.books.filter(b => b.alive);
      const targetBook = liveBooks.length && rnd() < .68 ? pick(liveBooks) : null;
      e.mode = 'dive';
      e.diveT = 0;
      e.tx = targetBook ? targetBook.x + rint(-4, 4) : D5.x;
      D5.diveCd = spec.diveCd * (.85 + rnd() * .35);
    }
  }

  for (const e of D5.enemies){
    if (e.dead) continue;
    if (e.hitT > 0) e.hitT = Math.max(0, e.hitT - dt);
    const goalX = clamp(e.fx + formOffX, 22, W - 22), goalY = e.fy + formOffY + (COOL.playingLv > 0 ? -Math.abs(Math.sin(G.clk * coolBeatHz() + e.fx)) * 3.5 : 0);

    if (e.mode === 'enter'){
      e.enterT += dt;
      const p = clamp(e.enterT / e.enterDur, 0, 1);
      const u = 1 - Math.pow(1 - p, 2);
      e.x = lerp(e.sx, goalX, u);
      e.y = lerp(e.sy, goalY, u) + Math.sin(p * Math.PI) * 10;
      if (p >= 1) e.mode = 'form';
    } else if (e.mode === 'form'){
      e.x = goalX;
      e.y = goalY;
      // Le boss ou les champignons violets peuvent lâcher une spore depuis la formation
      e.sporeCd -= dt;
      if (e.sporeCd <= 0){
        const isSporeKind = e.kind === 'psilocybe' || e.kind === 'mexican' || e.kind === 'lsd';
        e.sporeCd = e.kind === 'boss' ? 1.4 : (e.kind === 'lsd' || e.kind === 'mexican') ? 2.6 + rnd() * 1.8 : e.kind === 'psilocybe' ? 3.2 + rnd() * 2.2 : 5.5 + rnd() * 3;
        if (e.kind === 'boss'){
          D5.spores.push({ x: e.x - 6, y: e.y + 8, vx: -16, vy: 82 }, { x: e.x + 6, y: e.y + 8, vx: 16, vy: 82 });
          if (e.hp <= 6) D5.spores.push({ x: e.x, y: e.y + 10, vx: 0, vy: 90 });
        } else if (isSporeKind || (D5.wave >= 2 && rnd() < .35)){
          D5.spores.push({ x: e.x, y: e.y + 6, vx: (D5.x - e.x) * .12, vy: 76 + D5.wave * 6 });
        }
      }
    } else if (e.mode === 'dive'){
      e.diveT += dt;
      const baseSpd = e.kind === 'boss' ? 46 : e.kind === 'mexican' ? 66 : e.kind === 'lsd' ? 64 : e.kind === 'psilocybe' ? 62 : 54;
      const spdY = baseSpd * spec.speed * (aura >= 3 ? .9 : 1);
      e.y += spdY * dt;
      const freq = e.kind === 'mexican' ? 5.8 : e.kind === 'psilocybe' ? 5.2 : e.kind === 'lsd' ? 4.8 : 3.6;
      const amp = e.kind === 'mexican' ? 40 : e.kind === 'lsd' ? 36 : e.kind === 'psilocybe' ? 34 : 22;
      const sway = Math.sin(e.diveT * freq + e.phase) * amp;
      e.x = clamp(lerp(e.x, e.tx + sway, Math.min(1, dt * 2.6)), 18, W - 18);
      if (e.kind !== 'merule'){
        e.sporeCd -= dt;
        if (e.sporeCd <= 0 && e.y < D5_BOOK_Y - 12){
          e.sporeCd = 1.8;
          D5.spores.push({ x: e.x, y: e.y + 6, vx: 0, vy: 92 });
        }
      }
      if (e.y > H5 + 12){
        e.mode = 'return';
        e.y = -12;
        e.x = goalX;
      }
    } else if (e.mode === 'return'){
      e.y += 58 * dt;
      e.x = lerp(e.x, goalX, Math.min(1, dt * 5));
      if (e.y >= goalY){ e.y = goalY; e.mode = 'form'; }
    }

    const er = e.kind === 'boss' ? 11 : 6;
    // Collision avec les ondes HEPA
    for (const w of D5.waves){
      if (Math.abs(e.x - w.x) <= w.hw + er && Math.abs(e.y - w.y) <= 10 + er){
        e.hp -= 2; e.hitT = .15;
        if (e.hp <= 0){ e.dead = true; d5KillEnemy(e, true); break; }
      }
    }
    if (e.dead) continue;

    // Collision avec nos jets de spray
    for (const s of D5.sprays){
      if (s.dead) continue;
      if (Math.abs(e.x - s.x) <= er + 3 && Math.abs(e.y - s.y) <= er + 5){
        s.dead = true;
        D5.hits++;
        e.hp--;
        e.hitT = .14;
        d5Burst(s.x, s.y, '#9ff7df', 4);
        if (e.hp <= 0){
          e.dead = true;
          d5KillEnemy(e, false);
          break;
        } else {
          SFX.tap();
          if (e.kind === 'boss' && e.hp <= 6 && !D5.capDropped){
            D5.capDropped = true;
            D5.caps.push({ x: clamp(e.x, 26, W - 26), y: e.y, vy: 46, kind: 'double' });
          }
        }
      }
    }
    if (e.dead) continue;

    // Collision avec les 5 ouvrages-abris devant la bibliothécaire
    if (e.y + er >= D5_BOOK_Y - 2 && e.y - er <= D5_BOOK_Y + 9){
      const hitBook = D5.books.find(b => b.alive && Math.abs(e.x - b.x) <= 13 + (er > 7 ? 3 : 0));
      if (hitBook){
        if (e.kind === 'boss'){ e.mode = 'return'; e.y = -12; } else e.dead = true;
        d5HurtBook(hitBook);
        continue;
      }
    }

    // Collision avec la bibliothécaire cosmonaute (derrière les ouvrages)
    if (Math.abs(e.x - D5.x) <= 7 + er && Math.abs(e.y - py) <= 10 + er){
      if (e.kind === 'boss'){ e.mode = 'return'; e.y = -12; } else e.dead = true;
      d5HurtSuit('Champignon sur combinaison !');
      if (G.state !== 'play') return;
    }
  }
  D5.enemies = D5.enemies.filter(e => !e.dead);

  // Spores tombantes (interceptées par les ouvrages-abris, neutralisables au spray/HEPA)
  for (const sp of D5.spores){
    sp.x += sp.vx * dt;
    sp.y += sp.vy * dt;
    for (const w of D5.waves){
      if (Math.abs(sp.x - w.x) <= w.hw + 4 && Math.abs(sp.y - w.y) <= 10){ sp.dead = true; d5Burst(sp.x, sp.y, '#b6f78a', 3); break; }
    }
    if (sp.dead) continue;
    for (const s of D5.sprays){
      if (!s.dead && Math.abs(sp.x - s.x) <= 5 && Math.abs(sp.y - s.y) <= 6){
        s.dead = true; sp.dead = true; D5.rawScore += 15; D5.score = Math.round(D5.rawScore);
        d5Burst(sp.x, sp.y, '#c9ff8a', 4);
        break;
      }
    }
    if (sp.dead) continue;
    if (sp.y >= D5_BOOK_Y - 2 && sp.y <= D5_BOOK_Y + 9){
      const hitBook = D5.books.find(b => b.alive && Math.abs(sp.x - b.x) <= 13);
      if (hitBook){ sp.dead = true; d5HurtBook(hitBook); continue; }
    }
    if (Math.abs(sp.x - D5.x) <= 8 && Math.abs(sp.y - py) <= 11){
      sp.dead = true;
      d5HurtSuit('Spore toxique ! -1');
      if (G.state !== 'play') return;
    }
  }
  D5.spores = D5.spores.filter(sp => !sp.dead && sp.y < H5 + 4);

  // Passage à la vague suivante ou victoire finale
  if (D5.enemies.length === 0){
    if (D5.wave + 1 < D5_WAVES.length){
      d5SpawnWave(D5.wave + 1);
    } else {
      d5End(true, 'Réserve saine et sauve : tous les champignons ont été éradiqués !');
    }
  }
  d5Hud();
}
