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
  drawCheckMark,
  drawCloud,
  drawLabel,
  drawPerson,
  drawRiceStalk,
  drawSun,
} from '../drawUtils';

// Storyboard 5: The Journey of a Farm Product (60s 2D motion graphics)
export function renderStoryboard5(
  ctx: CanvasRenderingContext2D,
  t: number,
  options: RenderOptions
): void {
  const showLabels = options.showLabels;
  if (t < 10) {
    renderS1Farm(ctx, t, showLabels);
  } else if (t < 20) {
    renderS2Mill(ctx, t, showLabels);
  } else if (t < 30) {
    renderS3Port(ctx, t, showLabels);
  } else if (t < 42) {
    renderS4WorldMap(ctx, t, showLabels);
  } else if (t < 52) {
    renderS5Retail(ctx, t, showLabels);
  } else {
    renderS6BalanceScale(ctx, t, showLabels);
  }
}

function renderS1Farm(ctx: CanvasRenderingContext2D, t: number, showLabels: boolean): void {
  const sky = ctx.createLinearGradient(0, 0, 0, 620);
  sky.addColorStop(0, '#9bd0ed');
  sky.addColorStop(1, '#f4ebd2');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
  drawSun(ctx, 1620, 225, 56, t);
  drawCloud(ctx, 320 + t * 14, 190, 1.0);

  // Golden basmati field in Punjab
  ctx.fillStyle = '#c8a944';
  ctx.fillRect(0, 600, CANVAS_W, 480);
  ctx.fillStyle = '#8b6a38';
  ctx.fillRect(0, 820, CANVAS_W, 260);

  const zoom = lerp(1.0, 1.06, easeInOutCubic(prog(t, 0, 10)));
  ctx.save();
  ctx.translate(CANVAS_W / 2, CANVAS_H / 2);
  ctx.scale(zoom, zoom);
  ctx.translate(-CANVAS_W / 2, -CANVAS_H / 2);

  for (let i = 0; i < 20; i++) {
    drawRiceStalk(ctx, 90 + i * 94, 820, 130 + (i % 3) * 14, Math.sin(t * 2 + i) * 7, '#c8a944', true);
  }

  // Farmer and FPO officer inspecting grain
  drawPerson(ctx, 560, 860, { scale: 1.7, shirt: '#3c8553', hat: '#e08b36' });
  drawPerson(ctx, 730, 860, { scale: 1.68, shirt: '#2b5f82', bottom: '#2d3b45' });
  // Clipboard
  fillRoundRect(ctx, 756, 725, 52, 68, 6, '#f8faf8', '#2b5f82', 3);

  ctx.restore();

  // Quality-standards checklist card (right)
  const pop = easeOutBack(prog(t, 0.8, 2));
  ctx.save();
  ctx.translate(1320, 505);
  ctx.scale(pop, pop);
  fillRoundRect(ctx, -250, -185, 500, 370, 20, 'rgba(255,255,255,0.96)', '#1d543a', 4);
  ctx.fillStyle = '#18241b';
  ctx.font = '700 28px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Export Quality Standards', 0, -126);

  const items = [
    'Grain length & aroma',
    'Moisture below 14%',
    'Safe residue limits',
    'Traceability record',
  ];
  items.forEach((txt, i) => {
    const iy = -52 + i * 68;
    const checked = prog(t, 2.0 + i * 1.4, 2.8 + i * 1.4) > 0.5;
    fillRoundRect(ctx, -196, iy - 22, 44, 44, 8, checked ? '#2d824b' : '#eef1ef', '#2d824b', 3);
    if (checked) drawCheckMark(ctx, -174, iy, 24, '#ffffff');
    ctx.fillStyle = '#243027';
    ctx.font = '500 24px "DM Sans", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(txt, -132, iy + 8);
  });
  ctx.restore();

  if (showLabels) {
    drawLabel(ctx, 'Punjab Basmati Field', 420, 560, { size: 22, dotColor: '#c8a944' });
    drawLabel(ctx, 'Farmer & FPO Inspector', 645, 920, { size: 22, dotColor: '#2b5f82' });
  }
}

