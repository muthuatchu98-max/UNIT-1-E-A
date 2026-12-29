import React from 'react';
import {
  PlayCircle,
  BookOpen,
  FlaskConical,
  CheckCircle2,
  ArrowRight,
  Clock,
  Lock,
} from 'lucide-react';
import { COLLEGE_INFO, GUIDED_STEPS } from '../config/lectures';
import type { LectureMeta, LectureProgress, PortalTab } from '../types/portal';
import { GrowingPlantProgress } from './NatureAnimations';
import { OfficialDocumentsCard } from './OfficialDocumentsCard';
import { UserProfileCard } from './auth/UserProfile';
import type { UserProfile } from '../firebase/FirebaseUserService';

interface DashboardViewProps {
  lectures: LectureMeta[];
  progressMap: Record<number, LectureProgress>;
  overallPercent: number;
  lastActiveLectureId: number;
  onSelectLecture: (lectureId: number) => void;
  onJump: (tab: PortalTab, lectureId: number) => void;
  userProfile?: UserProfile | null;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  lectures,
  progressMap,
  overallPercent,
  lastActiveLectureId,
  onSelectLecture,
  onJump,
  userProfile,
}) => {
  const completedLectures = lectures.filter(
    (l) => (progressMap[l.id]?.completedSteps.length ?? 0) >= GUIDED_STEPS.length
  ).length;
  const completedStepsTotal = lectures.reduce(
    (sum, l) => sum + (progressMap[l.id]?.completedSteps.length ?? 0),
    0
  );
  const totalSteps = lectures.length * GUIDED_STEPS.length;

  return (
    <div className="space-y-6 anim-fade-up">
      {/* Authenticated User Profile Summary */}
      {userProfile && <UserProfileCard profile={userProfile} />}

      {/* Top welcome & plant summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-8 bg-white rounded-2xl border border-[#dce4de] p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-[#2d7a45]">
              {COLLEGE_INFO.courseCode} · {COLLEGE_INFO.unitNumber} – {COLLEGE_INFO.unitTitle}
            </div>
            <h1 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#17201a] tracking-tight">
              Student Learning Dashboard
            </h1>
            <p className="mt-2 text-sm text-[#526056] leading-relaxed max-w-2xl">
              Work sequentially through all six lectures using the 8-step guided workflow: watch the lecture video, study detailed academic notes, explore scientific diagrams, review comparison tables and terminology, attempt MCQs, examine Q&amp;A, and mark your revision complete.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 pt-5 border-t border-[#e5ece7]">
            <div>
              <div className="text-[11px] font-medium text-[#526056]">Modules Completed</div>
              <div className="text-xl font-bold text-[#144a31] font-mono tabular-nums mt-0.5">
                {completedLectures}/{lectures.length}
              </div>
            </div>
            <div>
              <div className="text-[11px] font-medium text-[#526056]">Guided Steps Done</div>
              <div className="text-xl font-bold text-[#144a31] font-mono tabular-nums mt-0.5">
                {completedStepsTotal}/{totalSteps}
              </div>
            </div>
            <div>
              <div className="text-[11px] font-medium text-[#526056]">Practice MCQs</div>
              <div className="text-xl font-bold text-[#17314a] font-mono tabular-nums mt-0.5">120</div>
            </div>
            <div>
              <div className="text-[11px] font-medium text-[#526056]">Interactive Diagrams</div>
              <div className="text-xl font-bold text-[#17314a] font-mono tabular-nums mt-0.5">12</div>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onSelectLecture(lastActiveLectureId)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#144a31] hover:bg-[#0f3825] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <PlayCircle className="w-4 h-4" />
              Resume Lecture {lastActiveLectureId}
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onJump('mcqs', lastActiveLectureId)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#c9d6cd] hover:bg-[#eff4f0] text-[#144a31] text-sm font-semibold transition-colors cursor-pointer"
            >
              Attempt MCQ Practice
            </button>
          </div>
        </div>

        <div className="lg:col-span-4 bg-white rounded-2xl border border-[#dce4de] p-6 flex items-center justify-center">
          <GrowingPlantProgress
            percent={overallPercent}
            size={150}
            label={overallPercent >= 100 ? 'Unit I Complete — Well Done!' : 'Your Learning is Growing!'}
          />
        </div>
      </div>

      {/* Official PDF Quick Downloads */}
      <OfficialDocumentsCard compact={true} />

      {/* Six lecture cards */}
      <section>
        <div className="flex flex-wrap items-end justify-between gap-2 mb-4">
          <div>
            <h2 className="text-lg font-bold text-[#17201a]">Unit I — Six Official Lecture Modules</h2>
            <p className="text-xs text-[#526056] mt-0.5">
              Select any published lecture to open its video player and 8-step guided workflow.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {lectures.map((lec) => {
            const p = progressMap[lec.id];
            const doneCount = p?.completedSteps.length ?? 0;
            const pct = Math.round((doneCount / GUIDED_STEPS.length) * 100);
            const isComplete = doneCount >= GUIDED_STEPS.length;

            return (
              <article
                key={lec.id}
                className="group bg-white rounded-2xl border border-[#dce4de] overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-[#b3c9ba]"
              >
                {/* Top visual bar / thumbnail */}
                <div
                  className="h-24 relative flex items-end justify-between p-4 text-white overflow-hidden"
                  style={{
                    background: lec.thumbnailUrl
                      ? `linear-gradient(180deg, rgba(16,42,27,0.35), rgba(16,42,27,0.82)), url(${lec.thumbnailUrl}) center/cover`
                      : `linear-gradient(135deg, ${lec.accentColor}, #144a31)`,
                  }}
                >
                  <div className="z-10">
                    <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-white/85">
                      {lec.code} · Video Lecture
                    </div>
                    <div className="text-sm font-bold leading-snug mt-0.5">
                      {lec.videoTitle}
                    </div>
                  </div>
                  <div className="z-10 flex items-center gap-1 text-[11px] font-mono text-white/90 shrink-0">
                    <Clock className="w-3.5 h-3.5" />
                    {lec.durationLabel}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-[15px] font-bold text-[#17201a] leading-snug">
                      {lec.id}. {lec.officialTitle}
                    </h3>
                    {!lec.published && (
                      <span className="shrink-0 inline-flex items-center gap-1 text-[11px] font-semibold text-[#8a5c13]">
                        <Lock className="w-3.5 h-3.5" />
                        Draft
                      </span>
                    )}
                    {isComplete && (
                      <CheckCircle2 className="w-4 h-4 text-[#2d7a45] shrink-0 mt-0.5" />
                    )}
                  </div>

                  <p className="mt-2 text-xs text-[#526056] leading-relaxed line-clamp-3">
                    {lec.shortDesc}
                  </p>

                  {/* Progress bar */}
                  <div className="mt-4 pt-3 border-t border-[#ebf0ec]">
                    <div className="flex items-center justify-between text-[11px] mb-1.5">
                      <span className="font-medium text-[#526056]">
                        Guided Steps: <strong className="text-[#17201a] font-mono tabular-nums">{doneCount}/8</strong>
                      </span>
                      <span className="font-mono font-semibold text-[#144a31] tabular-nums">
                        {pct}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[#e6ede8] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{ width: `${pct}%`, backgroundColor: lec.accentColor }}
                      />
                    </div>
                    {p?.mcqBestScore !== null && p?.mcqBestScore !== undefined && (
                      <div className="mt-1.5 text-[11px] text-[#526056]">
                        Best MCQ score:{' '}
                        <span className="font-mono font-semibold text-[#17314a] tabular-nums">
                          {p.mcqBestScore}%
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Action row */}
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={!lec.published}
                      onClick={() => onSelectLecture(lec.id)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#144a31] hover:bg-[#0f3825] disabled:opacity-45 disabled:cursor-not-allowed text-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <PlayCircle className="w-3.5 h-3.5" />
                      Open Module
                    </button>
                    <button
                      type="button"
                      title="Study Notes"
                      onClick={() => onJump('notes', lec.id)}
                      className="px-2.5 py-2 rounded-lg border border-[#d4dfd7] hover:bg-[#eff4f0] text-[#144a31] transition-colors cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      title="Scientific Diagrams"
                      onClick={() => onJump('diagrams', lec.id)}
                      className="px-2.5 py-2 rounded-lg border border-[#d4dfd7] hover:bg-[#eff4f0] text-[#144a31] transition-colors cursor-pointer"
                    >
                      <FlaskConical className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
