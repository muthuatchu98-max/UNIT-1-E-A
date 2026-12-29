import React, { useMemo, useState } from 'react';
import {
  Download,
  Eye,
  EyeOff,
  Upload,
  CheckCircle2,
  Search,
} from 'lucide-react';
import {
  ADDITIONAL_EXAM_QUESTIONS,
} from '../data/questionBank';
import { OFFICIAL_UPLOADED_QUESTIONS } from '../data/officialQuestions';
import { OfficialDocumentsCard } from './OfficialDocumentsCard';
import type { ExamQuestion, LectureMeta, LectureProgress } from '../types/portal';
import { downloadQuestionBankHtml } from '../utils/downloads';

interface QuestionBankViewProps {
  lectures: LectureMeta[];
  activeLectureId: number;
  uploadedQuestions: ExamQuestion[];
  progressMap: Record<number, LectureProgress>;
  onImportUploaded: (items: ExamQuestion[]) => void;
  onCompleteStep: (lectureId: number, step: number) => void;
}

export const QuestionBankView: React.FC<QuestionBankViewProps> = ({
  lectures,
  activeLectureId,
  uploadedQuestions,
  progressMap,
  onImportUploaded,
  onCompleteStep,
}) => {
  const [sourceFilter, setSourceFilter] = useState<'all' | 'uploaded' | 'additional'>('all');
  const [lectureFilter, setLectureFilter] = useState<number>(0);
  const [marksFilter, setMarksFilter] = useState<number>(0);
  const [searchText, setSearchText] = useState('');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [showAllAnswers, setShowAllAnswers] = useState(false);

  // Quick official QB paste importer
  const [showImporter, setShowImporter] = useState(false);
  const [pasteInput, setPasteInput] = useState('');
  const [importMsg, setImportMsg] = useState<string | null>(null);

  const allUploaded = useMemo(
    () => [...OFFICIAL_UPLOADED_QUESTIONS, ...uploadedQuestions],
    [uploadedQuestions]
  );

  const combined = useMemo(
    () => [...allUploaded, ...ADDITIONAL_EXAM_QUESTIONS],
    [allUploaded]
  );

  const filtered = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return combined.filter((item) => {
      if (sourceFilter !== 'all' && item.source !== sourceFilter) return false;
      if (lectureFilter !== 0 && item.lectureId !== lectureFilter) return false;
      if (marksFilter !== 0 && item.marks !== marksFilter) return false;
      if (q && !`${item.question} ${item.answer}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [combined, sourceFilter, lectureFilter, marksFilter, searchText]);

  const toggleAnswer = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleParseImport = () => {
    const text = pasteInput.trim();
    if (!text) {
      setImportMsg('Paste JSON or lines separated by "||" (Lecture|Marks|Question|Answer).');
      return;
    }
    try {
      if (text.startsWith('[')) {
        const parsed = JSON.parse(text) as Partial<ExamQuestion>[];
        const normalized: ExamQuestion[] = parsed
          .map((p, idx): ExamQuestion => {
            const marksVal: 2 | 5 | 16 = p.marks === 5 || p.marks === 16 ? p.marks : 2;
            return {
              id: `upl-${Date.now()}-${idx}`,
              lectureId: Math.min(6, Math.max(1, Number(p.lectureId) || 1)),
              marks: marksVal,
              question: String(p.question || '').trim(),
              answer: String(p.answer || '').trim(),
              bloom: p.bloom,
              difficulty: p.difficulty,
              co: p.co || 'CO1',
              source: 'uploaded',
              originalNumber: p.originalNumber || `${idx + 1}`,
            };
          })
          .filter((x) => x.question.length > 0);
        if (!normalized.length) throw new Error('No valid items');
        onImportUploaded([...uploadedQuestions, ...normalized]);
        setImportMsg(`Imported ${normalized.length} official questions verbatim.`);
        setPasteInput('');
        return;
      }

      const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
      const normalized: ExamQuestion[] = [];
      lines.forEach((line, idx) => {
        const parts = line.split('|').map((s) => s.trim());
        if (parts.length >= 4) {
          const lec = Math.min(6, Math.max(1, Number(parts[0]) || 1));
          const mk = Number(parts[1]);
          normalized.push({
            id: `upl-${Date.now()}-${idx}`,
            lectureId: lec,
            marks: mk === 5 || mk === 16 ? mk : 2,
            question: parts[2],
            answer: parts.slice(3).join(' | '),
            co: 'CO1',
            source: 'uploaded',
            originalNumber: `${uploadedQuestions.length + normalized.length + 1}`,
          });
        }
      });
      if (!normalized.length) {
        setImportMsg('Could not parse lines. Use format: 1 | 2 | Question text | Answer text');
        return;
      }
      onImportUploaded([...uploadedQuestions, ...normalized]);
      setImportMsg(`Imported ${normalized.length} official questions verbatim.`);
      setPasteInput('');
    } catch {
      setImportMsg('Invalid JSON syntax. Verify array brackets or switch to pipe-delimited format.');
    }
  };

  return (
    <div className="space-y-6 anim-fade-up">
      {/* Downloadable Official PDFs & Course Metadata */}
      <OfficialDocumentsCard showCourseMeta={true} />

      {/* Optional extra verbatim importer for additional faculty Q&A */}
      <section className="bg-white rounded-2xl border border-[#dce4de] px-5 py-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs text-[#415047]">
            Loaded <strong className="font-mono text-[#144a31]">{allUploaded.length}</strong> official uploaded questions ({OFFICIAL_UPLOADED_QUESTIONS.length} from IAT 1 PDF + {uploadedQuestions.length} faculty additions).
          </div>
          <button
            type="button"
            onClick={() => setShowImporter((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#c9d6cd] hover:bg-[#eff4f0] text-[#144a31] text-xs font-semibold cursor-pointer shrink-0"
          >
            <Upload className="w-3.5 h-3.5" />
            {showImporter ? 'Hide Extra Importer' : 'Import Extra Questions'}
          </button>
        </div>

        {showImporter && (
          <div className="pt-3 mt-3 border-t border-[#e5ece7] space-y-2">
            <div className="text-[11px] text-[#526056]">
              Paste JSON array <code>{`[{"lectureId":1,"marks":2,"question":"...","answer":"..."}]`}</code> or one line per question: <code>Lecture | Marks (2/5/16) | Question | Answer</code>
            </div>
            <textarea
              value={pasteInput}
              onChange={(e) => setPasteInput(e.target.value)}
              rows={4}
              placeholder="1 | 2 | Define food security. | All people at all times have physical, social, and economic access..."
              className="w-full rounded-lg border border-[#cfd9d2] bg-white p-3 text-xs font-mono text-[#17201a] focus:outline-none focus:ring-2 focus:ring-[#2d7a45]"
            />
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleParseImport}
                className="px-4 py-1.5 rounded-lg bg-[#144a31] hover:bg-[#0f3825] text-white text-xs font-semibold cursor-pointer"
              >
                Add Questions
              </button>
              {importMsg && <span className="text-xs font-semibold text-[#144a31]">{importMsg}</span>}
            </div>
          </div>
        )}
      </section>

      {/* Filters & actions */}
      <section className="bg-white rounded-2xl border border-[#dce4de] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-[#17201a]">Examination Question Bank</h2>
            <p className="text-xs text-[#526056]">
              Showing <strong className="font-mono">{filtered.length}</strong> of {combined.length} questions ({allUploaded.length} official · {ADDITIONAL_EXAM_QUESTIONS.length} additional practice).
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 no-print">
            <button
              type="button"
              onClick={() => setShowAllAnswers((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#c9d6cd] hover:bg-[#eff4f0] text-xs font-semibold text-[#17201a] cursor-pointer"
            >
              {showAllAnswers ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              {showAllAnswers ? 'Hide All Answers' : 'Reveal All Answers'}
            </button>
            <button
              type="button"
              onClick={() =>
                downloadQuestionBankHtml(
                  filtered,
                  `Unit I Examination Question Bank (${filtered.length} Questions)`
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#144a31] hover:bg-[#0f3825] text-white text-xs font-semibold cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Download Q&amp;A Sheet
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-[#738277] absolute left-3 top-2.5" />
            <input
              type="search"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search questions or answers..."
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-[#cfd9d2] text-xs focus:outline-none focus:ring-2 focus:ring-[#2d7a45]"
            />
          </div>

          <select
            value={lectureFilter}
            onChange={(e) => setLectureFilter(Number(e.target.value))}
            className="px-3 py-2 rounded-lg border border-[#cfd9d2] text-xs bg-white focus:outline-none focus:ring-2 focus:ring-[#2d7a45]"
          >
            <option value={0}>All Six Lectures</option>
            {lectures.map((l) => (
              <option key={l.id} value={l.id}>
                L0{l.id}: {l.officialTitle}
              </option>
            ))}
          </select>

          <select
            value={marksFilter}
            onChange={(e) => setMarksFilter(Number(e.target.value))}
            className="px-3 py-2 rounded-lg border border-[#cfd9d2] text-xs bg-white focus:outline-none focus:ring-2 focus:ring-[#2d7a45]"
          >
            <option value={0}>All Marks (2M / 5M / 16M)</option>
            <option value={2}>2 Marks (Short Answer)</option>
            <option value={5}>5 Marks (Medium Answer)</option>
            <option value={16}>16 Marks (Long Essay)</option>
          </select>

          <select
            value={sourceFilter}
            onChange={(e) => setSourceFilter(e.target.value as typeof sourceFilter)}
            className="px-3 py-2 rounded-lg border border-[#cfd9d2] text-xs bg-white focus:outline-none focus:ring-2 focus:ring-[#2d7a45]"
          >
            <option value="all">All Sources</option>
            <option value="uploaded">Official Uploaded QB Only</option>
            <option value="additional">Additional Practice Only</option>
          </select>
        </div>
      </section>

      {/* Questions List */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#dce4de] p-8 text-center text-sm text-[#526056]">
            No questions match the selected filter. Try switching Source to "All Sources" or importing your Word Q&amp;A.
          </div>
        ) : (
          filtered.map((q, idx) => {
            const open = showAllAnswers || Boolean(expandedIds[q.id]);
            return (
              <article
                key={q.id}
                className="bg-white rounded-2xl border border-[#dce4de] p-5 transition-colors hover:border-[#b7ccb9]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#526056]">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-[#144a31]">
                      Q{q.originalNumber ?? idx + 1}
                    </span>
                    <span>·</span>
                    <span>L0{q.lectureId}</span>
                    <span>·</span>
                    <span className="font-semibold text-[#17314a]">{q.marks} Marks</span>
                    {q.bloom && (
                      <>
                        <span>·</span>
                        <span>Bloom: {q.bloom}</span>
                      </>
                    )}
                    {q.difficulty && (
                      <>
                        <span>·</span>
                        <span>{q.difficulty}</span>
                      </>
                    )}
                  </div>
                  <span
                    className={`font-sans text-[11px] font-semibold ${
                      q.source === 'uploaded' ? 'text-[#8a5c13]' : 'text-[#2d7a45]'
                    }`}
                  >
                    {q.source === 'uploaded' ? 'Official Uploaded QB' : 'Additional Practice'}
                  </span>
                </div>

                <h3 className="mt-2 text-[14.5px] font-semibold text-[#17201a] leading-snug">
                  {q.question}
                </h3>

                <div className="mt-3">
                  <button
                    type="button"
                    onClick={() => toggleAnswer(q.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#144a31] hover:underline cursor-pointer"
                  >
                    {open ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    {open ? 'Hide Answer' : 'View Model Answer'}
                  </button>
                </div>

                {open && (
                  <div className="mt-3 pt-3 border-t border-[#e8efe9] text-[13.5px] text-[#28382e] leading-relaxed">
                    {q.answer}
                  </div>
                )}
              </article>
            );
          })
        )}
      </div>

      {/* Step 7 completion CTA */}
      <div className="bg-white rounded-2xl border border-[#dce4de] p-5 flex flex-wrap items-center justify-between gap-3 no-print">
        <div className="text-xs text-[#526056]">
          Finished reviewing Examination Q&amp;A for Lecture {activeLectureId}?
        </div>
        <button
          type="button"
          onClick={() => onCompleteStep(activeLectureId, 7)}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
            progressMap[activeLectureId]?.completedSteps.includes(7)
              ? 'bg-[#e8f5ec] text-[#144a31] border border-[#b9dfc5]'
              : 'bg-[#144a31] hover:bg-[#0f3825] text-white'
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          {progressMap[activeLectureId]?.completedSteps.includes(7)
            ? `L0${activeLectureId} Exam Q&A Completed`
            : `Mark L0${activeLectureId} Exam Q&A Reviewed`}
        </button>
      </div>
    </div>
  );
};
