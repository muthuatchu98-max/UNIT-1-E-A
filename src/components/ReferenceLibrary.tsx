import React, { useMemo, useState } from 'react';
import { Search, ExternalLink, ArrowRight } from 'lucide-react';
import { ALL_NOTES } from '../data/notes';
import { VERIFIED_REFERENCES } from '../data/references';
import { OFFICIAL_COURSE_DETAILS } from '../data/officialDocuments';
import { OfficialDocumentsCard } from './OfficialDocumentsCard';
import { DIAGRAM_CATALOG } from './DiagramLab';
import { ADDITIONAL_EXAM_QUESTIONS } from '../data/questionBank';
import { OFFICIAL_UPLOADED_QUESTIONS } from '../data/officialQuestions';
import { ALL_MCQS } from '../data/mcqs';
import type { LectureMeta, PortalTab, ReferenceItem } from '../types/portal';

interface ReferenceLibraryProps {
  lectures: LectureMeta[];
  extraReferences: ReferenceItem[];
  onJump: (tab: PortalTab, lectureId: number, sub?: string) => void;
}

interface SearchHit {
  type: 'Lecture' | 'Note' | 'Table' | 'Term' | 'Diagram' | 'Case Study' | 'Exam Q' | 'MCQ' | 'Reference';
  lectureId: number;
  title: string;
  snippet: string;
  tab: PortalTab;
  sub?: string;
}

