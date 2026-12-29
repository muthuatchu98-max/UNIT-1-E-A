/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Home,
  LayoutDashboard,
  PlayCircle,
  BookOpen,
  FlaskConical,
  FileQuestion,
  CheckSquare,
  Library,
  TrendingUp,
  Menu,
  X,
  Sparkles,
  Leaf,
} from 'lucide-react';
import { COLLEGE_INFO, GUIDED_STEPS, INITIAL_LECTURES } from './config/lectures';
import type {
  ExamQuestion,
  LectureProgress,
  PortalProgressState,
  PortalTab,
} from './types/portal';
import {
  CompletionBloomModal,
  FloatingLeaves,
  LotusLoader,
  SunflowerTransition,
} from './components/NatureAnimations';
import { LandingPage } from './components/LandingPage';
import { DashboardView } from './components/DashboardView';
import { VideoModulePage } from './components/VideoModulePage';
import { NotesView } from './components/NotesView';
import { DiagramLab } from './components/DiagramLab';
import { QuestionBankView } from './components/QuestionBankView';
import { McqEngine } from './components/McqEngine';
import { ReferenceLibrary } from './components/ReferenceLibrary';
import { ProgressDashboard } from './components/ProgressDashboard';
import { SessionManager, useSession } from './components/auth/SessionManager';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { UserProfileMenu } from './components/auth/UserProfile';
import { LogoutButton } from './components/auth/LogoutButton';
import { getDisplayOccupation } from './firebase/FirebaseUserService';

const PROGRESS_KEY = 'agni-24ceo07-progress-v1';
const EXTRA_QB_KEY = 'agni-24ceo07-extra-qb-v1';
const ANIM_KEY = 'agni-24ceo07-animations-v1';

function createEmptyLectureProgress(): LectureProgress {
  return {
    completedSteps: [],
    videoCompleted: false,
    notesViewed: false,
    diagramsExplored: false,
    tablesReviewed: false,
    terminologyReviewed: false,
    mcqBestScore: null,
    mcqAttempts: 0,
    examReviewed: false,
    revisionCompleted: false,
  };
}

function createInitialProgress(): PortalProgressState {
  const lectures: Record<number, LectureProgress> = {};
  for (let i = 1; i <= 6; i++) {
    lectures[i] = createEmptyLectureProgress();
  }
  return { lectures, lastActiveLectureId: 1 };
}

const NAV_ITEMS: { id: PortalTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'lectures', label: 'Video Lectures', icon: PlayCircle },
  { id: 'notes', label: 'Study Notes', icon: BookOpen },
  { id: 'diagrams', label: 'Diagrams', icon: FlaskConical },
  { id: 'questions', label: 'Question Bank', icon: FileQuestion },
  { id: 'mcqs', label: 'MCQ Practice', icon: CheckSquare },
  { id: 'library', label: 'References', icon: Library },
  { id: 'progress', label: 'Progress', icon: TrendingUp },
];

