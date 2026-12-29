// Shared 2D flat-vector canvas helpers operating in a 1920x1080 logical space.

export const CANVAS_W = 1920;
export const CANVAS_H = 1080;

export function clamp(v: number, min = 0, max = 1): number {
  return Math.max(min, Math.min(max, v));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function prog(t: number, start: number, end: number): number {
  return clamp((t - start) / Math.max(0.0001, end - start), 0, 1);
}

export function easeOutCubic(t: number): number {
  const x = clamp(t);
  return 1 - Math.pow(1 - x, 3);
}

export function easeInOutCubic(t: number): number {
  const x = clamp(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

export function easeOutBack(t: number): number {
  const x = clamp(t);
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}

export function seededRand(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function lerpColor(hexA: string, hexB: string, t: number): string {
  const p = clamp(t);
  const a = parseInt(hexA.replace('#', ''), 16);
  const b = parseInt(hexB.replace('#', ''), 16);
  const ar = (a >> 16) & 255;
  const ag = (a >> 8) & 255;
  const ab = a & 255;
  const br = (b >> 16) & 255;
  const bg = (b >> 8) & 255;
  const bb = b & 255;
  const r = Math.round(lerp(ar, br, p));
  const g = Math.round(lerp(ag, bg, p));
  const bl = Math.round(lerp(ab, bb, p));
  return `rgb(${r}, ${g}, ${bl})`;
}

export function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

export function fillRoundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  fill: string,
  stroke?: string,
  lineWidth = 2
): void {
  roundRect(ctx, x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
}

export function drawLabel(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  options?: {
    alpha?: number;
    bg?: string;
    fg?: string;
    border?: string;
    size?: number;
    dotColor?: string;
    align?: 'left' | 'center' | 'right';
    bold?: boolean;
  }
): void {
  const alpha = options?.alpha ?? 1;
  if (alpha <= 0.01) return;
  const size = options?.size ?? 24;
  const bg = options?.bg ?? 'rgba(255, 255, 255, 0.94)';
  const fg = options?.fg ?? '#18221b';
  const border = options?.border ?? 'rgba(24, 34, 27, 0.16)';
  const bold = options?.bold ?? true;
  const hasDot = Boolean(options?.dotColor);

  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.font = `${bold ? 600 : 500} ${size}px "Plus Jakarta Sans", "DM Sans", sans-serif`;
  const metrics = ctx.measureText(text);
  const padX = Math.round(size * 0.7);
  const dotSpace = hasDot ? size * 0.85 : 0;
  const boxW = metrics.width + padX * 2 + dotSpace;
  const boxH = Math.round(size * 1.78);
  let bx = x - boxW / 2;
  if (options?.align === 'left') bx = x;
  if (options?.align === 'right') bx = x - boxW;
  const by = y - boxH / 2;

  ctx.shadowColor = 'rgba(15, 25, 18, 0.16)';
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 3;
  fillRoundRect(ctx, bx, by, boxW, boxH, 10, bg, border, 2);
  ctx.shadowColor = 'transparent';

  let tx = bx + padX;
  if (hasDot && options?.dotColor) {
    ctx.beginPath();
    ctx.arc(bx + padX + size * 0.22, y, size * 0.24, 0, Math.PI * 2);
    ctx.fillStyle = options.dotColor;
    ctx.fill();
    tx += dotSpace;
  }

  ctx.fillStyle = fg;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillText(text, tx, y + 1);
  ctx.restore();
}

export function drawTopCallout(
  ctx: CanvasRenderingContext2D,
  sceneNum: number,
  sceneTitle: string,
  bannerText: string,
  accent: string,
  alpha = 1,
  showSceneBadge = true,
  showBanner = true
): void {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha *= alpha;

  if (showSceneBadge) {
    const label = `Scene ${sceneNum}  ·  ${sceneTitle}`;
    ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
    const w = ctx.measureText(label).width + 44;
    fillRoundRect(ctx, 48, 36, w, 50, 10, 'rgba(20, 28, 22, 0.84)', 'rgba(255,255,255,0.16)', 1.5);
    ctx.fillStyle = accent;
    ctx.fillRect(62, 49, 6, 24);
    ctx.fillStyle = '#f8faf8';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.fillText(label, 80, 62);
  }

  if (showBanner && bannerText) {
    ctx.font = '600 26px "Plus Jakarta Sans", sans-serif';
    const w = Math.min(1300, ctx.measureText(bannerText).width + 64);
    const bx = (CANVAS_W - w) / 2;
    const by = showSceneBadge ? 104 : 44;
    fillRoundRect(ctx, bx, by, w, 58, 12, 'rgba(255, 255, 255, 0.94)', 'rgba(20, 28, 22, 0.14)', 2);
    ctx.fillStyle = '#141d17';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(bannerText, CANVAS_W / 2, by + 30);
  }

  ctx.restore();
}

export function drawSubtitleBar(ctx: CanvasRenderingContext2D, text: string, alpha = 1): void {
  if (!text || alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.font = '500 29px "DM Sans", sans-serif';
  const maxWidth = 1480;
  const words = text.split(' ');
  const lines: string[] = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);

  const lineH = 40;
  const padY = 18;
  const padX = 40;
  const widest = Math.max(...lines.map((l) => ctx.measureText(l).width));
  const boxW = Math.min(1620, widest + padX * 2);
  const boxH = lines.length * lineH + padY * 2;
  const bx = (CANVAS_W - boxW) / 2;
  const by = CANVAS_H - boxH - 34;

  fillRoundRect(ctx, bx, by, boxW, boxH, 12, 'rgba(16, 22, 18, 0.86)');
  ctx.fillStyle = '#f6f8f6';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  lines.forEach((l, i) => {
    ctx.fillText(l, CANVAS_W / 2, by + padY + lineH * i + lineH / 2);
  });
  ctx.restore();
}

export function drawArrow(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  width = 6,
  headSize = 18,
  progress = 1
): void {
  if (progress <= 0.02) return;
  const px = lerp(x1, x2, clamp(progress));
  const py = lerp(y1, y2, clamp(progress));
  const angle = Math.atan2(y2 - y1, x2 - x1);

  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(px, py);
  ctx.stroke();

  if (progress > 0.15) {
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(
      px - headSize * Math.cos(angle - Math.PI / 6),
      py - headSize * Math.sin(angle - Math.PI / 6)
    );
    ctx.lineTo(
      px - headSize * Math.cos(angle + Math.PI / 6),
      py - headSize * Math.sin(angle + Math.PI / 6)
    );
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

export function drawCloud(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale = 1,
  color = '#ffffff'
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(-50, 8, 34, 0, Math.PI * 2);
  ctx.arc(-10, -14, 44, 0, Math.PI * 2);
  ctx.arc(38, -4, 38, 0, Math.PI * 2);
  ctx.arc(70, 14, 28, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-52, 8, 124, 34);
  ctx.restore();
}

export function drawRain(
  ctx: CanvasRenderingContext2D,
  t: number,
  x: number,
  y: number,
  w: number,
  h: number,
  count = 95,
  color = 'rgba(130, 195, 240, 0.7)'
): void {
  const rng = seededRand(4207);
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  for (let i = 0; i < count; i++) {
    const rx = x + rng() * w;
    const speed = 520 + rng() * 340;
    const phase = rng() * h;
    const ry = y + ((phase + t * speed) % h);
    const len = 24 + rng() * 20;
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 8, ry + len);
  }
  ctx.stroke();
  ctx.restore();
}

export function drawSun(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  t: number
): void {
  ctx.save();
  const glow = ctx.createRadialGradient(x, y, r * 0.6, x, y, r * 2.2);
  glow.addColorStop(0, 'rgba(255, 224, 102, 0.65)');
  glow.addColorStop(1, 'rgba(255, 224, 102, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x, y, r * 2.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.translate(x, y);
  ctx.rotate(t * 0.12);
  ctx.strokeStyle = '#f5c542';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * (r + 12), Math.sin(a) * (r + 12));
    ctx.lineTo(Math.cos(a) * (r + 28), Math.sin(a) * (r + 28));
    ctx.stroke();
  }
  ctx.fillStyle = '#ffd452';
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawAerialTree(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  color = '#3b7f44',
  alpha = 1
): void {
  if (alpha <= 0.02) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.fillStyle = 'rgba(18, 35, 20, 0.22)';
  ctx.beginPath();
  ctx.arc(x + r * 0.2, y + r * 0.22, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.13)';
  ctx.beginPath();
  ctx.arc(x - r * 0.24, y - r * 0.24, r * 0.56, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawSideTree(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale = 1,
  foliage = '#438a49'
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#6f4e37';
  ctx.fillRect(-10, -70, 20, 72);
  ctx.fillStyle = foliage;
  ctx.beginPath();
  ctx.arc(0, -108, 46, 0, Math.PI * 2);
  ctx.arc(-32, -88, 32, 0, Math.PI * 2);
  ctx.arc(32, -88, 32, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  ctx.beginPath();
  ctx.arc(-14, -120, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawRedCross(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  alpha = 1
): void {
  if (alpha <= 0.02) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = size * 0.34;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - size / 2, y - size / 2);
  ctx.lineTo(x + size / 2, y + size / 2);
  ctx.moveTo(x + size / 2, y - size / 2);
  ctx.lineTo(x - size / 2, y + size / 2);
  ctx.stroke();

  ctx.strokeStyle = '#d93832';
  ctx.lineWidth = size * 0.22;
  ctx.beginPath();
  ctx.moveTo(x - size / 2, y - size / 2);
  ctx.lineTo(x + size / 2, y + size / 2);
  ctx.moveTo(x + size / 2, y - size / 2);
  ctx.lineTo(x - size / 2, y + size / 2);
  ctx.stroke();
  ctx.restore();
}

export function drawCheckMark(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  color = '#1d7a47'
): void {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(3, size * 0.22);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(x - size * 0.4, y);
  ctx.lineTo(x - size * 0.08, y + size * 0.34);
  ctx.lineTo(x + size * 0.45, y - size * 0.32);
  ctx.stroke();
  ctx.restore();
}

export function drawFish(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale = 1,
  color = '#f08a35',
  flippedY = false,
  dir = 1
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale * dir, scale * (flippedY ? -1 : 1));
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(0, 0, 26, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-22, 0);
  ctx.lineTo(-38, -12);
  ctx.lineTo(-38, 12);
  ctx.closePath();
  ctx.fill();
  // Eye
  ctx.fillStyle = flippedY ? '#333' : '#fff';
  ctx.beginPath();
  ctx.arc(13, -3, 3.6, 0, Math.PI * 2);
  ctx.fill();
  if (flippedY) {
    ctx.strokeStyle = '#111';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(10, -6);
    ctx.lineTo(16, 0);
    ctx.moveTo(16, -6);
    ctx.lineTo(10, 0);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#1b241d';
    ctx.beginPath();
    ctx.arc(14, -3, 1.8, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawFrog(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale = 1,
  color = '#3b9445',
  alpha = 1
): void {
  if (alpha <= 0.02) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  // Legs
  ctx.fillStyle = lerpColor(color, '#1d4d23', 0.28);
  ctx.beginPath();
  ctx.ellipse(-20, 12, 16, 9, -0.35, 0, Math.PI * 2);
  ctx.ellipse(20, 12, 16, 9, 0.35, 0, Math.PI * 2);
  ctx.fill();
  // Body
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(0, 4, 24, 17, 0, 0, Math.PI * 2);
  ctx.fill();
  // Belly
  ctx.fillStyle = '#cce8b5';
  ctx.beginPath();
  ctx.ellipse(0, 11, 14, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  // Eyes
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(-11, -11, 9, 0, Math.PI * 2);
  ctx.arc(11, -11, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(-11, -11, 5.5, 0, Math.PI * 2);
  ctx.arc(11, -11, 5.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#141e16';
  ctx.beginPath();
  ctx.arc(-10, -11, 2.8, 0, Math.PI * 2);
  ctx.arc(12, -11, 2.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawPerson(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  options?: {
    scale?: number;
    shirt?: string;
    bottom?: string;
    skin?: string;
    hat?: string;
    armAngle?: number;
    walkPhase?: number;
    holdingBag?: boolean;
  }
): void {
  const s = options?.scale ?? 1;
  const shirt = options?.shirt ?? '#2f6d9a';
  const bottom = options?.bottom ?? '#3d4c57';
  const skin = options?.skin ?? '#b87d52';
  const walk = Math.sin(options?.walkPhase ?? 0) * 10;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  // Legs
  ctx.strokeStyle = bottom;
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-6, -34);
  ctx.lineTo(-8 + walk, 0);
  ctx.moveTo(6, -34);
  ctx.lineTo(8 - walk, 0);
  ctx.stroke();

  // Torso
  fillRoundRect(ctx, -14, -74, 28, 44, 8, shirt);

  // Arms
  const arm = options?.armAngle ?? 0;
  ctx.strokeStyle = skin;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(-12, -66);
  ctx.lineTo(-22, -40 + arm * 12);
  ctx.moveTo(12, -66);
  ctx.lineTo(24, -40 - arm * 12);
  ctx.stroke();

  // Head
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.arc(0, -88, 13, 0, Math.PI * 2);
  ctx.fill();

  // Hair / Turban / Hat
  if (options?.hat) {
    ctx.fillStyle = options.hat;
    ctx.beginPath();
    ctx.arc(0, -93, 14, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(-16, -95, 32, 6);
  } else {
    ctx.fillStyle = '#26201c';
    ctx.beginPath();
    ctx.arc(0, -91, 13, Math.PI, Math.PI * 2);
    ctx.fill();
  }

  if (options?.holdingBag) {
    fillRoundRect(ctx, 18, -42, 22, 24, 5, '#8c5332');
    ctx.strokeStyle = '#57311a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(29, -42, 6, Math.PI, 0);
    ctx.stroke();
  }

  ctx.restore();
}

export function drawRiceStalk(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  h = 110,
  sway = 0,
  color = '#4ea142',
  golden = false
): void {
  ctx.save();
  ctx.translate(x, y);
  for (let i = -2; i <= 2; i++) {
    const spread = i * 10 + sway;
    ctx.strokeStyle = golden ? '#d1a736' : color;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(i * 3, 0);
    ctx.quadraticCurveTo(spread * 0.4, -h * 0.55, spread * 1.4, -h + Math.abs(i) * 12);
    ctx.stroke();
    if (golden) {
      ctx.fillStyle = '#e8c44f';
      ctx.beginPath();
      ctx.ellipse(spread * 1.38, -h + Math.abs(i) * 12 + 8, 5, 11, spread * 0.012, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}
