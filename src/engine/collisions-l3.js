import { DIRS, MAP3, Q_CFG, Q_COLS, Q_ROWS } from '../data/level3-config.js';
import { SFX } from './audio.js';
import { getAuraInfo } from './aura.js';
import { Q_BULBS, Q_DIST, Q_HOLES, Q_HOME, Q_START, setQStart } from './runtime.js';
import { clamp, pick, rnd } from './utils.js';
import { float } from '../entities/level1-effects.js';
import { qBanish } from '../entities/level3-actors.js';
import { qCaught } from '../entities/level3-loop.js';
import { P3, Q } from '../entities/state.js';

export function initLevel3Map() {
  Q_HOLES.length = 0; Q_BULBS.length = 0; Q_HOME.length = 0; Q_DIST.length = 0;
  MAP3.forEach((row, y) => { for (let x = 0; x < Q_COLS; x++){ const c = row[x];
    if (c === 'r') Q_HOLES.push({ x, y }); if (c === 'L') Q_BULBS.push({ x, y }); if (c === 'h') Q_HOME.push({ x, y }); if (c === 'S') setQStart({ x, y }); } });
  const d = MAP3.map(r => Array(Q_COLS).fill(-1)), q = [[Q_START.x, Q_START.y]]; d[Q_START.y][Q_START.x] = 0;
  while (q.length){ const [x, y] = q.shift(); for (const [dx, dy] of DIRS){ const nx = x + dx, ny = y + dy; if (walkP(q3tile(nx, ny)) && d[ny][nx] < 0){ d[ny][nx] = d[y][x] + 1; q.push([nx, ny]); } } }
  d.forEach(row => Q_DIST.push(row));
}
export const q3tile = (x, y) => (x < 0 || y < 0 || x >= Q_COLS || y >= Q_ROWS) ? '#' : MAP3[y][x];
export const walkP = c => '.SrLo'.includes(c);          // la bibliothécaire
export const walkR = c => '.rL'.includes(c);            // les rats (jamais dans le bureau)
export const walkG = c => '.rLgh'.includes(c);          // les fantômes (traversent les rayonnages abîmés)
export const wallish = c => '#gCc'.includes(c);
export function qCorner(e){
  const turn = (e.bufT > 0 && e.bufDir) ? e.bufDir : e.want;
  if (!e.dir || !turn) return;
  const [dx, dy] = e.dir, [wx, wy] = turn;
  if ((dx && wx) || (dy && wy)) return;
  if (dx){
    const base = dx > 0 ? Math.floor(e.x) : Math.ceil(e.x), past = Math.abs(e.x - base);
    const next = base + dx, ry = Math.round(e.y);
    const openBase = walkP(q3tile(base + wx, ry + wy));
    const openNext = walkP(q3tile(next + wx, ry + wy));
    if (past > 0 && past <= .48 && openBase && (!openNext || past <= .35)){
      e.x = base; e.dir = turn; e.want = turn; e.bufDir = null; e.bufT = 0; e.justTurned = true;
    }
  } else {
    const base = dy > 0 ? Math.floor(e.y) : Math.ceil(e.y), past = Math.abs(e.y - base);
    const next = base + dy, rx = Math.round(e.x);
    const openBase = walkP(q3tile(rx + wx, base + wy));
    const openNext = walkP(q3tile(rx + wx, next + wy));
    if (past > 0 && past <= .48 && openBase && (!openNext || past <= .35)){
      e.y = base; e.dir = turn; e.want = turn; e.bufDir = null; e.bufT = 0; e.justTurned = true;
    }
  }
}

