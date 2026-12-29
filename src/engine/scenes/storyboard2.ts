import type { RenderOptions } from '../../types/storyboard';
import {
  CANVAS_W,
  CANVAS_H,
  clamp,
  easeInOutCubic,
  easeOutBack,
  easeOutCubic,
  fillRoundRect,
  lerp,
  lerpColor,
  prog,
  seededRand,
  drawAerialTree,
  drawLabel,
  drawRain,
  drawRedCross,
  drawCheckMark,
} from '../drawUtils';

// Storyboard 2: From Farmland to Town (60s, aerial bird's-eye flat vector view)
export function renderStoryboard2(
  ctx: CanvasRenderingContext2D,
  t: number,
  options: RenderOptions
): void {
  const showLabels = options.showLabels;

  // Determine rewind/planning wipe in Scene 6 (52..60)
  const planWipe = t >= 52 ? easeInOutCubic(prog(t, 52.2, 54.4)) : 0;

  // Draw the evolving land-use state (Scenes 1..5)
  drawEvolvingLandscape(ctx, Math.min(t, 52), showLabels && t < 52.6);

  // Scene 6: Smooth diagonal wipe back to planned green landscape
  if (planWipe > 0) {
    ctx.save();
    ctx.beginPath();
    const wipeX = lerp(-200, CANVAS_W + 200, planWipe);
    ctx.moveTo(0, 0);
    ctx.lineTo(wipeX, 0);
    ctx.lineTo(wipeX - 180, CANVAS_H);
    ctx.lineTo(0, CANVAS_H);
    ctx.closePath();
    ctx.clip();
    drawPlannedLandscape(ctx, t, showLabels);
    ctx.restore();

    // Clean wipe edge line
    if (planWipe > 0.01 && planWipe < 0.99) {
      ctx.save();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(wipeX, 0);
      ctx.lineTo(wipeX - 180, CANVAS_H);
      ctx.stroke();
      ctx.restore();
    }
  }
}

