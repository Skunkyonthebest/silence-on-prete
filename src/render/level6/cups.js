import { H, W } from '../../data/level1-config.js';
import { S } from '../../engine/runtime.js';
import { RM, clamp } from '../../engine/utils.js';
import { G, P6 } from '../../entities/state.js';
import { R, T, ctx } from '../canvas.js';
import { p6Glow } from './bg-commission.js';

export function drawSeal6(x, y){
  const X = Math.round(x), Y = Math.round(y);
  const pulse = RM ? .8 : (.65 + .35 * Math.sin(G.clk * 8));
  // Auréole radiale dorée douce au sol sur le feutre vert (fini les carrés durs)
  p6Glow(X, Y - 1, 18, `rgba(255,232,118,${(.44 * pulse).toFixed(3)})`, `rgba(255,196,64,${(.14 * pulse).toFixed(3)})`);
  // Rubans bordeaux & or en queue d'aronde
  R(ctx, '#1c060c', X - 6, Y + 1, 5, 7); R(ctx, '#8e1828', X - 5, Y + 1, 3, 6); R(ctx, '#e43e52', X - 4, Y + 1, 1, 5);
  R(ctx, '#1c060c', X + 1, Y + 1, 5, 7); R(ctx, '#8e1828', X + 2, Y + 1, 3, 6); R(ctx, '#e43e52', X + 3, Y + 1, 1, 5);
  // Médaille Sceau de Promotion 16-bit (or 5 tons + cœur rubis)
  R(ctx, '#180a06', X - 7, Y - 7, 14, 11);
  R(ctx, '#7c4810', X - 6, Y - 6, 12, 9);
  R(ctx, '#f4c848', X - 5, Y - 6, 10, 8);
  R(ctx, '#fff8bc', X - 4, Y - 6, 6, 2);
  R(ctx, '#9a1828', X - 4, Y - 4, 8, 5);
  R(ctx, '#e4364a', X - 3, Y - 4, 6, 4);
  R(ctx, '#fff6b0', X - 1, Y - 3, 2, 2);
  R(ctx, '#ffffff', X - 2, Y - 4, 1, 1);
  if (!RM){
    const ph = Math.floor(G.clk * 10) % 4;
    const pts = [[-9, -7], [8, -5], [-7, 2], [9, -8]];
    const [sx, sy] = pts[ph];
    R(ctx, '#fffbe0', X + sx - 1, Y + sy, 3, 1);
    R(ctx, '#fffbe0', X + sx, Y + sy - 1, 1, 3);
  }
}
export function drawBooby6(kind, x, y){
  const X = Math.round(x), Y = Math.round(y);
  if (kind === 'trombone'){
    R(ctx, '#140c10', X - 6, Y - 5, 12, 8);
    R(ctx, '#7e8c9a', X - 5, Y - 4, 10, 6);
    R(ctx, '#dbe8f4', X - 5, Y - 4, 8, 2);
    R(ctx, '#1d7a4e', X - 3, Y - 2, 6, 2);
    R(ctx, '#ffffff', X - 4, Y - 4, 2, 1);
  } else if (kind === 'formulaire'){
    R(ctx, '#140c10', X - 7, Y - 6, 14, 10);
    R(ctx, '#f6ebd0', X - 6, Y - 5, 12, 8);
    R(ctx, '#d4c094', X - 6, Y + 1, 12, 2);
    R(ctx, '#d82838', X - 4, Y - 3, 8, 2);
    R(ctx, '#6e5c48', X - 4, Y, 6, 1);
  } else if (kind === 'mite'){
    const fl = RM ? 0 : (Math.floor(G.clk * 14) % 2);
    R(ctx, '#18100c', X - 7, Y - 5 - fl, 6, 6); R(ctx, '#b8a68a', X - 6, Y - 4 - fl, 4, 4); R(ctx, '#e6d8be', X - 5, Y - 3 - fl, 2, 2);
    R(ctx, '#18100c', X + 1, Y - 5 - fl, 6, 6); R(ctx, '#b8a68a', X + 2, Y - 4 - fl, 4, 4); R(ctx, '#e6d8be', X + 3, Y - 3 - fl, 2, 2);
    R(ctx, '#382a1e', X - 1, Y - 6, 2, 7);
  } else if (kind === 'refus'){
    R(ctx, '#14080a', X - 7, Y - 5, 14, 9);
    R(ctx, '#9e1c28', X - 6, Y - 4, 12, 7);
    R(ctx, '#e03c4c', X - 6, Y - 4, 12, 2);
    T(ctx, 'NON', X, Y - .3, 4.0, '#fff8e0', 'center', null, '700');
  } else {
    const bob = RM ? 0 : Math.round(Math.sin(G.clk * 8));
    R(ctx, '#282420', X - 6, Y - 5 + bob, 12, 8);
    R(ctx, '#9c958a', X - 5, Y - 4 + bob, 10, 6);
    R(ctx, '#cec8be', X - 4, Y - 5 + bob, 8, 5);
    R(ctx, '#14100e', X - 3, Y - 2 + bob, 2, 2); R(ctx, '#14100e', X + 1, Y - 2 + bob, 2, 2);
    R(ctx, '#ffffff', X - 3, Y - 2 + bob, 1, 1); R(ctx, '#ffffff', X + 1, Y - 2 + bob, 1, 1);
  }
}
export function drawCup6(cup, isHover, isPick){
  const X = Math.round(cup.x), baseY = Math.round(cup.y), Y = Math.round(cup.y - cup.lift);

  // 1. Traînées de vitesse façon Sega Mega Drive pendant le mélange rapide
  if (cup.trail && cup.trail.length && P6.phase === 'shuffle'){
    cup.trail.forEach((pt, idx) => {
      const a = (idx + 1) * .11;
      const tx = Math.round(pt.x), ty = Math.round(pt.y);
      R(ctx, `rgba(232,96,120,${a.toFixed(2)})`, tx - 9, ty - 22, 18, 22);
      R(ctx, `rgba(244,200,72,${(a * .9).toFixed(2)})`, tx - 10, ty - 3, 20, 3);
    });
  }

  // 2. Ombre elliptique douce à 3 niveaux sur le tapis vert
  const shA = clamp(.48 - cup.lift * .012, .14, .48);
  const shW = Math.round(28 - cup.lift * .18);
  R(ctx, `rgba(3,16,8,${(shA * .45).toFixed(2)})`, X - (shW >> 1) - 1, baseY + 1, shW + 2, 5);
  R(ctx, `rgba(3,16,8,${shA.toFixed(2)})`, X - (shW >> 1) + 1, baseY + 1, shW - 2, 4);
  R(ctx, `rgba(3,16,8,${(shA * .55).toFixed(2)})`, X - (shW >> 1) + 3, baseY + 5, shW - 6, 2);

  // 3. Contenu visible dessous si le gobelet est soulevé
  if (cup.lift > 3){
    if (cup.hasSeal) drawSeal6(X, baseY + 1);
    else if (P6.phase === 'reveal' && cup === P6.pickedCup) drawBooby6(cup.booby.kind, X, baseY + 1);
  }

  // 4. Halo radial doré de sélection au survol + flèche arcade rebondissante
  if (isHover && isPick){
    const glow = RM ? .36 : (.30 + .12 * Math.sin(G.clk * 11));
    p6Glow(X, Y - 13, 22, `rgba(255,234,126,${glow.toFixed(3)})`, `rgba(255,198,64,${(glow * .32).toFixed(3)})`);
    const abob = RM ? 0 : Math.round(Math.sin(G.clk * 10) * 1.5);
    T(ctx, '▼', X, Y - 33 + abob, 5.2, '#fff088', 'center', '#16060c', '700');
  }

  // 5. Gobelet 16-bit Mega Drive : laque cramoisie 5 tons, anneaux d'or & reflet du tapis vert
  R(ctx, '#16060c', X - 4, Y - 28, 8, 4);
  R(ctx, '#9a6418', X - 3, Y - 27, 6, 3);
  R(ctx, '#f4c848', X - 3, Y - 27, 4, 2);
  R(ctx, '#fffbe0', X - 2, Y - 27, 2, 1);

  R(ctx, '#16060c', X - 9, Y - 24, 18, 6);
  R(ctx, '#16060c', X - 10, Y - 18, 20, 8);
  R(ctx, '#16060c', X - 11, Y - 10, 22, 10);
  R(ctx, '#16060c', X - 13, Y - 2, 26, 5);

  const bands = [
    [Y - 23, 5, 8],
    [Y - 18, 8, 9],
    [Y - 10, 8, 10]
  ];
  for (const [by, bh, hw] of bands){
    R(ctx, '#581226', X - hw, by, hw * 2, bh);
    R(ctx, '#901e3a', X - hw + 1, by, hw * 2 - 4, bh);
    R(ctx, '#cc3652', X - hw + 2, by, 5, bh);
    R(ctx, '#f26e84', X - hw + 3, by, 2, bh);
    R(ctx, '#ffe0e6', X - hw + 3, by + 1, 1, bh - 1);
    R(ctx, '#380a16', X + hw - 4, by, 4, bh);
    R(ctx, '#721c34', X + hw - 1, by, 1, bh);
  }

  // Anneau doré supérieur
  R(ctx, '#784810', X - 8, Y - 23, 16, 2);
  R(ctx, '#f4c848', X - 8, Y - 23, 12, 1);
  R(ctx, '#fffad0', X - 6, Y - 23, 4, 1);

  // Ceinture centrale ouvragée + losange rubis serti
  R(ctx, '#16060c', X - 10, Y - 14, 20, 4);
  R(ctx, '#784810', X - 9, Y - 13, 18, 2);
  R(ctx, '#f4c848', X - 9, Y - 13, 13, 2);
  R(ctx, '#fff8bc', X - 7, Y - 13, 5, 1);
  R(ctx, '#fffad0', X - 1, Y - 14, 2, 4);
  R(ctx, '#c82034', X - 1, Y - 13, 2, 2);

  // Rebord inférieur évasé en laiton massif + reflet vert du tapis dessous
  R(ctx, '#64380c', X - 12, Y - 1, 24, 3);
  R(ctx, isHover && isPick ? '#fff290' : '#f4c848', X - 12, Y - 1, 19, 2);
  R(ctx, '#fffbe0', X - 10, Y - 1, 6, 1);
  R(ctx, 'rgba(64,196,120,.42)', X - 11, Y + 1, 22, 1);

  // 6. Médaillon arcade numéroté 1..N sous le gobelet pendant le choix
  if (isPick){
    const by = baseY + 12;
    R(ctx, '#14080c', X - 7, by - 6, 14, 12);
    R(ctx, isHover ? '#f4c848' : '#9a6418', X - 6, by - 5, 12, 10);
    R(ctx, isHover ? '#fff8c8' : '#f6ebd0', X - 5, by - 4, 10, 8);
    R(ctx, isHover ? '#ffffff' : '#fffdf0', X - 5, by - 4, 10, 1);
    T(ctx, String(cup.slot + 1), X, by + .5, 6.4, '#1a0a10', 'center', null, '700');
  }
}
export function drawAtmosphere6(){
  // Vignettage théâtral chaleureux + très légères scanlines 16-bit
  const vg = ctx.createRadialGradient(W * S * .5, H * S * .52, H * S * .38, W * S * .5, H * S * .5, W * S * .68);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(12,4,10,.30)');
  ctx.fillStyle = vg; ctx.fillRect(0, 0, W * S, H * S);
  ctx.fillStyle = 'rgba(10,4,16,.036)';
  for (let sy = 0; sy < H * S; sy += 2) ctx.fillRect(0, sy, W * S, 1);
}
