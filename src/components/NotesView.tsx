import React, { useEffect, useState } from 'react';
import {
  Download,
  Printer,
  CheckCircle2,
  BookOpen,
  Table2,
  Sparkles,
  ExternalLink,
  AlertCircle,
} from 'lucide-react';
import { ALL_NOTES } from '../data/notes';
import type { LectureMeta, LectureProgress } from '../types/portal';
import { downloadLectureNotesHtml, downloadTablesHtml } from '../utils/downloads';

interface NotesViewProps {
  lectures: LectureMeta[];
  activeLectureId: number;
  initialSubSection?: string;
  customNotes: Record<number, string>;
  progressMap: Record<number, LectureProgress>;
  onSelectLecture: (id: number) => void;
  onCompleteStep: (lectureId: number, step: number) => void;
}

export const NotesView: React.FC<NotesViewProps> = ({
  lectures,
  activeLectureId,
  initialSubSection,
  customNotes,
  progressMap,
  onSelectLecture,
  onCompleteStep,
}) => {
  const [subTab, setSubTab] = useState<'notes' | 'tables' | 'terminology' | 'summary'>('notes');
  const lecture = lectures.find((l) => l.id === activeLectureId) ?? lectures[0];
  const notes = ALL_NOTES[lecture.id];
  const customNote = customNotes[lecture.id];
  const progress = progressMap[lecture.id];

  useEffect(() => {
    if (initialSubSection === 'tables' || initialSubSection === 'terminology' || initialSubSection === 'summary' || initialSubSection === 'notes') {
      setSubTab(initialSubSection);
    }
  }, [initialSubSection, activeLectureId]);

  if (!notes) return null;

  return (
    <div className="space-y-6 anim-fade-up">
      {/* Module Switcher Header */}
      <div className="bg-white rounded-2xl border border-[#dce4de] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex flex-wrap items-center gap-1.5">
            {lectures.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => onSelectLecture(l.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  l.id === lecture.id
                    ? 'bg-[#144a31] text-white'
                    : 'bg-[#f1f5f2] text-[#35463b] hover:bg-[#e1ebe4]'
                }`}
              >
                L0{l.id}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 no-print">
            <button
              type="button"
              onClick={() => downloadLectureNotesHtml(lecture, notes, customNote)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#144a31] hover:bg-[#0f3825] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Download Study Notes
            </button>
            <button
              type="button"
              onClick={() => downloadTablesHtml(lecture, notes)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#c9d6cd] hover:bg-[#eff4f0] text-[#144a31] text-xs font-semibold transition-colors cursor-pointer"
            >
              <Table2 className="w-3.5 h-3.5" />
              Download Tables
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#c9d6cd] hover:bg-[#eff4f0] text-[#17201a] text-xs font-semibold transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              Print
            </button>
          </div>
        </div>

        <div className="text-xs font-semibold uppercase tracking-wider text-[#2d7a45]">
          Lecture {lecture.id} · Comprehensive Digital Study Notes
        </div>
        <h1 className="mt-1 text-xl sm:text-2xl font-bold text-[#17201a]">
          {lecture.officialTitle}
        </h1>

        {/* Sub-section underline tabs */}
        <div className="mt-5 flex flex-wrap gap-1 border-b border-[#e5ece7] no-print">
          {[
            { id: 'notes', label: `Study Notes (${notes.sections.length})`, icon: BookOpen },
            { id: 'tables', label: `Comparison Tables (${notes.tables.length})`, icon: Table2 },
            { id: 'terminology', label: `Terminology (${notes.terminology.length})`, icon: Sparkles },
            { id: 'summary', label: 'Exam Points & References', icon: CheckCircle2 },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = subTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSubTab(tab.id as typeof subTab)}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'border-[#144a31] text-[#144a31]'
                    : 'border-transparent text-[#526056] hover:text-[#17201a]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Subtab 1: Study Notes */}
      {subTab === 'notes' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* TOC */}
          <nav
            aria-label="Notes table of contents"
            className="lg:col-span-3 bg-white rounded-2xl border border-[#dce4de] p-4 lg:sticky lg:top-20 max-h-[70vh] overflow-y-auto no-print"
          >
            <div className="text-xs font-bold text-[#17201a] uppercase tracking-wider mb-3">
              Contents
            </div>
            <ul className="space-y-1">
              {notes.sections.map((s) => (
                <li key={s.number}>
                  <a
                    href={`#note-sec-${lecture.id}-${s.number}`}
                    className="flex items-start gap-2 px-2 py-1.5 rounded-md text-xs text-[#415047] hover:bg-[#edf6f0] hover:text-[#144a31] transition-colors"
                  >
                    <span className="font-mono text-[#2d7a45] shrink-0">{s.number}</span>
                    <span className="leading-snug">{s.heading}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Sections body */}
          <div className="lg:col-span-9 space-y-4">
            {notes.sections.map((sec) => (
              <article
                key={sec.number}
                id={`note-sec-${lecture.id}-${sec.number}`}
                className="bg-white rounded-2xl border border-[#dce4de] p-5 sm:p-6 scroll-mt-24"
              >
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-xs font-bold text-[#2d7a45] shrink-0">
                    {sec.number}
                  </span>
                  <h2 className="text-base sm:text-lg font-bold text-[#17314a] tracking-tight">
                    {sec.heading}
                  </h2>
                </div>

                <div className="mt-3 space-y-2.5 text-[14px] text-[#26332b] leading-relaxed">
                  {sec.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                {sec.bullets && sec.bullets.length > 0 && (
                  <ul className="mt-3 space-y-1.5 text-[13.5px] text-[#26332b]">
                    {sec.bullets.map((b, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#2d7a45] mt-2 shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {sec.callout && (
                  <div className="mt-4 bg-[#edf6f0] border border-[#c8e1d0] rounded-xl p-4">
                    <div className="text-xs font-bold text-[#144a31] uppercase tracking-wide flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {sec.callout.title}
                    </div>
                    <p className="mt-1.5 text-[13px] text-[#1f3b2a] leading-relaxed">
                      {sec.callout.body}
                    </p>
                  </div>
                )}

                {sec.citation && (
                  <div className="mt-3 text-[11.5px] text-[#5c6b61] italic">
                    Source: {sec.citation}
                  </div>
                )}
              </article>
            ))}

            {customNote?.trim() && (
              <article className="bg-[#fffbe8] rounded-2xl border border-[#ebd996] p-5 sm:p-6">
                <div className="text-xs font-bold text-[#7c580f] uppercase tracking-wider">
                  Faculty Supplementary Notes
                </div>
                <p className="mt-2 text-sm text-[#3d3115] whitespace-pre-line leading-relaxed">
                  {customNote}
                </p>
              </article>
            )}

            <div className="bg-white rounded-2xl border border-[#dce4de] p-5 flex flex-wrap items-center justify-between gap-3 no-print">
              <div className="text-xs text-[#526056]">
                Finished studying Lecture {lecture.id} notes? Mark Step 2 complete.
              </div>
              <button
                type="button"
                onClick={() => onCompleteStep(lecture.id, 2)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  progress?.completedSteps.includes(2)
                    ? 'bg-[#e8f5ec] text-[#144a31] border border-[#b9dfc5]'
                    : 'bg-[#144a31] hover:bg-[#0f3825] text-white'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                {progress?.completedSteps.includes(2) ? 'Notes Step Completed' : 'Mark Notes Read'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Subtab 2: Comparison Tables */}
      {subTab === 'tables' && (
        <div className="space-y-5">
          {notes.tables.map((t) => (
            <section
              key={t.id}
              className="bg-white rounded-2xl border border-[#dce4de] overflow-hidden"
            >
              <div className="p-5 pb-3 border-b border-[#e5ece7]">
                <h2 className="text-base font-bold text-[#17314a]">{t.title}</h2>
                {t.source && (
                  <div className="text-[11px] text-[#5c6b61] mt-0.5">Source: {t.source}</div>
                )}
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-[13px]">
                  <thead>
                    <tr className="bg-[#144a31] text-white">
                      {t.columns.map((col) => (
                        <th key={col} className="px-4 py-3 font-semibold border-r border-[#216143] last:border-r-0">
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {t.rows.map((row, ri) => (
                      <tr key={ri} className={ri % 2 === 1 ? 'bg-[#f6faf7]' : 'bg-white'}>
                        {row.map((cell, ci) => (
                          <td
                            key={ci}
                            className={`px-4 py-3 border-b border-[#e5ece7] align-top leading-relaxed ${
                              ci === 0 ? 'font-semibold text-[#17201a]' : 'text-[#2c3b31]'
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="p-4 bg-[#f9fbf9] text-xs text-[#4b5b50] leading-relaxed">
                {t.explanation}
              </div>
            </section>
          ))}

          <div className="bg-white rounded-2xl border border-[#dce4de] p-5 flex flex-wrap items-center justify-between gap-3 no-print">
            <div className="text-xs text-[#526056]">
              Reviewed all {notes.tables.length} comparison tables for Lecture {lecture.id}?
            </div>
            <button
              type="button"
              onClick={() => onCompleteStep(lecture.id, 4)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
                progress?.completedSteps.includes(4)
                  ? 'bg-[#e8f5ec] text-[#144a31] border border-[#b9dfc5]'
                  : 'bg-[#144a31] hover:bg-[#0f3825] text-white'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              {progress?.completedSteps.includes(4) ? 'Tables Step Completed' : 'Mark Tables Reviewed'}
            </button>
          </div>
        </div>
      )}

      {/* Subtab 3: Terminology */}
      {subTab === 'terminology' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {notes.terminology.map((item) => (
              <div
                key={item.term}
                className="bg-white rounded-2xl border border-[#dce4de] p-5 hover:border-[#b3c9ba] transition-colors"
              >
                <div className="text-sm font-bold text-[#144a31]">{item.term}</div>
                <p className="mt-1.5 text-[13px] text-[#2e3e34] leading-relaxed">
                  {item.definition}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-[#dce4de] p-5 flex flex-wrap items-center justify-between gap-3 no-print">
            <div className="text-xs text-[#526056]">
              Finished reviewing important terminology for Lecture {lecture.id}?
            </div>
            <button
              type="button"
              onClick={() => onCompleteStep(lecture.id, 5)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
                progress?.completedSteps.includes(5)
                  ? 'bg-[#e8f5ec] text-[#144a31] border border-[#b9dfc5]'
                  : 'bg-[#144a31] hover:bg-[#0f3825] text-white'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              {progress?.completedSteps.includes(5) ? 'Terminology Completed' : 'Mark Terminology Reviewed'}
            </button>
          </div>
        </div>
      )}

      {/* Subtab 4: Exam Points & References */}
      {subTab === 'summary' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#dce4de] p-6 space-y-5">
            <div>
              <h2 className="text-base font-bold text-[#17314a]">Module Summary</h2>
              <p className="mt-2 text-sm text-[#26332b] leading-relaxed">{notes.summary}</p>
            </div>
            <div className="pt-4 border-t border-[#e5ece7]">
              <h3 className="text-sm font-bold text-[#144a31] mb-2.5">High-Priority Examination Points</h3>
              <ul className="space-y-2 text-[13px] text-[#26332b]">
                {notes.examPoints.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs font-bold text-[#2d7a45] mt-0.5 shrink-0">
                      0{i + 1}
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl border border-[#dce4de] p-6">
            <h2 className="text-base font-bold text-[#17314a] mb-3">Academic References</h2>
            <ul className="space-y-3">
              {notes.references.map((r, i) => (
                <li key={i} className="pb-3 border-b border-[#edf2ee] last:border-b-0 last:pb-0">
                  <div className="text-xs font-semibold text-[#17201a]">{r.title}</div>
                  <div className="text-[11px] text-[#526056] mt-0.5">
                    {r.org} · {r.year}
                  </div>
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-[#2b7fb8] hover:underline break-all"
                  >
                    Visit source <ExternalLink className="w-3 h-3 shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};
