import type { RenderOptions } from '../../types/storyboard';
import {
  CANVAS_W,
  CANVAS_H,
  easeInOutCubic,
  easeOutBack,
  easeOutCubic,
  fillRoundRect,
  lerp,
  prog,
  seededRand,
  drawArrow,
  drawCloud,
  drawFish,
  drawFrog,
  drawLabel,
  drawRain,
  drawRedCross,
  drawRiceStalk,
  drawSideTree,
  drawSun,
} from '../drawUtils';

// Storyboard 6: Life in a Rice Field (60s flooded paddy cut-away animation)
export function renderStoryboard6(
  ctx: CanvasRenderingContext2D,
  t: number,
  options: RenderOptions
): void {
  const showLabels = options.showLabels;
  // Bright sky
  const sky = ctx.createLinearGradient(0, 0, 0, 520);
  sky.addColorStop(0, '#9bd4f0');
  sky.addColorStop(1, '#e3f4fa');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  drawSun(ctx, 1680, 225, 58, t);
  drawCloud(ctx, 310 + t * 10, 195, 1.0);
  drawCloud(ctx, 1180 + t * 8, 175, 0.9);

  // Flooded water layer (y=520..735)
  ctx.fillStyle = '#3b95c4';
  ctx.fillRect(0, 520, CANVAS_W, 215);
  // Water shimmer line
  ctx.strokeStyle = 'rgba(255,255,255,0.55)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  for (let x = 0; x <= CANVAS_W; x += 60) {
    const wy = 522 + Math.sin(x * 0.02 + t * 3) * 4;
    if (x === 0) ctx.moveTo(x, wy);
    else ctx.lineTo(x, wy);
  }
  ctx.stroke();

  // Soil layer beneath paddy water (y=735..1080)
  ctx.fillStyle = '#7a5234';
  ctx.fillRect(0, 735, CANVAS_W, 345);
  ctx.fillStyle = '#5e3c24';
  ctx.fillRect(0, 880, CANVAS_W, 200);

  // Floating Azolla green patches
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = '#5db84f';
    ctx.beginPath();
    ctx.ellipse(240 + i * 280 + Math.sin(t + i) * 14, 525, 42, 10, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Background rice stalks across paddy
  if (t < 10 || t >= 52) {
    for (let i = 0; i < 12; i++) {
      drawRiceStalk(ctx, 130 + i * 155, 735, 315 + (i % 2) * 32, Math.sin(t * 2 + i) * 8, '#4c9e45');
    }
  }

  if (t < 10) {
    renderS1MeetEcosystem(ctx, t, showLabels);
  } else if (t < 20) {
    renderS2FoodChain(ctx, t, showLabels);
  } else if (t < 30) {
    renderS3EnergyPyramid(ctx, t, showLabels);
  } else if (t < 42) {
    renderS4NutrientCycle(ctx, t, showLabels);
  } else if (t < 52) {
    renderS5WebBreaks(ctx, t, showLabels);
  } else {
    renderS6HealthyFarm(ctx, t, showLabels);
  }
}

function drawGrasshopper(ctx: CanvasRenderingContext2D, x: number, y: number, scale = 1): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#70b338';
  ctx.beginPath();
  ctx.ellipse(0, 0, 26, 10, -0.15, 0, Math.PI * 2);
  ctx.fill();
  // Head
  ctx.beginPath();
  ctx.arc(24, -6, 10, 0, Math.PI * 2);
  ctx.fill();
  // Back jumping leg
  ctx.strokeStyle = '#4e8522';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-6, 0);
  ctx.lineTo(-26, -24);
  ctx.lineTo(-42, 10);
  ctx.stroke();
  ctx.restore();
}

