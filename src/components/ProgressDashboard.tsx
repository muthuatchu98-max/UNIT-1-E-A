import React, { useState } from 'react';
import { CheckCircle2, Circle, RotateCcw, Info } from 'lucide-react';
import { GUIDED_STEPS } from '../config/lectures';
import type { LectureMeta, LectureProgress } from '../types/portal';
import { GrowingPlantProgress } from './NatureAnimations';

interface ProgressDashboardProps {
  lectures: LectureMeta[];
  progressMap: Record<number, LectureProgress>;
  overallPercent: number;
  onSelectLecture: (id: number) => void;
  onResetProgress: () => void;
}

export const ProgressDashboard: React.FC<ProgressDashboardProps> = ({
  lectures,
  progressMap,
  overallPercent,
  onSelectLecture,
  onResetProgress,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  const mcqScores = lectures
    .map((l) => progressMap[l.id]?.mcqBestScore)
    .filter((v): v is number => typeof v === 'number');
  const avgMcq = mcqScores.length
    ? Math.round(mcqScores.reduce((a, b) => a + b, 0) / mcqScores.length)
    : null;

  return (
    <div className="space-y-6 anim-fade-up">
      {/* Summary Header */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-4 bg-white rounded-2xl border border-[#dce4de] p-6 flex items-center justify-center">
          <GrowingPlantProgress
            percent={overallPercent}
            size={168}
            label={overallPercent >= 100 ? 'Unit I Sunflower Complete!' : 'Your Learning is Growing!'}
          />
        </div>

        <div className="lg:col-span-8 bg-white rounded-2xl border border-[#dce4de] p-6 flex flex-col justify-between gap-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-[#2d7a45]">
              Student Progress Tracker
            </div>
            <h1 className="mt-1 text-2xl font-bold text-[#17201a]">
              Unit I Completion &amp; Assessment Overview
            </h1>
            <p className="mt-1.5 text-sm text-[#526056] leading-relaxed">
              Track every guided step across all six lectures along with your best MCQ quiz scores. Progress updates live as you complete videos, notes, diagrams, tables, quizzes, and revisions.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-[#e5ece7]">
            <div>
              <div className="text-[11px] text-[#526056]">Overall Progress</div>
              <div className="text-xl font-bold font-mono text-[#144a31] tabular-nums">
                {overallPercent}%
              </div>
            </div>
            <div>
              <div className="text-[11px] text-[#526056]">Quizzes Attempted</div>
              <div className="text-xl font-bold font-mono text-[#17314a] tabular-nums">
                {mcqScores.length}/6
              </div>
            </div>
            <div>
              <div className="text-[11px] text-[#526056]">Average Best MCQ</div>
              <div className="text-xl font-bold font-mono text-[#17314a] tabular-nums">
                {avgMcq !== null ? `${avgMcq}%` : '—'}
              </div>
            </div>
            <div>
              <div className="text-[11px] text-[#526056]">Completed Steps</div>
              <div className="text-xl font-bold font-mono text-[#2d7a45] tabular-nums">
                {lectures.reduce((s, l) => s + (progressMap[l.id]?.completedSteps.length ?? 0), 0)}/48
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex items-start gap-2 text-[11px] text-[#526056] max-w-lg">
              <Info className="w-4 h-4 text-[#2b7fb8] shrink-0 mt-0.5" />
              <span>
                Progress is stored locally in this browser (<code>localStorage</code>). It is not synced across separate devices or cloud accounts in this initial version.
              </span>
            </div>

            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#dcc2bf] hover:bg-[#fdf1ef] text-[#8a291f] text-xs font-semibold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Progress
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-[#8a291f]">Clear all progress?</span>
                <button
                  type="button"
                  onClick={() => {
                    onResetProgress();
                    setConfirmReset(false);
                  }}
                  className="px-3 py-1 rounded-md bg-[#a8362a] text-white text-xs font-semibold cursor-pointer"
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-3 py-1 rounded-md border border-[#cfd9d2] text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Per-lecture matrix */}
      <section className="bg-white rounded-2xl border border-[#dce4de] overflow-hidden">
        <div className="p-5 border-b border-[#e5ece7]">
          <h2 className="text-base font-bold text-[#17314a]">Guided Learning Matrix (8 Steps × 6 Lectures)</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#f4f8f5] text-[#17201a] border-b border-[#dce4de]">
                <th className="px-4 py-3 font-semibold min-w-[210px]">Lecture Module</th>
                {GUIDED_STEPS.map((s) => (
                  <th key={s.step} className="px-2.5 py-3 text-center font-mono font-semibold" title={s.label}>
                    S{s.step}
                  </th>
                ))}
                <th className="px-4 py-3 text-right font-semibold">Best MCQ</th>
                <th className="px-4 py-3 text-right font-semibold">Done</th>
              </tr>
            </thead>
            <tbody>
              {lectures.map((l, idx) => {
                const p = progressMap[l.id];
                const done = p?.completedSteps.length ?? 0;
                return (
                  <tr key={l.id} className={idx % 2 === 1 ? 'bg-[#fafcfa]' : 'bg-white'}>
                    <td className="px-4 py-3 border-b border-[#edf2ee]">
                      <button
                        type="button"
                        onClick={() => onSelectLecture(l.id)}
                        className="text-left hover:text-[#144a31] font-semibold text-[#17201a] cursor-pointer"
                      >
                        <span className="font-mono text-[#2d7a45] mr-1.5">{l.code}</span>
                        {l.officialTitle}
                      </button>
                    </td>
                    {GUIDED_STEPS.map((s) => {
                      const ok = p?.completedSteps.includes(s.step);
                      return (
                        <td key={s.step} className="px-2.5 py-3 text-center border-b border-[#edf2ee]">
                          {ok ? (
                            <CheckCircle2 className="w-4 h-4 text-[#2d7a45] mx-auto" />
                          ) : (
                            <Circle className="w-4 h-4 text-[#cdd6cf] mx-auto" />
                          )}
                        </td>
                      );
                    })}
                    <td className="px-4 py-3 text-right font-mono tabular-nums border-b border-[#edf2ee]">
                      {p?.mcqBestScore !== null && p?.mcqBestScore !== undefined ? `${p.mcqBestScore}%` : '—'}
                    </td>
                    <td className="px-4 py-3 text-right font-mono font-bold text-[#144a31] tabular-nums border-b border-[#edf2ee]">
                      {done}/8
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="p-4 bg-[#f9fbf9] text-[11px] text-[#526056]">
          Legend: {GUIDED_STEPS.map((s) => `S${s.step} ${s.label}`).join(' · ')}
        </div>
      </section>
    </div>
  );
};
