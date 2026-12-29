import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Lock,
  BookOpen,
  FlaskConical,
  Table2,
  FileQuestion,
  CheckSquare,
  RotateCcw,
  ExternalLink,
  Film,
  Sparkles,
} from 'lucide-react';
import {
  GUIDED_STEPS,
  getYouTubeEmbedUrl,
  isConfiguredExternalUrl,
} from '../config/lectures';
import { STORYBOARDS } from '../data/storyboards';
import { StudioAudioEngine } from '../engine/audioEngine';
import { renderStoryboardFrame } from '../engine/renderer';
import { safeSlug, triggerDownload } from '../engine/videoExporter';
import type { RenderOptions, SceneSpec } from '../types/storyboard';
import type { LectureMeta, LectureProgress, PortalTab } from '../types/portal';
import { VideoStage } from './VideoStage';
import { ExportModal } from './ExportModal';

interface VideoModulePageProps {
  lecture: LectureMeta;
  allLectures: LectureMeta[];
  progress: LectureProgress;
  onSelectLecture: (id: number) => void;
  onCompleteStep: (lectureId: number, step: number) => void;
  onNavigate: (tab: PortalTab, lectureId: number, sectionTarget?: string) => void;
}

export const VideoModulePage: React.FC<VideoModulePageProps> = ({
  lecture,
  allLectures,
  progress,
  onSelectLecture,
  onCompleteStep,
  onNavigate,
}) => {
  const storyboard = useMemo(
    () => STORYBOARDS.find((s) => s.id === lecture.storyboardId) ?? STORYBOARDS[0],
    [lecture.storyboardId]
  );

  const hasExternalUrl = isConfiguredExternalUrl(lecture.videoUrl);
  const youtubeEmbed = hasExternalUrl ? getYouTubeEmbedUrl(lecture.videoUrl) : null;
  const [preferBuiltIn, setPreferBuiltIn] = useState(false);

  // Built-in interactive 2-minute canvas player state
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [narrationEnabled, setNarrationEnabled] = useState(false);
  const [musicEnabled, setMusicEnabled] = useState(false);
  const [pauseAtDiscussion, setPauseAtDiscussion] = useState(false);
  const [activePauseQuestion, setActivePauseQuestion] = useState<string | null>(null);
  const [exportOpen, setExportOpen] = useState(false);
  const [renderOptions, setRenderOptions] = useState<RenderOptions>({
    showLabels: true,
    showSubtitles: true,
    showSceneBadge: true,
  });

  const audioRef = useRef<StudioAudioEngine | null>(null);
  const lastFrameRef = useRef<number | null>(null);
  const pauseTriggeredRef = useRef<boolean>(false);

  useEffect(() => {
    audioRef.current = new StudioAudioEngine();
    return () => {
      audioRef.current?.dispose();
    };
  }, []);

  // Reset player when switching lecture
  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    setActivePauseQuestion(null);
    setPreferBuiltIn(false);
    pauseTriggeredRef.current = false;
    lastFrameRef.current = null;
    audioRef.current?.stopMusic();
    audioRef.current?.stopNarration();
  }, [lecture.id]);

  const activeScene: SceneSpec = useMemo(() => {
    return (
      storyboard.scenes.find((s) => currentTime >= s.start && currentTime < s.end) ??
      storyboard.scenes[storyboard.scenes.length - 1]
    );
  }, [storyboard, currentTime]);

  useEffect(() => {
    audioRef.current?.setMusicEnabled(musicEnabled);
    audioRef.current?.setNarrationEnabled(narrationEnabled);
    audioRef.current?.setSpeechRate(Math.min(1.3, 0.9 * speed));
  }, [musicEnabled, narrationEnabled, speed]);

  useEffect(() => {
    if (!isPlaying) {
      lastFrameRef.current = null;
      audioRef.current?.stopMusic();
      return;
    }
    if (musicEnabled) audioRef.current?.startMusic();

    let rafId = 0;
    const tick = (now: number) => {
      if (lastFrameRef.current === null) lastFrameRef.current = now;
      const dt = ((now - lastFrameRef.current) / 1000) * speed;
      lastFrameRef.current = now;

      setCurrentTime((prev) => {
        const next = prev + dt;
        if (
          pauseAtDiscussion &&
          storyboard.pausePrompt &&
          !pauseTriggeredRef.current &&
          prev < storyboard.pausePrompt.atSecond &&
          next >= storyboard.pausePrompt.atSecond
        ) {
          pauseTriggeredRef.current = true;
          setIsPlaying(false);
          setActivePauseQuestion(storyboard.pausePrompt.question);
          audioRef.current?.stopMusic();
          return storyboard.pausePrompt.atSecond;
        }
        if (next >= storyboard.duration) {
          setIsPlaying(false);
          audioRef.current?.stopMusic();
          onCompleteStep(lecture.id, 1);
          return storyboard.duration;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, speed, pauseAtDiscussion, storyboard, musicEnabled, lecture.id, onCompleteStep]);

  useEffect(() => {
    if (!isPlaying || !narrationEnabled) return;
    audioRef.current?.speakScene(`${storyboard.id}-s${activeScene.number}`, activeScene.narration);
  }, [isPlaying, narrationEnabled, storyboard.id, activeScene]);

  const handleTogglePlay = () => {
    if (currentTime >= storyboard.duration) {
      setCurrentTime(0);
      pauseTriggeredRef.current = false;
    }
    setActivePauseQuestion(null);
    setIsPlaying((p) => !p);
  };

  const handleRestart = () => {
    setCurrentTime(0);
    setActivePauseQuestion(null);
    pauseTriggeredRef.current = false;
    audioRef.current?.resetSpokenKey();
    setIsPlaying(true);
  };

  const handleSnapshot = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1920;
    canvas.height = 1080;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    renderStoryboardFrame(ctx, storyboard, currentTime, renderOptions);
    canvas.toBlob((blob) => {
      if (blob) triggerDownload(blob, `${safeSlug(storyboard)}-frame.png`);
    }, 'image/png');
  };

  const prevLecture = allLectures.find((l) => l.id === lecture.id - 1);
  const nextLecture = allLectures.find((l) => l.id === lecture.id + 1);

  const isStepDone = (stepNum: number) => progress.completedSteps.includes(stepNum);
  const isStepUnlocked = (stepNum: number) => stepNum === 1 || isStepDone(stepNum - 1) || isStepDone(stepNum);

  const handleStepAction = (stepNum: number) => {
    if (!isStepUnlocked(stepNum)) return;
    if (stepNum === 1) {
      onCompleteStep(lecture.id, 1);
    } else if (stepNum === 2) {
      onCompleteStep(lecture.id, 2);
      onNavigate('notes', lecture.id, 'notes');
    } else if (stepNum === 3) {
      onCompleteStep(lecture.id, 3);
      onNavigate('diagrams', lecture.id);
    } else if (stepNum === 4) {
      onCompleteStep(lecture.id, 4);
      onNavigate('notes', lecture.id, 'tables');
    } else if (stepNum === 5) {
      onCompleteStep(lecture.id, 5);
      onNavigate('notes', lecture.id, 'terminology');
    } else if (stepNum === 6) {
      onNavigate('mcqs', lecture.id);
    } else if (stepNum === 7) {
      onCompleteStep(lecture.id, 7);
      onNavigate('questions', lecture.id);
    } else if (stepNum === 8) {
      onCompleteStep(lecture.id, 8);
    }
  };

  const stepIcon = (n: number) => {
    switch (n) {
      case 1: return <Film className="w-4 h-4" />;
      case 2: return <BookOpen className="w-4 h-4" />;
      case 3: return <FlaskConical className="w-4 h-4" />;
      case 4: return <Table2 className="w-4 h-4" />;
      case 5: return <Sparkles className="w-4 h-4" />;
      case 6: return <CheckSquare className="w-4 h-4" />;
      case 7: return <FileQuestion className="w-4 h-4" />;
      default: return <RotateCcw className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6 anim-fade-up">
      {/* Header bar with lecture selector */}
      <div className="bg-white rounded-2xl border border-[#dce4de] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2d7a45]">
            <span className="font-mono">{lecture.code}</span>
            <span>·</span>
            <span>Video Module</span>
            <span>·</span>
            <span className="font-mono">{lecture.durationLabel}</span>
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            {allLectures.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => onSelectLecture(l.id)}
                className={`px-2.5 py-1 rounded-md text-xs font-mono font-semibold transition-colors cursor-pointer ${
                  l.id === lecture.id
                    ? 'bg-[#144a31] text-white'
                    : 'bg-[#f1f5f2] text-[#35463b] hover:bg-[#e1ebe4]'
                }`}
              >
                L0{l.id}
              </button>
            ))}
          </div>
        </div>
        <h1 className="text-xl sm:text-2xl font-bold text-[#17201a] tracking-tight">
          {lecture.id}. {lecture.officialTitle}
        </h1>
        <p className="text-sm font-semibold text-[#2d7a45] mt-1">
          Video Title: {lecture.videoTitle}
        </p>
        <p className="text-sm text-[#526056] mt-2 max-w-3xl leading-relaxed">
          {lecture.shortDesc}
        </p>
      </div>

      {/* Main layout: Player + 8-step guided workflow */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-8 space-y-4">
          {/* Source toggle if external URL configured */}
          {hasExternalUrl && (
            <div className="flex flex-wrap items-center justify-between gap-2 bg-[#edf6f0] border border-[#cce0d2] rounded-xl px-4 py-2.5 text-xs">
              <span className="text-[#144a31] font-medium inline-flex items-center gap-1.5">
                <ExternalLink className="w-3.5 h-3.5" />
                External video URL configured for Lecture {lecture.id}
              </span>
              <button
                type="button"
                onClick={() => setPreferBuiltIn((v) => !v)}
                className="font-semibold text-[#144a31] underline underline-offset-2 cursor-pointer"
              >
                {preferBuiltIn ? 'Switch to External URL' : 'Switch to Built-in Animated Video'}
              </button>
            </div>
          )}

          {/* Video Area */}
          {hasExternalUrl && !preferBuiltIn ? (
            <div className="bg-[#0e1a13] rounded-2xl overflow-hidden border border-[#dce4de] aspect-video flex items-center justify-center">
              {youtubeEmbed ? (
                <iframe
                  src={youtubeEmbed}
                  title={lecture.videoTitle}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <video
                  src={lecture.videoUrl}
                  controls
                  onEnded={() => onCompleteStep(lecture.id, 1)}
                  className="w-full h-full object-contain bg-black"
                />
              )}
            </div>
          ) : (
            <VideoStage
              storyboard={storyboard}
              currentTime={currentTime}
              isPlaying={isPlaying}
              speed={speed}
              renderOptions={renderOptions}
              narrationEnabled={narrationEnabled}
              musicEnabled={musicEnabled}
              pauseAtDiscussion={pauseAtDiscussion}
              activePauseQuestion={activePauseQuestion}
              activeScene={activeScene}
              onTogglePlay={handleTogglePlay}
              onRestart={handleRestart}
              onSeek={(t) => {
                setCurrentTime(t);
                setActivePauseQuestion(null);
              }}
              onPrevScene={() => {
                const idx = storyboard.scenes.findIndex((s) => s.number === activeScene.number);
                const prev = storyboard.scenes[Math.max(0, idx - 1)];
                setCurrentTime(prev.start);
              }}
              onNextScene={() => {
                const idx = storyboard.scenes.findIndex((s) => s.number === activeScene.number);
                const next = storyboard.scenes[Math.min(storyboard.scenes.length - 1, idx + 1)];
                setCurrentTime(next.start);
              }}
              onSpeedChange={setSpeed}
              onToggleLabels={() => setRenderOptions((r) => ({ ...r, showLabels: !r.showLabels }))}
              onToggleSubtitles={() => setRenderOptions((r) => ({ ...r, showSubtitles: !r.showSubtitles }))}
              onToggleNarration={() => setNarrationEnabled((v) => !v)}
              onToggleMusic={() => setMusicEnabled((v) => !v)}
              onTogglePauseMode={() => setPauseAtDiscussion((v) => !v)}
              onContinueFromPause={() => {
                setActivePauseQuestion(null);
                setIsPlaying(true);
              }}
              onSnapshot={handleSnapshot}
              onOpenExport={() => setExportOpen(true)}
            />
          )}

          {/* Scene Chapters & Mark Complete */}
          <div className="bg-white rounded-2xl border border-[#dce4de] p-5 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-bold text-[#17201a]">Learning Objectives</h2>
                <p className="text-xs text-[#526056] mt-0.5">
                  Finish watching or mark Step 1 complete to unlock Detailed Study Notes.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onCompleteStep(lecture.id, 1)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  isStepDone(1)
                    ? 'bg-[#e8f5ec] text-[#144a31] border border-[#b9dfc5]'
                    : 'bg-[#144a31] hover:bg-[#0f3825] text-white'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                {isStepDone(1) ? 'Video Step Completed' : 'Mark Video Completed'}
              </button>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#314037]">
              {lecture.objectives.map((obj, i) => (
                <li key={i} className="flex items-start gap-2 bg-[#f6f9f6] rounded-lg p-3 border border-[#e3ece6]">
                  <span className="font-mono font-bold text-[#2d7a45] shrink-0">0{i + 1}</span>
                  <span>{obj}</span>
                </li>
              ))}
            </ul>

            {(!hasExternalUrl || preferBuiltIn) && (
              <div className="pt-3 border-t border-[#e8efe9]">
                <div className="text-xs font-semibold text-[#17201a] mb-2">Interactive Scene Timeline</div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {storyboard.scenes.map((sc) => {
                    const active = sc.number === activeScene.number;
                    return (
                      <button
                        key={sc.number}
                        type="button"
                        onClick={() => {
                          setCurrentTime(sc.start);
                          setActivePauseQuestion(null);
                        }}
                        className={`text-left px-3 py-2 rounded-lg border text-xs transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#edf6f0] border-[#2d7a45] text-[#144a31]'
                            : 'bg-white border-[#dce4de] text-[#415047] hover:bg-[#f6f9f6]'
                        }`}
                      >
                        <div className="font-mono text-[10px] text-[#526056]">{sc.timeRange}</div>
                        <div className="font-semibold truncate mt-0.5">{sc.number}. {sc.title}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Prev / Next lecture nav */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            {prevLecture ? (
              <button
                type="button"
                onClick={() => onSelectLecture(prevLecture.id)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-[#d4dfd7] hover:bg-[#eff4f0] text-xs font-semibold text-[#17201a] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                L0{prevLecture.id}: {prevLecture.videoTitle}
              </button>
            ) : <div />}

            {nextLecture && (
              <button
                type="button"
                onClick={() => onSelectLecture(nextLecture.id)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#144a31] hover:bg-[#0f3825] text-xs font-semibold text-white cursor-pointer"
              >
                L0{nextLecture.id}: {nextLecture.videoTitle}
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* 8-Step Guided Learning Workflow Sidebar */}
        <aside className="xl:col-span-4 bg-white rounded-2xl border border-[#dce4de] p-5">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#e5ece7]">
            <div>
              <h2 className="text-sm font-bold text-[#17201a]">8-Step Guided Workflow</h2>
              <p className="text-[11px] text-[#526056]">Complete each step sequentially to unlock the next.</p>
            </div>
            <span className="font-mono text-sm font-bold text-[#144a31] tabular-nums">
              {progress.completedSteps.length}/8
            </span>
          </div>

          <ol className="mt-4 space-y-2">
            {GUIDED_STEPS.map(({ step, label }) => {
              const done = isStepDone(step);
              const unlocked = isStepUnlocked(step);
              return (
                <li key={step}>
                  <button
                    type="button"
                    disabled={!unlocked}
                    onClick={() => handleStepAction(step)}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl border text-left transition-colors ${
                      done
                        ? 'bg-[#edf6f0] border-[#bfe0c9] text-[#144a31] hover:bg-[#e1f1e6] cursor-pointer'
                        : unlocked
                          ? 'bg-white border-[#c4d4c9] text-[#17201a] hover:bg-[#f6f9f6] cursor-pointer'
                          : 'bg-[#f8faf8] border-[#e7eee9] text-[#8a978e] cursor-not-allowed'
                    }`}
                  >
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                        done
                          ? 'bg-[#2d7a45] text-white'
                          : unlocked
                            ? 'bg-[#e9f0eb] text-[#144a31]'
                            : 'bg-[#edf1ee] text-[#98a49c]'
                      }`}
                    >
                      {done ? <CheckCircle2 className="w-4 h-4" /> : unlocked ? stepIcon(step) : <Lock className="w-3.5 h-3.5" />}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[10px] font-mono uppercase tracking-wide opacity-75">
                        Step {step} {done ? '· Done' : unlocked ? '· Ready' : '· Locked'}
                      </div>
                      <div className="text-xs font-semibold truncate">{label}</div>
                    </div>
                    {unlocked && <ChevronRight className="w-4 h-4 opacity-50 shrink-0" />}
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="mt-5 pt-4 border-t border-[#e5ece7]">
            <div className="text-[11px] font-semibold text-[#526056] uppercase tracking-wider mb-2">
              Featured Case Studies
            </div>
            <ul className="space-y-1.5 text-xs text-[#2c3b31]">
              {lecture.caseStudies.map((cs) => (
                <li key={cs} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2d7a45] mt-1.5 shrink-0" />
                  <span>{cs}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        activeStoryboard={storyboard}
        allStoryboards={STORYBOARDS}
        renderOptions={renderOptions}
      />
    </div>
  );
};
