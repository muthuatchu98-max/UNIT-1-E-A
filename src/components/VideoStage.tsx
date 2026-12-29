import React, { useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Maximize2,
  Minimize2,
  Volume2,
  VolumeX,
  Subtitles,
  Tag,
  Music,
  Download,
  Camera,
  SkipBack,
  SkipForward,
  MessageSquare,
} from 'lucide-react';
import type { RenderOptions, SceneSpec, StoryboardSpec } from '../types/storyboard';
import { renderStoryboardFrame } from '../engine/renderer';

interface VideoStageProps {
  storyboard: StoryboardSpec;
  currentTime: number;
  isPlaying: boolean;
  speed: number;
  renderOptions: RenderOptions;
  narrationEnabled: boolean;
  musicEnabled: boolean;
  pauseAtDiscussion: boolean;
  activePauseQuestion: string | null;
  activeScene: SceneSpec;
  onTogglePlay: () => void;
  onRestart: () => void;
  onSeek: (time: number) => void;
  onPrevScene: () => void;
  onNextScene: () => void;
  onSpeedChange: (speed: number) => void;
  onToggleLabels: () => void;
  onToggleSubtitles: () => void;
  onToggleNarration: () => void;
  onToggleMusic: () => void;
  onTogglePauseMode: () => void;
  onContinueFromPause: () => void;
  onSnapshot: () => void;
  onOpenExport: () => void;
}

