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
  drawArrow,
  drawCloud,
  drawLabel,
  drawPerson,
  drawRiceStalk,
  drawSideTree,
  drawSun,
  drawCheckMark,
} from '../drawUtils';

// Storyboard 4: A Village Changes (60s warm earthy & green side-view animation)
export function renderStoryboard4(
  ctx: CanvasRenderingContext2D,
  t: number,
  options: RenderOptions
): void {
  const showLabels = options.showLabels;

  // Warm morning sky
  const sky = ctx.createLinearGradient(0, 0, 0, 680);
  sky.addColorStop(0, t >= 30 && t < 42 ? '#b8ccd9' : '#f7d9a3');
  sky.addColorStop(0.55, '#fcebc9');
  sky.addColorStop(1, '#d8e8c8');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  // Morning sun
  drawSun(ctx, 250, 230, 56, t);
  drawCloud(ctx, lerp(520, 740, t / 60), 185, 0.95, 'rgba(255,255,255,0.88)');
  drawCloud(ctx, lerp(1120, 1360, t / 60), 215, 1.15, 'rgba(255,255,255,0.85)');

  // Distant rolling hills
  ctx.fillStyle = '#9fc088';
  ctx.beginPath();
  ctx.moveTo(0, 650);
  ctx.quadraticCurveTo(420, 510, 880, 620);
  ctx.quadraticCurveTo(1380, 495, CANVAS_W, 635);
  ctx.lineTo(CANVAS_W, CANVAS_H);
  ctx.lineTo(0, CANVAS_H);
  ctx.closePath();
  ctx.fill();

  // Foreground earth
  ctx.fillStyle = '#85b357';
  ctx.fillRect(0, 650, CANVAS_W, 135);
  ctx.fillStyle = '#b68955';
  ctx.fillRect(0, 785, CANVAS_W, 295);

  if (t < 10) {
    renderScene1Traditional(ctx, t, showLabels);
  } else if (t < 20) {
    renderScene2Mechanisation(ctx, t, showLabels);
  } else if (t < 30) {
    renderScene3ShrinkingFarms(ctx, t, showLabels);
  } else if (t < 42) {
    renderScene4Migration(ctx, t, showLabels);
  } else if (t < 52) {
    renderScene5Cooperation(ctx, t, showLabels);
  } else {
    renderScene6Balanced(ctx, t, showLabels);
  }
}

function drawVillageHut(ctx: CanvasRenderingContext2D, x: number, y: number, w = 170, h = 110): void {
  fillRoundRect(ctx, x, y - h, w, h, 8, '#e3be8e', '#7c5330', 3);
  ctx.fillStyle = '#b56134';
  ctx.beginPath();
  ctx.moveTo(x - 24, y - h + 6);
  ctx.lineTo(x + w / 2, y - h - 58);
  ctx.lineTo(x + w + 24, y - h + 6);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#6f371a';
  ctx.lineWidth = 3;
  ctx.stroke();
  fillRoundRect(ctx, x + w / 2 - 22, y - 58, 44, 58, 4, '#6b4226');
}

function drawBullock(ctx: CanvasRenderingContext2D, x: number, y: number, scale = 1, walk = 0): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  const leg = Math.sin(walk) * 8;
  ctx.strokeStyle = '#5a4332';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-28, -28);
  ctx.lineTo(-28 + leg, 0);
  ctx.moveTo(26, -28);
  ctx.lineTo(26 - leg, 0);
  ctx.stroke();
  // Body
  fillRoundRect(ctx, -44, -66, 86, 44, 18, '#e0d6c8', '#786655', 2.5);
  // Head & horns
  ctx.fillStyle = '#cfc3b2';
  ctx.beginPath();
  ctx.arc(46, -54, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#5e4938';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(46, -66);
  ctx.quadraticCurveTo(60, -82, 54, -92);
  ctx.moveTo(40, -68);
  ctx.quadraticCurveTo(28, -80, 32, -90);
  ctx.stroke();
  ctx.restore();
}