function drawEvolvingLandscape(
  ctx: CanvasRenderingContext2D,
  t: number,
  showLabels: boolean
): void {
  // Subtle drone pan in Scene 1
  const panP = prog(t, 0, 10);
  const camX = t < 10 ? lerp(-28, 22, easeInOutCubic(panP)) : lerp(22, 0, easeOutCubic(prog(t, 10, 14)));
  const camY = t < 10 ? lerp(-14, 10, easeInOutCubic(panP)) : lerp(10, 0, easeOutCubic(prog(t, 10, 14)));
  const camScale = t < 10 ? lerp(1.05, 1.01, easeInOutCubic(panP)) : 1.0;

  ctx.save();
  ctx.translate(CANVAS_W / 2, CANVAS_H / 2);
  ctx.scale(camScale, camScale);
  ctx.translate(-CANVAS_W / 2 + camX, -CANVAS_H / 2 + camY);

  // Base meadow ground
  const urbanGreyMix = prog(t, 30, 44);
  ctx.fillStyle = lerpColor('#9bc26c', '#a9b0a6', urbanGreyMix * 0.55);
  ctx.fillRect(-60, -60, CANVAS_W + 120, CANVAS_H + 120);

  // Soft topographic contours in top-left forest hill
  ctx.fillStyle = lerpColor('#8cb55d', '#a69a82', prog(t, 12, 18) * 0.55);
  ctx.beginPath();
  ctx.ellipse(270, 290, 390, 250, -0.18, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = lerpColor('#7aa34f', '#9c6e44', prog(t, 13, 19) * 0.6);
  ctx.beginPath();
  ctx.ellipse(250, 270, 280, 165, -0.18, 0, Math.PI * 2);
  ctx.fill();

  // Bare slope & erosion gully (Scene 2: 12..20)
  const erosionP = prog(t, 13.5, 19.5);
  if (erosionP > 0) {
    ctx.save();
    ctx.globalAlpha = erosionP;
    ctx.fillStyle = '#9c6e44';
    ctx.beginPath();
    ctx.ellipse(390, 360, 150, 82, 0.25, 0, Math.PI * 2);
    ctx.fill();

    // Flowing brown streaks & gully downhill
    ctx.strokeStyle = '#6f4827';
    ctx.lineWidth = lerp(4, 14, erosionP);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(310, 290);
    ctx.quadraticCurveTo(370, 345, lerp(310, 480, erosionP), lerp(290, 435, erosionP));
    ctx.stroke();
    ctx.strokeStyle = '#b68356';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(355, 295);
    ctx.quadraticCurveTo(405, 340, lerp(355, 515, erosionP), lerp(295, 415, erosionP));
    ctx.stroke();
    ctx.restore();
  }

  // Winding river along bottom-right
  const floodMix = prog(t, 44, 50);
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  // River bank
  ctx.strokeStyle = '#8b9970';
  ctx.lineWidth = 108;
  ctx.beginPath();
  ctx.moveTo(1480, -40);
  ctx.bezierCurveTo(1540, 220, 1360, 460, 1530, 690);
  ctx.bezierCurveTo(1660, 860, 1540, 990, 1460, 1140);
  ctx.stroke();

  // River water
  ctx.strokeStyle = lerpColor('#3988b8', '#2a6f9e', floodMix * 0.4);
  ctx.lineWidth = lerp(74, 92, floodMix);
  ctx.beginPath();
  ctx.moveTo(1480, -40);
  ctx.bezierCurveTo(1540, 220, 1360, 460, 1530, 690);
  ctx.bezierCurveTo(1660, 860, 1540, 990, 1460, 1140);
  ctx.stroke();

  // Animated water shimmer lines
  ctx.strokeStyle = 'rgba(255,255,255,0.28)';
  ctx.lineWidth = 4;
  ctx.setLineDash([28, 36]);
  ctx.lineDashOffset = -t * 42;
  ctx.beginPath();
  ctx.moveTo(1480, -40);
  ctx.bezierCurveTo(1540, 220, 1360, 460, 1530, 690);
  ctx.bezierCurveTo(1660, 860, 1540, 990, 1460, 1140);
  ctx.stroke();
  ctx.restore();

  // Crop field patches (rows)
  const fields = [
    { x: 640, y: 170, w: 300, h: 210, c1: '#75b557', c2: '#5c9c43' },
    { x: 965, y: 170, w: 280, h: 210, c1: '#a2bf55', c2: '#89a841' },
    { x: 240, y: 610, w: 340, h: 230, c1: '#6eb053', c2: '#56943e' },
    { x: 610, y: 610, w: 320, h: 230, c1: '#8bbf54', c2: '#73a33e' },
    { x: 960, y: 610, w: 310, h: 230, c1: '#64a34c', c2: '#4d8739' },
  ];

  // Fields dissolve into grey plots during Scene 4 (30..40)
  const plotMix = easeInOutCubic(prog(t, 30.5, 36.5));
  fields.forEach((f, idx) => {
    fillRoundRect(
      ctx,
      f.x,
      f.y,
      f.w,
      f.h,
      12,
      lerpColor(f.c1, '#b8bdc0', plotMix),
      lerpColor('#557f3d', '#6d7378', plotMix),
      3
    );

    // Crop rows
    if (plotMix < 0.92) {
      ctx.save();
      ctx.globalAlpha = 1 - plotMix;
      ctx.strokeStyle = f.c2;
      ctx.lineWidth = 7;
      for (let ry = f.y + 24; ry < f.y + f.h - 14; ry += 22) {
        ctx.beginPath();
        ctx.moveTo(f.x + 14, ry);
        ctx.lineTo(f.x + f.w - 14, ry);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Divided plot grid + boundary stones (Scene 4)
    if (plotMix > 0.15) {
      ctx.save();
      ctx.globalAlpha = plotMix;
      ctx.strokeStyle = '#5c6369';
      ctx.lineWidth = 3;
      const cols = 3;
      const rows = 2;
      const pw = f.w / cols;
      const ph = f.h / rows;
      for (let c = 1; c < cols; c++) {
        ctx.beginPath();
        ctx.moveTo(f.x + c * pw, f.y);
        ctx.lineTo(f.x + c * pw, f.y + f.h);
        ctx.stroke();
      }
      for (let r = 1; r < rows; r++) {
        ctx.beginPath();
        ctx.moveTo(f.x, f.y + r * ph);
        ctx.lineTo(f.x + f.w, f.y + r * ph);
        ctx.stroke();
      }
      // Boundary stones
      ctx.fillStyle = '#f2f3f0';
      for (let c = 0; c <= cols; c++) {
        for (let r = 0; r <= rows; r++) {
          ctx.beginPath();
          ctx.arc(f.x + c * pw, f.y + r * ph, 4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Houses / apartments appearing inside plots
      const houseAppear = easeOutBack(prog(t, 33 + idx * 0.7, 36.5 + idx * 0.7));
      if (houseAppear > 0.05) {
        for (let c = 0; c < cols; c++) {
          for (let r = 0; r < rows; r++) {
            if ((c + r + idx) % 2 === 0 || t > 38) {
              const hx = f.x + c * pw + pw * 0.5;
              const hy = f.y + r * ph + ph * 0.5;
              const isApt = (idx === 1 || idx === 3) && c === 1;
              ctx.save();
              ctx.translate(hx, hy);
              ctx.scale(houseAppear, houseAppear);
              if (isApt) {
                fillRoundRect(ctx, -28, -32, 56, 64, 5, '#7e878f', '#4e565c', 2);
                ctx.fillStyle = '#b9c4cc';
                ctx.fillRect(-18, -22, 14, 10);
                ctx.fillRect(4, -22, 14, 10);
                ctx.fillRect(-18, -4, 14, 10);
                ctx.fillRect(4, -4, 14, 10);
                ctx.fillRect(-18, 14, 14, 10);
                ctx.fillRect(4, 14, 14, 10);
              } else {
                fillRoundRect(ctx, -22, -18, 44, 36, 4, '#d98a5b', '#6d4c3b', 2);
                ctx.fillStyle = '#b86c42';
                ctx.beginPath();
                ctx.moveTo(-24, -18);
                ctx.lineTo(0, -18);
                ctx.lineTo(0, 18);
                ctx.lineTo(-24, 18);
                ctx.closePath();
                ctx.fill();
              }
              ctx.restore();
            }
          }
        }
      }
      ctx.restore();
    }
  });

  // New cleared crop rows appearing on the forest edge (Scene 2: 12..19)
  const clearedCrops = prog(t, 12.5, 17);
  if (clearedCrops > 0 && urbanGreyMix < 0.85) {
    ctx.save();
    ctx.globalAlpha = clearedCrops * (1 - urbanGreyMix * 0.7);
    fillRoundRect(ctx, 300, 170, 260, 180, 10, '#8ec25b', '#5d8b37', 2.5);
    ctx.strokeStyle = '#629c3a';
    ctx.lineWidth = 6;
    for (let ry = 192; ry < 336; ry += 20) {
      ctx.beginPath();
      ctx.moveTo(316, ry);
      ctx.lineTo(316 + 228 * clearedCrops, ry);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Pond (shrinks & fills with grey concrete in Scene 5: 42..47)
  const pondFill = easeInOutCubic(prog(t, 42.5, 47));
  ctx.save();
  ctx.translate(1200, 770);
  // Concrete filling ring
  if (pondFill > 0.05) {
    ctx.fillStyle = '#8b9296';
    ctx.beginPath();
    ctx.ellipse(0, 0, 118, 86, -0.15, 0, Math.PI * 2);
    ctx.fill();
  }
  const pr = 1 - pondFill * 0.88;
  if (pr > 0.08) {
    ctx.fillStyle = '#669966';
    ctx.beginPath();
    ctx.ellipse(0, 0, 118 * pr, 86 * pr, -0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#3988b8';
    ctx.beginPath();
    ctx.ellipse(0, 0, 98 * pr, 68 * pr, -0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.beginPath();
    ctx.ellipse(-22 * pr, -16 * pr, 36 * pr, 14 * pr, -0.25, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Traditional Village huts cluster (center-bottom-left)
  const huts = [
    { x: 1080, y: 245, s: 1.0 },
    { x: 1145, y: 280, s: 0.9 },
    { x: 1030, y: 310, s: 0.88 },
    { x: 1190, y: 235, s: 0.8 },
  ];
  huts.forEach((h) => {
    ctx.save();
    ctx.translate(h.x, h.y);
    ctx.scale(h.s, h.s);
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    fillRoundRect(ctx, -20, -14, 46, 36, 4, 'rgba(0,0,0,0.18)');
    fillRoundRect(ctx, -24, -18, 46, 36, 4, '#d9a46d', '#6e4e34', 2);
    ctx.fillStyle = '#c47b47';
    ctx.beginPath();
    ctx.moveTo(-26, -18);
    ctx.lineTo(0, -3);
    ctx.lineTo(24, -18);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  });

  // Expanding grey city sprawl ring (Scene 4: 34..42)
  const ringP = easeOutCubic(prog(t, 34, 42));
  if (ringP > 0) {
    ctx.save();
    ctx.strokeStyle = 'rgba(92, 99, 105, 0.55)';
    ctx.fillStyle = 'rgba(130, 136, 142, 0.14)';
    ctx.lineWidth = 8;
    ctx.setLineDash([20, 14]);
    ctx.beginPath();
    ctx.ellipse(900, 500, lerp(120, 740, ringP), lerp(90, 410, ringP), 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Forest patch (top-left) — trees fade out in Scene 2 leaving stumps
  const rng = seededRand(2026);
  for (let i = 0; i < 42; i++) {
    const tx = 95 + rng() * 450;
    const ty = 135 + rng() * 290;
    const isClearedZone = tx > 290 && ty > 160;
    const clearStart = 10.4 + ((tx - 290) / 260) * 3.8;
    const treeAlpha = isClearedZone ? 1 - prog(t, clearStart, clearStart + 0.8) : 1;
    const r = 20 + rng() * 14;
    const shades = ['#2f6f3b', '#3b7f44', '#488d4f'];
    const c = shades[i % shades.length];

    // Stump appears where tree was cleared (before crops cover it)
    if (isClearedZone && treeAlpha < 0.7 && clearedCrops < 0.85) {
      ctx.save();
      ctx.globalAlpha = 1 - clearedCrops * 0.8;
      ctx.fillStyle = '#8b5e3c';
      ctx.beginPath();
      ctx.arc(tx, ty, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#c9a277';
      ctx.beginPath();
      ctx.arc(tx, ty, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    drawAerialTree(ctx, tx, ty, r, c, treeAlpha);
  }

  // Highway drawing from left to right (Scene 3: 20..24)
  const roadP = easeInOutCubic(prog(t, 20, 24));
  if (roadP > 0) {
    const rx = lerp(-40, CANVAS_W + 60, roadP);
    ctx.save();
    ctx.beginPath();
    ctx.rect(-40, 420, rx + 40, 150);
    ctx.clip();
    // Shoulder
    ctx.fillStyle = '#8f9496';
    ctx.fillRect(-40, 444, CANVAS_W + 100, 102);
    // Asphalt
    ctx.fillStyle = '#434a50';
    ctx.fillRect(-40, 456, CANVAS_W + 100, 78);
    // Lane dashes
    ctx.strokeStyle = '#f2d36b';
    ctx.lineWidth = 5;
    ctx.setLineDash([34, 28]);
    ctx.beginPath();
    ctx.moveTo(-40, 495);
    ctx.lineTo(CANVAS_W + 60, 495);
    ctx.stroke();
    ctx.restore();

    // Moving cars on road once built
    if (roadP > 0.6) {
      const carColors = ['#d9534f', '#f0ad4e', '#e8ecee', '#4b86b4'];
      for (let i = 0; i < 4; i++) {
        const dir = i % 2 === 0 ? 1 : -1;
        const raw = ((t * (140 + i * 25) + i * 480) % (CANVAS_W + 200)) - 100;
        const cx = dir === 1 ? raw : CANVAS_W - raw;
        const cy = dir === 1 ? 474 : 514;
        fillRoundRect(ctx, cx - 22, cy - 11, 44, 22, 6, carColors[i]);
        fillRoundRect(ctx, cx - 10, cy - 8, 20, 16, 4, '#b8d7e8');
      }
    }
  }

  // Fuel station, shops, and bus stop beside highway (Scene 3: 23.5..26.5)
  const shopAppear = easeOutBack(prog(t, 23.5, 25.5));
  if (shopAppear > 0.05) {
    // Fuel station
    ctx.save();
    ctx.translate(640, 404);
    ctx.scale(shopAppear, shopAppear);
    fillRoundRect(ctx, -48, -32, 96, 60, 8, '#e8eaea', '#5a636a', 2);
    fillRoundRect(ctx, -48, -32, 96, 18, 4, '#d9534f');
    ctx.fillStyle = '#333';
    ctx.fillRect(-20, -2, 12, 16);
    ctx.fillRect(8, -2, 12, 16);
    ctx.restore();

    // Shops row
    ctx.save();
    ctx.translate(820, 404);
    ctx.scale(shopAppear, shopAppear);
    fillRoundRect(ctx, -74, -28, 46, 52, 5, '#4b86b4', '#2c4c66', 2);
    fillRoundRect(ctx, -20, -28, 46, 52, 5, '#d98a36', '#7d4d1b', 2);
    fillRoundRect(ctx, 34, -28, 46, 52, 5, '#5b9e63', '#2e5734', 2);
    ctx.restore();

    // Bus stop
    ctx.save();
    ctx.translate(985, 424);
    ctx.scale(shopAppear, shopAppear);
    fillRoundRect(ctx, -28, -14, 56, 26, 4, '#f0c44c', '#7a611a', 2);
    ctx.restore();
  }

  // Rising land price tags near road (Scene 3: 24.5..30)
  if (t >= 24.2 && t < 31.2) {
    const tagFade = Math.min(prog(t, 24.2, 25), 1 - prog(t, 30, 31.2));
    const step = Math.floor(lerp(1, 5, prog(t, 24.5, 29.5)));
    const prices = ['₹2L', '₹5L', '₹9L', '₹15L', '₹24L'];
    const pText = prices[Math.min(prices.length - 1, Math.max(0, step - 1))];
    [
      { x: 640, y: 332 },
      { x: 820, y: 332 },
      { x: 740, y: 604 },
      { x: 1020, y: 604 },
    ].forEach((pt, idx) => {
      const pop = easeOutBack(prog(t, 24.3 + idx * 0.35, 25 + idx * 0.35));
      ctx.save();
      ctx.translate(pt.x, pt.y - (step - 1) * 3);
      ctx.scale(pop, pop);
      drawLabel(ctx, `${pText} ↑`, 0, 0, {
        alpha: tagFade,
        bg: '#1c2620',
        fg: '#ffd75e',
        border: '#ffd75e',
        size: 22,
      });
      ctx.restore();
    });
  }

  // Factory and mine (Scene 5: 42..46)
  const indAppear = easeOutBack(prog(t, 42, 44.5));
  if (indAppear > 0.05) {
    // Factory near highway & river
    ctx.save();
    ctx.translate(1290, 360);
    ctx.scale(indAppear, indAppear);
    fillRoundRect(ctx, -78, -56, 156, 98, 8, '#6f777d', '#3e454a', 3);
    // Sawtooth roof
    ctx.fillStyle = '#565e64';
    ctx.beginPath();
    ctx.moveTo(-78, -56);
    ctx.lineTo(-26, -86);
    ctx.lineTo(-26, -56);
    ctx.lineTo(26, -86);
    ctx.lineTo(26, -56);
    ctx.lineTo(78, -86);
    ctx.lineTo(78, -56);
    ctx.closePath();
    ctx.fill();
    // Smokestacks
    ctx.fillStyle = '#40454a';
    ctx.fillRect(46, -120, 18, 60);
    ctx.fillRect(18, -110, 18, 50);
    // Smoke puffs
    for (let s = 0; s < 3; s++) {
      const sp = ((t * 0.8 + s * 0.35) % 1);
      ctx.fillStyle = `rgba(95, 95, 98, ${(1 - sp) * 0.55})`;
      ctx.beginPath();
      ctx.arc(55 + sp * 45, -130 - sp * 40, 12 + sp * 18, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Open-pit Mine on top-left cleared slope
    ctx.save();
    ctx.translate(220, 740);
    ctx.scale(indAppear, indAppear);
    ctx.fillStyle = '#8b684c';
    ctx.beginPath();
    ctx.ellipse(0, 0, 108, 72, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#6c4f38';
    ctx.beginPath();
    ctx.ellipse(0, 0, 78, 48, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#4a3626';
    ctx.beginPath();
    ctx.ellipse(0, 0, 44, 24, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Storm rain & blue flood layer across streets (Scene 5: 44..52)
  const stormP = prog(t, 44, 49.5);
  if (stormP > 0) {
    // Flood pooling on asphalt road & concrete plots
    ctx.save();
    ctx.globalAlpha = stormP * 0.7;
    ctx.fillStyle = '#2d8fd4';
    ctx.fillRect(-40, 456, CANVAS_W + 100, 78);
    // Expanding flood puddles
    ctx.beginPath();
    ctx.ellipse(760, 620, 180 * stormP, 48 * stormP, 0, 0, Math.PI * 2);
    ctx.ellipse(1060, 700, 150 * stormP, 52 * stormP, 0.15, 0, Math.PI * 2);
    ctx.ellipse(1310, 560, 130 * stormP, 40 * stormP, -0.2, 0, Math.PI * 2);
    ctx.fill();
    // Runoff ripples
    ctx.strokeStyle = 'rgba(255,255,255,0.45)';
    ctx.lineWidth = 3;
    for (let i = 0; i < 4; i++) {
      const rp = ((t * 1.4 + i * 0.28) % 1);
      ctx.beginPath();
      ctx.ellipse(760 + i * 110, 495, 18 + rp * 42, 8 + rp * 18, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    // Wildlife migration path stopped at road with red cross
    const animalA = easeOutCubic(prog(t, 45.5, 47));
    if (animalA > 0) {
      ctx.save();
      ctx.globalAlpha = animalA;
      ctx.strokeStyle = '#ffd166';
      ctx.lineWidth = 6;
      ctx.setLineDash([12, 10]);
      ctx.beginPath();
      ctx.moveTo(460, 310);
      ctx.lineTo(460, 444);
      ctx.moveTo(460, 550);
      ctx.lineTo(460, 670);
      ctx.stroke();
      ctx.setLineDash([]);

      // Simple deer/wildlife circle icon
      fillRoundRect(ctx, 430, 386, 60, 42, 20, '#fff7e0', '#8f6428', 3);
      ctx.fillStyle = '#8f6428';
      ctx.beginPath();
      ctx.arc(460, 408, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(454, 398);
      ctx.lineTo(446, 388);
      ctx.moveTo(466, 398);
      ctx.lineTo(474, 388);
      ctx.strokeStyle = '#8f6428';
      ctx.lineWidth = 3;
      ctx.stroke();

      drawRedCross(ctx, 460, 495, 58, animalA);
      ctx.restore();
    }

    // Dark storm wash & rain overlay
    ctx.fillStyle = `rgba(22, 34, 48, ${stormP * 0.28})`;
    ctx.fillRect(-60, -60, CANVAS_W + 120, CANVAS_H + 120);
    drawRain(ctx, t, 0, 0, CANVAS_W, CANVAS_H, 120, 'rgba(190, 224, 250, 0.62)');
  }

  // Labels per scene
  if (showLabels) {
    if (t < 10) {
      const a = prog(t, 1.0, 2.2) * (1 - prog(t, 9.2, 10));
      drawLabel(ctx, 'Forest Patch', 290, 240, { alpha: a, dotColor: '#3b7f44' });
      drawLabel(ctx, 'Crop Fields', 790, 275, { alpha: a, dotColor: '#5c9c43' });
      drawLabel(ctx, 'Village', 1110, 210, { alpha: a, dotColor: '#c47b47' });
      drawLabel(ctx, 'Pond', 1200, 770, { alpha: a, dotColor: '#3988b8' });
      drawLabel(ctx, 'River', 1520, 470, { alpha: a, dotColor: '#3988b8' });
    } else if (t < 20) {
      const a = prog(t, 10.6, 11.6) * (1 - prog(t, 19.2, 20));
      drawLabel(ctx, 'Cleared Stumps', 340, 240, { alpha: a, dotColor: '#8b5e3c' });
      drawLabel(ctx, 'New Crop Rows', 430, 315, { alpha: a, dotColor: '#629c3a' });
      drawLabel(ctx, 'Erosion Gully', 450, 445, { alpha: a, dotColor: '#9c6e44' });
    } else if (t < 30) {
      const a = prog(t, 21.5, 22.8) * (1 - prog(t, 29.2, 30));
      drawLabel(ctx, 'New Highway', 360, 495, { alpha: a, dotColor: '#434a50' });
      drawLabel(ctx, 'Fuel Station', 640, 440, { alpha: a, dotColor: '#d9534f' });
      drawLabel(ctx, 'Shops', 820, 440, { alpha: a, dotColor: '#d98a36' });
      drawLabel(ctx, 'Bus Stop', 990, 460, { alpha: a, dotColor: '#f0c44c' });
    } else if (t < 42) {
      const a = prog(t, 31.8, 33.2) * (1 - prog(t, 41.2, 42));
      drawLabel(ctx, 'Subdivided Plots', 410, 725, { alpha: a, dotColor: '#6d7378' });
      drawLabel(ctx, 'Apartment Blocks', 1105, 260, { alpha: a, dotColor: '#7e878f' });
      drawLabel(ctx, 'Expanding City Ring', 900, 915, { alpha: a, dotColor: '#5c6369' });
    } else if (t < 52) {
      const a = prog(t, 43.2, 44.5);
      drawLabel(ctx, 'Factory', 1290, 260, { alpha: a, dotColor: '#565e64' });
      drawLabel(ctx, 'Mine', 220, 740, { alpha: a, dotColor: '#6c4f38' });
      drawLabel(ctx, 'Pond Filled', 1200, 770, { alpha: a, dotColor: '#8b9296' });
      drawLabel(ctx, 'Street Flooding', 760, 560, { alpha: a, dotColor: '#2d8fd4' });
      drawLabel(ctx, 'Habitat Split', 460, 345, { alpha: a, dotColor: '#d93832' });
    }
  }

  ctx.restore();
}

function drawPlannedLandscape(
  ctx: CanvasRenderingContext2D,
  t: number,
  showLabels: boolean
): void {
  // Lush planned green base
  ctx.fillStyle = '#9ac771';
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  // Terraced slopes with trees (top-left)
  const terraceP = easeOutCubic(prog(t, 53.2, 55.2));
  const terraces = [
    { rx: 380, ry: 235, c: '#7fb356' },
    { rx: 300, ry: 180, c: '#659c42' },
    { rx: 220, ry: 125, c: '#4c8635' },
  ];
  terraces.forEach((tr) => {
    ctx.fillStyle = tr.c;
    ctx.beginPath();
    ctx.ellipse(310, 295, tr.rx, tr.ry, -0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.45)';
    ctx.lineWidth = 4;
    ctx.stroke();
  });

  const rng = seededRand(8801);
  for (let i = 0; i < 36; i++) {
    const a = rng() * Math.PI * 2;
    const rad = Math.sqrt(rng()) * 1.0;
    const tx = 310 + Math.cos(a) * rad * 280;
    const ty = 295 + Math.sin(a) * rad * 165;
    drawAerialTree(ctx, tx, ty, 20 + rng() * 11, i % 2 === 0 ? '#2f723c' : '#3d8646', terraceP);
  }

  // Protected farmland zone (bottom-left & center-left)
  fillRoundRect(ctx, 180, 560, 560, 320, 24, '#79b858', '#2d6b34', 6);
  ctx.strokeStyle = '#5c9c43';
  ctx.lineWidth = 7;
  for (let ry = 595; ry < 860; ry += 28) {
    ctx.beginPath();
    ctx.moveTo(210, ry);
    ctx.lineTo(710, ry);
    ctx.stroke();
  }

  // River
  ctx.save();
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#79a86d';
  ctx.lineWidth = 114;
  ctx.beginPath();
  ctx.moveTo(1500, -40);
  ctx.bezierCurveTo(1550, 240, 1380, 480, 1540, 700);
  ctx.bezierCurveTo(1660, 860, 1540, 990, 1460, 1140);
  ctx.stroke();
  ctx.strokeStyle = '#338ec4';
  ctx.lineWidth = 76;
  ctx.stroke();
  ctx.restore();

  // Compact planned town (top-center)
  fillRoundRect(ctx, 760, 200, 460, 280, 26, '#c7ccd0', '#4f5a61', 5);
  // Green courtyard inside compact town
  fillRoundRect(ctx, 930, 285, 120, 110, 16, '#5ea155', '#3d7438', 3);
  const blocks = [
    { x: 790, y: 230, w: 110, h: 72 },
    { x: 790, y: 325, w: 110, h: 120 },
    { x: 930, y: 225, w: 120, h: 42 },
    { x: 930, y: 412, w: 120, h: 42 },
    { x: 1080, y: 230, w: 110, h: 100 },
    { x: 1080, y: 350, w: 110, h: 100 },
  ];
  blocks.forEach((b) => {
    fillRoundRect(ctx, b.x, b.y, b.w, b.h, 8, '#7e888f', '#465057', 2.5);
    ctx.fillStyle = '#c5d4dc';
    ctx.fillRect(b.x + 16, b.y + 16, b.w - 32, 12);
    if (b.h > 65) ctx.fillRect(b.x + 16, b.y + 38, b.w - 32, 12);
  });

  // Green belt ring around compact town
  ctx.save();
  ctx.strokeStyle = '#387d44';
  ctx.lineWidth = 22;
  ctx.beginPath();
  ctx.roundRect(724, 166, 532, 348, 42);
  ctx.stroke();
  ctx.restore();

  // Wetland & Restored Pond (bottom-right-center)
  ctx.fillStyle = '#5c9d64';
  ctx.beginPath();
  ctx.ellipse(1150, 735, 220, 145, -0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#338ec4';
  ctx.beginPath();
  ctx.ellipse(1150, 735, 145, 95, -0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.28)';
  ctx.beginPath();
  ctx.ellipse(1110, 705, 54, 18, -0.2, 0, Math.PI * 2);
  ctx.fill();

  // Reeds & wetland trees
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    drawAerialTree(
      ctx,
      1150 + Math.cos(a) * 185,
      735 + Math.sin(a) * 120,
      16,
      '#2e7d47',
      terraceP
    );
  }

  // Clean wildlife corridor bridge over road
  ctx.fillStyle = '#4e565c';
  ctx.fillRect(0, 504, CANVAS_W, 40);
  ctx.strokeStyle = '#f2d36b';
  ctx.lineWidth = 3;
  ctx.setLineDash([22, 18]);
  ctx.beginPath();
  ctx.moveTo(0, 524);
  ctx.lineTo(CANVAS_W, 524);
  ctx.stroke();
  ctx.setLineDash([]);
  // Green wildlife overpass
  fillRoundRect(ctx, 410, 488, 96, 72, 12, '#4c9452', '#26592d', 3);
  drawCheckMark(ctx, 458, 524, 34, '#ffffff');

  if (showLabels) {
    const a = prog(t, 54.0, 55.4);
    drawLabel(ctx, 'Terraced Forest Slopes', 310, 220, { alpha: a, dotColor: '#2f723c' });
    drawLabel(ctx, 'Compact Town', 990, 340, { alpha: a, dotColor: '#4f5a61' });
    drawLabel(ctx, 'Green Belt', 990, 148, { alpha: a, dotColor: '#387d44' });
    drawLabel(ctx, 'Protected Farmland', 460, 720, { alpha: a, dotColor: '#5c9c43' });
    drawLabel(ctx, 'Restored Pond & Wetland', 1150, 735, { alpha: a, dotColor: '#338ec4' });
    drawLabel(ctx, 'Wildlife Crossing', 458, 456, { alpha: a, dotColor: '#4c9452' });
  }
}
