import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Download,
  Award,
  AlertCircle,
} from 'lucide-react';
import { ALL_MCQS } from '../data/mcqs';
import type { LectureMeta, McqItem } from '../types/portal';
import { GrowingPlantProgress } from './NatureAnimations';
import { downloadMcqSheetHtml } from '../utils/downloads';

interface McqEngineProps {
  lectures: LectureMeta[];
  activeLectureId: number;
  extraMcqs: McqItem[];
  onRecordScore: (lectureId: number, percent: number) => void;
}

function performanceTier(pct: number): { label: string; color: string; advice: string } {
  if (pct >= 90) return { label: 'Outstanding', color: '#144a31', advice: 'Excellent command of Unit I environmental concepts and applications.' };
  if (pct >= 75) return { label: 'Very Good', color: '#2d7a45', advice: 'Strong understanding. Review any missed questions for full mastery.' };
  if (pct >= 60) return { label: 'Good', color: '#2b7fb8', advice: 'Solid foundation. Revisit diagrams and comparison tables on weaker topics.' };
  if (pct >= 40) return { label: 'Needs Improvement', color: '#b36b1e', advice: 'Review the detailed study notes and retry the quiz.' };
  return { label: 'Requires Further Revision', color: '#a8362a', advice: 'Watch the lecture video again and work step-by-step through the notes.' };
}