export const ReferenceLibrary: React.FC<ReferenceLibraryProps> = ({
  lectures,
  extraReferences,
  onJump,
}) => {
  const [query, setQuery] = useState('');
  const [refFilter, setRefFilter] = useState<string>('All');
  const allRefs = useMemo(
    () => [...VERIFIED_REFERENCES, ...extraReferences],
    [extraReferences]
  );

  const index = useMemo<SearchHit[]>(() => {
    const hits: SearchHit[] = [];
    lectures.forEach((l) => {
      hits.push({
        type: 'Lecture',
        lectureId: l.id,
        title: `${l.code}: ${l.officialTitle}`,
        snippet: `${l.videoTitle} — ${l.shortDesc}`,
        tab: 'lectures',
      });
      l.caseStudies.forEach((cs) =>
        hits.push({
          type: 'Case Study',
          lectureId: l.id,
          title: cs,
          snippet: `Featured Indian/global case study in Lecture ${l.id}`,
          tab: 'notes',
          sub: 'notes',
        })
      );
      const n = ALL_NOTES[l.id];
      if (n) {
        n.sections.forEach((s) =>
          hits.push({
            type: 'Note',
            lectureId: l.id,
            title: `${s.number} ${s.heading}`,
            snippet: s.paragraphs[0] ?? '',
            tab: 'notes',
            sub: 'notes',
          })
        );
        n.tables.forEach((t) =>
          hits.push({
            type: 'Table',
            lectureId: l.id,
            title: t.title,
            snippet: t.explanation,
            tab: 'notes',
            sub: 'tables',
          })
        );
        n.terminology.forEach((term) =>
          hits.push({
            type: 'Term',
            lectureId: l.id,
            title: term.term,
            snippet: term.definition,
            tab: 'notes',
            sub: 'terminology',
          })
        );
      }
    });
    DIAGRAM_CATALOG.forEach((d) =>
      hits.push({
        type: 'Diagram',
        lectureId: d.lectureId,
        title: d.title,
        snippet: d.caption,
        tab: 'diagrams',
      })
    );
    [...OFFICIAL_UPLOADED_QUESTIONS, ...ADDITIONAL_EXAM_QUESTIONS].forEach((q) =>
      hits.push({
        type: 'Exam Q',
        lectureId: q.lectureId,
        title: q.question,
        snippet: `${q.marks} Marks — ${q.answer}`,
        tab: 'questions',
      })
    );
    ALL_MCQS.forEach((m) =>
      hits.push({
        type: 'MCQ',
        lectureId: m.lectureId,
        title: m.question,
        snippet: m.topicTag,
        tab: 'mcqs',
      })
    );
    return hits;
  }, [lectures]);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    return index
      .filter((h) => `${h.title} ${h.snippet} ${h.type}`.toLowerCase().includes(q))
      .slice(0, 30);
  }, [index, query]);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(allRefs.map((r) => r.category)))],
    [allRefs]
  );

  const visibleRefs = allRefs.filter(
    (r) => refFilter === 'All' || r.category === refFilter
  );

  return (
    <div className="space-y-6 anim-fade-up">
      {/* Official Downloadable PDFs */}
      <OfficialDocumentsCard showCourseMeta={true} />

      {/* Official Prescribed Textbooks, References & Units I-V */}
      <section className="bg-white rounded-2xl border border-[#dce4de] p-5 sm:p-6 space-y-5">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-[#2d7a45]">
            Official Syllabus Overview · 24CEO07
          </div>
          <h2 className="mt-0.5 text-lg font-bold text-[#17314a]">
            Prescribed Units, Textbooks &amp; Reference Books
          </h2>
          <p className="mt-1 text-xs text-[#526056]">
            {OFFICIAL_COURSE_DETAILS.institution} — {OFFICIAL_COURSE_DETAILS.accreditation}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
          {OFFICIAL_COURSE_DETAILS.units.map((u) => (
            <div key={u.number} className="rounded-xl border border-[#e3ece6] bg-[#f8fbf8] p-3.5">
              <div className="font-mono font-bold text-[#144a31]">{u.number} — {u.title}</div>
              <p className="mt-1.5 text-[#314037] leading-relaxed">{u.topics}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-[#e5ece7] text-xs">
          <div>
            <h3 className="font-bold text-[#144a31] mb-2">Prescribed Textbooks</h3>
            <ol className="list-decimal list-inside space-y-1.5 text-[#2c3b31] leading-relaxed">
              {OFFICIAL_COURSE_DETAILS.textbooks.map((tb) => (
                <li key={tb}>{tb}</li>
              ))}
            </ol>
          </div>
          <div>
            <h3 className="font-bold text-[#144a31] mb-2">Prescribed References</h3>
            <ol className="list-decimal list-inside space-y-1.5 text-[#2c3b31] leading-relaxed">
              {OFFICIAL_COURSE_DETAILS.references.map((rb) => (
                <li key={rb}>{rb}</li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Global Search Box */}
      <section className="bg-white rounded-2xl border border-[#dce4de] p-5 sm:p-6 space-y-4">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-[#2d7a45]">
            Searchable Academic Portal
          </div>
          <h1 className="mt-0.5 text-xl sm:text-2xl font-bold text-[#17201a]">
            Reference Library &amp; Global Search
          </h1>
          <p className="mt-1 text-xs text-[#526056]">
            Search across all 6 lectures, study notes, tables, scientific terminology, diagrams, case studies, exam questions, and MCQs.
          </p>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-[#6d7c72] absolute left-3.5 top-3" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try: eutrophication, MoSPI, basmati, Liebig, CPCB, Azolla, 2.28 ha..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#c9d6cd] text-sm focus:outline-none focus:ring-2 focus:ring-[#2d7a45]"
          />
        </div>

        {query.trim().length >= 2 && (
          <div className="pt-2 space-y-2">
            <div className="text-xs font-semibold text-[#526056]">
              {searchResults.length === 0
                ? 'No matches found.'
                : `Showing top ${searchResults.length} matches`}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 max-h-[380px] overflow-y-auto pr-1">
              {searchResults.map((hit, i) => (
                <button
                  key={`${hit.type}-${i}`}
                  type="button"
                  onClick={() => onJump(hit.tab, hit.lectureId, hit.sub)}
                  className="text-left p-3.5 rounded-xl border border-[#dce4de] hover:border-[#2d7a45] hover:bg-[#f5faf6] transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2 text-[10px] font-mono text-[#2d7a45] font-semibold uppercase">
                    <span>{hit.type} · L0{hit.lectureId}</span>
                    <ArrowRight className="w-3 h-3" />
                  </div>
                  <div className="text-xs font-bold text-[#17201a] mt-1 line-clamp-1">
                    {hit.title}
                  </div>
                  <div className="text-[11px] text-[#526056] mt-0.5 line-clamp-2">
                    {hit.snippet}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Verified External Sources */}
      <section className="bg-white rounded-2xl border border-[#dce4de] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-[#17314a]">Verified Academic &amp; Institutional Sources</h2>
            <p className="text-xs text-[#526056] mt-0.5">
              Official portals cited across Unit I study notes, diagrams, and case studies.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setRefFilter(cat)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                  refFilter === cat
                    ? 'bg-[#144a31] text-white'
                    : 'bg-[#f1f5f2] text-[#35463b] hover:bg-[#e1ebe4]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visibleRefs.map((ref) => (
            <article
              key={ref.id}
              className="rounded-xl border border-[#dce4de] p-4 flex flex-col justify-between hover:border-[#b3c9ba] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#526056]">
                  <span>{ref.category}</span>
                  <span>{ref.lectureId ? `L0${ref.lectureId}` : 'General'}</span>
                </div>
                <h3 className="mt-1.5 text-sm font-bold text-[#17201a]">{ref.title}</h3>
                <div className="text-xs text-[#314037] mt-0.5">{ref.org} ({ref.year})</div>
              </div>
              <div className="mt-3 pt-2.5 border-t border-[#edf2ee] flex items-center justify-between gap-2 text-[11px]">
                <span className="text-[#5c6b61]">Accessed: {ref.accessDate}</span>
                <a
                  href={ref.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#2b7fb8] hover:underline"
                >
                  Open Source <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
