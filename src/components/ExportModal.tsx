import React, { useEffect, useRef, useState } from 'react';
import { X, Download, CheckCircle2, Film, FileText, Subtitles, AlertCircle } from 'lucide-react';
import type { ExportQuality, RenderOptions, StoryboardSpec } from '../types/storyboard';
import {
  EXPORT_QUALITIES,
  downloadScriptTxt,
  downloadSubtitlesSrt,
  exportStoryboardVideo,
  safeSlug,
  triggerDownload,
  type VideoExportController,
} from '../engine/videoExporter';

interface ExportModalProps {
  open: boolean;
  onClose: () => void;
  activeStoryboard: StoryboardSpec;
  allStoryboards: StoryboardSpec[];
  renderOptions: RenderOptions;
}

export const ExportModal: React.FC<ExportModalProps> = ({
  open,
  onClose,
  activeStoryboard,
  allStoryboards,
  renderOptions,
}) => {
  const [qualityId, setQualityId] = useState<'720p' | '1080p'>('720p');
  const [speedMult, setSpeedMult] = useState<number>(2);
  const [exportLabels, setExportLabels] = useState(renderOptions.showLabels);
  const [exportSubs, setExportSubs] = useState(renderOptions.showSubtitles);
  const [exportBadge, setExportBadge] = useState(renderOptions.showSceneBadge);
  const [isExporting, setIsExporting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTitle, setCurrentTitle] = useState('');
  const [currentSec, setCurrentSec] = useState(0);
  const [batchInfo, setBatchInfo] = useState('');
  const [completedCount, setCompletedCount] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const controllerRef = useRef<VideoExportController | null>(null);

  useEffect(() => {
    if (open) {
      setExportLabels(renderOptions.showLabels);
      setExportSubs(renderOptions.showSubtitles);
      setExportBadge(renderOptions.showSceneBadge);
      setErrorMsg(null);
      setCompletedCount(0);
    }
  }, [open, renderOptions]);

  useEffect(() => {
    return () => {
      controllerRef.current?.cancel();
    };
  }, []);

  if (!open) return null;

  const quality: ExportQuality =
    EXPORT_QUALITIES.find((q) => q.id === qualityId) ?? EXPORT_QUALITIES[1];

  const runExportList = async (targets: StoryboardSpec[]) => {
    setIsExporting(true);
    setErrorMsg(null);
    setCompletedCount(0);
    setProgress(0);

    try {
      for (let i = 0; i < targets.length; i++) {
        const sb = targets[i];
        setCurrentTitle(sb.title);
        setBatchInfo(targets.length > 1 ? `Video ${i + 1} of ${targets.length}` : '');
        const ctrl = exportStoryboardVideo(
          sb,
          {
            showLabels: exportLabels,
            showSubtitles: exportSubs,
            showSceneBadge: exportBadge,
          },
          quality,
          (ratio, sec) => {
            setProgress(ratio);
            setCurrentSec(sec);
          },
          speedMult
        );
        controllerRef.current = ctrl;
        const blob = await ctrl.promise;
        triggerDownload(blob, `${safeSlug(sb)}_${quality.id}.webm`);
        setCompletedCount(i + 1);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Export failed.';
      if (msg !== 'Export cancelled.') setErrorMsg(msg);
    } finally {
      controllerRef.current = null;
      setIsExporting(false);
    }
  };

  const handleCancel = () => {
    controllerRef.current?.cancel();
    setIsExporting(false);
  };

  const waitSeconds = Math.round(activeStoryboard.duration / speedMult);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Export animated videos"
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
    >
      <div className="bg-white rounded-2xl max-w-lg w-full border border-[#e0e4dc] shadow-xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#e8ebe5]">
          <h3 className="text-base font-semibold text-[#171e19]">
            Export Animated Videos
          </h3>
          <button
            type="button"
            onClick={isExporting ? handleCancel : onClose}
            aria-label="Close export modal"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[#58635b] hover:bg-[#f1f3ee]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div className="text-xs text-[#4b564e] leading-relaxed">
            Each 2-minute storyboard renders directly in your browser to a crisp 16:9 <span className="font-mono font-medium">.webm</span> video file ready for PowerPoint or classroom playback.
          </div>

          {/* Quality & Speed */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="block space-y-1">
              <span className="text-xs font-medium text-[#171e19]">Resolution</span>
              <select
                value={qualityId}
                disabled={isExporting}
                onChange={(e) => setQualityId(e.target.value as '720p' | '1080p')}
                className="w-full h-9 px-3 rounded-lg border border-[#d8ddd5] bg-[#f7f8f5] text-xs text-[#171e19] focus:outline-none focus:ring-2 focus:ring-[#1d6b48]"
              >
                {EXPORT_QUALITIES.map((q) => (
                  <option key={q.id} value={q.id}>
                    {q.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-medium text-[#171e19]">Render Speed</span>
              <select
                value={speedMult}
                disabled={isExporting}
                onChange={(e) => setSpeedMult(Number(e.target.value))}
                className="w-full h-9 px-3 rounded-lg border border-[#d8ddd5] bg-[#f7f8f5] text-xs text-[#171e19] focus:outline-none focus:ring-2 focus:ring-[#1d6b48]"
              >
                <option value={1}>Real-time ({activeStoryboard.duration}s per video)</option>
                <option value={2}>Fast 2× (~{Math.round(activeStoryboard.duration / 2)}s per video)</option>
                <option value={3}>Faster 3× (~{Math.round(activeStoryboard.duration / 3)}s per video)</option>
                <option value={4}>Turbo 4× (~{Math.round(activeStoryboard.duration / 4)}s per video)</option>
              </select>
            </label>
          </div>

          {/* Burned-in overlay options */}
          <div className="flex flex-wrap gap-4 pt-1">
            <label className="inline-flex items-center gap-2 text-xs text-[#222c24] cursor-pointer">
              <input
                type="checkbox"
                checked={exportLabels}
                disabled={isExporting}
                onChange={(e) => setExportLabels(e.target.checked)}
                className="accent-[#1d6b48]"
              />
              On-screen labels
            </label>
            <label className="inline-flex items-center gap-2 text-xs text-[#222c24] cursor-pointer">
              <input
                type="checkbox"
                checked={exportSubs}
                disabled={isExporting}
                onChange={(e) => setExportSubs(e.target.checked)}
                className="accent-[#1d6b48]"
              />
              Subtitles
            </label>
            <label className="inline-flex items-center gap-2 text-xs text-[#222c24] cursor-pointer">
              <input
                type="checkbox"
                checked={exportBadge}
                disabled={isExporting}
                onChange={(e) => setExportBadge(e.target.checked)}
                className="accent-[#1d6b48]"
              />
              Scene titles
            </label>
          </div>

          {/* Progress state */}
          {isExporting && (
            <div className="p-3.5 rounded-xl bg-[#f4f7f5] border border-[#dce4de] space-y-2">
              <div className="flex items-center justify-between text-xs font-medium text-[#171e19]">
                <span className="truncate pr-2">
                  {batchInfo ? `${batchInfo}: ` : ''}
                  {currentTitle}
                </span>
                <span className="font-mono tabular-nums shrink-0">
                  {Math.round(progress * 100)}%
                </span>
              </div>
              <div className="h-2 rounded-full bg-[#e0e5e1] overflow-hidden">
                <div
                  className="h-full bg-[#1d6b48] transition-[width] duration-100"
                  style={{ width: `${Math.round(progress * 100)}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] text-[#58635b] font-mono tabular-nums">
                <span>Frame time: {Math.floor(currentSec)}s / {activeStoryboard.duration}s</span>
                <button
                  type="button"
                  onClick={handleCancel}
                  className="text-[#b83227] font-sans font-medium hover:underline"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {completedCount > 0 && !isExporting && (
            <div className="flex items-center gap-2 p-3 rounded-xl bg-[#edf6f0] border border-[#b5d6c1] text-xs text-[#19573a]">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              Downloaded {completedCount} animated {completedCount === 1 ? 'video' : 'videos'}.
            </div>
          )}

          {errorMsg && (
            <div className="flex items-center gap-2 p-3 rounded-xl bg-[#fdf1f0] border border-[#e6bcb7] text-xs text-[#9c2a20]">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {errorMsg}
            </div>
          )}

          {/* Export buttons */}
          <div className="space-y-2 pt-1">
            <button
              type="button"
              disabled={isExporting}
              onClick={() => void runExportList([activeStoryboard])}
              className="w-full h-10 rounded-lg bg-[#1d6b48] hover:bg-[#165438] disabled:opacity-50 text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Film className="w-4 h-4" />
              Export Storyboard {activeStoryboard.number} (~{waitSeconds}s)
            </button>
            <button
              type="button"
              disabled={isExporting}
              onClick={() => void runExportList(allStoryboards)}
              className="w-full h-10 rounded-lg border border-[#1d6b48] text-[#1d6b48] hover:bg-[#eaf2ed] disabled:opacity-50 text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Download className="w-4 h-4" />
              Export All {allStoryboards.length} Videos Sequentially
            </button>
          </div>

          {/* Companion files */}
          <div className="pt-3 border-t border-[#e8ebe5] flex items-center justify-between gap-2 text-xs text-[#58635b]">
            <span>Companion files for {activeStoryboard.shortTitle}:</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => downloadScriptTxt(activeStoryboard)}
                className="inline-flex items-center gap-1 text-[#1d6b48] font-medium hover:underline whitespace-nowrap"
              >
                <FileText className="w-3.5 h-3.5" />
                Script
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => downloadSubtitlesSrt(activeStoryboard)}
                className="inline-flex items-center gap-1 text-[#1d6b48] font-medium hover:underline whitespace-nowrap"
              >
                <Subtitles className="w-3.5 h-3.5" />
                SRT
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