/* ---------- Déplacement en grille, façon Pac-Man ---------- */
export function qMove(e, dt, can){
  let step = e.speed * dt, guard = 0;
  e.moving = false;
  while (step > 1e-6 && guard++ < 6){
    const cx = Math.round(e.x), cy = Math.round(e.y);
    if (Math.abs(e.x - cx) < 1e-3 && Math.abs(e.y - cy) < 1e-3){
      e.x = cx; e.y = cy;
      const turnedHere = e.justTurned; e.justTurned = false;
      const buf = e.bufT > 0 ? e.bufDir : null;
      const perpBuf = buf && e.dir && ((buf[0] && e.dir[1]) || (buf[1] && e.dir[0]));
      if (e.stopReq && !turnedHere){
        if (perpBuf && can(q3tile(cx + buf[0], cy + buf[1]))){
          e.dir = buf; e.want = buf; e.bufDir = null; e.bufT = 0;
        } else {
          e.dir = null; e.want = null; return;
        }
      } else {
        if (e.onCenter) e.onCenter(e, cx, cy);
        if (buf && can(q3tile(cx + buf[0], cy + buf[1]))){
          e.dir = buf; e.want = buf; e.bufDir = null; e.bufT = 0;
        } else if (e.want && can(q3tile(cx + e.want[0], cy + e.want[1]))){
          e.dir = e.want;
          if (e.bufDir && e.want[0] === e.bufDir[0] && e.want[1] === e.bufDir[1]){ e.bufDir = null; e.bufT = 0; }
        }
      }
      if (!e.dir || !(e.dir[0] || e.dir[1]) || !can(q3tile(cx + e.dir[0], cy + e.dir[1]))) return;
    } else {
      const rev = (e.bufT > 0 && e.bufDir) || e.want;
      if (rev && e.dir && rev[0] === -e.dir[0] && rev[1] === -e.dir[1]){
        e.dir = rev; e.want = rev; e.bufDir = null; e.bufT = 0;
      }
    }
    const [dx, dy] = e.dir;
    const cur = dx ? e.x : e.y, s = dx || dy;
    const target = s > 0 ? Math.floor(cur + 1e-3) + 1 : Math.ceil(cur - 1e-3) - 1;
    const dist = Math.abs(target - cur);
    e.moving = true;
    if (step >= dist){ if (dx) e.x = target; else e.y = target; step -= dist; }
    else { if (dx) e.x += dx * step; else e.y += dy * step; step = 0; }
  }
}
export function bestToward(opts, cx, cy, tx, ty){ let best = opts[0], bd = 1e9; for (const d of opts){ const dd = Math.hypot(cx + d[0] - tx, cy + d[1] - ty); if (dd < bd){ bd = dd; best = d; } } return best; }
export function ghostAI(g, cx, cy){
  if (g.mode === 'leave' && cy <= 6) g.mode = 'roam';
  const rev = g.dir ? [-g.dir[0], -g.dir[1]] : null;
  let opts = DIRS.filter(d => walkG(q3tile(cx + d[0], cy + d[1])) && !(rev && d[0] === rev[0] && d[1] === rev[1]));
  if (!opts.length) opts = DIRS.filter(d => walkG(q3tile(cx + d[0], cy + d[1])));
  if (g.mode === 'roam'){ const o2 = opts.filter(d => q3tile(cx + d[0], cy + d[1]) !== 'h'); if (o2.length) opts = o2; }
  if (!opts.length){ g.want = null; return; }
  if (g.mode === 'leave') g.want = bestToward(opts, cx, cy, g.home.x <= 19 ? 19 : 20, 6);
  else if (Q.fright > 0){                                           // apeuré : il s'éloigne de vous
    let best = opts[0], bd = -1;
    for (const d of opts){ const dd = Math.hypot(cx + d[0] - P3.x, cy + d[1] - P3.y) + rnd() * .8; if (dd > bd){ bd = dd; best = d; } }
    g.want = best;
  }
  else if (rnd() < Q_CFG[Math.min(Q.mission, 2)].chase){
    let tx = P3.x, ty = P3.y;
    if (g.i % 2 === 1 && P3.dir){ tx += P3.dir[0] * 3; ty += P3.dir[1] * 3; }
    g.want = bestToward(opts, cx, cy, tx, ty);
  } else g.want = pick(opts);
}
export function qNextStepBFS(sx, sy, tx, ty, can){
  if (sx === tx && sy === ty) return null;
  const vis = MAP3.map(() => Array(Q_COLS).fill(false));
  const q = [];
  vis[sy][sx] = true;
  for (const d of DIRS){
    const nx = sx + d[0], ny = sy + d[1];
    if (nx >= 0 && ny >= 0 && nx < Q_COLS && ny < Q_ROWS && can(q3tile(nx, ny))){
      if (nx === tx && ny === ty) return d;
      vis[ny][nx] = true;
      q.push({ x: nx, y: ny, first: d });
    }
  }
  let head = 0;
  while (head < q.length){
    const cur = q[head++];
    for (const d of DIRS){
      const nx = cur.x + d[0], ny = cur.y + d[1];
      if (nx < 0 || ny < 0 || nx >= Q_COLS || ny >= Q_ROWS || vis[ny][nx] || !can(q3tile(nx, ny))) continue;
      if (nx === tx && ny === ty) return cur.first;
      vis[ny][nx] = true;
      q.push({ x: nx, y: ny, first: cur.first });
    }
  }
  return null;
}
export function ratAI(r, cx, cy){
  const aura = getAuraInfo().level;
  const rev = r.dir && (r.dir[0] || r.dir[1]) ? [-r.dir[0], -r.dir[1]] : null;
  let opts = DIRS.filter(d => walkR(q3tile(cx + d[0], cy + d[1])) && !(rev && d[0] === rev[0] && d[1] === rev[1]));
  if (!opts.length) opts = DIRS.filter(d => walkR(q3tile(cx + d[0], cy + d[1])));
  if (!opts.length){ r.want = null; return; }
  if (r.ally){
    if (r.carrying){
      const px = clamp(Math.round(P3.x), 1, Q_COLS - 2), py = clamp(Math.round(P3.y), 1, Q_ROWS - 2);
      const tx = walkR(q3tile(px, py)) ? px : 9, ty = walkR(q3tile(px, py)) ? py : 17;
      const step = qNextStepBFS(cx, cy, tx, ty, walkR);
      r.want = step || bestToward(opts, cx, cy, P3.x, P3.y);
      return;
    }
    if (!Q.carrying && Q.book){
      const step = qNextStepBFS(cx, cy, Q.book.x, Q.book.y, walkR);
      r.want = step || bestToward(opts, cx, cy, Q.book.x, Q.book.y);
      return;
    }
    r.want = bestToward(opts, cx, cy, P3.x, P3.y);
    return;
  }
  if (aura >= 1 && Math.hypot(cx - P3.x, cy - P3.y) < 3.6){
    let best = opts[0], bd = -1;
    for (const d of opts){ const dd = Math.hypot(cx + d[0] - P3.x, cy + d[1] - P3.y); if (dd > bd){ bd = dd; best = d; } }
    r.want = best;
    return;
  }
  r.want = rnd() < .25 ? bestToward(opts, cx, cy, P3.x, P3.y) : pick(opts);
}

