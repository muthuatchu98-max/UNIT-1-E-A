import React, { useState } from 'react';
import { Copy, Check, Download, FileText, Subtitles, Film } from 'lucide-react';
import type { SceneSpec, StoryboardSpec } from '../types/storyboard';

interface DetailsPanelProps {
  storyboard: StoryboardSpec;
  activeScene: SceneSpec;
  onJumpToScene: (scene: SceneSpec) => void;
  onDownloadScript: () => void;
  onDownloadSrt: () => void;
  onOpenExport: () => void;
}

type TabKey = 'scenes' | 'script' | 'notes';

export const DetailsPanel: React.FC<DetailsPanelProps> = ({
  storyboard,
  activeScene,
  onJumpToScene,
  onDownloadScript,
  onDownloadSrt,
  onOpenExport,
}) => {
  const [tab, setTab] = useState<TabKey>('scenes');
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const handleCopyPrompt = () => {
    void navigator.clipboard.writeText(storyboard.aiPrompt).then(() => {
      setCopiedPrompt(true);
      window.setTimeout(() => setCopiedPrompt(false), 1800);
    });
  };

  return (
    <aside className="bg-white border border-[#e0e4dc] rounded-2xl flex flex-col h-full overflow-hidden">
      {/* Header metadata */}
      <div className="p-4 border-b border-[#e8ebe5]">
        <div className="text-xs text-[#58635b] font-medium">
          Storyboard {storyboard.number} · {Math.round(storyboard.duration / 60)} min ({storyboard.duration}s)
        </div>
        <h2 className="mt-1 text-lg font-semibold tracking-tight text-[#171e19] leading-snug">
          {storyboard.shortTitle}
        </h2>
        <p className="mt-1.5 text-xs text-[#4b564e] leading-relaxed">
          {storyboard.learningGoal}
        </p>
      </div>

      {/* Segmented tabs */}
      <div className="px-4 pt-3 pb-2 border-b border-[#e8ebe5]">
        <div className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-[#f1f3ee]">
          {([
            ['scenes', 'Scenes'],
            ['script', 'Script'],
            ['notes', 'Notes'],
          ] as [TabKey, string][]).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`h-8 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                tab === key
                  ? 'bg-white text-[#171e19] shadow-xs'
                  : 'text-[#58635b] hover:text-[#171e19]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Body */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[280px] max-h-[540px]">
        {tab === 'scenes' && (
          <div className="space-y-2">
            {storyboard.scenes.map((scene) => {
              const isCurrent = scene.number === activeScene.number;
              return (
                <button
                  key={scene.number}
                  type="button"
                  onClick={() => onJumpToScene(scene)}
                  className={`w-full text-left p-3 rounded-xl border transition-colors ${
                    isCurrent
                      ? 'bg-[#edf5f0] border-[#9ec3ae]'
                      : 'bg-[#fafbf9] border-[#e6e9e2] hover:bg-[#f2f5ef]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#58635b] tabular-nums">
                    <span>Scene {scene.number}</span>
                    <span>{scene.timeRange}</span>
                  </div>
                  <div
                    className={`mt-1 text-sm font-semibold ${
                      isCurrent ? 'text-[#1d6b48]' : 'text-[#171e19]'
                    }`}
                  >
                    {scene.title}
                  </div>
                  <p className="mt-1 text-xs text-[#4b564e] leading-relaxed">
                    {scene.narration}
                  </p>
                  <div className="mt-1.5 text-[11px] text-[#58635b]">
                    On-screen: <span className="text-[#171e19] font-medium">{scene.onScreenText}</span>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {tab === 'script' && (
          <div className="space-y-4">
            <div>
              <div className="text-xs font-semibold text-[#171e19] mb-1.5">
                Full Narration Script
              </div>
              <p className="text-xs text-[#3b463e] leading-relaxed whitespace-pre-line">
                {storyboard.fullNarration}
              </p>
            </div>

            <div className="pt-3 border-t border-[#e8ebe5]">
              <div className="flex items-center justify-between mb-1.5">
                <div className="text-xs font-semibold text-[#171e19]">
                  Reference Video Prompt
                </div>
                <button
                  type="button"
                  onClick={handleCopyPrompt}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-[#1d6b48] hover:underline whitespace-nowrap shrink-0"
                >
                  {copiedPrompt ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  {copiedPrompt ? 'Copied' : 'Copy'}
                </button>
              </div>
              <p className="text-[11px] text-[#58635b] leading-relaxed bg-[#f6f7f4] p-3 rounded-lg border border-[#e6e9e2]">
                {storyboard.aiPrompt}
              </p>
            </div>
          </div>
        )}

        {tab === 'notes' && (
          <div className="space-y-4">
            <div>
              <div className="text-xs font-semibold text-[#171e19] mb-1">
                Slide Placement
              </div>
              <p className="text-xs text-[#4b564e]">{storyboard.forDeck}</p>
              <p className="text-xs text-[#1d6b48] font-medium mt-0.5">{storyboard.placement}</p>
            </div>

            <div className="pt-3 border-t border-[#e8ebe5]">
              <div className="text-xs font-semibold text-[#171e19] mb-2">
                Constant Color Key
              </div>
              <div className="space-y-2">
                {storyboard.colorKey.map((item) => (
                  <div key={item.label} className="flex items-start gap-2.5">
                    <span
                      className="mt-1 w-3 h-3 rounded-sm shrink-0 border border-black/10"
                      style={{ backgroundColor: item.color }}
                      aria-hidden="true"
                    />
                    <div className="text-xs">
                      <span className="font-semibold text-[#171e19]">{item.label}</span>
                      <span className="text-[#58635b]"> — {item.meaning}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-[#e8ebe5]">
              <div className="text-xs font-semibold text-[#171e19] mb-1.5">
                Production Notes
              </div>
              <ul className="space-y-1.5 text-xs text-[#4b564e] list-disc pl-4 leading-relaxed">
                {storyboard.productionNotes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>

      {/* Bottom quick download actions */}
      <div className="p-3.5 border-t border-[#e8ebe5] bg-[#fafbf9] space-y-2">
        <button
          type="button"
          onClick={onOpenExport}
          className="w-full h-9 rounded-lg bg-[#1d6b48] hover:bg-[#165438] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
        >
          <Film className="w-3.5 h-3.5" />
          Download Animated Video (.webm)
        </button>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={onDownloadScript}
            className="h-8 rounded-lg border border-[#d8ddd5] bg-white hover:bg-[#f2f5ef] text-[#222c24] text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
          >
            <FileText className="w-3.5 h-3.5" />
            Script .txt
          </button>
          <button
            type="button"
            onClick={onDownloadSrt}
            className="h-8 rounded-lg border border-[#d8ddd5] bg-white hover:bg-[#f2f5ef] text-[#222c24] text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
          >
            <Subtitles className="w-3.5 h-3.5" />
            Subtitles .srt
          </button>
        </div>
        <button
          type="button"
          onClick={onOpenExport}
          className="sr-only"
          aria-label="Open export options"
        >
          <Download className="w-3.5 h-3.5" />
        </button>
      </div>
    </aside>
  );
};
