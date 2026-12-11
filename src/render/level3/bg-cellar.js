import { W } from '../../data/level1-config.js';
import { MAP3, Q_COLS, Q_ROWS } from '../../data/level3-config.js';
import { P } from '../../data/palette.js';
import { q3tile, wallish } from '../../engine/collisions-l3.js';
import { Q_DIST, Q_HOLES, Q_PUDDLES, setQPuddles } from '../../engine/runtime.js';
import { mulberry32, shade } from '../../engine/utils.js';
import { R, web } from '../canvas.js';

export function drawBG3(g){
  const r = mulberry32(1869), rp = a => a[Math.floor(r() * a.length)];
  const spines = ['#784e2e', '#643a2a', '#4a643e', '#86724d', '#3b5268', '#753939', '#927f58', '#52463d', '#5c3c66'];
  setQPuddles([]);
  for (let y = 0; y < Q_ROWS; y++) for (let x = 0; x < Q_COLS; x++){
    const c = MAP3[y][x], px = x * 8, py = y * 8;
    if (!wallish(c)){
      if ('oSK'.includes(c)){                                   // tapis persan du bureau du conservateur
        R(g, '#52282c', px, py, 8, 8);
        R(g, (x + y) % 2 ? '#5e3034' : '#4a2327', px + 1, py + 1, 6, 6);
        if ((x + y) % 2){ R(g, '#703a3c', px + 3, py + 3, 2, 2); R(g, '#8a5842', px + 3, py + 3, 1, 1); }
        else R(g, '#3d1c20', px + 3, py + 3, 2, 2);
        // bordure dorée le long des murs ou du couloir
        if (!'oSKC'.includes(q3tile(x, y - 1))) R(g, '#a87d3c', px, py, 8, 1);
        if (!'oSKC'.includes(q3tile(x, y + 1))) R(g, '#8a6430', px, py + 7, 8, 1);
        if (!'oSKC'.includes(q3tile(x - 1, y))) R(g, '#a87d3c', px, py, 1, 8);
        if (!'oSKC'.includes(q3tile(x + 1, y))) R(g, '#8a6430', px + 7, py, 1, 8);
      } else if (c === 'h'){                                    // dalles runiques de la crypte
        R(g, '#1b2b24', px, py, 8, 8);
        R(g, '#253c31', px + 1, py + 1, 6, 6);
        R(g, '#345444', px + 1, py + 1, 6, 1);
        R(g, '#131e19', px, py + 7, 8, 1); R(g, '#131e19', px + 7, py, 1, 8);
        // gravure spectrale discrète
        R(g, 'rgba(126,250,186,.22)', px + 2, py + 3, 4, 1);
        R(g, 'rgba(126,250,186,.16)', px + 3 + (x % 2), py + 2, 1, 3);
      } else {                                                  // dalles de pierre humides contrastées
        const base = rp(['#465048', '#414b43', '#4b554d', '#444e46']);
        R(g, base, px, py, 8, 8);
        R(g, shade(base, .16), px, py, 7, 1); R(g, shade(base, .10), px, py + 1, 1, 6);
        R(g, '#212722', px, py + 7, 8, 1); R(g, '#212722', px + 7, py, 1, 8);
        if (r() < .24){ const cx = px + 1 + Math.floor(r() * 4), cy = py + 1 + Math.floor(r() * 4); R(g, '#2a312b', cx, cy, 1, 1); R(g, '#2a312b', cx + 1, cy + 1, 2, 1); }
        if (r() < .15) R(g, 'rgba(72,110,74,.26)', px + 1 + Math.floor(r() * 5), py + 1 + Math.floor(r() * 5), 2, 1);
        if (r() < .16) R(g, 'rgba(196,226,232,.14)', px + 2 + Math.floor(r() * 4), py + 2 + Math.floor(r() * 3), 2, 1);
      }
      // ombres portées 2.5D profondes des murs / rayonnages
      if (wallish(q3tile(x, y - 1))){
        R(g, 'rgba(6,10,14,.52)', px, py, 8, 1);
        R(g, 'rgba(6,10,14,.26)', px, py + 1, 8, 1);
        R(g, 'rgba(6,10,14,.10)', px, py + 2, 8, 1);
      }
      if (wallish(q3tile(x - 1, y))){
        R(g, 'rgba(6,10,14,.30)', px, py, 1, 8);
        R(g, 'rgba(6,10,14,.12)', px + 1, py, 1, 8);
      }
      continue;
    }
    const front = !wallish(q3tile(x, y + 1)), border = x === 0 || y === 0 || x === Q_COLS - 1 || y === Q_ROWS - 1;
    if (c === '#' && border){                                   // murs de pierre taillée 2.5D
      R(g, '#1e231e', px, py, 8, 8);
      R(g, '#2c332b', px + (y % 2) * 4, py + 1, 4, 3);
      R(g, '#3b4439', px + (y % 2) * 4, py + 1, 4, 1);
      R(g, '#141814', px, py + 4, 8, 1); R(g, '#121512', px, py + 7, 8, 1);
      if (front){
        R(g, '#2d342c', px, py + 3, 8, 5);
        R(g, '#3c453a', px + (x % 2) * 4, py + 3, 4, 2);
        R(g, '#4e594b', px + (x % 2) * 4, py + 3, 4, 1);
        R(g, '#20261f', px, py + 5, 8, 1); R(g, '#161b15', px, py + 7, 8, 1);
        if (r() < .24){ R(g, '#345238', px + 1 + Math.floor(r() * 5), py + 3, 2, 2); R(g, '#263e2a', px + 2 + Math.floor(r() * 4), py + 5, 1, 2); }
      }
      continue;
    }
    if (c === 'C'){                                             // bureau en acajou : lampe, formulaires, registre, grimoire
      R(g, '#4a2b18', px, py, 8, 8); R(g, '#744c2b', px, py, 8, 4); R(g, '#8a5e38', px, py, 8, 1);
      R(g, '#381f10', px, py + 4, 8, 1); R(g, '#5a3820', px + 1, py + 5, 6, 2); R(g, '#c99c46', px + 3, py + 6, 2, 1);
      if (x === 2){
        R(g, '#2d7a4a', px, py, 2, 2); R(g, '#66c982', px, py, 2, 1); R(g, '#c99c46', px + 1, py + 2, 1, 1); // lampe de banquier verte
        R(g, '#efe6ce', px + 3, py + 1, 3, 2); R(g, '#dfd4b6', px + 4, py, 3, 2); R(g, '#b83224', px + 6, py + 2, 1, 1); // formulaires + sceau
      }
      if (x === 3){
        R(g, '#5e391b', px + 1, py, 6, 3); R(g, '#e4c98d', px + 1, py + 1, 6, 2); R(g, '#7a5228', px + 4, py + 1, 1, 2); // registre ouvert
        R(g, 'rgba(90,70,50,.45)', px + 2, py + 1, 1, 1); R(g, 'rgba(90,70,50,.45)', px + 5, py + 2, 1, 1);
      }
      if (x === 4){
        R(g, '#5e2a54', px + 1, py + 1, 4, 2); R(g, '#f0c456', px + 2, py + 1, 1, 2); // grimoire violet/or
        R(g, '#181828', px + 6, py + 2, 1, 2); R(g, '#f8f3e6', px + 6, py - 1, 1, 3); R(g, '#e0d6c0', px + 7, py - 1, 1, 1); // encrier + plume
      }
      continue;
    }
    if (c === 'c'){                                             // malles anciennes cerclées de laiton
      R(g, '#694c2c', px, py + 1, 8, 7); R(g, '#84643e', px, py + 1, 8, 1);
      R(g, '#543c22', px, py + 4, 8, 1); R(g, '#3c2916', px, py + 7, 8, 1);
      R(g, '#3f2c1a', px + 1, py + 2, 1, 5); R(g, '#3f2c1a', px + 6, py + 2, 1, 5);
      R(g, '#cfa042', px + 1, py + 1, 1, 1); R(g, '#cfa042', px + 6, py + 1, 1, 1);
      R(g, '#e6be5c', px + 3, py + 3, 2, 2); R(g, '#2a1d10', px + 3, py + 4, 1, 1);
      if (r() < .6){ R(g, '#886842', px - 1, py, 6, 1); R(g, '#4b306e', px + 2, py + 2, 3, 2); R(g, '#e6be5c', px + 3, py + 2, 1, 2); }
      continue;
    }
    const dmg = c === 'g';                                      // rayonnage 2.5D en chêne (brèche spectrale si g)
    const leftWall = wallish(q3tile(x - 1, y)), rightWall = wallish(q3tile(x + 1, y));
    R(g, dmg ? '#26342e' : '#3a2619', px, py, 8, 8);
    R(g, dmg ? '#466656' : '#6f5036', px, py, 8, 1);            // corniche supérieure lumineuse
    R(g, dmg ? '#1e2c26' : '#2a1a10', px, py + 2, 8, 1);
    if (!leftWall) R(g, dmg ? '#4e725e' : '#5e422c', px, py, 1, 8);
    if (!rightWall) R(g, dmg ? '#1a2420' : '#21150d', px + 7, py, 1, 8);
    if (dmg){
      // Planches brisées + faille spectrale émeraude nettement visible
      R(g, '#121c18', px + 2, py, 4, 3);
      R(g, '#527864', px + 1, py + 1, 1, 2); R(g, '#527864', px + 6, py + 1, 1, 2);
      R(g, '#70f2b0', px + 3, py + 1, 2, 1);
      R(g, 'rgba(116,255,184,.42)', px + 2, py + 2, 4, 1);
    }
    if (front){
      R(g, dmg ? '#101a16' : '#140e09', px, py + 3, 8, 4);
      let bx = px + (leftWall ? 0 : 1), endX = px + (rightWall ? 8 : 7);
      while (bx < endX){
        const w = 1 + Math.floor(r() * 2);
        if (dmg && (bx >= px + 2 && bx <= px + 5 || r() < .55)){ bx += w; continue; }
        const h = 3 + Math.floor(r() * 2), bw = Math.min(w, endX - bx), col = rp(spines);
        R(g, col, bx, py + 7 - h, bw, h);
        if (bw >= 2) R(g, shade(col, -.26), bx + bw - 1, py + 7 - h, 1, h);
        if (r() < .35) R(g, '#e4be62', bx, py + 8 - h, 1, 1);   // dorure de tranche
        bx += w;
      }
      R(g, dmg ? '#426052' : '#745339', px, py + 7, 8, 1);
      if (!dmg && (x * 7 + y * 3) % 11 === 0) R(g, '#dfb04a', px + 3, py + 7, 2, 1); // plaque de cote laiton
      if (dmg){
        // Brèche centrale ouverte + éclats de bois & toiles
        R(g, '#101a16', px + 3, py + 3, 2, 5);
        R(g, 'rgba(116,255,186,.52)', px + 3, py + 4, 2, 2);
        R(g, 'rgba(220,255,238,.55)', px + 2, py + 3, 1, 1); R(g, 'rgba(220,255,238,.45)', px + 5, py + 5, 1, 1);
      }
    } else R(g, dmg ? '#1c2b24' : '#261910', px, py + 4, 8, 1);
    if (dmg) R(g, 'rgba(116,255,186,.16)', px, py, 8, 8);
  }
  // trous de rats en arche au pied des murs
  for (const h of Q_HOLES){
    const px = h.x * 8, py = h.y * 8, k = '#090908', rim = '#4a4338';
    if (wallish(q3tile(h.x, h.y - 1))){ R(g, rim, px + 1, py - 3, 6, 3); R(g, k, px + 2, py - 2, 4, 2); R(g, k, px + 3, py - 3, 2, 1); }
    else if (wallish(q3tile(h.x - 1, h.y))){ R(g, rim, px - 2, py + 1, 2, 6); R(g, k, px - 2, py + 2, 2, 4); }
    else if (wallish(q3tile(h.x + 1, h.y))){ R(g, rim, px + 8, py + 1, 2, 6); R(g, k, px + 8, py + 2, 2, 4); }
    else { R(g, rim, px + 1, py + 8, 6, 2); R(g, k, px + 2, py + 8, 4, 2); }
  }
  // câbles apparents avec attaches, portraits d'anciens conservateurs, horloge arrêtée
  for (let x = 1; x < Q_COLS - 1; x++){
    const cy = 7 - (x % 3 === 0 ? 1 : 0);
    R(g, '#14130e', x * 8, cy, 8, 1);
    if (x % 3 === 0) R(g, '#4a463a', x * 8 + 3, cy - 1, 2, 2);
  }
  for (const x of [6, 14, 26, 34]){
    const px = x * 8;
    R(g, '#a47d34', px + 1, 1, 6, 6); R(g, '#d6b258', px + 1, 1, 6, 1);
    R(g, '#1a1816', px + 2, 2, 4, 4);
    R(g, '#a69478', px + 2, 3, 4, 2); R(g, '#2b2520', px + 2, 2, 4, 1); // portrait
    R(g, '#dcd6c6', px + 2, 5, 4, 1); R(g, '#483a56', px + 2, 5, 1, 1); R(g, '#483a56', px + 5, 5, 1, 1);
  }
  { const px = 20 * 8; R(g, '#a88034', px + 1, 1, 6, 6); R(g, '#e4c266', px + 2, 1, 4, 1); R(g, '#f0e8d0', px + 2, 2, 4, 4); R(g, P.ink, px + 4, 2, 1, 2); R(g, P.ink, px + 3, 4, 1, 2); R(g, '#b83224', px + 4, 4, 1, 1); }
  // affiche « Règlement » dans le bureau
  { const px = 8, py = 13 * 8; R(g, '#4e331e', px + 1, py + 1, 6, 6); R(g, '#f0e7cf', px + 1, py + 2, 6, 5); R(g, '#b83224', px + 1, py + 2, 6, 1); R(g, '#7c7262', px + 2, py + 4, 4, 1); R(g, '#7c7262', px + 2, py + 5, 3, 1); }
  // livres tombés, pages, flaques, chaise renversée, chariot abandonné
  const floors = [];
  for (let y = 1; y < Q_ROWS - 1; y++) for (let x = 1; x < Q_COLS - 1; x++) if (MAP3[y][x] === '.' && Q_DIST[y][x] >= 4) floors.push([x, y]);
  const take = () => floors.splice(Math.floor(r() * floors.length), 1)[0];
  for (let i = 0; i < 7; i++){ const [x, y] = take(), px = x * 8, py = y * 8, c1 = rp(spines), c2 = rp(spines); R(g, 'rgba(0,0,0,.25)', px + 1, py + 6, 5, 1); R(g, c1, px + 1, py + 3, 4, 3); R(g, '#e8dfc6', px + 2, py + 4, 3, 1); R(g, c2, px + 5, py + 1, 2, 4); R(g, '#d8b45c', px + 5, py + 2, 1, 1); }
  for (let i = 0; i < 6; i++){ const [x, y] = take(), px = x * 8, py = y * 8; R(g, '#b6ae96', px + 1, py + 2, 2, 1); R(g, '#dcd4bc', px + 1, py + 2, 1, 1); R(g, '#b6ae96', px + 4, py + 5, 2, 1); R(g, '#c8c0a8', px + 5, py + 1, 1, 1); }
  for (let i = 0; i < 4; i++){
    const [x, y] = take(), px = x * 8, py = y * 8;
    Q_PUDDLES.push({ x: px + 4, y: py + 4, ph: i * 1.7 });
    R(g, '#202d33', px + 1, py + 3, 6, 3); R(g, '#2a3e46', px + 2, py + 2, 4, 5);
    R(g, '#3d5a66', px + 2, py + 3, 4, 2); R(g, '#7faab8', px + 2, py + 3, 2, 1);
  }
  { const [x, y] = take(), px = x * 8, py = y * 8; R(g, 'rgba(0,0,0,.28)', px + 1, py + 6, 6, 1); R(g, '#694429', px + 1, py + 3, 5, 2); R(g, '#4e311c', px + 1, py + 1, 1, 2); R(g, '#4e311c', px + 5, py + 1, 1, 2); R(g, '#7c5334', px + 6, py + 2, 1, 5); }
  { const [x, y] = take(), px = x * 8, py = y * 8; R(g, 'rgba(0,0,0,.3)', px + 1, py + 6, 6, 1); R(g, '#5a6874', px, py + 2, 8, 4); R(g, '#96a6b2', px, py + 2, 8, 1); R(g, '#7a2c2c', px + 1, py + 3, 2, 2); R(g, '#3a546e', px + 4, py + 3, 2, 2); R(g, '#d8b45c', px + 1, py + 3, 1, 1); R(g, P.ink, px + 1, py + 6, 1, 1); R(g, P.ink, px + 6, py + 6, 1, 1); }
  // toiles d'araignée
  web(g, 8, 8, 1, 7); web(g, W - 9, 8, -1, 7); web(g, 8, 80, 1, 6); web(g, W - 9, 112, -1, 6); web(g, 136, 136, 1, 5); web(g, 144, 64, 1, 5);
}