function PortalShell({
  activeTab,
  setActiveTab,
}: {
  activeTab: PortalTab;
  setActiveTab: React.Dispatch<React.SetStateAction<PortalTab>>;
}) {
  const { profile, authNotice, clearNotice } = useSession();
  const [activeLectureId, setActiveLectureId] = useState<number>(1);
  const [notesSubSection, setNotesSubSection] = useState<string | undefined>(undefined);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Nature animation states
  const [animationsEnabled, setAnimationsEnabled] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(ANIM_KEY);
      if (saved !== null) return saved === 'true';
    } catch {
      // ignore storage errors
    }
    return true;
  });
  const [sunflowerActive, setSunflowerActive] = useState(false);
  const [lotusLoading, setLotusLoading] = useState(true);
  const [bloomModal, setBloomModal] = useState<{
    message: string;
    subtext?: string;
    allComplete?: boolean;
  } | null>(null);

  // Persisted Student Progress
  const [progressState, setProgressState] = useState<PortalProgressState>(() => {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as PortalProgressState;
        if (parsed && parsed.lectures) {
          const merged = createInitialProgress();
          for (let i = 1; i <= 6; i++) {
            merged.lectures[i] = {
              ...createEmptyLectureProgress(),
              ...(parsed.lectures[i] ?? {}),
            };
          }
          merged.lastActiveLectureId = parsed.lastActiveLectureId || 1;
          return merged;
        }
      }
    } catch {
      // ignore storage errors
    }
    return createInitialProgress();
  });

  // Optional extra imported Question Bank items persisted locally
  const [extraUploadedQuestions, setExtraUploadedQuestions] = useState<ExamQuestion[]>(() => {
    try {
      const raw = localStorage.getItem(EXTRA_QB_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed as ExamQuestion[];
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  useEffect(() => {
    const t = window.setTimeout(() => setLotusLoading(false), 450);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(progressState));
    } catch {
      // ignore quota errors
    }
  }, [progressState]);

  useEffect(() => {
    try {
      localStorage.setItem(EXTRA_QB_KEY, JSON.stringify(extraUploadedQuestions));
    } catch {
      // ignore quota errors
    }
  }, [extraUploadedQuestions]);

  useEffect(() => {
    try {
      localStorage.setItem(ANIM_KEY, String(animationsEnabled));
    } catch {
      // ignore storage errors
    }
  }, [animationsEnabled]);

  const lectures = INITIAL_LECTURES;
  const activeLecture = lectures.find((l) => l.id === activeLectureId) ?? lectures[0];

  const overallPercent = useMemo(() => {
    const total = lectures.length * GUIDED_STEPS.length;
    const done = lectures.reduce(
      (sum, l) => sum + (progressState.lectures[l.id]?.completedSteps.length ?? 0),
      0
    );
    return total ? Math.round((done / total) * 100) : 0;
  }, [lectures, progressState]);

  const navigateTo = useCallback(
    (tab: PortalTab, lectureId?: number, subSection?: string) => {
      if (lectureId) {
        setActiveLectureId(lectureId);
        setProgressState((prev) => ({ ...prev, lastActiveLectureId: lectureId }));
      }
      if (subSection !== undefined) {
        setNotesSubSection(subSection);
      }
      setMobileMenuOpen(false);
      if (tab !== activeTab) {
        if (animationsEnabled) {
          setSunflowerActive(true);
          window.setTimeout(() => setSunflowerActive(false), 520);
        }
        setActiveTab(tab);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [activeTab, animationsEnabled]
  );

  const handleCompleteStep = useCallback(
    (lectureId: number, step: number) => {
      setProgressState((prev) => {
        const current = prev.lectures[lectureId] ?? createEmptyLectureProgress();
        const alreadyDone = current.completedSteps.includes(step);
        const completedSteps = alreadyDone
          ? current.completedSteps
          : [...current.completedSteps, step].sort((a, b) => a - b);

        const updated: LectureProgress = {
          ...current,
          completedSteps,
          videoCompleted: current.videoCompleted || step === 1,
          notesViewed: current.notesViewed || step === 2,
          diagramsExplored: current.diagramsExplored || step === 3,
          tablesReviewed: current.tablesReviewed || step === 4,
          terminologyReviewed: current.terminologyReviewed || step === 5,
          examReviewed: current.examReviewed || step === 7,
          revisionCompleted: current.revisionCompleted || step === 8,
        };

        const nextLectures = { ...prev.lectures, [lectureId]: updated };
        if (!alreadyDone && (step === 8 || completedSteps.length === GUIDED_STEPS.length)) {
          const allDone = Object.values(nextLectures).every(
            (lp) => lp.completedSteps.length >= GUIDED_STEPS.length
          );
          window.setTimeout(() => {
            setBloomModal({
              message: allDone
                ? 'Unit I Completely Mastered!'
                : `Lecture ${lectureId} Revision Completed!`,
              subtext: allDone
                ? 'Congratulations — every lecture video, study guide, diagram, and revision step is complete.'
                : 'Your plant has grown stronger. Continue to the next lecture module whenever ready.',
              allComplete: allDone,
            });
          }, 80);
        }

        return { ...prev, lectures: nextLectures, lastActiveLectureId: lectureId };
      });
    },
    []
  );

  const handleRecordMcqScore = useCallback((lectureId: number, percent: number) => {
    setProgressState((prev) => {
      const current = prev.lectures[lectureId] ?? createEmptyLectureProgress();
      const best =
        current.mcqBestScore === null ? percent : Math.max(current.mcqBestScore, percent);
      const completedSteps = current.completedSteps.includes(6)
        ? current.completedSteps
        : [...current.completedSteps, 6].sort((a, b) => a - b);
      return {
        ...prev,
        lectures: {
          ...prev.lectures,
          [lectureId]: {
            ...current,
            completedSteps,
            mcqBestScore: best,
            mcqAttempts: current.mcqAttempts + 1,
          },
        },
      };
    });
  }, []);

  const handleImportUploadedQb = useCallback((items: ExamQuestion[]) => {
    setExtraUploadedQuestions(items);
  }, []);

  return (
    <div
      className={`min-h-screen bg-[#f6f7f2] text-[#17201a] flex flex-col ${
        animationsEnabled ? '' : 'reduce-animations'
      }`}
    >
      {/* Lightweight Decorative Animations */}
      <SunflowerTransition active={sunflowerActive} enabled={animationsEnabled} />
      <FloatingLeaves enabled={animationsEnabled && activeTab === 'home'} count={5} />
      <CompletionBloomModal
        message={bloomModal?.message ?? null}
        subtext={bloomModal?.subtext}
        percent={overallPercent}
        allComplete={bloomModal?.allComplete}
        onClose={() => setBloomModal(null)}
      />

      {/* Institutional Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-[#dce4de] no-print">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6">
          {/* Top Brand Row */}
          <div className="h-16 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className="flex items-center gap-3 text-left min-w-0 cursor-pointer"
            >
              <div className="w-9 h-9 rounded-xl bg-[#144a31] text-white flex items-center justify-center shrink-0">
                <Leaf className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-[12px] sm:text-[13px] font-bold tracking-wide text-[#144a31] uppercase truncate">
                  {COLLEGE_INFO.name}
                </div>
                <div className="text-[11px] text-[#526056] font-medium truncate">
                  {COLLEGE_INFO.courseCode} · {COLLEGE_INFO.courseName} · {COLLEGE_INFO.unitNumber}
                </div>
              </div>
            </button>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setAnimationsEnabled((v) => !v)}
                title={animationsEnabled ? 'Disable decorative animations' : 'Enable decorative animations'}
                className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  animationsEnabled
                    ? 'border-[#b9dfc5] bg-[#edf6f0] text-[#144a31]'
                    : 'border-[#d4dfd7] bg-white text-[#526056]'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                {animationsEnabled ? 'Animations On' : 'Animations Off'}
              </button>

              <button
                type="button"
                onClick={() => navigateTo('progress')}
                className="hidden md:inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#f1f5f2] hover:bg-[#e3ece6] text-xs font-mono font-bold text-[#144a31] cursor-pointer tabular-nums"
              >
                <span>{overallPercent}%</span>
              </button>

              {profile && <UserProfileMenu profile={profile} />}

              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label="Toggle navigation menu"
                className="lg:hidden w-9 h-9 rounded-lg border border-[#d4dfd7] flex items-center justify-center text-[#144a31] cursor-pointer"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Desktop 10-Tab Nav Row */}
          <nav
            aria-label="Primary portal navigation"
            className="hidden lg:flex items-center gap-0.5 border-t border-[#ebf0ec] overflow-x-auto"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2.5 text-xs font-semibold border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'border-[#144a31] text-[#144a31] bg-[#f4f9f5]'
                      : 'border-transparent text-[#526056] hover:text-[#17201a] hover:bg-[#f8faf8]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile portal navigation"
            className="lg:hidden border-t border-[#dce4de] bg-white px-4 py-3 space-y-1 shadow-lg"
          >
            <div className="grid grid-cols-2 gap-1.5">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigateTo(item.id)}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-xs font-semibold text-left cursor-pointer ${
                      active
                        ? 'bg-[#144a31] text-white'
                        : 'bg-[#f4f7f5] text-[#2a3930] hover:bg-[#e5ede7]'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>
            <div className="pt-2 mt-2 border-t border-[#e5ece7] flex items-center justify-between text-xs">
              <span className="font-mono font-bold text-[#144a31]">Progress: {overallPercent}%</span>
              <button
                type="button"
                onClick={() => setAnimationsEnabled((v) => !v)}
                className="font-semibold text-[#144a31] underline cursor-pointer"
              >
                {animationsEnabled ? 'Turn Animations Off' : 'Turn Animations On'}
              </button>
            </div>
            {profile && (
              <div className="pt-2 mt-2 border-t border-[#e5ece7] flex items-center justify-between gap-2 text-xs">
                <div className="min-w-0">
                  <div className="font-semibold text-[#17201a] truncate">{profile.fullName}</div>
                  <div className="text-[11px] text-[#526056] truncate">
                    {getDisplayOccupation(profile)} · {profile.email}
                  </div>
                </div>
                <LogoutButton variant="subtle" onAfterLogout={() => setMobileMenuOpen(false)} />
              </div>
            )}
          </nav>
        )}
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 relative z-10">
        {authNotice && (
          <div className="mb-5 rounded-xl bg-[#edf6f0] border border-[#b9dfc5] px-4 py-3 text-xs text-[#144a31] flex items-start justify-between gap-3 no-print">
            <span>{authNotice}</span>
            <button
              type="button"
              onClick={clearNotice}
              className="font-semibold underline shrink-0 cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {lotusLoading ? (
          <LotusLoader active={true} enabled={animationsEnabled} />
        ) : (
          <>
            {activeTab === 'home' && (
              <LandingPage
                onStart={() => navigateTo('dashboard')}
                onNavigate={(tab) => navigateTo(tab)}
                overallPercent={overallPercent}
                animationsEnabled={animationsEnabled}
              />
            )}

            {activeTab === 'dashboard' && (
              <DashboardView
                lectures={lectures}
                progressMap={progressState.lectures}
                overallPercent={overallPercent}
                lastActiveLectureId={progressState.lastActiveLectureId}
                onSelectLecture={(id) => navigateTo('lectures', id)}
                onJump={(tab, id) => navigateTo(tab, id)}
                userProfile={profile}
              />
            )}

            {activeTab === 'lectures' && (
              <VideoModulePage
                lecture={activeLecture}
                allLectures={lectures}
                progress={progressState.lectures[activeLecture.id] ?? createEmptyLectureProgress()}
                onSelectLecture={(id) => navigateTo('lectures', id)}
                onCompleteStep={handleCompleteStep}
                onNavigate={(tab, id, sub) => navigateTo(tab, id, sub)}
              />
            )}

            {activeTab === 'notes' && (
              <NotesView
                lectures={lectures}
                activeLectureId={activeLectureId}
                initialSubSection={notesSubSection}
                customNotes={{}}
                progressMap={progressState.lectures}
                onSelectLecture={(id) => setActiveLectureId(id)}
                onCompleteStep={handleCompleteStep}
              />
            )}

            {activeTab === 'diagrams' && (
              <DiagramLab
                initialLectureId={activeLectureId}
                onExploreDiagram={(lecId) => handleCompleteStep(lecId, 3)}
                animationsEnabled={animationsEnabled}
              />
            )}

            {activeTab === 'questions' && (
              <QuestionBankView
                lectures={lectures}
                activeLectureId={activeLectureId}
                uploadedQuestions={extraUploadedQuestions}
                progressMap={progressState.lectures}
                onImportUploaded={handleImportUploadedQb}
                onCompleteStep={handleCompleteStep}
              />
            )}

            {activeTab === 'mcqs' && (
              <McqEngine
                lectures={lectures}
                activeLectureId={activeLectureId}
                extraMcqs={[]}
                onRecordScore={handleRecordMcqScore}
              />
            )}

            {activeTab === 'library' && (
              <ReferenceLibrary
                lectures={lectures}
                extraReferences={[]}
                onJump={(tab, id, sub) => navigateTo(tab, id, sub)}
              />
            )}

            {activeTab === 'progress' && (
              <ProgressDashboard
                lectures={lectures}
                progressMap={progressState.lectures}
                overallPercent={overallPercent}
                onSelectLecture={(id) => navigateTo('lectures', id)}
                onResetProgress={() => setProgressState(createInitialProgress())}
              />
            )}
          </>
        )}
      </main>

      {/* Institutional Footer */}
      <footer className="bg-[#113c28] text-[#d6e8dc] mt-8 no-print">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-white">
              {COLLEGE_INFO.name}
            </div>
            <div className="text-[11px] text-[#b4d2be] mt-0.5">
              {COLLEGE_INFO.courseCode} · {COLLEGE_INFO.courseName} · {COLLEGE_INFO.unitNumber} – {COLLEGE_INFO.unitTitle}
            </div>
            <div className="text-[11px] text-[#97bda4] mt-1 italic">
              {COLLEGE_INFO.tagline}
            </div>
          </div>
          <div className="text-[11px] text-[#a5c7b0] space-y-0.5 sm:text-right">
            <div>Interactive Digital Learning Laboratory</div>
            <div>Learner profile and progress are stored locally in this browser.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState<PortalTab>('dashboard');

  return (
    <SessionManager>
      <ProtectedRoute onAuthenticated={() => setActiveTab('dashboard')}>
        <PortalShell activeTab={activeTab} setActiveTab={setActiveTab} />
      </ProtectedRoute>
    </SessionManager>
  );
}
