import type { RenderOptions, SceneSpec, StoryboardSpec } from '../types/storyboard';
import { CANVAS_W, CANVAS_H, clamp, drawSubtitleBar, drawTopCallout, prog } from './drawUtils';
import { renderStoryboard1 } from './scenes/storyboard1';
import { renderStoryboard2 } from './scenes/storyboard2';
import { renderStoryboard3 } from './scenes/storyboard3';
import { renderStoryboard4 } from './scenes/storyboard4';
import { renderStoryboard5 } from './scenes/storyboard5';
import { renderStoryboard6 } from './scenes/storyboard6';

export function getActiveScene(storyboard: StoryboardSpec, timeSec: number): SceneSpec {
  const t = clamp(timeSec, 0, storyboard.duration);
  return (
    storyboard.scenes.find((s) => t >= s.start && t < s.end) ??
    storyboard.scenes[storyboard.scenes.length - 1]
  );
}

export function renderStoryboardFrame(
  ctx: CanvasRenderingContext2D,
  storyboard: StoryboardSpec,
  timeSec: number,
  options: RenderOptions
): void {
  const t = clamp(timeSec, 0, storyboard.duration);
  // Map any duration (e.g. 120s / 2 min) smoothly onto the 60-unit logical animation timeline
  const animT = (t / storyboard.duration) * 60;
  ctx.save();
  ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);

  switch (storyboard.id) {
    case 'sb1':
      renderStoryboard1(ctx, animT, options);
      break;
    case 'sb2':
      renderStoryboard2(ctx, animT, options);
      break;
    case 'sb3':
      renderStoryboard3(ctx, animT, options);
      break;
    case 'sb4':
      renderStoryboard4(ctx, animT, options);
      break;
    case 'sb5':
      renderStoryboard5(ctx, animT, options);
      break;
    case 'sb6':
      renderStoryboard6(ctx, animT, options);
      break;
  }

  // Smooth subtle cross-fade flash at scene boundaries
  const scene = getActiveScene(storyboard, t);
  const fadeIn = prog(t, scene.start, scene.start + 0.65);
  const fadeOut = 1 - prog(t, scene.end - 0.5, scene.end);
  const calloutAlpha = Math.min(fadeIn, t >= storyboard.duration - 0.5 ? 1 : fadeOut);

  if (options.showSceneBadge || options.showLabels) {
    drawTopCallout(
      ctx,
      scene.number,
      scene.title,
      scene.onScreenText,
      storyboard.accentColor,
      Math.max(0.25, calloutAlpha),
      options.showSceneBadge,
      options.showLabels
    );
  }

  if (options.showSubtitles) {
    drawSubtitleBar(ctx, scene.narration, Math.max(0.35, calloutAlpha));
  }

  // Subtle top hairline progress bar on the video frame itself
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.fillRect(0, 0, CANVAS_W, 5);
  ctx.fillStyle = storyboard.accentColor;
  ctx.fillRect(0, 0, CANVAS_W * (t / storyboard.duration), 5);

  ctx.restore();
}