export function qCollide(){
  const aura = getAuraInfo().level;
  for (const g of Q.ghosts){
    if (g.mode === 'home' || Math.hypot(g.x - P3.x, g.y - P3.y) >= .6) continue;
    if (Q.fright > 0){ qBanish(g); continue; }                    // la lanterne le renvoie dans sa crypte
    if (Q.freeze > 0 || Q.inv > 0) continue;                       // tamponné : inoffensif
    if (aura >= 3 && Q.auraShieldCd <= 0 && g.i !== 0){
      Q.inv = 2.2; Q.auraShieldCd = 20; SFX.poof();
      if (g.dir) g.dir = [-g.dir[0], -g.dir[1]];
      float('Aura protectrice !', P3.x * 8 + 4, P3.y * 8 - 8, '#ffd36a', 5.5);
      for (let i = 0; i < 10; i++) Q.sparks.push({ x: P3.x * 8 + 4, y: P3.y * 8 + 4, vx: rnd() * 44 - 22, vy: -rnd() * 30, t: 0, life: .65, c: '#ffd36a' });
      continue;
    }
    if (g.i === 0 && aura >= 3) float('Chut, j’ai plus d’ancienneté !', g.x * 8 + 4, g.y * 8 - 8, '#bfe0ff', 4.6);
    return qCaught('ghost');
  }
  if (Q.freeze > 0 || Q.inv > 0) return;
  for (const r of Q.rats) if (!r.ally && r.state === 'out' && Math.hypot(r.x - P3.x, r.y - P3.y) < .6) return qCaught('rat');
}
