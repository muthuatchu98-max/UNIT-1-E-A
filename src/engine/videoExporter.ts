import type { ExportQuality, RenderOptions, StoryboardSpec } from '../types/storyboard';
import { renderStoryboardFrame } from './renderer';

export const EXPORT_QUALITIES: ExportQuality[] = [
  { id: '1080p', label: '1080p Full HD (1920 × 1080)', width: 1920, height: 1080, bitrate: 6_000_000 },
  { id: '720p', label: '720p HD (1280 × 720)', width: 1280, height: 720, bitrate: 3_500_000 },
];

export function formatSrtTime(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const hrs = String(Math.floor(s / 3600)).padStart(2, '0');
  const mins = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
  const secs = String(s % 60).padStart(2, '0');
  return `${hrs}:${mins}:${secs},000`;
}

export function buildSrtContent(storyboard: StoryboardSpec): string {
  return storyboard.scenes
    .map(
      (scene, idx) =>
        `${idx + 1}\n${formatSrtTime(scene.start)} --> ${formatSrtTime(scene.end)}\n${scene.narration}\n`
    )
    .join('\n');
}

export function triggerDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}

export function safeSlug(storyboard: StoryboardSpec): string {
  return `storyboard_${storyboard.number}_${storyboard.shortTitle
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_|_$/g, '')}`;
}

export function downloadScriptTxt(storyboard: StoryboardSpec): void {
  const lines = [
    storyboard.title,
    `For: ${storyboard.forDeck}`,
    `Placement: ${storyboard.placement}`,
    `Duration: ${storyboard.duration} seconds`,
    '',
    'LEARNING GOAL',
    storyboard.learningGoal,
    '',
    'FULL NARRATION SCRIPT',
    storyboard.fullNarration,
    '',
    'SCENE-BY-SCENE BREAKDOWN',
    ...storyboard.scenes.flatMap((s) => [
      `Scene ${s.number} (${s.timeRange}): ${s.title}`,
      `  On-screen text: ${s.onScreenText}`,
      `  Narration: ${s.narration}`,
      '',
    ]),
  ];
  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  triggerDownload(blob, `${safeSlug(storyboard)}_script.txt`);
}

export function downloadSubtitlesSrt(storyboard: StoryboardSpec): void {
  const blob = new Blob([buildSrtContent(storyboard)], { type: 'text/plain;charset=utf-8' });
  triggerDownload(blob, `${safeSlug(storyboard)}.srt`);
}

export function downloadFramePng(
  storyboard: StoryboardSpec,
  timeSec: number,
  options: RenderOptions
): void {
  const canvas = document.createElement('canvas');
  canvas.width = 1920;
  canvas.height = 1080;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  renderStoryboardFrame(ctx, storyboard, timeSec, options);
  canvas.toBlob((blob) => {
    if (!blob) return;
    const sec = String(Math.floor(timeSec)).padStart(2, '0');
    triggerDownload(blob, `${safeSlug(storyboard)}_${sec}s.png`);
  }, 'image/png');
}

function chooseMimeType(): string {
  const candidates = [
    'video/webm;codecs=vp9',
    'video/webm;codecs=vp8',
    'video/webm',
    'video/mp4',
  ];
  for (const mime of candidates) {
    if (typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported(mime)) {
      return mime;
    }
  }
  return 'video/webm';
}

export interface VideoExportController {
  promise: Promise<Blob>;
  cancel: () => void;
}

/**
 * Renders the full storyboard animation (2 minutes / 120s) to a real downloadable .webm video.
 * speedMultiplier allows exporting faster than real time (e.g. 4x = ~30s real wait for 120s video).
 */
export function exportStoryboardVideo(
  storyboard: StoryboardSpec,
  options: RenderOptions,
  quality: ExportQuality,
  onProgress: (ratio: number, currentSec: number) => void,
  speedMultiplier = 1
): VideoExportController {
  let cancelled = false;
  let recorder: MediaRecorder | null = null;
  let rafId = 0;

  const promise = new Promise<Blob>((resolve, reject) => {
    try {
      const canvas = document.createElement('canvas');
      canvas.width = quality.width;
      canvas.height = quality.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Canvas 2D context unavailable in this browser.'));
        return;
      }

      const scaleX = quality.width / 1920;
      const scaleY = quality.height / 1080;

      const stream = canvas.captureStream(30);
      const mimeType = chooseMimeType();
      const chunks: BlobPart[] = [];

      recorder = new MediaRecorder(stream, {
        mimeType,
        videoBitsPerSecond: quality.bitrate,
      });

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunks.push(ev.data);
      };

      recorder.onerror = () => {
        reject(new Error('Video recording failed in this browser.'));
      };

      recorder.onstop = () => {
        stream.getTracks().forEach((tr) => tr.stop());
        if (cancelled) {
          reject(new Error('Export cancelled.'));
          return;
        }
        const blob = new Blob(chunks, { type: mimeType });
        resolve(blob);
      };

      // Draw initial frame before starting
      ctx.save();
      ctx.scale(scaleX, scaleY);
      renderStoryboardFrame(ctx, storyboard, 0, options);
      ctx.restore();

      recorder.start(250);
      const startPerf = performance.now();
      const durationMs = (storyboard.duration * 1000) / speedMultiplier;

      const tick = (now: number) => {
        if (cancelled) {
          if (recorder && recorder.state !== 'inactive') recorder.stop();
          return;
        }
        const elapsed = now - startPerf;
        const ratio = Math.min(1, elapsed / durationMs);
        const videoSec = ratio * storyboard.duration;

        ctx.save();
        ctx.scale(scaleX, scaleY);
        renderStoryboardFrame(ctx, storyboard, videoSec, options);
        ctx.restore();

        onProgress(ratio, videoSec);

        if (ratio >= 1) {
          if (recorder && recorder.state !== 'inactive') {
            recorder.stop();
          }
          return;
        }
        rafId = requestAnimationFrame(tick);
      };

      rafId = requestAnimationFrame(tick);
    } catch (err) {
      reject(err instanceof Error ? err : new Error('Unable to start video export.'));
    }
  });

  return {
    promise,
    cancel: () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      if (recorder && recorder.state !== 'inactive') {
        recorder.stop();
      }
    },
  };
}