function formatClock(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, '0')}`;
}

export const VideoStage: React.FC<VideoStageProps> = ({
  storyboard,
  currentTime,
  isPlaying,
  speed,
  renderOptions,
  narrationEnabled,
  musicEnabled,
  pauseAtDiscussion,
  activePauseQuestion,
  activeScene,
  onTogglePlay,
  onRestart,
  onSeek,
  onPrevScene,
  onNextScene,
  onSpeedChange,
  onToggleLabels,
  onToggleSubtitles,
  onToggleNarration,
  onToggleMusic,
  onTogglePauseMode,
  onContinueFromPause,
  onSnapshot,
  onOpenExport,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageWrapperRef = useRef<HTMLDivElement | null>(null);
  const [isFullscreen, setIsFullscreen] = React.useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    renderStoryboardFrame(ctx, storyboard, currentTime, renderOptions);
  }, [storyboard, currentTime, renderOptions]);

  useEffect(() => {
    const handleFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', handleFs);
    return () => document.removeEventListener('fullscreenchange', handleFs);
  }, []);

  const toggleFullscreen = () => {
    if (!stageWrapperRef.current) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else {
      void stageWrapperRef.current.requestFullscreen();
    }
  };

  return (
    <div className="bg-white border border-[#e0e4dc] rounded-2xl overflow-hidden shadow-xs">
      {/* 16:9 Canvas Video Viewport */}
      <div
        ref={stageWrapperRef}
        className="relative w-full aspect-video bg-[#131a15] group select-none"
      >
        <canvas
          ref={canvasRef}
          width={1920}
          height={1080}
          onClick={activePauseQuestion ? onContinueFromPause : onTogglePlay}
          className="w-full h-full block cursor-pointer"
          aria-label={`${storyboard.title} animated video canvas`}
        />

        {/* Classroom Discussion Pause Overlay */}
        {activePauseQuestion && (
          <div className="absolute inset-0 bg-[#101812]/80 backdrop-blur-[2px] flex items-center justify-center p-6">
            <div className="max-w-lg w-full bg-white rounded-2xl p-6 text-center shadow-lg border border-[#e0e4dc]">
              <div className="text-xs font-semibold text-[#1d6b48] tracking-wide mb-2">
                Classroom Discussion Pause
              </div>
              <h3 className="text-xl sm:text-2xl font-semibold text-[#171e19] leading-snug">
                “{activePauseQuestion}”
              </h3>
              {storyboard.pausePrompt?.note && (
                <p className="mt-2.5 text-sm text-[#58635b] leading-relaxed">
                  {storyboard.pausePrompt.note}
                </p>
              )}
              <button
                type="button"
                onClick={onContinueFromPause}
                className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1d6b48] hover:bg-[#165438] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0"
              >
                <Play className="w-4 h-4 fill-current" />
                Resume Scene {activeScene.number}
              </button>
            </div>
          </div>
        )}

        {/* Initial / Paused subtle center play cue */}
        {!isPlaying && !activePauseQuestion && currentTime < 0.05 && (
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label="Play video"
            className="absolute inset-0 flex items-center justify-center bg-black/15 hover:bg-black/22 transition-colors cursor-pointer"
          >
            <span className="w-16 h-16 rounded-full bg-[#1d6b48] text-white flex items-center justify-center shadow-lg transition-transform duration-150 group-hover:scale-105">
              <Play className="w-7 h-7 fill-current ml-0.5" />
            </span>
          </button>
        )}
      </div>

      {/* Transport & Timeline Controls */}
      <div className="p-4 border-t border-[#e8ebe5] space-y-3.5">
        {/* Scene Segment Timeline Bar */}
        <div className="space-y-1.5">
          <div className="relative h-6 flex items-center">
            <div className="absolute inset-x-0 h-2 rounded-full bg-[#e8ebe5] overflow-hidden flex">
              {storyboard.scenes.map((scene) => {
                const widthPct = ((scene.end - scene.start) / storyboard.duration) * 100;
                const filledPct =
                  currentTime >= scene.end
                    ? 100
                    : currentTime <= scene.start
                      ? 0
                      : ((currentTime - scene.start) / (scene.end - scene.start)) * 100;
                return (
                  <div
                    key={scene.number}
                    className="relative h-full border-r border-white last:border-r-0"
                    style={{ width: `${widthPct}%` }}
                  >
                    <div
                      className="h-full transition-[width] duration-75"
                      style={{
                        width: `${filledPct}%`,
                        backgroundColor: storyboard.accentColor,
                      }}
                    />
                  </div>
                );
              })}
            </div>
            {/* Pause marker indicator */}
            {storyboard.pausePrompt && pauseAtDiscussion && (
              <div
                title={`Pause prompt: ${storyboard.pausePrompt.question}`}
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-2.5 h-5 rounded-sm bg-[#d97a1e] border border-white pointer-events-none z-10"
                style={{ left: `${(storyboard.pausePrompt.atSecond / storyboard.duration) * 100}%` }}
              />
            )}
            <input
              type="range"
              min={0}
              max={storyboard.duration}
              step={0.05}
              value={currentTime}
              onChange={(e) => onSeek(Number(e.target.value))}
              aria-label="Seek video timeline"
              className="studio-scrubber absolute inset-x-0 w-full h-6 z-20"
            />
          </div>

          <div className="flex items-center justify-between text-xs text-[#58635b] tabular-nums">
            <div className="flex items-center gap-2 min-w-0">
              <span className="font-mono font-medium text-[#171e19] shrink-0">
                {formatClock(currentTime)} / {formatClock(storyboard.duration)}
              </span>
              <span aria-hidden="true">·</span>
              <span className="truncate">
                Scene {activeScene.number}: {activeScene.title}
              </span>
            </div>
            <span className="hidden sm:inline shrink-0 font-mono text-[11px]">
              1920 × 1080 · 16:9
            </span>
          </div>
        </div>

        {/* Controls Row */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Primary Playback Transport */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onPrevScene}
              title="Previous scene"
              aria-label="Previous scene"
              className="w-9 h-9 rounded-lg flex items-center justify-center text-[#39443c] hover:bg-[#eff2ec] transition-colors shrink-0"
            >
              <SkipBack className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onTogglePlay}
              className="inline-flex items-center gap-2 px-4 h-9 rounded-lg bg-[#1d6b48] hover:bg-[#165438] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-4 h-4 fill-current" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current" />
                  {currentTime >= storyboard.duration - 0.1 ? 'Replay' : 'Play'}
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onNextScene}
              title="Next scene"
              aria-label="Next scene"
              className="w-9 h-9 rounded-lg flex items-center justify-center text-[#39443c] hover:bg-[#eff2ec] transition-colors shrink-0"
            >
              <SkipForward className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onRestart}
              title="Restart video"
              aria-label="Restart video"
              className="w-9 h-9 rounded-lg flex items-center justify-center text-[#39443c] hover:bg-[#eff2ec] transition-colors shrink-0"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <select
              aria-label="Playback speed"
              value={speed}
              onChange={(e) => onSpeedChange(Number(e.target.value))}
              className="ml-1 h-9 px-2.5 rounded-lg border border-[#d8ddd5] bg-[#f7f8f5] text-xs font-mono font-medium text-[#222c24] focus:outline-none focus:ring-2 focus:ring-[#1d6b48]"
            >
              <option value={0.75}>0.75×</option>
              <option value={1}>1×</option>
              <option value={1.25}>1.25×</option>
              <option value={1.5}>1.5×</option>
              <option value={2}>2×</option>
            </select>
          </div>

          {/* Overlay, Audio & Export Controls */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={onToggleLabels}
              title="Toggle on-screen labels"
              className={`inline-flex items-center gap-1.5 px-2.5 h-9 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                renderOptions.showLabels
                  ? 'bg-[#e6f0ea] text-[#175539]'
                  : 'text-[#58635b] hover:bg-[#eff2ec]'
              }`}
            >
              <Tag className="w-3.5 h-3.5" />
              Labels
            </button>
            <button
              type="button"
              onClick={onToggleSubtitles}
              title="Toggle subtitles"
              className={`inline-flex items-center gap-1.5 px-2.5 h-9 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                renderOptions.showSubtitles
                  ? 'bg-[#e6f0ea] text-[#175539]'
                  : 'text-[#58635b] hover:bg-[#eff2ec]'
              }`}
            >
              <Subtitles className="w-3.5 h-3.5" />
              Subtitles
            </button>
            <button
              type="button"
              onClick={onToggleNarration}
              title="Toggle voice narration"
              className={`inline-flex items-center gap-1.5 px-2.5 h-9 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                narrationEnabled
                  ? 'bg-[#e6f0ea] text-[#175539]'
                  : 'text-[#58635b] hover:bg-[#eff2ec]'
              }`}
            >
              {narrationEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
              Voice
            </button>
            <button
              type="button"
              onClick={onToggleMusic}
              title="Toggle background music"
              className={`inline-flex items-center gap-1.5 px-2.5 h-9 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                musicEnabled
                  ? 'bg-[#e6f0ea] text-[#175539]'
                  : 'text-[#58635b] hover:bg-[#eff2ec]'
              }`}
            >
              <Music className="w-3.5 h-3.5" />
              Music
            </button>

            {storyboard.pausePrompt && (
              <button
                type="button"
                onClick={onTogglePauseMode}
                title="Auto-pause for classroom discussion question"
                className={`inline-flex items-center gap-1.5 px-2.5 h-9 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  pauseAtDiscussion
                    ? 'bg-[#f8ecde] text-[#945111]'
                    : 'text-[#58635b] hover:bg-[#eff2ec]'
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5" />
                Class Pause
              </button>
            )}

            <button
              type="button"
              onClick={onSnapshot}
              title="Save current frame as PNG"
              aria-label="Save current frame as PNG"
              className="w-9 h-9 rounded-lg flex items-center justify-center text-[#39443c] hover:bg-[#eff2ec] transition-colors shrink-0"
            >
              <Camera className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={toggleFullscreen}
              title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
              className="w-9 h-9 rounded-lg flex items-center justify-center text-[#39443c] hover:bg-[#eff2ec] transition-colors shrink-0"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={onOpenExport}
              className="inline-flex items-center gap-1.5 px-3 h-9 rounded-lg border border-[#1d6b48] text-[#1d6b48] hover:bg-[#e6f0ea] text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              Export
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