function renderS2Mill(ctx: CanvasRenderingContext2D, t: number, showLabels: boolean): void {
  const lt = t - 10;
  ctx.fillStyle = '#eceee9';
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
  // Wall band
  ctx.fillStyle = '#d4dcd7';
  ctx.fillRect(0, 0, CANVAS_W, 690);
  // Floor
  ctx.fillStyle = '#8b948e';
  ctx.fillRect(0, 690, CANVAS_W, 390);

  // Process steps header boxes
  const steps = ['Clean', 'Mill', 'Grade', 'Pack'];
  steps.forEach((st, i) => {
    const bx = 260 + i * 380;
    const active = lt > i * 1.8;
    fillRoundRect(
      ctx,
      bx - 125,
      250,
      250,
      82,
      12,
      active ? '#2d824b' : '#f4f6f4',
      '#2d824b',
      3
    );
    ctx.fillStyle = active ? '#ffffff' : '#2d4534';
    ctx.font = '700 28px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${i + 1}. ${st}`, bx, 292);
  });

  // Mill conveyor belt
  fillRoundRect(ctx, 120, 645, 1680, 56, 28, '#3f494f', '#242b2e', 4);
  // Rollers
  for (let i = 0; i < 12; i++) {
    ctx.fillStyle = '#6f7c85';
    ctx.beginPath();
    ctx.arc(170 + i * 144, 673, 18, 0, Math.PI * 2);
    ctx.fill();
  }

  // Moving basmati rice bags on belt
  for (let i = 0; i < 5; i++) {
    const bx = ((lt * 200 + i * 360) % 1920) + 40;
    const passedInspect = bx > 1180;
    fillRoundRect(ctx, bx - 54, 515, 108, 130, 12, '#f5ebd6', '#7a5e3c', 3);
    fillRoundRect(ctx, bx - 42, 540, 84, 34, 6, '#d97024');
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 18px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('RICE', bx, 563);
    if (passedInspect) {
      fillRoundRect(ctx, bx - 36, 590, 72, 30, 6, '#2d824b');
      ctx.fillStyle = '#fff';
      ctx.font = '700 14px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('SAFE', bx, 610);
    }
  }

  // Food-safety inspector
  drawPerson(ctx, 1240, 890, { scale: 1.55, shirt: '#ffffff', bottom: '#37474f' });
  fillRoundRect(ctx, 1130, 405, 190, 78, 12, '#ffffff', '#2d824b', 3);
  ctx.fillStyle = '#2d824b';
  ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Quality Passed', 1225, 450);

  if (showLabels) {
    drawLabel(ctx, 'Conveyor Mill Line', 460, 770, { size: 22, dotColor: '#d97024' });
    drawLabel(ctx, 'Food-Safety Inspector', 1240, 948, { size: 22, dotColor: '#2d824b' });
  }
}

