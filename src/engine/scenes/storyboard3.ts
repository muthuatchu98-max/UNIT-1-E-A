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
  drawCloud,
  drawFish,
  drawLabel,
  drawPerson,
  drawRain,
  drawRiceStalk,
  drawSun,
  drawCheckMark,
} from '../drawUtils';

// Storyboard 3: From Field to River (60s cut-away soil & water animation)
export function renderStoryboard3(
  ctx: CanvasRenderingContext2D,
  t: number,
  options: RenderOptions
): void {
  const showLabels = options.showLabels;
  const isPrevent = t >= 52;
  const preventP = isPrevent ? easeInOutCubic(prog(t, 52.2, 55.2)) : 0;

  // Sky shifts dark during rain (Scene 2: 10..20)
  const rainAmt =
    t >= 10 && t < 20
      ? Math.min(prog(t, 10, 12), 1 - prog(t, 18.5, 20))
      : 0;
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 520);
  skyGrad.addColorStop(0, lerpColor('#9ad0ef', '#4c5f70', rainAmt));
  skyGrad.addColorStop(1, lerpColor('#e3f2fb', '#8fa2b2', rainAmt));
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  // Sun (hidden during storm)
  if (rainAmt < 0.7) {
    ctx.save();
    ctx.globalAlpha = 1 - rainAmt;
    drawSun(ctx, 1690, 220, 52, t);
    ctx.restore();
  }

  // Clouds
  drawCloud(
    ctx,
    lerp(240, 420, (t % 60) / 60),
    210,
    1.1 + rainAmt * 0.45,
    lerpColor('#ffffff', '#4a5661', rainAmt)
  );
  drawCloud(
    ctx,
    lerp(720, 880, (t % 60) / 60),
    190,
    1.3 + rainAmt * 0.6,
    lerpColor('#ffffff', '#3d4852', rainAmt)
  );
  if (rainAmt > 0.1) {
    ctx.save();
    ctx.globalAlpha = rainAmt;
    drawCloud(ctx, 560, 180, 1.5, '#35404a');
    ctx.restore();
  }

  // Soil cut-away cross-section
  // Slope from left (x=0, y=420) down to pond (x=960, y=540)
  ctx.fillStyle = '#8b5e3c';
  ctx.beginPath();
  ctx.moveTo(0, 420);
  ctx.lineTo(960, 540);
  ctx.lineTo(CANVAS_W, 540);
  ctx.lineTo(CANVAS_W, CANVAS_H);
  ctx.lineTo(0, CANVAS_H);
  ctx.closePath();
  ctx.fill();

  // Subsoil darker layer
  ctx.fillStyle = '#6c462b';
  ctx.fillRect(0, 720, CANVAS_W, CANVAS_H - 720);

  // Water table / groundwater aquifer band
  const leachP = prog(t, 20.5, 29);
  const aquiferYellow = t >= 20 && t < 52 ? easeInOutCubic(prog(t, 22, 29)) : (1 - preventP);
  const aquiferColor = lerpColor('#3590c9', '#d6b436', aquiferYellow * 0.72);
  ctx.fillStyle = '#2d4c63';
  ctx.fillRect(0, 835, CANVAS_W, 130);
  ctx.fillStyle = aquiferColor;
  ctx.fillRect(0, 855, CANVAS_W, 95);
  // Water table top shimmer
  ctx.strokeStyle = lerpColor('#9cd3f5', '#f7df79', aquiferYellow);
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, 855);
  ctx.lineTo(CANVAS_W, 855);
  ctx.stroke();

  // Bedrock bottom strip
  ctx.fillStyle = '#4e3f35';
  ctx.fillRect(0, 965, CANVAS_W, 115);

  // Grass top strip along slope
  ctx.strokeStyle = '#539944';
  ctx.lineWidth = 22;
  ctx.beginPath();
  ctx.moveTo(0, 420);
  ctx.lineTo(960, 540);
  ctx.stroke();

  // Grass buffer strip (Scene 6: right side of field before pond)
  if (preventP > 0) {
    ctx.save();
    ctx.globalAlpha = preventP;
    for (let gx = 780; gx <= 940; gx += 18) {
      const gy = lerp(420, 540, gx / 960);
      drawRiceStalk(ctx, gx, gy + 4, 62, Math.sin(t * 2 + gx) * 5, '#2f8a42', false);
    }
    ctx.restore();
  }

  // Pond water basin (right side: x=960..1760, top y=540, bottom y=800)
  const runoffBrown =
    t >= 10 && t < 30 ? easeInOutCubic(prog(t, 12.5, 19.5)) : t >= 30 && t < 52 ? 1 - prog(t, 30, 34) : 0;
  const bloomAmt =
    t >= 30 && t < 52 ? easeInOutCubic(prog(t, 30.5, 38.5)) : t >= 52 ? 1 - preventP : 0;
  const oxygenLow = t >= 42 && t < 52 ? easeInOutCubic(prog(t, 42.5, 50)) : 0;

  let pondWaterColor = '#338ec4';
  if (runoffBrown > 0) pondWaterColor = lerpColor(pondWaterColor, '#8f6338', runoffBrown * 0.85);
  if (bloomAmt > 0) pondWaterColor = lerpColor(pondWaterColor, '#4e8a3c', bloomAmt * 0.65);
  if (oxygenLow > 0) pondWaterColor = lerpColor(pondWaterColor, '#3f5a44', oxygenLow * 0.65);
  if (preventP > 0) pondWaterColor = lerpColor(pondWaterColor, '#2e95cc', preventP);

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(960, 540);
  ctx.quadraticCurveTo(1010, 795, 1180, 795);
  ctx.lineTo(1560, 795);
  ctx.quadraticCurveTo(1710, 795, 1770, 540);
  ctx.closePath();
  ctx.fillStyle = pondWaterColor;
  ctx.fill();

  // Underwater plants (fade out when algal bloom blocks sunlight)
  const plantAlpha = Math.max(0.15, 1 - bloomAmt * 0.9);
  ctx.save();
  ctx.globalAlpha = plantAlpha;
  [1120, 1210, 1340, 1480, 1590].forEach((px, idx) => {
    ctx.strokeStyle = '#388e50';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    const sway = Math.sin(t * 2 + idx) * 10;
    ctx.beginPath();
    ctx.moveTo(px, 790);
    ctx.quadraticCurveTo(px + sway, 725, px - sway * 0.6, 665 + (idx % 2) * 28);
    ctx.stroke();
  });
  ctx.restore();

  // Sunlight rays hitting pond surface (blocked by bloom in Scene 4)
  if (t >= 30 && t < 44) {
    const rayBlock = easeInOutCubic(prog(t, 31, 38));
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 232, 112, 0.55)';
    ctx.lineWidth = 10;
    for (let i = 0; i < 4; i++) {
      const rx = 1150 + i * 130;
      const endY = lerp(740, 548, rayBlock);
      ctx.beginPath();
      ctx.moveTo(rx + 60, 420);
      ctx.lineTo(rx, endY);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Thick green algal bloom mat on surface (Scene 4 & 5)
  if (bloomAmt > 0.02) {
    ctx.fillStyle = lerpColor('#4c9e35', '#58783a', oxygenLow * 0.6);
    const bw = 790 * bloomAmt;
    fillRoundRect(ctx, 1365 - bw / 2, 532, bw, 32 + bloomAmt * 18, 16, lerpColor('#52b03a', '#64803e', oxygenLow * 0.7));
    // Bubbly algae texture
    ctx.fillStyle = 'rgba(130, 210, 75, 0.6)';
    for (let i = 0; i < 16; i++) {
      const ax = 1365 - bw / 2 + 30 + (i / 16) * (bw - 60);
      ctx.beginPath();
      ctx.arc(ax, 548 + Math.sin(i * 2.1) * 8, 10 + (i % 3) * 4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Dead algae sinking & decaying bacteria (Scene 5: 42..52)
  if (oxygenLow > 0.05) {
    const rng = seededRand(3055);
    for (let i = 0; i < 26; i++) {
      const bx = 1060 + rng() * 600;
      const by = 590 + ((rng() * 190 + t * 28) % 190);
      ctx.fillStyle = i % 2 === 0 ? 'rgba(92, 107, 62, 0.85)' : 'rgba(218, 185, 88, 0.8)';
      ctx.beginPath();
      ctx.arc(bx, by, 5 + (i % 3) * 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Fish inside pond (turn grey & belly-up in Scene 5)
  const fishPositions = [
    { x: 1180, y: 690, dir: 1 },
    { x: 1380, y: 720, dir: -1 },
    { x: 1520, y: 675, dir: 1 },
    { x: 1290, y: 645, dir: -1 },
  ];
  fishPositions.forEach((f, idx) => {
    const isDead = t >= 46 + idx * 0.5 && t < 52;
    const fx = isDead ? f.x : f.x + Math.sin(t * 1.1 + idx * 1.7) * 34;
    const fy = isDead ? lerp(f.y, 588, prog(t, 46 + idx * 0.5, 49.5)) : f.y + Math.cos(t * 1.5 + idx) * 8;
    const col = isDead ? '#9aa2a0' : idx % 2 === 0 ? '#f08a35' : '#e6b840';
    drawFish(ctx, fx, fy, 1.0, col, isDead, f.dir);
  });

  // Pond surface wipe clean shine in Scene 6
  if (preventP > 0.2) {
    ctx.strokeStyle = 'rgba(255,255,255,0.55)';
    ctx.lineWidth = 5;
    for (let i = 0; i < 4; i++) {
      const wx = 1100 + i * 165 + Math.sin(t * 2 + i) * 14;
      ctx.beginPath();
      ctx.moveTo(wx, 548);
      ctx.lineTo(wx + 65, 548);
      ctx.stroke();
    }
  }
  ctx.restore();

  // Crop rows on sloping field
  for (let i = 0; i < 9; i++) {
    const rx = 140 + i * 74;
    const ry = lerp(420, 540, rx / 960);
    drawRiceStalk(ctx, rx, ry + 4, 88, Math.sin(t * 2 + i) * 5, '#4da142', false);
  }

  // Drip irrigation line in Scene 6
  if (preventP > 0.1) {
    ctx.save();
    ctx.globalAlpha = preventP;
    ctx.strokeStyle = '#2b3238';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(110, 434);
    ctx.lineTo(750, 514);
    ctx.stroke();
    for (let i = 0; i < 8; i++) {
      const dx = 155 + i * 74;
      const dy = lerp(434, 514, (dx - 110) / 640);
      const dropP = (t * 1.8 + i * 0.22) % 1;
      ctx.fillStyle = '#36a8eb';
      ctx.beginPath();
      ctx.arc(dx, dy + 6 + dropP * 24, 5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Village well shaft (left side, connects down to aquifer)
  fillRoundRect(ctx, 210, 395, 76, 62, 6, '#9c6e44', '#573c26', 3);
  ctx.fillStyle = '#263a47';
  ctx.fillRect(222, 456, 52, 415);
  ctx.fillStyle = aquiferColor;
  ctx.fillRect(222, 855, 52, 92);
  // Well roof
  ctx.fillStyle = '#735036';
  ctx.fillRect(216, 355, 8, 44);
  ctx.fillRect(272, 355, 8, 44);
  ctx.fillStyle = '#a85d38';
  ctx.beginPath();
  ctx.moveTo(196, 358);
  ctx.lineTo(248, 326);
  ctx.lineTo(300, 358);
  ctx.closePath();
  ctx.fill();

  // Farmer / Scientist characters
  if (t < 20) {
    drawPerson(ctx, 430, 466, {
      scale: 1.35,
      shirt: '#d97a38',
      bottom: '#4a555e',
      hat: '#e6c57a',
      armAngle: Math.sin(t * 4) * 0.5,
    });
  } else if (t >= 52) {
    // Farmer holding soil-test card
    drawPerson(ctx, 450, 468, { scale: 1.35, shirt: '#3c8553', hat: '#e6c57a' });
    fillRoundRect(ctx, 488, 392, 48, 62, 6, '#ffffff', '#1d6b48', 3);
    drawCheckMark(ctx, 512, 422, 22, '#1d6b48');

    // Scientist testing pond with pH / EC meter
    drawPerson(ctx, 1690, 540, { scale: 1.3, shirt: '#f4f6f5', bottom: '#37474f' });
    fillRoundRect(ctx, 1595, 420, 74, 88, 8, '#1d272e', '#6f828f', 2.5);
    ctx.fillStyle = '#6fe39c';
    ctx.font = '600 18px "IBM Plex Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('pH 7.1', 1632, 452);
    ctx.fillText('EC OK', 1632, 482);
  }

  // Yellow nutrient dots (N, P) and red pesticide dots scattering & moving
  const rngDots = seededRand(3102);
  const dotScatter = easeOutCubic(prog(t, 0.8, 7));
  const runoffMove = t >= 10 && t < 30 ? easeInOutCubic(prog(t, 11, 19)) : 0;

  if (t < 52) {
    for (let i = 0; i < 48; i++) {
      const isPesticide = i % 3 === 0;
      const startX = 290 + rngDots() * 520;
      const startY = lerp(420, 540, startX / 960) + (rngDots() * 24 - 6);
      let dx = startX;
      let dy = startY;
      let alpha = dotScatter;

      if (t >= 10 && t < 20) {
        // Carry downhill into pond
        const shift = runoffMove * (0.4 + rngDots() * 0.6);
        dx = lerp(startX, 1020 + rngDots() * 350, shift);
        dy = lerp(startY, 565 + rngDots() * 140, shift);
      } else if (t >= 20 && t < 30 && !isPesticide) {
        // Yellow nitrate dots leaching straight down to groundwater
        const lp = prog(t, 20.5 + rngDots() * 2.5, 27 + rngDots() * 1.5);
        dy = lerp(startY + 25, 875 + rngDots() * 55, lp);
        alpha = 0.95;
      } else if (t >= 30 && !isPesticide) {
        dx = 1040 + rngDots() * 580;
        dy = 560 + rngDots() * 190;
        alpha = 0.5 * (1 - prog(t, 36, 48));
      } else if (t >= 20 && isPesticide) {
        alpha = 0.25;
      }

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = isPesticide ? '#d4453a' : '#f2c229';
      ctx.beginPath();
      ctx.arc(dx, dy, isPesticide ? 7 : 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,0.22)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    }
  }

  // Heavy rain & brown runoff stream (Scene 2: 10..20)
  if (rainAmt > 0.05) {
    drawRain(ctx, t, 0, 0, 1800, 620, 110, 'rgba(180, 218, 248, 0.72)');
    const streamP = easeInOutCubic(prog(t, 11.5, 17));
    ctx.save();
    ctx.strokeStyle = 'rgba(143, 94, 54, 0.85)';
    ctx.lineWidth = 18;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(260, 452);
    ctx.lineTo(lerp(260, 995, streamP), lerp(452, 548, streamP));
    ctx.stroke();
    ctx.restore();
  }

  // Nitrate test strip gauge at village well (Scene 3: 20..30)
  if (t >= 20 && t < 31) {
    const a = easeOutBack(prog(t, 21, 22.5)) * (1 - prog(t, 29.8, 31));
    ctx.save();
    ctx.translate(410, 705);
    ctx.scale(a, a);
    fillRoundRect(ctx, -110, -108, 220, 216, 14, 'rgba(255,255,255,0.95)', '#1e2b33', 3);
    ctx.fillStyle = '#1d272e';
    ctx.font = '600 20px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Nitrate Level', 0, -72);
    // Gauge bar
    fillRoundRect(ctx, -28, -46, 56, 118, 8, '#e8ebed', '#9ba6ad', 2);
    const level = easeInOutCubic(prog(t, 21.5, 28));
    const bh = 110 * lerp(0.18, 0.94, level);
    fillRoundRect(ctx, -24, 68 - bh, 48, bh, 6, lerpColor('#52b03a', '#d4453a', level));
    ctx.fillStyle = level > 0.6 ? '#b82e24' : '#2f7a3e';
    ctx.font = '600 19px "IBM Plex Mono", monospace';
    ctx.fillText(level > 0.6 ? 'HIGH' : 'NORMAL', 0, 92);
    ctx.restore();
  }

  // Dissolved Oxygen Meter (Scene 5: 42..52)
  if (t >= 42 && t < 52.8) {
    const a = easeOutBack(prog(t, 42.2, 43.2));
    const doVal = lerp(8.0, 1.4, oxygenLow);
    ctx.save();
    ctx.translate(1545, 345);
    ctx.scale(a, a);
    fillRoundRect(ctx, -155, -118, 310, 236, 16, 'rgba(255,255,255,0.96)', '#1b262c', 3);
    ctx.fillStyle = '#1b262c';
    ctx.font = '600 21px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Dissolved Oxygen', 0, -82);

    // Semi-circle dial
    ctx.strokeStyle = '#d9dee0';
    ctx.lineWidth = 22;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 32, 82, Math.PI, Math.PI * 2);
    ctx.stroke();

    // Danger red segment
    ctx.strokeStyle = '#d4453a';
    ctx.beginPath();
    ctx.arc(0, 32, 82, Math.PI, Math.PI * 1.28);
    ctx.stroke();
    // Safe green segment
    ctx.strokeStyle = '#2d8a4e';
    ctx.beginPath();
    ctx.arc(0, 32, 82, Math.PI * 1.56, Math.PI * 2);
    ctx.stroke();

    // Needle
    const angle = lerp(Math.PI * 1.94, Math.PI * 1.12, oxygenLow);
    ctx.strokeStyle = '#1b262c';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(0, 32);
    ctx.lineTo(Math.cos(angle) * 70, 32 + Math.sin(angle) * 70);
    ctx.stroke();
    ctx.fillStyle = '#1b262c';
    ctx.beginPath();
    ctx.arc(0, 32, 10, 0, Math.PI * 2);
    ctx.fill();

    // Readout
    ctx.fillStyle = doVal < 2.5 ? '#b82e24' : '#1b262c';
    ctx.font = '700 30px "IBM Plex Mono", monospace';
    ctx.fillText(`${doVal.toFixed(1)} mg/L`, 0, 88);
    ctx.restore();
  }

  // Constant compact color key (bottom-left on soil)
  if (showLabels) {
    drawLabel(ctx, 'Nutrients (N, P)', 82, 1022, { align: 'left', size: 19, dotColor: '#f2c229' });
    drawLabel(ctx, 'Pesticide', 320, 1022, { align: 'left', size: 19, dotColor: '#d4453a' });
    drawLabel(ctx, 'Sediment', 485, 1022, { align: 'left', size: 19, dotColor: '#8f5e36' });

    if (t < 10) {
      drawLabel(ctx, 'Village Well', 248, 305, { size: 21, dotColor: '#3590c9' });
      drawLabel(ctx, 'Sloping Crop Field', 570, 350, { size: 21, dotColor: '#539944' });
      drawLabel(ctx, 'Pond', 1365, 620, { size: 22, dotColor: '#338ec4' });
    } else if (t < 20) {
      drawLabel(ctx, 'Heavy Rain & Runoff', 610, 360, { size: 22, dotColor: '#8f5e36' });
      drawLabel(ctx, 'Turbid Pond', 1365, 620, { size: 22, dotColor: '#8f6338' });
    } else if (t < 30) {
      drawLabel(ctx, 'Leaching ↓', 690, 680, { size: 22, dotColor: '#f2c229' });
      drawLabel(ctx, 'Groundwater Table', 1020, 902, { size: 22, dotColor: '#d6b436' });
    } else if (t < 42) {
      drawLabel(ctx, 'Thick Algal Bloom', 1365, 495, { size: 22, dotColor: '#4c9e35' });
      drawLabel(ctx, 'Sunlight Blocked', 1200, 635, { size: 21, dotColor: '#f5c542' });
    } else if (t < 52) {
      drawLabel(ctx, 'Bacteria Decay', 1340, 710, { size: 22, dotColor: '#d9a42e' });
    } else {
      const a = prog(t, 53.2, 54.6);
      drawLabel(ctx, 'Drip Irrigation', 420, 325, { alpha: a, size: 21, dotColor: '#36a8eb' });
      drawLabel(ctx, 'Grass Buffer Strip', 855, 455, { alpha: a, size: 21, dotColor: '#2f8a42' });
      drawLabel(ctx, 'Soil-Test Card', 560, 410, { alpha: a, size: 20, dotColor: '#1d6b48' });
      drawLabel(ctx, 'Clear Water', 1365, 620, { alpha: a, size: 22, dotColor: '#2e95cc' });
    }
  }
}
