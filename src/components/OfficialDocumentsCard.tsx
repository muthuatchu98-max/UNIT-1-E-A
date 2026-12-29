import React, { useState } from 'react';
import { Download, Eye, EyeOff, FileText, X } from 'lucide-react';
import {
  OFFICIAL_COURSE_DETAILS,
  OFFICIAL_PDF_DOCUMENTS,
  type OfficialPdfDocument,
} from '../data/officialDocuments';

interface OfficialDocumentsCardProps {
  compact?: boolean;
  showCourseMeta?: boolean;
}

export const OfficialDocumentsCard: React.FC<OfficialDocumentsCardProps> = ({
  compact = false,
  showCourseMeta = false,
}) => {
  const [previewDoc, setPreviewDoc] = useState<OfficialPdfDocument | null>(null);

  return (
    <section className="bg-white rounded-2xl border border-[#dce4de] p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-[#2d7a45]">
            Official Course Documents · Direct PDF Downloads
          </div>
          <h2 className="mt-0.5 text-lg font-bold text-[#17201a]">
            {compact ? 'Download Official Syllabus & Question Bank' : 'Official Syllabus & Unit I Question Bank'}
          </h2>
          {!compact && (
            <p className="mt-1 text-xs text-[#526056]">
              Download the original PDFs directly or preview them inline without leaving the portal.
            </p>
          )}
        </div>
      </div>

      {showCourseMeta && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs bg-[#f6f9f6] border border-[#e3ece6] rounded-xl p-4">
          <div>
            <div className="text-[10.5px] font-semibold uppercase tracking-wide text-[#526056]">Department</div>
            <div className="font-semibold text-[#17201a] mt-0.5">{OFFICIAL_COURSE_DETAILS.department}</div>
          </div>
          <div>
            <div className="text-[10.5px] font-semibold uppercase tracking-wide text-[#526056]">Academic Year / Section</div>
            <div className="font-semibold text-[#17201a] mt-0.5">
              {OFFICIAL_COURSE_DETAILS.academicYear} · {OFFICIAL_COURSE_DETAILS.yearSemSec}
            </div>
          </div>
          <div>
            <div className="text-[10.5px] font-semibold uppercase tracking-wide text-[#526056]">Course Teachers</div>
            <div className="font-semibold text-[#17201a] mt-0.5">{OFFICIAL_COURSE_DETAILS.teachers}</div>
          </div>
          <div>
            <div className="text-[10.5px] font-semibold uppercase tracking-wide text-[#526056]">Course Outcome (CO1)</div>
            <div className="text-[#2c3b31] mt-0.5 leading-snug">{OFFICIAL_COURSE_DETAILS.co1}</div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {OFFICIAL_PDF_DOCUMENTS.map((doc) => {
          const isPreviewing = previewDoc?.id === doc.id;
          return (
            <article
              key={doc.id}
              className="rounded-xl border border-[#d5e0d8] bg-[#fafcfa] p-4 flex flex-col justify-between gap-3 hover:border-[#9ebca7] transition-colors"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#144a31] text-white flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-mono text-[#2d7a45] font-semibold">
                    PDF · {doc.pages} {doc.pages === 1 ? 'page' : 'pages'}
                  </div>
                  <h3 className="text-sm font-bold text-[#17201a] leading-snug mt-0.5">
                    {doc.title}
                  </h3>
                  {!compact && (
                    <p className="text-xs text-[#526056] mt-1 leading-relaxed">
                      {doc.summary}
                    </p>
                  )}
                  <div className="text-[11px] text-[#5c6b61] mt-1">{doc.meta}</div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#e5ede7]">
                <a
                  href={doc.url}
                  download={doc.downloadName}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#144a31] hover:bg-[#0f3825] text-white text-xs font-semibold transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download PDF
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewDoc(isPreviewing ? null : doc)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#c9d6cd] hover:bg-[#edf4ef] text-[#144a31] text-xs font-semibold transition-colors cursor-pointer"
                >
                  {isPreviewing ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  {isPreviewing ? 'Hide Preview' : 'Preview PDF'}
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Inline PDF Viewer */}
      {previewDoc && (
        <div className="rounded-xl border border-[#b9cfc0] overflow-hidden bg-[#f4f7f5]">
          <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-[#144a31] text-white">
            <div className="text-xs font-semibold truncate">
              Preview: {previewDoc.title} ({previewDoc.pages} pages)
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <a
                href={previewDoc.url}
                download={previewDoc.downloadName}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/15 hover:bg-white/25 text-[11px] font-semibold"
              >
                <Download className="w-3 h-3" />
                Download
              </a>
              <button
                type="button"
                onClick={() => setPreviewDoc(null)}
                aria-label="Close PDF preview"
                className="w-7 h-7 rounded-md hover:bg-white/20 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
          <iframe
            src={previewDoc.url}
            title={previewDoc.title}
            className="w-full h-[540px] bg-white border-0"
          />
        </div>
      )}
    </section>
  );
};