function drawTractor(ctx: CanvasRenderingContext2D, x: number, y: number, scale = 1, t = 0): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  const bounce = Math.sin(t * 14) * 2;
  ctx.translate(0, bounce);
  // Exhaust pipe
  ctx.fillStyle = '#3b4247';
  ctx.fillRect(42, -118, 8, 42);
  // Engine hood
  fillRoundRect(ctx, -8, -76, 82, 46, 8, '#c94335', '#7d241b', 3);
  // Cab
  fillRoundRect(ctx, -64, -124, 62, 92, 8, '#c94335', '#7d241b', 3);
  fillRoundRect(ctx, -52, -112, 38, 38, 5, '#b8d7e8');
  // Big rear wheel
  ctx.fillStyle = '#2c3136';
  ctx.beginPath();
  ctx.arc(-36, -28, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f2c144';
  ctx.beginPath();
  ctx.arc(-36, -28, 16, 0, Math.PI * 2);
  ctx.fill();
  // Front wheel
  ctx.fillStyle = '#2c3136';
  ctx.beginPath();
  ctx.arc(54, -18, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f2c144';
  ctx.beginPath();
  ctx.arc(54, -18, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function renderScene1Traditional(ctx: CanvasRenderingContext2D, t: number, showLabels: boolean): void {
  const pan = lerp(-24, 24, easeInOutCubic(prog(t, 0, 10)));
  ctx.save();
  ctx.translate(pan, 0);

  drawSideTree(ctx, 180, 680, 1.3);
  drawVillageHut(ctx, 250, 700, 195, 118);
  drawVillageHut(ctx, 485, 710, 165, 100);

  // Farmer ploughing with bullocks
  const plowX = lerp(740, 880, prog(t, 0, 10));
  drawBullock(ctx, plowX + 120, 845, 1.05, t * 4);
  drawBullock(ctx, plowX + 75, 865, 1.0, t * 4 + 1.4);
  drawPerson(ctx, plowX - 24, 855, { scale: 1.35, shirt: '#e6b85c', hat: '#ffffff', walkPhase: t * 4 });
  ctx.strokeStyle = '#6e492c';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(plowX - 10, 825);
  ctx.lineTo(plowX + 95, 825);
  ctx.stroke();

  // Rice plot + women transplanting rice
  for (let i = 0; i < 6; i++) {
    drawRiceStalk(ctx, 1210 + i * 56, 860, 72, Math.sin(t * 2 + i) * 4);
  }
  drawPerson(ctx, 1270, 860, { scale: 1.25, shirt: '#c94c6a', bottom: '#8c2f48', armAngle: Math.sin(t * 3) * 0.6 });
  drawPerson(ctx, 1385, 860, { scale: 1.25, shirt: '#3a7d8c', bottom: '#235059', armAngle: Math.cos(t * 3) * 0.6 });

  // Children walking to school
  const childX = lerp(340, 560, prog(t, 0, 10));
  drawPerson(ctx, childX, 765, { scale: 0.9, shirt: '#3e7bb8', bottom: '#2e3a42', walkPhase: t * 6, holdingBag: true });
  drawPerson(ctx, childX + 58, 768, { scale: 0.85, shirt: '#d97a38', bottom: '#2e3a42', walkPhase: t * 6 + 1 });

  ctx.restore();

  if (showLabels) {
    drawLabel(ctx, 'Family Village', 355, 515, { size: 22, dotColor: '#b56134' });
    drawLabel(ctx, 'Bullock Ploughing', plowX + 45, 710, { size: 22, dotColor: '#85603e' });
    drawLabel(ctx, 'Rice Transplanting', 1340, 710, { size: 22, dotColor: '#5c9a47' });
    drawLabel(ctx, 'Food for the Family', 960, 960, { size: 22, dotColor: '#d99a1e' });
  }
}

function renderScene2Mechanisation(ctx: CanvasRenderingContext2D, t: number, showLabels: boolean): void {
  const lt = t - 10;
  drawSideTree(ctx, 160, 680, 1.2);
  drawVillageHut(ctx, 210, 700, 170, 105);

  // Bullocks slide out left; tractor slides in from right
  const slideOut = easeInOutCubic(prog(lt, 0, 3));
  if (slideOut < 0.99) {
    ctx.save();
    ctx.globalAlpha = 1 - slideOut;
    drawBullock(ctx, lerp(480, 140, slideOut), 840, 1.0, lt * 5);
    ctx.restore();
  }
  const tractorX = lerp(1280, 560, easeOutCubic(prog(lt, 0.8, 4.2)));
  drawTractor(ctx, tractorX, 855, 1.35, t);

  // Fertilizer & improved seed packets
  const bagPop = easeOutBack(prog(lt, 2.5, 4));
  if (bagPop > 0.05) {
    ctx.save();
    ctx.translate(825, 845);
    ctx.scale(bagPop, bagPop);
    fillRoundRect(ctx, -60, -82, 54, 78, 8, '#f0e9d8', '#786c52', 3);
    ctx.fillStyle = '#3c8553';
    ctx.font = '700 18px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('NPK', -33, -42);
    fillRoundRect(ctx, 10, -70, 48, 66, 8, '#e8f5e9', '#2e6f3e', 3);
    ctx.fillStyle = '#2e6f3e';
    ctx.font = '700 16px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('SEED', 34, -36);
    ctx.restore();
  }

  // Truck carrying sacks to market
  const truckX = lerp(960, 1680, easeInOutCubic(prog(lt, 3.5, 9.5)));
  ctx.save();
  ctx.translate(truckX, 835);
  fillRoundRect(ctx, -110, -74, 145, 76, 8, '#d4a66a', '#6e4e26', 3);
  fillRoundRect(ctx, 35, -56, 66, 58, 8, '#3b7ea1', '#1e465c', 3);
  fillRoundRect(ctx, 56, -46, 32, 26, 4, '#cbe4f2');
  ctx.fillStyle = '#2b3136';
  ctx.beginPath();
  ctx.arc(-68, 8, 22, 0, Math.PI * 2);
  ctx.arc(62, 8, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Yield bar card (right-top)
  const chartPop = easeOutBack(prog(lt, 1.8, 3.2));
  ctx.save();
  ctx.translate(1520, 420);
  ctx.scale(chartPop, chartPop);
  fillRoundRect(ctx, -190, -145, 380, 290, 16, 'rgba(255,255,255,0.95)', '#28362c', 3);
  ctx.fillStyle = '#1b261e';
  ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Crop Yield & Market Sale', 0, -108);
  const bars = [
    { label: 'Before', h: 75, c: '#8b9c8f' },
    { label: 'After', h: lerp(75, 175, easeOutCubic(prog(lt, 3, 7))), c: '#3c9952' },
  ];
  bars.forEach((b, i) => {
    const bx = -80 + i * 110;
    fillRoundRect(ctx, bx - 30, 90 - b.h, 60, b.h, 6, b.c);
    ctx.fillStyle = '#263029';
    ctx.font = '600 18px "DM Sans", sans-serif';
    ctx.fillText(b.label, bx, 118);
  });
  ctx.restore();

  // Floating ₹ Rupee icons
  for (let i = 0; i < 4; i++) {
    const rp = ((lt * 0.5 + i * 0.25) % 1);
    ctx.save();
    ctx.globalAlpha = 1 - rp;
    ctx.fillStyle = '#d99a1e';
    ctx.beginPath();
    ctx.arc(1080 + i * 75, 700 - rp * 170, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('₹', 1080 + i * 75, 702 - rp * 170);
    ctx.restore();
  }

  if (showLabels) {
    drawLabel(ctx, 'Tractor & Machines', tractorX, 680, { size: 22, dotColor: '#c94335' });
    drawLabel(ctx, 'Purchased Inputs', 825, 718, { size: 21, dotColor: '#3c8553' });
    drawLabel(ctx, 'To Market', Math.min(1680, Math.max(960, truckX)), 720, { size: 21, dotColor: '#3b7ea1' });
  }
}

function renderScene3ShrinkingFarms(ctx: CanvasRenderingContext2D, t: number, showLabels: boolean): void {
  const lt = t - 20;
  const splitP = easeInOutCubic(prog(lt, 1.5, 5.5));

  // Left panel: one large field splits into 4 smaller plots
  fillRoundRect(ctx, 130, 310, 680, 440, 18, '#7ab858', '#3c6e2f', 4);
  if (splitP > 0.05) {
    ctx.strokeStyle = '#d9a466';
    ctx.lineWidth = lerp(2, 14, splitP);
    ctx.beginPath();
    ctx.moveTo(470, 310);
    ctx.lineTo(470, 310 + 440 * splitP);
    ctx.moveTo(130, 530);
    ctx.lineTo(130 + 680 * splitP, 530);
    ctx.stroke();

    // Crop row lines inside plots
    ctx.fillStyle = '#334d28';
    ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    if (splitP > 0.5) {
      const plots = [
        [300, 420],
        [640, 420],
        [300, 640],
        [640, 640],
      ];
      plots.forEach(([px, py], i) => {
        ctx.fillText(`Plot ${i + 1}`, px, py);
      });
    }
  }

  // Right panel: Official India average farm size bar chart (2.28 ha -> 1.08 ha)
  fillRoundRect(ctx, 940, 310, 820, 440, 18, 'rgba(255,255,255,0.96)', '#263329', 3);
  ctx.fillStyle = '#18241b';
  ctx.font = '600 26px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Average Farm Size in India (ha)', 1350, 368);

  const grow = easeOutCubic(prog(lt, 1.0, 4.5));
  // 1970-71 bar (2.28 ha)
  const h1 = 235 * grow;
  fillRoundRect(ctx, 1110, 665 - h1, 130, h1, 10, '#4c9452');
  ctx.fillStyle = '#18241b';
  ctx.font = '700 32px "IBM Plex Mono", monospace';
  ctx.fillText('2.28 ha', 1175, 650 - h1);
  ctx.font = '600 22px "DM Sans", sans-serif';
  ctx.fillText('1970–71', 1175, 706);

  // 2015-16 bar (1.08 ha)
  const h2 = 112 * grow;
  fillRoundRect(ctx, 1460, 665 - h2, 130, h2, 10, '#c96235');
  ctx.fillStyle = '#18241b';
  ctx.font = '700 32px "IBM Plex Mono", monospace';
  ctx.fillText('1.08 ha', 1525, 650 - h2);
  ctx.font = '600 22px "DM Sans", sans-serif';
  ctx.fillText('2015–16', 1525, 706);

  drawArrow(ctx, 1265, 530, 1435, 595, '#b83c2b', 6, 18, prog(lt, 3.2, 5.2));

  // Rising cost badges vs flat crop price tag (bottom)
  const costScale = lerp(0.95, 1.24, easeInOutCubic(prog(lt, 4, 8.5)));
  const costItems = [
    { x: 420, label: 'Seed Cost ↑', color: '#c94a38' },
    { x: 760, label: 'Fuel Cost ↑', color: '#c94a38' },
    { x: 1100, label: 'Labour Cost ↑', color: '#c94a38' },
  ];
  costItems.forEach((c) => {
    ctx.save();
    ctx.translate(c.x, 880);
    ctx.scale(costScale, costScale);
    drawLabel(ctx, c.label, 0, 0, { bg: '#fff5f4', fg: '#9e281d', border: '#c94a38', size: 22 });
    ctx.restore();
  });
  drawLabel(ctx, 'Crop Price: Low & Flat', 1480, 880, {
    bg: '#f2f4f2',
    fg: '#4b554e',
    border: '#7c8780',
    size: 22,
  });

  if (showLabels) {
    drawLabel(ctx, 'Land Divided Across Generations', 470, 268, { size: 22, dotColor: '#b68955' });
  }
}

function renderScene4Migration(ctx: CanvasRenderingContext2D, t: number, showLabels: boolean): void {
  const lt = t - 30;
  // Left side: Village
  drawSideTree(ctx, 175, 675, 1.2);
  drawVillageHut(ctx, 210, 700, 180, 110);
  drawPerson(ctx, 360, 835, { scale: 1.3, shirt: '#8f6b47', hat: '#ffffff' });
  drawPerson(ctx, 430, 845, { scale: 1.25, shirt: '#c94c6a', bottom: '#8c2f48' });

  // Combine harvester in village due to labour shortage
  fillRoundRect(ctx, 515, 765, 165, 72, 10, '#d99a26', '#8a5d0c', 3);
  ctx.fillStyle = '#2d3338';
  ctx.beginPath();
  ctx.arc(560, 842, 24, 0, Math.PI * 2);
  ctx.arc(645, 842, 18, 0, Math.PI * 2);
  ctx.fill();

  // Right side: City skyline + construction crane + factory
  const buildings = [
    { x: 1320, w: 120, h: 320, c: '#5d6b78' },
    { x: 1455, w: 145, h: 420, c: '#485663' },
    { x: 1615, w: 110, h: 260, c: '#6e7c8a' },
    { x: 1740, w: 135, h: 340, c: '#4c5966' },
  ];
  buildings.forEach((b) => {
    fillRoundRect(ctx, b.x, 700 - b.h, b.w, b.h, 6, b.c, '#313b45', 2);
    ctx.fillStyle = '#c9e0ee';
    for (let wy = 700 - b.h + 32; wy < 660; wy += 42) {
      ctx.fillRect(b.x + 22, wy, 24, 18);
      ctx.fillRect(b.x + b.w - 46, wy, 24, 18);
    }
  });
  // Young worker in city
  drawPerson(ctx, 1480, 840, { scale: 1.3, shirt: '#3b7ea1', hat: '#f2c144' });

  // Road connecting village -> city
  ctx.fillStyle = '#474f54';
  ctx.fillRect(0, 875, CANVAS_W, 70);
  ctx.strokeStyle = '#f2d36b';
  ctx.lineWidth = 4;
  ctx.setLineDash([28, 22]);
  ctx.beginPath();
  ctx.moveTo(0, 910);
  ctx.lineTo(CANVAS_W, 910);
  ctx.stroke();
  ctx.setLineDash([]);

  // Bus driving left to right
  const busX = lerp(220, 1280, easeInOutCubic(prog(lt, 0.5, 6.2)));
  ctx.save();
  ctx.translate(busX, 865);
  fillRoundRect(ctx, -110, -82, 220, 74, 12, '#e07a34', '#8f4411', 3);
  fillRoundRect(ctx, -88, -68, 42, 30, 4, '#cbe4f2');
  fillRoundRect(ctx, -34, -68, 42, 30, 4, '#cbe4f2');
  fillRoundRect(ctx, 20, -68, 42, 30, 4, '#cbe4f2');
  fillRoundRect(ctx, 74, -68, 24, 30, 4, '#cbe4f2');
  ctx.fillStyle = '#242a2e';
  ctx.beginPath();
  ctx.arc(-64, -2, 20, 0, Math.PI * 2);
  ctx.arc(64, -2, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Dotted remittance arc sending ₹ coins from city phone back to village
  const remitP = prog(lt, 4.5, 11);
  if (remitP > 0) {
    ctx.save();
    ctx.strokeStyle = '#d99a1e';
    ctx.lineWidth = 6;
    ctx.setLineDash([14, 12]);
    ctx.beginPath();
    ctx.moveTo(1480, 620);
    ctx.quadraticCurveTo(930, 320, 360, 620);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    for (let i = 0; i < 3; i++) {
      const u = ((lt * 0.4 + i * 0.33) % 1);
      const qx = (1 - u) * (1 - u) * 1480 + 2 * (1 - u) * u * 930 + u * u * 360;
      const qy = (1 - u) * (1 - u) * 620 + 2 * (1 - u) * u * 320 + u * u * 620;
      ctx.fillStyle = '#d99a1e';
      ctx.beginPath();
      ctx.arc(qx, qy, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.fillStyle = '#fff';
      ctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('₹', qx, qy + 1);
    }
  }

  if (showLabels) {
    drawLabel(ctx, 'Labour Shortage (Village)', 480, 695, { size: 22, dotColor: '#8f6b47' });
    drawLabel(ctx, 'Remittances by Phone', 930, 440, { size: 23, dotColor: '#d99a1e' });
    drawLabel(ctx, 'City Construction & Factory', 1560, 235, { size: 22, dotColor: '#485663' });
  }
}

function renderScene5Cooperation(ctx: CanvasRenderingContext2D, t: number, showLabels: boolean): void {
  const lt = t - 42;
  // Farmers linked under a big banyan/village tree (left-center)
  drawSideTree(ctx, 480, 720, 1.9, '#3e8544');
  const groupPts = [
    { x: 350, y: 805 },
    { x: 435, y: 825 },
    { x: 525, y: 825 },
    { x: 610, y: 805 },
  ];
  const linkP = easeOutCubic(prog(lt, 1, 3.5));
  if (linkP > 0) {
    ctx.strokeStyle = '#1d6b48';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(groupPts[0].x, groupPts[0].y - 52);
    for (let i = 1; i < groupPts.length; i++) {
      ctx.lineTo(lerp(groupPts[i - 1].x, groupPts[i].x, linkP), lerp(groupPts[i - 1].y, groupPts[i].y, linkP) - 52);
    }
    ctx.stroke();
  }
  groupPts.forEach((p, i) => {
    drawPerson(ctx, p.x, p.y, {
      scale: 1.25,
      shirt: ['#3c8553', '#d97a38', '#3b7ea1', '#c94c6a'][i],
      hat: i % 2 === 0 ? '#e6c57a' : undefined,
    });
  });

  // Shared Cold Storage + Custom Hiring Centre
  const facPop = easeOutBack(prog(lt, 2.2, 4.0));
  ctx.save();
  ctx.translate(970, 780);
  ctx.scale(facPop, facPop);
  fillRoundRect(ctx, -125, -135, 250, 135, 12, '#e3eff7', '#2f6a94', 4);
  fillRoundRect(ctx, -135, -155, 270, 32, 8, '#2f6a94');
  ctx.fillStyle = '#1e4a69';
  ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('COLD STORAGE', 0, -78);
  ctx.fillText('& FPO HUB', 0, -48);
  ctx.restore();

  // Smartphone popup showing e-NAM prices & weather alert
  const phonePop = easeOutBack(prog(lt, 3.6, 5.2));
  ctx.save();
  ctx.translate(1480, 560);
  ctx.scale(phonePop, phonePop);
  fillRoundRect(ctx, -150, -230, 300, 440, 28, '#1e2629', '#526169', 5);
  fillRoundRect(ctx, -130, -192, 260, 360, 14, '#f8faf8');
  ctx.fillStyle = '#1d6b48';
  fillRoundRect(ctx, -112, -168, 224, 52, 8, '#1d6b48');
  ctx.fillStyle = '#fff';
  ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('e-NAM Market', 0, -141);
  ctx.fillStyle = '#1e2629';
  ctx.font = '600 22px "IBM Plex Mono", monospace';
  ctx.fillText('Wheat: ₹2,425', 0, -70);
  ctx.fillText('Rice:  ₹3,180', 0, -28);
  fillRoundRect(ctx, -112, 24, 224, 112, 10, '#e3f2fb', '#2e7aa8', 2);
  ctx.fillStyle = '#1e5070';
  ctx.font = '600 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Weather Alert', 0, 62);
  ctx.font = '500 18px "DM Sans", sans-serif';
  ctx.fillText('Light rain in 48h', 0, 96);
  ctx.restore();

  if (showLabels) {
    drawLabel(ctx, 'Producer Organisation (FPO)', 480, 430, { size: 22, dotColor: '#1d6b48' });
    drawLabel(ctx, 'Shared Storage & Hiring', 970, 580, { size: 22, dotColor: '#2f6a94' });
    drawLabel(ctx, 'Mobile Advisories', 1480, 825, { size: 22, dotColor: '#d99a1e' });
  }
}

function renderScene6Balanced(ctx: CanvasRenderingContext2D, t: number, showLabels: boolean): void {
  const lt = t - 52;
  // Balanced lush village with mixed crops, solar pump, tractor + bullock side by side
  drawSideTree(ctx, 180, 670, 1.35, '#3b8244');
  drawSideTree(ctx, 1740, 675, 1.3, '#4c9452');
  drawVillageHut(ctx, 250, 700, 185, 112);

  // Solar panel powering irrigation pump
  ctx.save();
  ctx.translate(600, 695);
  ctx.fillStyle = '#47545c';
  ctx.fillRect(-8, -45, 16, 48);
  ctx.rotate(-0.28);
  fillRoundRect(ctx, -58, -76, 116, 52, 6, '#1f5e8c', '#c9e0ee', 3);
  ctx.strokeStyle = 'rgba(255,255,255,0.4)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-18, -76);
  ctx.lineTo(-18, -24);
  ctx.moveTo(22, -76);
  ctx.lineTo(22, -24);
  ctx.stroke();
  ctx.restore();

  // Tractor and bullock side by side
  drawBullock(ctx, 900, 815, 1.05, t * 2);
  drawTractor(ctx, 1120, 825, 1.15, t);

  // Mixed crops
  for (let i = 0; i < 6; i++) {
    drawRiceStalk(ctx, 1340 + i * 52, 825, 86, Math.sin(t * 2 + i) * 4, '#4c9452', i % 2 === 0);
  }

  // Three sustainability pillar cards
  const pillars = [
    { x: 520, title: 'Economic', desc: 'Profitable farming', color: '#d99a1e' },
    { x: 960, title: 'Social', desc: 'Fair to all farmers', color: '#2b7aa8' },
    { x: 1400, title: 'Environmental', desc: 'Kind to nature', color: '#2f8248' },
  ];
  pillars.forEach((p, idx) => {
    const pop = easeOutBack(prog(lt, 1.4 + idx * 0.65, 2.5 + idx * 0.65));
    if (pop <= 0.05) return;
    ctx.save();
    ctx.translate(p.x, 385);
    ctx.scale(pop, pop);
    fillRoundRect(ctx, -180, -108, 360, 216, 18, 'rgba(255,255,255,0.96)', p.color, 4);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(0, -34, 34, 0, Math.PI * 2);
    ctx.fill();
    drawCheckMark(ctx, 0, -34, 30, '#ffffff');
    ctx.fillStyle = '#18241b';
    ctx.font = '700 30px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(p.title, 0, 34);
    ctx.fillStyle = '#4c5950';
    ctx.font = '500 22px "DM Sans", sans-serif';
    ctx.fillText(p.desc, 0, 72);
    ctx.restore();
  });

  if (showLabels) {
    drawLabel(ctx, 'Solar Pump', 600, 600, { size: 20, dotColor: '#1f5e8c' });
    drawLabel(ctx, 'Mixed Crops', 1480, 690, { size: 20, dotColor: '#4c9452' });
  }
}