function renderS3Port(ctx: CanvasRenderingContext2D, t: number, showLabels: boolean): void {
  const lt = t - 20;
  // Sky & ocean
  ctx.fillStyle = '#a5d4ed';
  ctx.fillRect(0, 0, CANVAS_W, 740);
  ctx.fillStyle = '#216e9c';
  ctx.fillRect(0, 740, CANVAS_W, 340);
  // Concrete dock (left)
  ctx.fillStyle = '#8b9296';
  ctx.fillRect(0, 680, 780, 400);

  // Moving gantry crane
  ctx.fillStyle = '#d97024';
  ctx.fillRect(520, 230, 34, 460);
  ctx.fillRect(720, 230, 34, 460);
  ctx.fillRect(420, 220, 860, 36);

  // Animated container being lifted & loaded onto ship
  const liftP = easeInOutCubic(prog(lt, 1.0, 6.5));
  const contX = lerp(490, 1120, liftP);
  const contY = liftP < 0.35
    ? lerp(580, 380, liftP / 0.35)
    : liftP < 0.72
      ? 380
      : lerp(380, 615, (liftP - 0.72) / 0.28);

  // Crane cable
  ctx.strokeStyle = '#2b3238';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(contX + 75, 256);
  ctx.lineTo(contX + 75, contY);
  ctx.stroke();

  // Moving container
  fillRoundRect(ctx, contX, contY, 150, 78, 6, '#d95338', '#7d2817', 3);
  ctx.strokeStyle = 'rgba(255,255,255,0.3)';
  ctx.lineWidth = 3;
  for (let i = 1; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(contX + i * 25, contY + 6);
    ctx.lineTo(contX + i * 25, contY + 72);
    ctx.stroke();
  }

  // Container ship
  ctx.save();
  ctx.translate(1280, 725 + Math.sin(t * 1.4) * 5);
  ctx.fillStyle = '#334554';
  ctx.beginPath();
  ctx.moveTo(-360, -25);
  ctx.lineTo(340, -25);
  ctx.lineTo(410, -78);
  ctx.lineTo(320, 48);
  ctx.lineTo(-330, 48);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#c94335';
  ctx.fillRect(-330, 26, 650, 24);
  // Existing containers on ship
  fillRoundRect(ctx, -310, -104, 145, 76, 5, '#2b7aa8', '#184763', 3);
  fillRoundRect(ctx, -160, -104, 145, 76, 5, '#458f4f', '#24522a', 3);
  fillRoundRect(ctx, 175, -180, 120, 155, 8, '#f0f2f0', '#485663', 3);
  ctx.restore();

  // Phytosanitary Certificate card with APPROVED stamp
  const stampPop = easeOutBack(prog(lt, 4.0, 5.2));
  fillRoundRect(ctx, 110, 305, 310, 265, 16, '#ffffff', '#2e3e47', 3);
  ctx.fillStyle = '#1b262c';
  ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Phytosanitary Cert.', 265, 360);
  ctx.fillStyle = '#cbd2d6';
  for (let i = 0; i < 4; i++) {
    ctx.fillRect(145, 392 + i * 28, 240, 12);
  }
  if (stampPop > 0.05) {
    ctx.save();
    ctx.translate(265, 495);
    ctx.rotate(-0.14);
    ctx.scale(stampPop, stampPop);
    fillRoundRect(ctx, -98, -28, 196, 56, 8, 'rgba(45,130,75,0.12)', '#2d824b', 4);
    ctx.fillStyle = '#2d824b';
    ctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('APPROVED', 0, 8);
    ctx.restore();
  }

  if (showLabels) {
    drawLabel(ctx, 'Port Crane Loading', 940, 185, { size: 22, dotColor: '#d97024' });
    drawLabel(ctx, 'Customs & Documents', 265, 625, { size: 22, dotColor: '#2d824b' });
  }
}

