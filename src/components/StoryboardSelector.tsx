import React, { useEffect, useRef } from 'react';
import type { StoryboardSpec } from '../types/storyboard';
import { renderStoryboardFrame } from '../engine/renderer';

interface StoryboardSelectorProps {
  storyboards: StoryboardSpec[];
  activeId: string;
  onSelect: (id: string) => void;
}

const MiniPreviewCanvas: React.FC<{ storyboard: StoryboardSpec }> = ({ storyboard }) => {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.save();
    ctx.scale(canvas.width / 1920, canvas.height / 1080);
    renderStoryboardFrame(ctx, storyboard, storyboard.previewTime, {
      showLabels: false,
      showSubtitles: false,
      showSceneBadge: false,
    });
    ctx.restore();
  }, [storyboard]);

  return (
    <canvas
      ref={ref}
      width={384}
      height={216}
      className="w-full aspect-video block object-cover bg-[#e8ede7]"
      aria-hidden="true"
    />
  );
};

export const StoryboardSelector: React.FC<StoryboardSelectorProps> = ({
  storyboards,
  activeId,
  onSelect,
}) => {
  return (
    <section aria-label="Storyboard videos" className="w-full">
      <div className="flex items-baseline justify-between mb-3 gap-4">
        <h2 className="text-base font-semibold tracking-tight text-[#171e19]">
          Individual Storyboard Videos ({storyboards.length})
        </h2>
        <span className="text-xs text-[#58635b] tabular-nums whitespace-nowrap shrink-0">
          {storyboards.length} videos · 2 min each · 16:9 HD
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3.5">
        {storyboards.map((sb) => {
          const isActive = sb.id === activeId;
          const mins = Math.floor(sb.duration / 60);
          const secs = String(sb.duration % 60).padStart(2, '0');
          return (
            <button
              key={sb.id}
              type="button"
              onClick={() => onSelect(sb.id)}
              className={`group text-left rounded-xl overflow-hidden transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d6b48] focus-visible:ring-offset-2 ${
                isActive
                  ? 'bg-white ring-2 ring-[#1d6b48] shadow-sm'
                  : 'bg-white border border-[#e0e4dc] hover:border-[#b7c2b9]'
              }`}
            >
              <div className="relative overflow-hidden border-b border-[#e8ebe5]">
                <MiniPreviewCanvas storyboard={sb} />
                <span className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/70 text-[11px] font-mono text-white tabular-nums">
                  {mins}:{secs}
                </span>
              </div>
              <div className="p-3">
                <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#58635b] tabular-nums">
                  <span>Storyboard {sb.number}</span>
                  <span aria-hidden="true">·</span>
                  <span>6 scenes</span>
                </div>
                <div
                  className={`mt-1 text-sm font-semibold leading-snug truncate ${
                    isActive ? 'text-[#1d6b48]' : 'text-[#171e19] group-hover:text-[#1d6b48]'
                  }`}
                >
                  {sb.shortTitle}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