export const McqEngine: React.FC<McqEngineProps> = ({
  lectures,
  activeLectureId,
  extraMcqs,
  onRecordScore,
}) => {
  const [scope, setScope] = useState<number>(activeLectureId); // 0 = All Unit I
  const [difficultyFilter, setDifficultyFilter] = useState<'All' | 'Easy' | 'Medium' | 'Difficult'>('All');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedMap, setSelectedMap] = useState<Record<string, number>>({});
  const [submittedMap, setSubmittedMap] = useState<Record<string, boolean>>({});
  const [finished, setFinished] = useState(false);
  const [reviewIncorrectOnly, setReviewIncorrectOnly] = useState(false);

  const pool = useMemo(() => {
    const combined = [...ALL_MCQS, ...extraMcqs];
    return combined.filter((m) => {
      if (scope !== 0 && m.lectureId !== scope) return false;
      if (difficultyFilter !== 'All' && m.difficulty !== difficultyFilter) return false;
      return true;
    });
  }, [scope, difficultyFilter, extraMcqs]);

  const currentQ = pool[currentIdx];

  const stats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    pool.forEach((m) => {
      if (submittedMap[m.id]) {
        answered += 1;
        if (selectedMap[m.id] === m.correctIndex) correct += 1;
      }
    });
    const pct = pool.length ? Math.round((correct / pool.length) * 100) : 0;
    return { answered, correct, total: pool.length, pct };
  }, [pool, submittedMap, selectedMap]);

  const resetQuiz = (nextScope = scope, nextDiff = difficultyFilter) => {
    setScope(nextScope);
    setDifficultyFilter(nextDiff);
    setCurrentIdx(0);
    setSelectedMap({});
    setSubmittedMap({});
    setFinished(false);
    setReviewIncorrectOnly(false);
  };

  const handleSelectOption = (optionIdx: number) => {
    if (!currentQ || submittedMap[currentQ.id]) return;
    setSelectedMap((prev) => ({ ...prev, [currentQ.id]: optionIdx }));
  };

  const handleSubmitAnswer = () => {
    if (!currentQ || selectedMap[currentQ.id] === undefined) return;
    setSubmittedMap((prev) => ({ ...prev, [currentQ.id]: true }));
  };

  const handleFinishQuiz = () => {
    // Auto-submit any selected but unsubmitted answers
    const nextSubmitted = { ...submittedMap };
    pool.forEach((m) => {
      if (selectedMap[m.id] !== undefined) nextSubmitted[m.id] = true;
    });
    setSubmittedMap(nextSubmitted);
    let correct = 0;
    pool.forEach((m) => {
      if (nextSubmitted[m.id] && selectedMap[m.id] === m.correctIndex) correct += 1;
    });
    const pct = pool.length ? Math.round((correct / pool.length) * 100) : 0;
    if (scope !== 0) {
      onRecordScore(scope, pct);
    } else {
      // Record per-lecture proportional score only if at least 5 questions attempted for that lecture
      lectures.forEach((l) => {
        const sub = pool.filter((m) => m.lectureId === l.id);
        if (sub.length >= 5) {
          const c = sub.filter((m) => nextSubmitted[m.id] && selectedMap[m.id] === m.correctIndex).length;
          onRecordScore(l.id, Math.round((c / sub.length) * 100));
        }
      });
    }
    setFinished(true);
  };

  const tier = performanceTier(stats.pct);

  return (
    <div className="space-y-6 anim-fade-up">
      {/* Header & Controls */}
      <section className="bg-white rounded-2xl border border-[#dce4de] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-[#2d7a45]">
              Interactive Assessment Engine · {ALL_MCQS.length + extraMcqs.length} Total Questions
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#17201a] mt-0.5">
              Multiple-Choice Practice &amp; Revision
            </h1>
          </div>
          <button
            type="button"
            onClick={() =>
              downloadMcqSheetHtml(
                pool,
                scope === 0 ? 'Unit I Complete MCQ Bank' : `Lecture ${scope} MCQ Practice Sheet`
              )
            }
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#c9d6cd] hover:bg-[#eff4f0] text-xs font-semibold text-[#144a31] cursor-pointer no-print"
          >
            <Download className="w-3.5 h-3.5" />
            Download MCQ Sheet
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => resetQuiz(0, difficultyFilter)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              scope === 0
                ? 'bg-[#144a31] text-white'
                : 'bg-[#f1f5f2] text-[#35463b] hover:bg-[#e1ebe4]'
            }`}
          >
            All Unit I ({ALL_MCQS.length + extraMcqs.length})
          </button>
          {lectures.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => resetQuiz(l.id, difficultyFilter)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                scope === l.id
                  ? 'bg-[#144a31] text-white'
                  : 'bg-[#f1f5f2] text-[#35463b] hover:bg-[#e1ebe4]'
              }`}
            >
              L0{l.id}
            </button>
          ))}

          <select
            value={difficultyFilter}
            onChange={(e) => resetQuiz(scope, e.target.value as typeof difficultyFilter)}
            className="ml-auto px-3 py-1.5 rounded-lg border border-[#cfd9d2] text-xs bg-white focus:outline-none focus:ring-2 focus:ring-[#2d7a45]"
          >
            <option value="All">All Difficulties</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Difficult">Difficult</option>
          </select>
        </div>
      </section>

      {/* Finished Summary Screen */}
      {finished ? (
        <div className="space-y-5">
          <section className="bg-white rounded-2xl border border-[#dce4de] p-6 sm:p-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-4 flex justify-center">
                <GrowingPlantProgress
                  percent={stats.pct}
                  size={156}
                  label={tier.label}
                />
              </div>
              <div className="md:col-span-8 space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2d7a45]">
                  <Award className="w-4 h-4" />
                  Assessment Result
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold" style={{ color: tier.color }}>
                  {tier.label} — {stats.pct}%
                </h2>
                <p className="text-sm text-[#435248] leading-relaxed">{tier.advice}</p>

                <div className="grid grid-cols-3 gap-4 pt-3 border-t border-[#e5ece7]">
                  <div>
                    <div className="text-[11px] text-[#526056]">Correct</div>
                    <div className="text-xl font-bold font-mono text-[#144a31] tabular-nums">{stats.correct}</div>
                  </div>
                  <div>
                    <div className="text-[11px] text-[#526056]">Incorrect / Unanswered</div>
                    <div className="text-xl font-bold font-mono text-[#a8362a] tabular-nums">{stats.total - stats.correct}</div>
                  </div>
                  <div>
                    <div className="text-[11px] text-[#526056]">Total Questions</div>
                    <div className="text-xl font-bold font-mono text-[#17314a] tabular-nums">{stats.total}</div>
                  </div>
                </div>

                <div className="pt-3 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => resetQuiz(scope, difficultyFilter)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#144a31] hover:bg-[#0f3825] text-white text-xs font-semibold cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Retake Quiz
                  </button>
                  <button
                    type="button"
                    onClick={() => setReviewIncorrectOnly((v) => !v)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#c9d6cd] hover:bg-[#eff4f0] text-xs font-semibold text-[#17201a] cursor-pointer"
                  >
                    <AlertCircle className="w-3.5 h-3.5" />
                    {reviewIncorrectOnly ? 'Show All Questions' : 'Review Incorrect Answers'}
                  </button>
                </div>
              </div>
            </div>
          </section>

          <div className="space-y-3">
            {pool
              .filter((m) => !reviewIncorrectOnly || selectedMap[m.id] !== m.correctIndex)
              .map((m, i) => {
                const pick = selectedMap[m.id];
                const ok = pick === m.correctIndex;
                return (
                  <article
                    key={m.id}
                    className="bg-white rounded-2xl border border-[#dce4de] p-5"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono font-bold text-[#144a31]">
                        L0{m.lectureId} · Q{m.number || i + 1} · {m.topicTag}
                      </span>
                      <span className={`inline-flex items-center gap-1 font-semibold ${ok ? 'text-[#2d7a45]' : 'text-[#a8362a]'}`}>
                        {ok ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                        {ok ? 'Correct' : 'Incorrect'}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-sm font-semibold text-[#17201a]">{m.question}</h3>
                    <div className="mt-2 text-xs text-[#314037] space-y-1">
                      <div>
                        Your answer:{' '}
                        <strong>
                          {pick !== undefined ? `${['A', 'B', 'C', 'D'][pick]}. ${m.options[pick]}` : 'Not answered'}
                        </strong>
                      </div>
                      <div className="text-[#144a31]">
                        Correct answer:{' '}
                        <strong>
                          {['A', 'B', 'C', 'D'][m.correctIndex]}. {m.options[m.correctIndex]}
                        </strong>
                      </div>
                    </div>
                    <p className="mt-2 text-xs text-[#526056] leading-relaxed bg-[#f6f9f6] p-3 rounded-lg border border-[#e3ece6]">
                      {m.explanation}
                    </p>
                  </article>
                );
              })}
          </div>
        </div>
      ) : currentQ ? (
        /* Active Quiz Runner */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <section className="lg:col-span-8 bg-white rounded-2xl border border-[#dce4de] p-5 sm:p-7 space-y-5">
            {/* Progress bar */}
            <div>
              <div className="flex items-center justify-between text-xs text-[#526056] mb-1.5">
                <span className="font-mono font-semibold text-[#17201a] tabular-nums">
                  Question {currentIdx + 1} of {pool.length}
                </span>
                <span className="font-mono tabular-nums">
                  {stats.answered} submitted · {stats.correct} correct
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-[#e6ede8] overflow-hidden">
                <div
                  className="h-full bg-[#2d7a45] transition-all duration-300"
                  style={{ width: `${((currentIdx + 1) / pool.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Metadata row */}
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-[#526056]">
              <span className="font-bold text-[#144a31]">L0{currentQ.lectureId}</span>
              <span>·</span>
              <span>{currentQ.topicTag}</span>
              <span>·</span>
              <span>{currentQ.category}</span>
              <span>·</span>
              <span>{currentQ.difficulty}</span>
            </div>

            {/* Question stem */}
            <h2 className="text-base sm:text-lg font-bold text-[#17201a] leading-snug">
              {currentQ.question}
            </h2>

            {/* Options A-D */}
            <div className="space-y-2.5">
              {currentQ.options.map((opt, idx) => {
                const isSelected = selectedMap[currentQ.id] === idx;
                const isSubmitted = Boolean(submittedMap[currentQ.id]);
                const isCorrect = idx === currentQ.correctIndex;

                let cls = 'border-[#d4dfd7] bg-white hover:bg-[#f6f9f6] text-[#1f2d24]';
                if (isSubmitted) {
                  if (isCorrect) cls = 'border-[#2d7a45] bg-[#edf6f0] text-[#144a31]';
                  else if (isSelected && !isCorrect) cls = 'border-[#c4483a] bg-[#fdf1ef] text-[#8a291f]';
                  else cls = 'border-[#e4ebe6] bg-[#fafbfa] text-[#6d7a71]';
                } else if (isSelected) {
                  cls = 'border-[#144a31] bg-[#eef5f0] text-[#144a31] ring-1 ring-[#144a31]';
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={isSubmitted}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full text-left flex items-start gap-3 px-4 py-3 rounded-xl border transition-colors ${cls} ${
                      isSubmitted ? 'cursor-default' : 'cursor-pointer'
                    }`}
                  >
                    <span className="font-mono text-xs font-bold mt-0.5 shrink-0">
                      {['A', 'B', 'C', 'D'][idx]}.
                    </span>
                    <span className="text-[13.5px] leading-snug flex-1">{opt}</span>
                    {isSubmitted && isCorrect && (
                      <CheckCircle2 className="w-4 h-4 text-[#2d7a45] shrink-0 mt-0.5" />
                    )}
                    {isSubmitted && isSelected && !isCorrect && (
                      <XCircle className="w-4 h-4 text-[#c4483a] shrink-0 mt-0.5" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Instant Feedback after Submit */}
            {submittedMap[currentQ.id] && (
              <div
                className={`rounded-xl p-4 border text-xs leading-relaxed ${
                  selectedMap[currentQ.id] === currentQ.correctIndex
                    ? 'bg-[#edf6f0] border-[#bfe0c9] text-[#15452d]'
                    : 'bg-[#fdf2f0] border-[#e8bfb9] text-[#6e241b]'
                }`}
              >
                <div className="font-bold mb-1">
                  {selectedMap[currentQ.id] === currentQ.correctIndex
                    ? 'Correct Answer!'
                    : `Incorrect — Correct option is ${['A', 'B', 'C', 'D'][currentQ.correctIndex]}`}
                </div>
                <p>{currentQ.explanation}</p>
              </div>
            )}

            {/* Action bar */}
            <div className="pt-3 border-t border-[#e5ece7] flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#c9d6cd] hover:bg-[#eff4f0] disabled:opacity-40 text-xs font-semibold text-[#17201a] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </button>

              <div className="flex items-center gap-2">
                {!submittedMap[currentQ.id] ? (
                  <button
                    type="button"
                    disabled={selectedMap[currentQ.id] === undefined}
                    onClick={handleSubmitAnswer}
                    className="px-5 py-2 rounded-lg bg-[#144a31] hover:bg-[#0f3825] disabled:opacity-40 text-white text-xs font-semibold cursor-pointer"
                  >
                    Submit Answer
                  </button>
                ) : currentIdx < pool.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setCurrentIdx((i) => i + 1)}
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-[#144a31] hover:bg-[#0f3825] text-white text-xs font-semibold cursor-pointer"
                  >
                    Next Question
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleFinishQuiz}
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-[#eab308] hover:bg-[#d19d07] text-[#2a1f05] text-xs font-bold cursor-pointer"
                  >
                    View Final Score
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={handleFinishQuiz}
                className="px-3.5 py-2 rounded-lg border border-[#c9d6cd] hover:bg-[#eff4f0] text-xs font-semibold text-[#17314a] cursor-pointer"
              >
                Finish &amp; Score
              </button>
            </div>
          </section>

          {/* Question Navigator Grid */}
          <aside className="lg:col-span-4 bg-white rounded-2xl border border-[#dce4de] p-5">
            <div className="flex items-center justify-between text-xs font-bold text-[#17201a] mb-3">
              <span>Question Navigator</span>
              <span className="font-mono text-[#526056]">
                {stats.answered}/{pool.length}
              </span>
            </div>
            <div className="grid grid-cols-5 sm:grid-cols-6 lg:grid-cols-5 gap-1.5 max-h-[340px] overflow-y-auto pr-1">
              {pool.map((m, idx) => {
                const sub = submittedMap[m.id];
                const ok = selectedMap[m.id] === m.correctIndex;
                const active = idx === currentIdx;
                let cls = 'bg-[#f1f5f2] text-[#35463b] hover:bg-[#dfe9e2]';
                if (sub) {
                  cls = ok ? 'bg-[#2d7a45] text-white' : 'bg-[#c4483a] text-white';
                } else if (selectedMap[m.id] !== undefined) {
                  cls = 'bg-[#dbe8f4] text-[#17314a]';
                }
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    className={`h-8 rounded-md text-[11px] font-mono font-semibold transition-all cursor-pointer ${cls} ${
                      active ? 'ring-2 ring-[#144a31] ring-offset-1' : ''
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
            <div className="mt-4 pt-3 border-t border-[#e5ece7] text-[11px] text-[#526056] space-y-1">
              <div>90–100%: Outstanding · 75–89%: Very Good</div>
              <div>60–74%: Good · 40–59%: Needs Improvement</div>
              <div>&lt;40%: Requires Further Revision</div>
            </div>
          </aside>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-[#dce4de] p-8 text-center text-sm text-[#526056]">
          No MCQs match this filter. Switch difficulty back to "All Difficulties".
        </div>
      )}
    </div>
  );
};