function drawSnake(ctx: CanvasRenderingContext2D, x: number, y: number, scale = 1, t = 0): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.strokeStyle = '#536e3b';
  ctx.lineWidth = 14;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-48, 8);
  ctx.quadraticCurveTo(-18, -22 + Math.sin(t * 4) * 6, 14, 6);
  ctx.quadraticCurveTo(36, 22, 48, -10);
  ctx.stroke();
  ctx.fillStyle = '#3c5228';
  ctx.beginPath();
  ctx.arc(50, -14, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawEagle(ctx: CanvasRenderingContext2D, x: number, y: number, scale = 1, t = 0): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  const flap = Math.sin(t * 6) * 14;
  ctx.strokeStyle = '#5a3a22';
  ctx.lineWidth = 12;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-68, -12 + flap);
  ctx.quadraticCurveTo(-28, -38, 0, -6);
  ctx.quadraticCurveTo(28, -38, 68, -12 + flap);
  ctx.stroke();
  ctx.fillStyle = '#f2efe9';
  ctx.beginPath();
  ctx.arc(0, -12, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e0a926';
  ctx.beginPath();
  ctx.moveTo(10, -12);
  ctx.lineTo(24, -6);
  ctx.lineTo(10, -2);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function renderS1MeetEcosystem(ctx: CanvasRenderingContext2D, t: number, showLabels: boolean): void {
  // Light rain shower on left
  drawRain(ctx, t, 80, 180, 380, 340, 26, 'rgba(130, 195, 240, 0.55)');

  // Birds flying above
  drawEagle(ctx, 760 + Math.sin(t) * 30, 290, 0.65, t);
  drawGrasshopper(ctx, 560, 415, 1.15);

  // Fish & frogs below water surface
  drawFish(ctx, 470 + Math.sin(t * 1.4) * 40, 625, 1.1, '#f08a35', false, 1);
  drawFish(ctx, 1180 + Math.cos(t * 1.2) * 35, 650, 1.0, '#e6b840', false, -1);
  drawFrog(ctx, 900, 505, 1.2);

  // Soil earthworms & microbes
  ctx.strokeStyle = '#d98f7c';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(460, 810);
  ctx.quadraticCurveTo(490, 785, 530, 820);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(1280, 830);
  ctx.quadraticCurveTo(1320, 805, 1360, 835);
  ctx.stroke();

  const rng = seededRand(6001);
  for (let i = 0; i < 20; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#e3c868' : '#b8e08a';
    ctx.beginPath();
    ctx.arc(280 + rng() * 1360, 780 + rng() * 130, 6, 0, Math.PI * 2);
    ctx.fill();
  }

  if (showLabels) {
    const pop = (s: number) => easeOutBack(prog(t, s, s + 0.8));
    drawLabel(ctx, 'Sun (Abiotic)', 1660, 320, { alpha: pop(0.8), size: 20, dotColor: '#f5c542' });
    drawLabel(ctx, 'Rice Plants', 310, 375, { alpha: pop(1.6), size: 20, dotColor: '#4c9e45' });
    drawLabel(ctx, 'Insects', 560, 355, { alpha: pop(2.4), size: 20, dotColor: '#70b338' });
    drawLabel(ctx, 'Birds', 760, 225, { alpha: pop(3.0), size: 20, dotColor: '#5a3a22' });
    drawLabel(ctx, 'Frog', 900, 445, { alpha: pop(3.6), size: 20, dotColor: '#3b9445' });
    drawLabel(ctx, 'Fish & Azolla', 520, 565, { alpha: pop(4.2), size: 20, dotColor: '#f08a35' });
    drawLabel(ctx, 'Earthworms & Microbes', 960, 875, { alpha: pop(4.8), size: 21, dotColor: '#d98f7c' });
  }
}

function renderS2FoodChain(ctx: CanvasRenderingContext2D, t: number, showLabels: boolean): void {
  const lt = t - 10;
  // Clean 5-node food chain horizontally across the canvas
  const nodes = [
    { x: 240, y: 455, label: 'Rice', sub: 'Producer', tStart: 0.4 },
    { x: 600, y: 455, label: 'Grasshopper', sub: 'Primary', tStart: 2.0 },
    { x: 960, y: 455, label: 'Frog', sub: 'Secondary', tStart: 3.6 },
    { x: 1320, y: 455, label: 'Snake', sub: 'Tertiary', tStart: 5.2 },
    { x: 1680, y: 455, label: 'Eagle', sub: 'Apex', tStart: 6.8 },
  ];

  nodes.forEach((n, idx) => {
    const active = lt >= n.tStart;
    const pop = easeOutBack(prog(lt, n.tStart, n.tStart + 0.9));
    if (pop <= 0.05) return;

    ctx.save();
    ctx.translate(n.x, n.y);
    ctx.scale(pop, pop);
    fillRoundRect(
      ctx,
      -128,
      -135,
      256,
      270,
      20,
      active ? 'rgba(255,255,255,0.96)' : 'rgba(255,255,255,0.6)',
      active ? '#1d6b48' : '#b8c4bc',
      4
    );

    if (idx === 0) drawRiceStalk(ctx, 0, 58, 125, Math.sin(t * 2) * 5, '#4c9e45', false);
    if (idx === 1) drawGrasshopper(ctx, 0, -10, 1.5);
    if (idx === 2) drawFrog(ctx, 0, -6, 1.65);
    if (idx === 3) drawSnake(ctx, 0, -6, 1.35, t);
    if (idx === 4) drawEagle(ctx, 0, -10, 1.15, t);

    if (showLabels) {
      ctx.fillStyle = '#18241b';
      ctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(n.label, 0, 82);
      ctx.fillStyle = '#58695d';
      ctx.font = '500 18px "DM Sans", sans-serif';
      ctx.fillText(n.sub, 0, 112);
    }
    ctx.restore();

    // Connecting arrow
    if (idx < nodes.length - 1) {
      drawArrow(
        ctx,
        n.x + 136,
        n.y,
        nodes[idx + 1].x - 136,
        n.y,
        '#d97a1e',
        8,
        22,
        prog(lt, n.tStart + 0.8, n.tStart + 1.6)
      );
    }
  });
}

function renderS3EnergyPyramid(ctx: CanvasRenderingContext2D, t: number, showLabels: boolean): void {
  const lt = t - 20;
  const levels = [
    { name: 'Rice (Producer)', energy: '10,000 units', w: 1120, color: '#3b8c4a' },
    { name: 'Grasshopper', energy: '1,000 units', w: 720, color: '#70b338' },
    { name: 'Frog', energy: '100 units', w: 420, color: '#d99a1e' },
    { name: 'Snake', energy: '10 units', w: 220, color: '#c94a35' },
  ];

  levels.forEach((lv, i) => {
    const p = easeOutCubic(prog(lt, 0.5 + i * 1.4, 2.0 + i * 1.4));
    const y = 780 - i * 140;
    const h = 112;
    const w = lv.w * p;
    fillRoundRect(ctx, 960 - w / 2, y - h / 2, w, h, 14, lv.color, '#ffffff', 4);

    if (p > 0.55) {
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 28px "IBM Plex Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(lv.energy, 960, y - (lv.w > 350 ? 12 : 0));
      if (lv.w > 350 && showLabels) {
        ctx.font = '500 20px "DM Sans", sans-serif';
        ctx.fillText(lv.name, 960, y + 24);
      }
    }

    // Rising heat loss waves beside each level
    if (p > 0.6) {
      const side = i % 2 === 0 ? 1 : -1;
      const hx = 960 + side * (lv.w / 2 + 54);
      ctx.save();
      ctx.strokeStyle = 'rgba(217, 74, 43, 0.85)';
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      for (let wv = 0; wv < 2; wv++) {
        const wy = y + 20 - ((t * 50 + wv * 25) % 60);
        ctx.beginPath();
        ctx.moveTo(hx + wv * 20, wy);
        ctx.quadraticCurveTo(hx + wv * 20 + 8, wy - 12, hx + wv * 20, wy - 24);
        ctx.stroke();
      }
      if (showLabels) {
        ctx.fillStyle = '#b3331c';
        ctx.font = '600 18px "DM Sans", sans-serif';
        ctx.textAlign = side === 1 ? 'left' : 'right';
        ctx.fillText('Heat lost (90%)', hx + side * 46, y + 6);
      }
      ctx.restore();
    }
  });
}

function renderS4NutrientCycle(ctx: CanvasRenderingContext2D, t: number, showLabels: boolean): void {
  const lt = t - 30;
  // Center rotating cycle ring connecting sky (N2), rice plant, dead matter, soil decomposers
  const cx = 960;
  const cy = 585;
  const r = 240;

  ctx.save();
  ctx.strokeStyle = '#f2c144';
  ctx.lineWidth = 10;
  ctx.setLineDash([28, 18]);
  ctx.lineDashOffset = -lt * 55;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();

  // Glowing nutrient particles circling
  for (let i = 0; i < 8; i++) {
    const a = lt * 0.75 + (i / 8) * Math.PI * 2;
    const px = cx + Math.cos(a) * r;
    const py = cy + Math.sin(a) * r;
    ctx.fillStyle = '#ffe169';
    ctx.beginPath();
    ctx.arc(px, py, 11, 0, Math.PI * 2);
    ctx.fill();
  }

  // Rice plants standing at top of cycle
  drawRiceStalk(ctx, 920, 520, 220, Math.sin(t * 2) * 5, '#4c9e45');
  drawRiceStalk(ctx, 1000, 520, 235, Math.cos(t * 2) * 5, '#4c9e45');

  // Soil decomposers at bottom of cycle
  drawLabel(ctx, 'Decomposers: Earthworms, Fungi & Bacteria', 960, 825, {
    size: 22,
    dotColor: '#d98f7c',
  });

  // Left: Nitrogen fixation from air (Azolla & Legumes)
  drawArrow(ctx, 430, 285, 675, 490, '#2b7aa8', 7, 20, easeOutCubic(prog(lt, 1.5, 4)));
  drawLabel(ctx, 'N₂ Fixation (Azolla & Legumes)', 430, 255, {
    size: 21,
    dotColor: '#2b7aa8',
  });

  // Right: Harvest removes nutrients; fertilizer bag adds some
  drawArrow(ctx, 1215, 470, 1465, 345, '#b86228', 7, 20, easeOutCubic(prog(lt, 3, 5.5)));
  drawLabel(ctx, 'Harvest Removes', 1500, 315, { size: 21, dotColor: '#b86228' });

  drawArrow(ctx, 1465, 765, 1215, 690, '#458f4f', 7, 20, easeOutCubic(prog(lt, 4.5, 7)));
  drawLabel(ctx, 'Added Fertilizer', 1500, 790, { size: 21, dotColor: '#458f4f' });

  if (showLabels) {
    drawLabel(ctx, 'Dead Leaves & Dung ↓', 660, 625, { size: 20, dotColor: '#8f5e36' });
    drawLabel(ctx, 'Nutrients to Roots ↑', 1240, 590, { size: 20, dotColor: '#f2c144' });
  }
}

function renderS5WebBreaks(ctx: CanvasRenderingContext2D, t: number, showLabels: boolean): void {
  const lt = t - 42;
  // Sprayer mist from top-left
  const sprayP = prog(lt, 0, 5);
  if (sprayP > 0) {
    ctx.save();
    ctx.fillStyle = `rgba(212, 69, 58, ${0.22 * (1 - sprayP * 0.4)})`;
    ctx.beginPath();
    ctx.moveTo(220, 300);
    ctx.lineTo(1380, 250);
    ctx.lineTo(1380, 620);
    ctx.lineTo(220, 560);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Rice plants being overwhelmed
  for (let i = 0; i < 8; i++) {
    drawRiceStalk(ctx, 320 + i * 185, 735, 295, Math.sin(t * 2 + i) * 5, '#79994a');
  }

  // Beneficial frogs & fish fade out
  const helperAlpha = 1 - easeInOutCubic(prog(lt, 1.5, 5.2));
  drawFrog(ctx, 640, 505, 1.25, '#3b9445', helperAlpha);
  drawFrog(ctx, 1180, 505, 1.25, '#3b9445', helperAlpha);
  drawFish(ctx, 880, 635, 1.15, helperAlpha > 0.4 ? '#f08a35' : '#9aa2a0', helperAlpha < 0.4, 1);

  // Planthoppers multiply dramatically across the rice
  const pestCount = Math.floor(lerp(2, 22, easeInOutCubic(prog(lt, 3.0, 8.2))));
  const rng = seededRand(6500);
  for (let i = 0; i < pestCount; i++) {
    const px = 310 + rng() * 1300 + Math.sin(t * 5 + i) * 14;
    const py = 330 + rng() * 230 + Math.cos(t * 4 + i) * 10;
    drawGrasshopper(ctx, px, py, 0.72);
  }

  // Red cross over broken food web
  const crossAlpha = easeOutBack(prog(lt, 4.5, 5.8));
  drawRedCross(ctx, 960, 445, 145, crossAlpha);

  if (showLabels) {
    drawLabel(ctx, 'Broad-Spectrum Insecticide', 360, 270, { size: 22, dotColor: '#d4453a' });
    drawLabel(ctx, 'Helpers Killed', 960, 695, { alpha: 1 - helperAlpha * 0.4, size: 22, dotColor: '#7b8287' });
    drawLabel(ctx, 'Pest Resurgence!', 1480, 320, { alpha: prog(lt, 4, 5), size: 23, dotColor: '#d4453a' });
  }
}

function renderS6HealthyFarm(ctx: CanvasRenderingContext2D, t: number, showLabels: boolean): void {
  const lt = t - 52;
  // Trees on bunds & flowering border plants
  drawSideTree(ctx, 180, 560, 1.25, '#3b8244');
  drawSideTree(ctx, 1740, 560, 1.25, '#3b8244');

  // Border flowers
  for (let i = 0; i < 6; i++) {
    const fx = 280 + i * 265;
    ctx.fillStyle = i % 2 === 0 ? '#f0a630' : '#e0587a';
    ctx.beginPath();
    ctx.arc(fx, 505, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff080';
    ctx.beginPath();
    ctx.arc(fx, 505, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Rice-fish + duck + cow/biogas dome
  drawFish(ctx, 640 + Math.sin(t) * 28, 625, 1.15, '#f08a35', false, 1);
  drawFish(ctx, 1240 + Math.cos(t) * 28, 635, 1.1, '#e6b840', false, -1);
  drawFrog(ctx, 960, 505, 1.25);

  // Ducks swimming
  ctx.fillStyle = '#f5f2ea';
  ctx.beginPath();
  ctx.ellipse(1100, 505, 28, 16, 0, 0, Math.PI * 2);
  ctx.arc(1122, 488, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e08b26';
  ctx.beginPath();
  ctx.moveTo(1132, 488);
  ctx.lineTo(1148, 492);
  ctx.lineTo(1132, 496);
  ctx.closePath();
  ctx.fill();

  // Four core words appearing one by one across top sky
  const words = ['Diversify', 'Recycle', 'Integrate', 'Conserve'];
  words.forEach((w, i) => {
    const pop = easeOutBack(prog(lt, 0.8 + i * 1.1, 1.6 + i * 1.1));
    if (pop <= 0.05) return;
    const wx = 390 + i * 380;
    ctx.save();
    ctx.translate(wx, 295);
    ctx.scale(pop, pop);
    fillRoundRect(ctx, -145, -48, 290, 96, 18, 'rgba(255,255,255,0.96)', '#1d6b48', 4);
    ctx.fillStyle = '#1d6b48';
    ctx.font = '700 34px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(w, 0, 2);
    ctx.restore();
  });

  if (showLabels) {
    drawLabel(ctx, 'Trees & Border Flowers', 310, 445, { size: 20, dotColor: '#3b8244' });
    drawLabel(ctx, 'Rice-Fish & Ducks', 1100, 435, { size: 20, dotColor: '#3b95c4' });
    drawLabel(ctx, 'Complete Food Web', 960, 815, { size: 22, dotColor: '#1d6b48' });
  }
}
