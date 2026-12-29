import type { RenderOptions } from '../../types/storyboard';
import {
  CANVAS_W,
  CANVAS_H,
  easeInOutCubic,
  easeOutBack,
  easeOutCubic,
  fillRoundRect,
  lerp,
  lerpColor,
  prog,
  seededRand,
  drawArrow,
  drawCloud,
  drawLabel,
  drawRain,
  drawRiceStalk,
  drawSun,
} from '../drawUtils';

// Storyboard 1: How a Crop Is Made (60-unit logical timeline mapped smoothly to 120s / 2 min)
export function renderStoryboard1(
  ctx: CanvasRenderingContext2D,
  t: number,
  options: RenderOptions
): void {
  const showLabels = options.showLabels;
  if (t < 10) {
    renderS1SeedInField(ctx, t, showLabels);
  } else if (t < 20) {
    renderS2SoilLayers(ctx, t, showLabels);
  } else if (t < 30) {
    renderS3WaterRoots(ctx, t, showLabels);
  } else if (t < 42) {
    renderS4AirStomata(ctx, t, showLabels);
  } else if (t < 52) {
    renderS5Photosynthesis(ctx, t, showLabels);
  } else {
    renderS6CropToFood(ctx, t, showLabels);
  }
}

function drawSeed(ctx: CanvasRenderingContext2D, x: number, y: number, scale = 1): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#d9a441';
  ctx.strokeStyle = '#734d14';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(0, 0, 22, 14, -0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ctx.beginPath();
  ctx.ellipse(-5, -4, 8, 4, -0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawWaterDrop(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r = 14,
  color = '#2e95d6'
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, -r * 1.4);
  ctx.bezierCurveTo(r * 1.2, -r * 0.1, r * 1.1, r * 1.1, 0, r * 1.1);
  ctx.bezierCurveTo(-r * 1.1, r * 1.1, -r * 1.2, -r * 0.1, 0, -r * 1.4);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.38)';
  ctx.beginPath();
  ctx.ellipse(-r * 0.3, r * 0.15, r * 0.22, r * 0.42, 0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawNutrientBadge(
  ctx: CanvasRenderingContext2D,
  symbol: string,
  x: number,
  y: number,
  color: string,
  scale = 1
): void {
  if (scale <= 0.04) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(0, 0, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(symbol, 0, 1);
  ctx.restore();
}

function drawRootSystem(
  ctx: CanvasRenderingContext2D,
  cx: number,
  topY: number,
  growth: number
): void {
  if (growth <= 0.02) return;
  ctx.save();
  ctx.strokeStyle = '#e8d7b3';
  ctx.lineCap = 'round';

  // Main taproot
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(cx, topY);
  ctx.quadraticCurveTo(cx + 6, topY + 120 * growth, cx - 4, topY + 260 * growth);
  ctx.stroke();

  // Lateral roots branching out
  const branches = [
    { dx: -160, dy: 90, wy: 55, w: 6 },
    { dx: 165, dy: 95, wy: 60, w: 6 },
    { dx: -220, dy: 170, wy: 120, w: 5 },
    { dx: 215, dy: 185, wy: 130, w: 5 },
    { dx: -120, dy: 245, wy: 185, w: 4 },
    { dx: 130, dy: 255, wy: 195, w: 4 },
  ];
  branches.forEach((b, i) => {
    const bp = easeOutCubic(prog(growth, 0.2 + i * 0.08, 0.95));
    if (bp <= 0.02) return;
    ctx.lineWidth = b.w;
    ctx.beginPath();
    ctx.moveTo(cx, topY + b.wy * growth);
    ctx.quadraticCurveTo(
      cx + b.dx * 0.45 * bp,
      topY + (b.wy + 18) * growth,
      cx + b.dx * bp,
      topY + b.dy * bp + b.wy * 0.12
    );
    ctx.stroke();
  });
  ctx.restore();
}

function drawYoungPlant(
  ctx: CanvasRenderingContext2D,
  cx: number,
  groundY: number,
  height: number,
  sway = 0,
  golden = false
): void {
  ctx.save();
  const topY = groundY - height;
  ctx.strokeStyle = golden ? '#c49d2d' : '#3a8c44';
  ctx.lineWidth = lerp(7, 14, Math.min(1, height / 280));
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx, groundY + 6);
  ctx.quadraticCurveTo(cx + sway * 0.6, groundY - height * 0.5, cx + sway, topY);
  ctx.stroke();

  // Left & right leaves scaling with height
  const leafPairs = height > 180 ? 3 : height > 95 ? 2 : 1;
  for (let i = 0; i < leafPairs; i++) {
    const ly = groundY - height * (0.38 + i * 0.24);
    const lx = cx + sway * (0.35 + i * 0.22);
    const ls = lerp(0.55, 1.15, Math.min(1, height / 260)) * (1 - i * 0.12);
    ctx.fillStyle = golden ? '#d6af3a' : i % 2 === 0 ? '#4ea142' : '#3c8c3e';

    ctx.beginPath();
    ctx.ellipse(lx - 42 * ls, ly - 10 * ls, 48 * ls, 18 * ls, -0.4, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.ellipse(lx + 42 * ls, ly - 10 * ls, 48 * ls, 18 * ls, 0.4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Golden grain head when tall & ripening
  if (golden && height > 170) {
    for (let g = -2; g <= 2; g++) {
      ctx.fillStyle = '#f0cb52';
      ctx.beginPath();
      ctx.ellipse(cx + sway + g * 12, topY - 12 + Math.abs(g) * 6, 9, 20, g * 0.15, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function renderS1SeedInField(ctx: CanvasRenderingContext2D, t: number, showLabels: boolean): void {
  const sunriseP = easeInOutCubic(prog(t, 0, 6));
  const sky = ctx.createLinearGradient(0, 0, 0, 560);
  sky.addColorStop(0, lerpColor('#d4a57c', '#8dcbf0', sunriseP));
  sky.addColorStop(1, lerpColor('#fce2b6', '#e6f5fc', sunriseP));
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  // Rising sun & rays fading in
  const sunY = lerp(520, 235, sunriseP);
  drawSun(ctx, 1460, sunY, 64, t);

  const rayAlpha = prog(t, 1.5, 5.5) * 0.18;
  if (rayAlpha > 0.01) {
    ctx.save();
    ctx.fillStyle = `rgba(255, 224, 112, ${rayAlpha})`;
    ctx.beginPath();
    ctx.moveTo(1460, sunY);
    ctx.lineTo(420, 560);
    ctx.lineTo(1180, 560);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  drawCloud(ctx, 320 + t * 14, 195, 1.0);

  // Slow zoom from wide field into soil cut-away
  const zoom = lerp(1.0, 1.07, easeInOutCubic(prog(t, 2, 10)));
  ctx.save();
  ctx.translate(CANVAS_W / 2, 620);
  ctx.scale(zoom, zoom);
  ctx.translate(-CANVAS_W / 2, -620);

  // Soil ground cut-away
  ctx.fillStyle = '#8b5e3c';
  ctx.fillRect(-60, 550, CANVAS_W + 120, 220);
  ctx.fillStyle = '#6c462b';
  ctx.fillRect(-60, 770, CANVAS_W + 120, 360);

  // Furrow dip at center
  ctx.fillStyle = '#6b4528';
  ctx.beginPath();
  ctx.ellipse(960, 558, 125, 34, 0, 0, Math.PI * 2);
  ctx.fill();

  // Gentle planting hand coming down & dropping seed
  const dropP = easeInOutCubic(prog(t, 1.5, 5.2));
  const handY = dropP < 0.5 ? lerp(250, 440, dropP * 2) : lerp(440, 220, (dropP - 0.5) * 2);
  if (t < 6.8) {
    ctx.save();
    ctx.translate(960, handY);
    ctx.globalAlpha = 1 - prog(t, 5.5, 6.8);
    // Stylized forearm + palm
    fillRoundRect(ctx, -200, -18, 185, 42, 20, '#b87d52');
    fillRoundRect(ctx, -32, -24, 68, 52, 22, '#c2885d');
    ctx.restore();
  }

  // Seed falling into soil furrow and settling underground
  const seedY = t < 3.6 ? lerp(445, 560, prog(t, 2.2, 3.6)) : lerp(560, 645, easeOutCubic(prog(t, 4.2, 6.2)));
  drawSeed(ctx, 960, seedY, 1.45);

  ctx.restore();

  if (showLabels) {
    const a = prog(t, 2.5, 4.0);
    drawLabel(ctx, 'Sunlight', 1460, Math.max(335, sunY + 95), { alpha: a, size: 22, dotColor: '#f5c542' });
    drawLabel(ctx, 'Seed in Furrow', 960, 735, { alpha: prog(t, 4.5, 6.0), size: 22, dotColor: '#d9a441' });
    drawLabel(ctx, 'Topsoil', 280, 650, { alpha: a, size: 21, dotColor: '#8b5e3c' });
    drawLabel(ctx, 'Subsoil', 280, 860, { alpha: a, size: 21, dotColor: '#6c462b' });
  }
}

function renderS2SoilLayers(ctx: CanvasRenderingContext2D, t: number, showLabels: boolean): void {
  const lt = t - 10;
  // Sky
  ctx.fillStyle = '#c5e6f7';
  ctx.fillRect(0, 0, CANVAS_W, 430);
  drawSun(ctx, 1650, 210, 50, t);

  // Soil cross-section layers
  ctx.fillStyle = '#8b5e3c'; // Topsoil
  ctx.fillRect(0, 430, CANVAS_W, 275);
  ctx.fillStyle = '#6c462b'; // Subsoil
  ctx.fillRect(0, 705, CANVAS_W, 240);
  ctx.fillStyle = '#4f3f35'; // Bedrock
  ctx.fillRect(0, 945, CANVAS_W, 135);

  // Grass surface strip
  ctx.fillStyle = '#539944';
  ctx.fillRect(0, 420, CANVAS_W, 20);

  // Growing root system & sprouting shoot
  const rootGrow = easeOutCubic(prog(lt, 0.5, 6.5));
  drawSeed(ctx, 960, 495, 1.3);
  drawRootSystem(ctx, 960, 502, rootGrow);
  drawYoungPlant(ctx, 960, 430, lerp(18, 120, easeOutCubic(prog(lt, 2, 8))), Math.sin(t * 2) * 5);

  // Water drops & N, P, K nutrient particles inside soil
  const drops = [
    { x: 640, y: 545 },
    { x: 1265, y: 560 },
    { x: 760, y: 690 },
    { x: 1175, y: 710 },
    { x: 860, y: 805 },
  ];
  drops.forEach((d, i) => {
    const p = easeOutBack(prog(lt, 1.5 + i * 0.6, 2.5 + i * 0.6));
    if (p > 0.05) {
      ctx.save();
      ctx.translate(d.x, d.y);
      ctx.scale(p, p);
      drawWaterDrop(ctx, 0, 0, 15, '#2e95d6');
      ctx.restore();
    }
  });

  const nutrients = [
    { sym: 'N', x: 710, y: 600, c: '#358550' },
    { sym: 'P', x: 1190, y: 615, c: '#d97a26' },
    { sym: 'K', x: 1090, y: 760, c: '#6e52a3' },
    { sym: 'N', x: 810, y: 745, c: '#358550' },
    { sym: 'P', x: 610, y: 775, c: '#d97a26' },
    { sym: 'K', x: 1320, y: 675, c: '#6e52a3' },
  ];
  nutrients.forEach((n, i) => {
    const p = easeOutBack(prog(lt, 2.4 + i * 0.5, 3.3 + i * 0.5));
    drawNutrientBadge(ctx, n.sym, n.x, n.y, n.c, p);
  });

  if (showLabels) {
    drawLabel(ctx, 'Topsoil (rich in organic matter)', 285, 515, {
      alpha: prog(lt, 0.6, 1.8),
      size: 21,
      dotColor: '#8b5e3c',
    });
    drawLabel(ctx, 'Subsoil (anchors deep roots)', 285, 795, {
      alpha: prog(lt, 1.6, 2.8),
      size: 21,
      dotColor: '#6c462b',
    });
    drawLabel(ctx, 'Stored Water', 1500, 560, {
      alpha: prog(lt, 2.5, 3.8),
      size: 21,
      dotColor: '#2e95d6',
    });
    drawLabel(ctx, 'Nutrients: N, P, K', 1500, 680, {
      alpha: prog(lt, 3.4, 4.6),
      size: 21,
      dotColor: '#d97a26',
    });
  }
}

function renderS3WaterRoots(ctx: CanvasRenderingContext2D, t: number, showLabels: boolean): void {
  const lt = t - 20;
  const sky = ctx.createLinearGradient(0, 0, 0, 440);
  sky.addColorStop(0, '#789bb3');
  sky.addColorStop(1, '#c8dfed');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, CANVAS_W, 440);

  drawCloud(ctx, 420, 180, 1.25, '#8fa1ad');
  drawCloud(ctx, 840, 165, 1.4, '#798b96');
  drawRain(ctx, t, 220, 180, 820, 320, 75, 'rgba(72, 160, 225, 0.72)');

  // Soil cross-section
  ctx.fillStyle = '#8b5e3c';
  ctx.fillRect(0, 440, CANVAS_W, 300);
  ctx.fillStyle = '#6c462b';
  ctx.fillRect(0, 740, CANVAS_W, 340);
  ctx.fillStyle = '#4e913e';
  ctx.fillRect(0, 430, CANVAS_W, 20);

  // Drip irrigation pipe + pump (right side secondary water source)
  fillRoundRect(ctx, 1490, 350, 110, 90, 12, '#3b5263', '#23323d', 3);
  ctx.fillStyle = '#cde6f5';
  ctx.font = '700 20px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('PUMP', 1545, 402);

  // Pipe running left toward crop root zone
  ctx.strokeStyle = '#2d373d';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(1490, 422);
  ctx.lineTo(1015, 422);
  ctx.stroke();

  // Animated drips from pipe soaking into soil
  for (let i = 0; i < 4; i++) {
    const dx = 1070 + i * 110;
    const dp = (lt * 0.9 + i * 0.28) % 1;
    drawWaterDrop(ctx, dx, 438 + dp * 140, 10, '#36a8eb');
  }

  // Plant + full root network
  drawRootSystem(ctx, 960, 480, 1.0);
  drawYoungPlant(ctx, 960, 435, 220, Math.sin(t * 2) * 5);

  // Animated blue arrows traveling up roots & stem carrying dissolved nutrients
  for (let i = 0; i < 4; i++) {
    const up = ((lt * 0.65 + i * 0.25) % 1);
    const ay = lerp(740, 260, up);
    const ax = i % 2 === 0 ? 934 : 986;
    drawArrow(ctx, ax, ay + 45, ax, ay - 20, '#2e95d6', 7, 18, 1);
  }

  // Soaking rain arrows entering soil left side
  for (let i = 0; i < 3; i++) {
    const sp = ((lt * 0.7 + i * 0.33) % 1);
    const rx = 430 + i * 120;
    drawArrow(ctx, rx, 455 + sp * 90, rx + 35, 515 + sp * 90, '#2e95d6', 5, 14, 1);
  }

  if (showLabels) {
    drawLabel(ctx, 'Rainwater Soaks In', 490, 325, { size: 22, dotColor: '#2e95d6' });
    drawLabel(ctx, 'Drip Irrigation Pump', 1545, 310, { size: 21, dotColor: '#3b5263' });
    drawLabel(ctx, 'Water + Nutrients Rise ↑', 960, 825, { size: 22, dotColor: '#2e95d6' });
  }
}

function renderS4AirStomata(ctx: CanvasRenderingContext2D, t: number, showLabels: boolean): void {
  const lt = t - 30;
  // Soft sunlit sky backdrop
  ctx.fillStyle = '#e6f4fa';
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  // Large zoomed-in botanical leaf cross-section
  ctx.save();
  ctx.translate(960, 560);
  // Leaf silhouette body
  ctx.fillStyle = '#489e46';
  ctx.strokeStyle = '#256128';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.ellipse(0, 0, 620, 295, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Subtle cellular pattern texture
  ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
  for (let row = -1; row <= 1; row++) {
    for (let col = -3; col <= 3; col++) {
      ctx.beginPath();
      ctx.ellipse(col * 135, row * 115, 54, 42, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Animated opening & closing stomata pores
  const poreOpen = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(lt * 1.4));
  const stomata = [
    { x: -300, y: 0 },
    { x: 0, y: 0 },
    { x: 300, y: 0 },
  ];
  stomata.forEach((st) => {
    // Guard cells
    ctx.fillStyle = '#2c7030';
    ctx.beginPath();
    ctx.ellipse(st.x, st.y - 36 - poreOpen * 16, 78, 32, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(st.x, st.y + 36 + poreOpen * 16, 78, 32, 0, 0, Math.PI * 2);
    ctx.fill();
    // Pore opening slit
    ctx.fillStyle = '#18361c';
    ctx.beginPath();
    ctx.ellipse(st.x, st.y, 58, 12 + poreOpen * 26, 0, 0, Math.PI * 2);
    ctx.fill();
  });

  // Green arrows (CO2) entering from top
  const flow = (lt * 0.55) % 1;
  [-300, 0, 300].forEach((sx) => {
    const startY = lerp(-365, -185, flow);
    drawArrow(ctx, sx, startY, sx, startY + 125, '#2d8a4e', 10, 26, 1);
  });

  // Blue arrows (O2) leaving downward
  [-300, 0, 300].forEach((sx) => {
    const startY = lerp(55, 225, flow);
    drawArrow(ctx, sx, startY, sx, startY + 125, '#2b88c9', 10, 26, 1);
  });

  ctx.restore();

  if (showLabels) {
    drawLabel(ctx, 'CO₂ Enters (from air)', 960, 200, { size: 24, dotColor: '#2d8a4e' });
    drawLabel(ctx, 'Stomata Pores (open & close)', 1540, 560, { size: 22, dotColor: '#18361c' });
    drawLabel(ctx, 'O₂ Leaves (oxygen released)', 960, 915, { size: 24, dotColor: '#2b88c9' });
  }
}

function renderS5Photosynthesis(ctx: CanvasRenderingContext2D, t: number, showLabels: boolean): void {
  const lt = t - 42;
  ctx.fillStyle = '#f2f7f0';
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  // Sweeping golden sunlight beams from top-left
  ctx.save();
  const beamShift = Math.sin(lt * 0.7) * 40;
  ctx.fillStyle = 'rgba(247, 204, 62, 0.28)';
  ctx.beginPath();
  ctx.moveTo(140, 0);
  ctx.lineTo(420, 0);
  ctx.lineTo(940 + beamShift, 620);
  ctx.lineTo(540 + beamShift, 620);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  drawSun(ctx, 260, 210, 58, t);

  // Large cutaway Chloroplast oval in center
  ctx.save();
  ctx.translate(960, 540);
  fillRoundRect(ctx, -470, -205, 940, 410, 205, '#2e7d43', '#1c522a', 8);
  // Inner grana stacks (thylakoid discs)
  ctx.fillStyle = '#47a354';
  [-240, -100, 40].forEach((gx) => {
    for (let d = 0; d < 4; d++) {
      fillRoundRect(ctx, gx - 48, -80 + d * 36, 96, 26, 12, '#57b863', '#235e2f', 2);
    }
  });

  // Sugar molecules forming (golden glowing hexagons)
  const sugarP = easeOutBack(prog(lt, 2.5, 6.2));
  const sugarPts = [
    { x: 245, y: -55 },
    { x: 335, y: 18 },
    { x: 225, y: 78 },
  ];
  sugarPts.forEach((pt, idx) => {
    const s = easeOutBack(prog(lt, 2.5 + idx * 0.7, 3.6 + idx * 0.7)) * sugarP;
    if (s <= 0.05) return;
    ctx.save();
    ctx.translate(pt.x, pt.y);
    ctx.scale(s, s);
    ctx.fillStyle = '#f5c542';
    ctx.strokeStyle = '#996c0b';
    ctx.lineWidth = 4;
    ctx.beginPath();
    for (let k = 0; k < 6; k++) {
      const a = (k * Math.PI) / 3;
      const hx = Math.cos(a) * 38;
      const hy = Math.sin(a) * 38;
      if (k === 0) ctx.moveTo(hx, hy);
      else ctx.lineTo(hx, hy);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#5c3f02';
    ctx.font = '700 16px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SUGAR', 0, 1);
    ctx.restore();
  });
  ctx.restore();

  // Animated photosynthesis equation bar building word by word (bottom)
  const terms = [
    { text: 'CO₂', bg: '#2d8a4e', start: 0.4 },
    { text: '+', bg: '#5a665d', start: 1.3 },
    { text: 'H₂O', bg: '#2e95d6', start: 1.8 },
    { text: '+', bg: '#5a665d', start: 2.7 },
    { text: 'Light Energy', bg: '#d99a1e', start: 3.2 },
    { text: '→', bg: '#171e19', start: 4.5 },
    { text: 'Sugars', bg: '#c4831a', start: 5.0 },
    { text: '+', bg: '#5a665d', start: 5.9 },
    { text: 'O₂', bg: '#2b7aa8', start: 6.4 },
  ];
  let curX = 240;
  terms.forEach((tm) => {
    const p = easeOutBack(prog(lt, tm.start, tm.start + 0.7));
    ctx.font = '700 28px "Plus Jakarta Sans", sans-serif';
    const w = ctx.measureText(tm.text).width + 44;
    if (p > 0.05) {
      ctx.save();
      ctx.translate(curX + w / 2, 875);
      ctx.scale(p, p);
      fillRoundRect(ctx, -w / 2, -34, w, 68, 14, tm.bg);
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(tm.text, 0, 2);
      ctx.restore();
    }
    curX += w + 22;
  });

  if (showLabels) {
    drawLabel(ctx, 'Inside the Chloroplast', 960, 290, { size: 23, dotColor: '#2e7d43' });
  }
}

function renderS6CropToFood(ctx: CanvasRenderingContext2D, t: number, showLabels: boolean): void {
  const lt = t - 52;
  ctx.fillStyle = '#f2f6f0';
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  // Left: Fast time-lapse crop growing from seedling to golden ripe grain
  const growP = easeInOutCubic(prog(lt, 0.2, 4.2));
  const golden = lt > 2.6;
  ctx.fillStyle = '#8b5e3c';
  ctx.fillRect(140, 670, 640, 120);
  ctx.fillStyle = '#539944';
  ctx.fillRect(140, 660, 640, 18);

  [300, 460, 620].forEach((cx, i) => {
    if (golden) {
      drawRiceStalk(ctx, cx, 668, lerp(80, 280, growP), Math.sin(t * 2 + i) * 6, '#d1a736', true);
    } else {
      drawYoungPlant(ctx, cx, 668, lerp(45, 250, growP), Math.sin(t * 2 + i) * 6, false);
    }
  });

  drawArrow(ctx, 825, 540, 1025, 540, '#1d6b48', 10, 26, prog(lt, 2.2, 4.2));

  // Right: Clean plate of rice and vegetables
  const platePop = easeOutBack(prog(lt, 2.6, 4.2));
  ctx.save();
  ctx.translate(1360, 540);
  ctx.scale(platePop, platePop);
  ctx.fillStyle = 'rgba(20, 32, 22, 0.14)';
  ctx.beginPath();
  ctx.ellipse(0, 24, 215, 195, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#c8d1ca';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(0, 0, 200, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Mound of fluffy white rice
  ctx.fillStyle = '#f5f2e6';
  ctx.strokeStyle = '#ded8c5';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(-40, -18, 92, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Green vegetables & dal bowls
  ctx.fillStyle = '#4c9452';
  ctx.beginPath();
  ctx.arc(72, -32, 56, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d98a2b';
  ctx.beginPath();
  ctx.arc(38, 72, 54, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c94a38';
  ctx.beginPath();
  ctx.arc(-78, 76, 36, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Final four core resource icons fading in across bottom
  const resources = [
    { label: 'Soil', desc: 'Anchors & nourishes', color: '#8b5e3c' },
    { label: 'Water', desc: 'Carries nutrients', color: '#2e95d6' },
    { label: 'Air', desc: 'CO₂ in, O₂ out', color: '#3b8c52' },
    { label: 'Sunlight', desc: 'Drives growth', color: '#d9a41e' },
  ];
  resources.forEach((r, idx) => {
    const pop = easeOutBack(prog(lt, 3.2 + idx * 0.55, 4.1 + idx * 0.55));
    if (pop <= 0.05) return;
    const rx = 360 + idx * 400;
    ctx.save();
    ctx.translate(rx, 875);
    ctx.scale(pop, pop);
    fillRoundRect(ctx, -160, -54, 320, 108, 16, '#ffffff', r.color, 4);
    ctx.fillStyle = r.color;
    ctx.beginPath();
    ctx.arc(-108, 0, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#171e19';
    ctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(r.label, -68, -8);
    ctx.fillStyle = '#58635b';
    ctx.font = '500 17px "DM Sans", sans-serif';
    ctx.fillText(r.desc, -68, 22);
    ctx.restore();
  });

  if (showLabels) {
    drawLabel(ctx, 'Growing Crop', 460, 315, { size: 22, dotColor: '#4c9452' });
    drawLabel(ctx, 'Food on Your Plate', 1360, 305, { size: 22, dotColor: '#d98a2b' });
  }
}
