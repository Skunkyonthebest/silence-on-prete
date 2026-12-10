import { H, W } from '../../data/level1-config.js';
import { drawAuraPixels, getAuraInfo } from '../../engine/aura.js';
import { coolBeatHz, isNightMode } from '../../engine/jukebox.js';
import { S } from '../../engine/runtime.js';
import { RM, clamp, rnd } from '../../engine/utils.js';
import { p6SlotX } from '../../entities/level6-cups.js';
import { G, P6 } from '../../entities/state.js';
import { R, T, bg6C, ctx } from '../canvas.js';
import { drawHeroine } from '../level1/characters.js';
import { drawFloats } from '../level1/scene.js';
import { p6Glow } from './bg-commission.js';
import { drawAtmosphere6, drawCup6 } from './cups.js';
import { sqRenderOverlay } from '../overlays/quests-fx.js';

export function p6Render(){
  ctx.save();
  if (P6.shake > 0) ctx.translate(Math.round((rnd() * 2 - 1) * 2) * S, 0);
  ctx.drawImage(bg6C, 0, 0);

  // 0. Étoiles scintillantes dans l'alcôve bleu nuit + rivets dorés qui brillent
  for (const [ex, ey, ph] of [[126, 44, .3], [194, 44, 1.9], [116, 58, 3.1], [204, 58, 4.4], [136, 36, 2.2], [184, 36, 5.1], [150, 32, 1.1], [170, 32, 3.8]]){
    const tw = RM ? .85 : .45 + .55 * Math.sin(G.clk * 3.6 + ph);
    R(ctx, `rgba(244,200,72,${tw.toFixed(2)})`, ex, ey, 2, 1);
    R(ctx, `rgba(255,248,196,${tw.toFixed(2)})`, ex, ey - 1, 1, 3);
  }

  // 1. Flammes vacillantes des appliques victoriennes + halos chauds + projecteur velours vert
  const flk = RM ? 0 : Math.sin(G.clk * 14);
  for (const sx of [76, 244]){
    p6Glow(sx, 31, 46 + flk * 2, 'rgba(255,232,140,.30)', 'rgba(255,176,72,.09)');
    const fh = flk > 0 ? 4 : 3;
    R(ctx, '#ff9a2e', sx - 2, 31 - fh, 4, fh);
    R(ctx, '#fffbe0', sx - 1, 31 - fh + 1, 2, fh - 1);
  }

  // Faisceau de lustre théâtral au centre de la table + lueur douce sur le feutre émeraude
  { const sp = ctx.createLinearGradient(160 * S, 18 * S, 160 * S, 144 * S);
    sp.addColorStop(0, 'rgba(255,242,176,.16)');
    sp.addColorStop(.68, 'rgba(255,232,144,.07)');
    sp.addColorStop(1, 'rgba(255,224,120,0)');
    ctx.fillStyle = sp;
    ctx.beginPath();
    ctx.moveTo(118 * S, 26 * S); ctx.lineTo(202 * S, 26 * S);
    ctx.lineTo(268 * S, 144 * S); ctx.lineTo(52 * S, 144 * S);
    ctx.closePath(); ctx.fill();
  }
  p6Glow(160, 118, 92, 'rgba(130,255,190,.09)', 'rgba(60,210,130,.03)');

  // 2. Le Président de la Commission — Sprite 16-bit Mega Drive détaillé (x = 160, y = 89)
  { const px = 160, py = 89;
    const bob = P6.phase === 'shuffle' && !RM ? Math.round(Math.sin(G.clk * 16) * 1) : 0;
    const blink = !RM && (G.clk % 4.8) > 4.66;
    // Épaules & robe cérémonielle bordeaux 4 tons + col d'hermine
    R(ctx, '#14060c', px - 18, py - 24 + bob, 36, 25);
    R(ctx, '#441022', px - 17, py - 23 + bob, 34, 24);
    R(ctx, '#761b36', px - 15, py - 22 + bob, 24, 23);
    R(ctx, '#a42a4c', px - 14, py - 22 + bob, 8, 22);
    // Collet d'hermine & galons dorés sur les épaules
    R(ctx, '#f8f2e6', px - 16, py - 23 + bob, 32, 4);
    R(ctx, '#d4c8b4', px - 16, py - 20 + bob, 32, 1);
    for (let hx = -13; hx <= 13; hx += 6) R(ctx, '#181014', px + hx, py - 22 + bob, 1, 2);
    R(ctx, '#f4c848', px - 17, py - 23 + bob, 4, 2); R(ctx, '#f4c848', px + 13, py - 23 + bob, 4, 2);
    R(ctx, '#fff8c0', px - 16, py - 23 + bob, 2, 1); R(ctx, '#fff8c0', px + 14, py - 23 + bob, 2, 1);
    // Plastron blanc & nœud papillon rubis
    R(ctx, '#fffcf4', px - 5, py - 21 + bob, 10, 8);
    R(ctx, '#dcd4c4', px - 4, py - 15 + bob, 8, 2);
    R(ctx, '#16060c', px - 4, py - 20 + bob, 8, 4);
    R(ctx, '#ce2236', px - 3, py - 19 + bob, 6, 2); R(ctx, '#ff8494', px - 2, py - 19 + bob, 2, 1);
    // Écharpe tricolore en diagonale avec frange or
    for (let dy = 0; dy < 19; dy++){
      const sx = px - 12 + Math.round(dy * .42);
      R(ctx, '#1d4ba6', sx, py - 19 + dy + bob, 3, 1);
      R(ctx, '#f8f4ea', sx + 3, py - 19 + dy + bob, 3, 1);
      R(ctx, '#d82838', sx + 6, py - 19 + dy + bob, 3, 1);
    }
    R(ctx, '#f4c848', px - 4, py - 2 + bob, 8, 2);
    // Médaille de Président sur la poitrine droite
    R(ctx, '#16080c', px + 7, py - 16 + bob, 6, 7);
    R(ctx, '#c82034', px + 8, py - 15 + bob, 4, 2);
    R(ctx, '#f4c848', px + 8, py - 13 + bob, 4, 3); R(ctx, '#fffbe0', px + 9, py - 13 + bob, 1, 1);

    // Tête sculptée 4 tons + chevelure argentée
    R(ctx, '#16080c', px - 10, py - 43 + bob, 20, 21);
    R(ctx, '#c88c64', px - 9, py - 39 + bob, 18, 16);
    R(ctx, '#f2c29a', px - 8, py - 39 + bob, 15, 15);
    R(ctx, '#ffdcba', px - 7, py - 38 + bob, 6, 6);
    R(ctx, 'rgba(220,90,96,.38)', px - 7, py - 30 + bob, 3, 2);
    R(ctx, 'rgba(220,90,96,.38)', px + 4, py - 30 + bob, 3, 2);
    R(ctx, '#a6a098', px - 10, py - 43 + bob, 20, 6);
    R(ctx, '#e2dcd2', px - 9, py - 42 + bob, 18, 4);
    R(ctx, '#fffcf4', px - 6, py - 42 + bob, 7, 2);
    R(ctx, '#c8c2b8', px - 10, py - 38 + bob, 3, 8); R(ctx, '#c8c2b8', px + 7, py - 38 + bob, 3, 8);
    // Sourcils expressifs
    const browY = P6.presMood === 'happy' ? -36 : -35;
    R(ctx, '#f4eee4', px - 7, py + browY + bob, 5, 1);
    R(ctx, '#f4eee4', px + 2, py + browY + (P6.presMood === 'smug' ? -1 : 0) + bob, 5, 1);
    // Lorgnon doré brillant + yeux (avec clignement) qui suivent les gobelets
    R(ctx, '#c88820', px - 7, py - 34 + bob, 6, 5); R(ctx, '#c88820', px + 1, py - 34 + bob, 6, 5);
    R(ctx, '#f4c848', px - 7, py - 34 + bob, 6, 1); R(ctx, '#f4c848', px + 1, py - 34 + bob, 6, 1);
    R(ctx, '#fffef8', px - 6, py - 33 + bob, 4, 3); R(ctx, '#fffef8', px + 2, py - 33 + bob, 4, 3);
    const look = P6.phase === 'pick' && P6.hoverSlot >= 0 ? Math.sign(p6SlotX(P6.hoverSlot, P6.cups.length) - px) : 0;
    if (blink){
      R(ctx, '#8c6448', px - 6, py - 32 + bob, 4, 1); R(ctx, '#8c6448', px + 2, py - 32 + bob, 4, 1);
    } else {
      R(ctx, '#18101c', px - 5 + look, py - 32 + bob, 2, 2); R(ctx, '#18101c', px + 3 + look, py - 32 + bob, 2, 2);
      R(ctx, '#ffffff', px - 5 + look, py - 32 + bob, 1, 1); R(ctx, '#ffffff', px + 3 + look, py - 32 + bob, 1, 1);
    }
    if (!RM && (P6.presMood === 'smug' || Math.sin(G.clk * 3.5) > .82)){
      R(ctx, '#ffffff', px + 2, py - 33 + bob, 2, 1); R(ctx, '#fff8b0', px + 5, py - 34 + bob, 1, 1);
    }
    // Moustache impériale sculptée en croc (plus lisible, fini l'effet « sourire blanc »)
    R(ctx, '#16080c', px - 9, py - 29 + bob, 2, 2); R(ctx, '#16080c', px + 7, py - 29 + bob, 2, 2);
    R(ctx, '#16080c', px - 8, py - 28 + bob, 16, 4);
    R(ctx, '#b8b2a8', px - 7, py - 26 + bob, 14, 2);
    R(ctx, '#ded8ce', px - 7, py - 27 + bob, 14, 2);
    R(ctx, '#fffcf4', px - 6, py - 28 + bob, 5, 2); R(ctx, '#fffcf4', px + 1, py - 28 + bob, 5, 2);
    R(ctx, '#ded8ce', px - 9, py - 28 + bob, 2, 1); R(ctx, '#ded8ce', px + 7, py - 28 + bob, 2, 1);
    R(ctx, '#9a948a', px, py - 26 + bob, 1, 2); // raie centrale de la moustache
    if (P6.presMood === 'happy') R(ctx, '#c83448', px - 2, py - 24 + bob, 4, 2);

    // Mains gantées de blanc du croupier (avec manchettes bordeaux & boutons dorés)
    let lx = px - 22, ly = py - 2, rx = px + 22, ry = py - 2;
    if (P6.phase === 'shuffle' && P6.activeSwaps.length){
      const sw = P6.activeSwaps[0];
      lx = clamp((sw.a.x * .62 + px * .38), 54, 266); ly = py - 1 + Math.round(Math.sin(G.clk * 22) * 2);
      rx = clamp((sw.b.x * .62 + px * .38), 54, 266); ry = py - 1 - Math.round(Math.sin(G.clk * 22) * 2);
    } else if (P6.phase === 'reveal' && P6.lastResult === 'win'){
      ly = py - 14 + Math.round(Math.sin(G.clk * 14) * 2);
      ry = py - 14 - Math.round(Math.sin(G.clk * 14) * 2);
    }
    for (const [hx, hy] of [[lx, ly], [rx, ry]]){
      R(ctx, '#16060c', hx - 4, hy - 3, 8, 6);
      R(ctx, '#721a34', hx - 3, hy - 3, 6, 2); R(ctx, '#f4c848', hx - 2, hy - 2, 2, 1);
      R(ctx, '#faf6ee', hx - 3, hy - 1, 6, 3); R(ctx, '#d8d0c4', hx - 3, hy + 1, 6, 1);
    }
  }

  // 3. Rayons dorés de victoire Mega Drive derrière le gobelet gagnant
  if (P6.phase === 'reveal' && P6.lastResult === 'win' && P6.pickedCup){
    const wx = P6.pickedCup.x, wy = P6.pickedCup.y - 6;
    p6Glow(wx, wy, 32, 'rgba(255,232,126,.34)', 'rgba(255,196,64,.10)');
    ctx.save();
    ctx.translate(wx * S, wy * S);
    ctx.rotate(RM ? 0 : G.clk * 1.4);
    ctx.fillStyle = 'rgba(255,236,130,.24)';
    for (let i = 0; i < 8; i++){
      ctx.rotate(Math.PI / 4);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-4 * S, -34 * S); ctx.lineTo(4 * S, -34 * S); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }

  // 4. Les gobelets 16-bit (triés par Y pour une profondeur 2.5D impeccable)
  const ordered = [...P6.cups].sort((a, b) => a.y - b.y);
  const isPick = P6.phase === 'pick' && G.state === 'play';
  for (const c of ordered){
    drawCup6(c, isPick && c.slot === P6.hoverSlot, isPick);
  }

  // Flèche « ▼ SCEAU » façon borne arcade pendant la révélation initiale
  if (P6.phase === 'show'){
    const sc = P6.cups.find(c => c.hasSeal);
    if (sc){
      const bob = RM ? 0 : Math.round(Math.sin(G.clk * 9) * 2);
      T(ctx, '▼ SCEAU', sc.x, sc.y - sc.lift - 35 + bob, 5.4, '#fff290', 'center', '#16060c', '700');
    }
  }

  // 5. Notre héroïne au premier plan gauche + Aura scintillante
  { const hx = 22, hy = 154;
    drawAuraPixels(hx, hy - 14, getAuraInfo().level, true);
    drawHeroine(hx, hy, { facing: 1, frame: 0, mood: P6.heroMood, wave: P6.heroMood === 'happy' });
  }

  // 6. Pluton détaillé 16-bit au premier plan droit (ombre, clignement, queue animée, danse en Mode Nuit)
  { const dance = isNightMode();
    const bt = G.clk * coolBeatHz();
    const hop = dance && !RM ? Math.round(Math.abs(Math.sin(bt)) * 3.5) : 0;
    const sway = dance && !RM ? Math.round(Math.sin(bt * .5) * 1.5) : 0;
    const pawUp = dance && !RM && Math.sin(bt) > 0;
    const cx = 300 + sway, cy = 148 - hop;
    const purr = P6.catPurr > 0 && !RM ? Math.round(Math.sin(G.clk * 18)) : 0;
    const tail = RM ? 0 : Math.round(Math.sin(dance ? bt * 1.6 : G.clk * 3.8) * (dance ? 3 : 2));
    const blink = !RM && !dance && ((G.clk + 1.2) % 5.1) > 4.96;
    R(ctx, 'rgba(8,2,10,.42)', 290 + (hop ? 2 : 0), 148, hop ? 16 : 20, 3);
    R(ctx, '#120c18', cx + 5, cy - 8 + tail, 5, 3); R(ctx, '#2b2436', cx + 6, cy - 7 + tail, 3, 1);
    R(ctx, '#120c18', cx + 8, cy - 12 + tail, 3, 5);
    R(ctx, '#0c0810', cx - 9, cy - 11 + purr, 17, 12);
    R(ctx, '#1e1928', cx - 8, cy - 10 + purr, 15, 10);
    R(ctx, '#352c46', cx - 6, cy - 9 + purr, 6, 4);
    R(ctx, '#0c0810', cx - 8, cy - 15 + purr, 5, 5); R(ctx, '#1e1928', cx - 7, cy - 14 + purr, 3, 4); R(ctx, '#e892a4', cx - 6, cy - 13 + purr, 2, 2);
    R(ctx, '#0c0810', cx + 2, cy - 15 + purr, 5, 5); R(ctx, '#1e1928', cx + 3, cy - 14 + purr, 3, 4); R(ctx, '#e892a4', cx + 3, cy - 13 + purr, 2, 2);
    if (dance && !RM){
      R(ctx, '#1e1928', cx - 11, cy - (pawUp ? 6 : 2), 3, 3);
      R(ctx, '#1e1928', cx + 7, cy - (pawUp ? 2 : 6), 3, 3);
    }
    if (P6.catPurr > 0 || blink){
      R(ctx, '#9ef068', cx - 6, cy - 8 + purr, 3, 1); R(ctx, '#9ef068', cx + 1, cy - 8 + purr, 3, 1);
      if (P6.catPurr > 0) T(ctx, '♥', cx, cy - 18 + purr, 5, '#ff88a8', 'center', '#16060c', '700');
    } else {
      R(ctx, '#92ee5e', cx - 6, cy - 9 + purr, 3, 3); R(ctx, '#92ee5e', cx + 1, cy - 9 + purr, 3, 3);
      R(ctx, '#0c0810', cx - 5, cy - 9 + purr, 1, 3); R(ctx, '#0c0810', cx + 2, cy - 9 + purr, 1, 3);
      R(ctx, '#ffffff', cx - 6, cy - 9 + purr, 1, 1); R(ctx, '#ffffff', cx + 1, cy - 9 + purr, 1, 1);
    }
    R(ctx, '#f298ac', cx - 2, cy - 5 + purr, 2, 1);
    R(ctx, '#f4c848', cx - 6, cy - 2 + purr, 10, 1); R(ctx, '#fffbe0', cx - 1, cy - 1 + purr, 2, 2);
    if (dance && P6.catPurr <= 0){
      const nk = (G.clk * 1.1) % 1;
      ctx.globalAlpha = 1 - nk * .85;
      T(ctx, Math.floor(G.clk * 2) % 2 ? '♫' : '♪', cx, cy - 18 - nk * 8, 5, '#e8d8ff', 'center', '#16060c', '700');
      ctx.globalAlpha = 1;
    }
  }

  // 7. Poussières dorées flottantes dans le faisceau du lustre
  if (!RM){
    for (let i = 0; i < 10; i++){
      const mx = 74 + ((i * 31 + G.clk * (4 + (i % 3) * 2)) % 172);
      const my = 32 + ((i * 19 + Math.sin(G.clk * 1.4 + i) * 14 + 60) % 98);
      const ma = .28 + .28 * Math.sin(G.clk * 3 + i * 1.7);
      R(ctx, `rgba(255,246,192,${ma.toFixed(2)})`, mx, my, 1, 1);
    }
  }

  // 8. Confettis losanges & étincelles lors d'une promotion
  for (const p of P6.confetti){
    R(ctx, p.c, p.x, p.y, 2, 2);
    if (p.t > .4) R(ctx, '#ffffff', p.x, p.y, 1, 1);
  }
  if (P6.flash > 0){
    R(ctx, `rgba(220,48,64,${(P6.flash * .55).toFixed(2)})`, 0, 0, W, H);
  }

  drawAtmosphere6();
  sqRenderOverlay();
  drawFloats();
  ctx.restore();
}