function renderS4WorldMap(ctx: CanvasRenderingContext2D, t: number, showLabels: boolean): void {
  const lt = t - 30;
  // Ocean background
  ctx.fillStyle = '#d3e7f2';
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  // Subtle lat/lon graticule
  ctx.strokeStyle = 'rgba(43, 122, 168, 0.14)';
  ctx.lineWidth = 2;
  for (let x = 160; x < CANVAS_W; x += 220) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, CANVAS_H);
    ctx.stroke();
  }
  for (let y = 180; y < CANVAS_H; y += 180) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(CANVAS_W, y);
    ctx.stroke();
  }

  // Stylized vector continents
  ctx.fillStyle = '#b4c99e';
  ctx.strokeStyle = '#8aa372';
  ctx.lineWidth = 3;
  // South America (Brazil)
  ctx.beginPath();
  ctx.moveTo(310, 560);
  ctx.bezierCurveTo(460, 520, 520, 650, 440, 830);
  ctx.bezierCurveTo(370, 910, 320, 770, 310, 560);
  ctx.fill();
  ctx.stroke();
  // North America
  ctx.beginPath();
  ctx.moveTo(140, 260);
  ctx.bezierCurveTo(320, 200, 460, 310, 390, 460);
  ctx.bezierCurveTo(280, 500, 150, 420, 140, 260);
  ctx.fill();
  ctx.stroke();
  // Europe
  ctx.beginPath();
  ctx.moveTo(760, 240);
  ctx.bezierCurveTo(920, 210, 1080, 260, 1050, 405);
  ctx.bezierCurveTo(920, 435, 760, 400, 760, 240);
  ctx.fill();
  ctx.stroke();
  // Africa & Middle East
  ctx.beginPath();
  ctx.moveTo(775, 455);
  ctx.bezierCurveTo(990, 435, 1110, 515, 1030, 810);
  ctx.bezierCurveTo(880, 840, 790, 680, 775, 455);
  ctx.fill();
  ctx.stroke();
  // Asia & India
  ctx.beginPath();
  ctx.moveTo(1060, 250);
  ctx.bezierCurveTo(1380, 210, 1690, 300, 1620, 540);
  ctx.lineTo(1410, 595);
  ctx.lineTo(1320, 710); // India peninsula
  ctx.lineTo(1235, 575);
  ctx.lineTo(1055, 445);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // SE Asia / Palm Oil belt
  ctx.beginPath();
  ctx.ellipse(1540, 675, 95, 46, 0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Animated route curves
  const india = { x: 1320, y: 585 };
  const gulf = { x: 1095, y: 510 };
  const europe = { x: 915, y: 345 };
  const brazil = { x: 425, y: 690 };
  const seAsia = { x: 1525, y: 660 };

  const routeP = easeInOutCubic(prog(lt, 0.5, 6.5));
  const drawRoute = (
    p1: { x: number; y: number },
    cp: { x: number; y: number },
    p2: { x: number; y: number },
    color: string,
    drawIcon: (x: number, y: number) => void
  ) => {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 6;
    ctx.setLineDash([14, 12]);
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.quadraticCurveTo(cp.x, cp.y, p2.x, p2.y);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    const u = (lt * 0.22) % 1;
    const x = (1 - u) * (1 - u) * p1.x + 2 * (1 - u) * u * cp.x + u * u * p2.x;
    const y = (1 - u) * (1 - u) * p1.y + 2 * (1 - u) * u * cp.y + u * u * p2.y;
    if (routeP > 0.1) drawIcon(x, y);
  };

  // Export: Ship India -> Gulf -> Europe
  drawRoute(india, { x: 1060, y: 620 }, europe, '#d97024', (x, y) => {
    // Little CO2 puff trailing ship
    ctx.fillStyle = 'rgba(90,98,105,0.45)';
    ctx.beginPath();
    ctx.arc(x + 26, y - 16, 12, 0, Math.PI * 2);
    ctx.fill();
    fillRoundRect(ctx, x - 24, y - 12, 48, 22, 6, '#334554', '#ffffff', 2);
  });

  // Export: Air freight flowers India -> Europe
  drawRoute(india, { x: 1170, y: 310 }, europe, '#c94335', (x, y) => {
    ctx.fillStyle = 'rgba(90,98,105,0.45)';
    ctx.beginPath();
    ctx.arc(x + 24, y + 6, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#c94335';
    ctx.beginPath();
    ctx.moveTo(x - 18, y);
    ctx.lineTo(x + 14, y - 12);
    ctx.lineTo(x + 8, y);
    ctx.lineTo(x + 14, y + 12);
    ctx.closePath();
    ctx.fill();
  });

  // Import: Soybean Brazil -> India
  drawRoute(brazil, { x: 860, y: 895 }, india, '#2b7aa8', (x, y) => {
    fillRoundRect(ctx, x - 20, y - 10, 40, 20, 6, '#2b7aa8', '#fff', 2);
  });

  // Import: Edible oil SE Asia -> India
  drawRoute(seAsia, { x: 1435, y: 745 }, india, '#2b7aa8', (x, y) => {
    fillRoundRect(ctx, x - 18, y - 10, 36, 20, 6, '#2b7aa8', '#fff', 2);
  });

  // Hub markers
  [
    { pt: india, label: 'India (Export/Import)', color: '#d97024' },
    { pt: gulf, label: 'Gulf', color: '#d97024' },
    { pt: europe, label: 'Europe', color: '#d97024' },
    { pt: brazil, label: 'Brazil (Soybean)', color: '#2b7aa8' },
    { pt: seAsia, label: 'Edible Oil', color: '#2b7aa8' },
  ].forEach((m) => {
    ctx.fillStyle = m.color;
    ctx.beginPath();
    ctx.arc(m.pt.x, m.pt.y, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 4;
    ctx.stroke();
    if (showLabels) {
      drawLabel(ctx, m.label, m.pt.x, m.pt.y - 36, { size: 19, dotColor: m.color });
    }
  });

  if (showLabels) {
    drawLabel(ctx, 'CO₂ emissions from sea & air freight', 960, 960, {
      size: 22,
      dotColor: '#5d6b78',
    });
  }
}

function renderS5Retail(ctx: CanvasRenderingContext2D, t: number, showLabels: boolean): void {
  const lt = t - 42;
  ctx.fillStyle = '#f2f4f0';
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  // Left: Growing price tag ladder through supply chain
  fillRoundRect(ctx, 130, 260, 760, 610, 20, '#ffffff', '#263329', 3);
  ctx.fillStyle = '#18241b';
  ctx.font = '700 28px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Price Grows Along the Chain', 510, 322);

  const stages = [
    { label: 'Farm Gate', mult: '1×', w: 140, c: '#458f4f' },
    { label: 'Mill & Pack', mult: '2.1×', w: 260, c: '#d99a1e' },
    { label: 'Port & Freight', mult: '3.4×', w: 400, c: '#d97024' },
    { label: 'Foreign Retail', mult: '5.0×', w: 540, c: '#c94335' },
  ];
  stages.forEach((s, i) => {
    const p = easeOutCubic(prog(lt, 0.5 + i * 1.1, 1.8 + i * 1.1));
    const sy = 400 + i * 112;
    ctx.fillStyle = '#2d3a31';
    ctx.font = '600 22px "DM Sans", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(s.label, 185, sy - 8);
    fillRoundRect(ctx, 185, sy + 8, Math.max(24, s.w * p), 46, 10, s.c);
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 22px "IBM Plex Mono", monospace';
    ctx.fillText(s.mult, 202, sy + 38);
  });

  // Right: Illustrative pie chart showing farmer's small share
  fillRoundRect(ctx, 1000, 260, 790, 610, 20, '#ffffff', '#263329', 3);
  ctx.fillStyle = '#18241b';
  ctx.font = '700 28px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Illustrative Share of Retail Price', 1395, 322);

  const cx = 1395;
  const cy = 545;
  const r = 165;
  // Rest of chain (other stakeholders)
  ctx.fillStyle = '#7e8c96';
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
  // Farmer's slice (~20% illustrative)
  const sliceP = easeOutCubic(prog(lt, 2.0, 5.2));
  ctx.fillStyle = '#458f4f';
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.arc(cx, cy, r + 10, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * 0.2 * sliceP);
  ctx.closePath();
  ctx.fill();
  // Donut hole
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(cx, cy, 78, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2d824b';
  ctx.font = '700 28px "IBM Plex Mono", monospace';
  ctx.fillText('Small', cx, cy - 8);
  ctx.font = '500 20px "DM Sans", sans-serif';
  ctx.fillText('Farmer Share', cx, cy + 24);

  if (showLabels) {
    drawLabel(ctx, 'Farmer (illustrative)', 1245, 790, { size: 20, dotColor: '#458f4f' });
    drawLabel(ctx, 'Middlemen, Freight, Retail', 1545, 790, { size: 20, dotColor: '#7e8c96' });
  }
}

function renderS6BalanceScale(ctx: CanvasRenderingContext2D, t: number, showLabels: boolean): void {
  const lt = t - 52;
  ctx.fillStyle = '#f3f6f1';
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  // Scale stand
  ctx.fillStyle = '#3b4a42';
  ctx.fillRect(942, 405, 36, 470);
  fillRoundRect(ctx, 790, 865, 340, 44, 12, '#3b4a42');

  // Tip left -> tip right -> level out as green sustainability stamp lands
  let tilt = 0;
  if (lt < 2.2) tilt = lerp(0, -0.18, easeInOutCubic(lt / 2.2));
  else if (lt < 4.4) tilt = lerp(-0.18, 0.18, easeInOutCubic((lt - 2.2) / 2.2));
  else tilt = lerp(0.18, 0, easeOutCubic(prog(lt, 4.4, 6.2)));

  ctx.save();
  ctx.translate(960, 425);
  ctx.rotate(tilt);
  fillRoundRect(ctx, -560, -16, 1120, 32, 16, '#4f6358');

  // Left pan: Benefits
  ctx.save();
  ctx.translate(-480, 0);
  ctx.rotate(-tilt);
  ctx.strokeStyle = '#4f6358';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, 12);
  ctx.lineTo(-140, 165);
  ctx.moveTo(0, 12);
  ctx.lineTo(140, 165);
  ctx.stroke();
  fillRoundRect(ctx, -205, 165, 410, 190, 18, '#eaf5ee', '#2d824b', 4);
  ctx.fillStyle = '#1f5e35';
  ctx.font = '700 26px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Benefits', 0, 212);
  ctx.fillStyle = '#243629';
  ctx.font = '500 22px "DM Sans", sans-serif';
  ctx.fillText('Export income', 0, 256);
  ctx.fillText('New technology', 0, 290);
  ctx.fillText('Jobs & market access', 0, 324);
  ctx.restore();

  // Right pan: Environmental & Social Costs
  ctx.save();
  ctx.translate(480, 0);
  ctx.rotate(-tilt);
  ctx.strokeStyle = '#4f6358';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, 12);
  ctx.lineTo(-140, 165);
  ctx.moveTo(0, 12);
  ctx.lineTo(140, 165);
  ctx.stroke();
  fillRoundRect(ctx, -205, 165, 410, 218, 18, '#fdf2ed', '#c44b2f', 4);
  ctx.fillStyle = '#96321b';
  ctx.font = '700 26px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Risks & Costs', 0, 212);
  ctx.fillStyle = '#382420';
  ctx.font = '500 21px "DM Sans", sans-serif';
  ctx.fillText('Price swings & chemical limits', 0, 254);
  ctx.fillText('Deforestation (soy, palm oil)', 0, 288);
  ctx.fillText('Transport emissions', 0, 322);
  ctx.fillText('Loss of local varieties', 0, 356);
  ctx.restore();

  ctx.restore();

  // Green sustainability seal stamping at center once balanced
  const sealPop = easeOutBack(prog(lt, 4.8, 6.0));
  if (sealPop > 0.05) {
    ctx.save();
    ctx.translate(960, 650);
    ctx.scale(sealPop, sealPop);
    ctx.fillStyle = '#1d6b48';
    ctx.beginPath();
    ctx.arc(0, 0, 74, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 6;
    ctx.stroke();
    drawCheckMark(ctx, 0, -14, 38, '#ffffff');
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 18px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('FAIR &', 0, 26);
    ctx.fillText('SUSTAINABLE', 0, 48);
    ctx.restore();
  }

  if (showLabels) {
    drawLabel(ctx, 'Balanced Global Trade', 960, 285, { size: 22, dotColor: '#1d6b48' });
  }
}
