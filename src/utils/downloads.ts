import { COLLEGE_INFO } from '../config/lectures';
import { triggerDownload } from '../engine/videoExporter';
import type { ExamQuestion, LectureMeta, LectureNoteContent, McqItem } from '../types/portal';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function wrapAcademicDoc(title: string, subtitle: string, bodyHtml: string): string {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>${escapeHtml(title)} — ${COLLEGE_INFO.courseCode}</title>
<style>
  body { font-family: "Segoe UI", Arial, sans-serif; color: #17201a; margin: 0; padding: 32px; background: #fff; line-height: 1.55; }
  .sheet { max-width: 900px; margin: 0 auto; }
  header { border-bottom: 3px solid #144a31; padding-bottom: 14px; margin-bottom: 24px; }
  .inst { font-size: 13px; letter-spacing: 0.08em; font-weight: 700; color: #144a31; text-transform: uppercase; }
  .meta { font-size: 12px; color: #526056; margin-top: 3px; }
  h1 { font-size: 24px; color: #17314a; margin: 10px 0 4px; }
  .sub { font-size: 14px; color: #2d7a45; font-weight: 600; margin: 0; }
  h2 { font-size: 17px; color: #144a31; margin: 26px 0 10px; border-bottom: 1px solid #dce4de; padding-bottom: 4px; }
  h3 { font-size: 14px; color: #17314a; margin: 16px 0 6px; }
  p, li { font-size: 13px; }
  table { width: 100%; border-collapse: collapse; margin: 12px 0 20px; font-size: 12.5px; }
  th { background: #144a31; color: #fff; text-align: left; padding: 8px 10px; border: 1px solid #144a31; }
  td { padding: 7px 10px; border: 1px solid #d5dfd7; vertical-align: top; }
  tr:nth-child(even) td { background: #f6f9f6; }
  .callout { background: #edf6f0; border: 1px solid #cfe2d4; border-radius: 8px; padding: 10px 14px; margin: 12px 0; }
  .qa { border-bottom: 1px solid #e4ece6; padding: 10px 0; page-break-inside: avoid; }
  .badge { font-weight: 700; color: #144a31; font-size: 12px; }
  .note { font-size: 11px; color: #5e6d63; margin-top: 28px; border-top: 1px solid #dce4de; padding-top: 10px; }
  .print-btn { display: inline-block; margin-bottom: 18px; padding: 8px 16px; background: #144a31; color: #fff; border: 0; border-radius: 6px; cursor: pointer; font-weight: 600; }
  @media print { .print-btn { display: none; } body { padding: 12px; } }
</style>
</head>
<body>
  <div class="sheet">
    <button class="print-btn" onclick="window.print()">Print / Save as PDF</button>
    <header>
      <div class="inst">${escapeHtml(COLLEGE_INFO.name)}</div>
      <div class="meta">${escapeHtml(COLLEGE_INFO.courseCode)} · ${escapeHtml(COLLEGE_INFO.courseName)} · ${escapeHtml(COLLEGE_INFO.unitNumber)} – ${escapeHtml(COLLEGE_INFO.unitTitle)}</div>
      <h1>${escapeHtml(title)}</h1>
      <p class="sub">${escapeHtml(subtitle)}</p>
    </header>
    ${bodyHtml}
    <div class="note">
      Prepared for undergraduate engineering study under ${escapeHtml(COLLEGE_INFO.name)} (${escapeHtml(COLLEGE_INFO.courseCode)}). Generated locally in your browser from the course portal. Use your browser's Print → Save as PDF option to store a PDF copy.
    </div>
  </div>
</body>
</html>`;
}

function downloadHtmlFile(filename: string, html: string): void {
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  triggerDownload(blob, filename);
}

export function downloadLectureNotesHtml(
  lecture: LectureMeta,
  notes: LectureNoteContent,
  customNote?: string
): void {
  const sectionsHtml = notes.sections
    .map((s) => {
      const paras = s.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('');
      const bullets = s.bullets?.length
        ? `<ul>${s.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>`
        : '';
      const callout = s.callout
        ? `<div class="callout"><strong>${escapeHtml(s.callout.title)}</strong><p style="margin:4px 0 0">${escapeHtml(s.callout.body)}</p></div>`
        : '';
      const cite = s.citation ? `<p style="font-size:11.5px;color:#526056"><em>Source: ${escapeHtml(s.citation)}</em></p>` : '';
      return `<h2>${escapeHtml(s.number)} ${escapeHtml(s.heading)}</h2>${paras}${bullets}${callout}${cite}`;
    })
    .join('');

  const tablesHtml = notes.tables
    .map((t) => {
      const head = t.columns.map((c) => `<th>${escapeHtml(c)}</th>`).join('');
      const rows = t.rows
        .map((r) => `<tr>${r.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`)
        .join('');
      return `<h3>${escapeHtml(t.title)}</h3><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table><p style="font-size:12px;color:#526056">${escapeHtml(t.explanation)}</p>`;
    })
    .join('');

  const termsHtml = `<h2>Important Terminology</h2><table><thead><tr><th>Term</th><th>Definition</th></tr></thead><tbody>${notes.terminology
    .map((t) => `<tr><td><strong>${escapeHtml(t.term)}</strong></td><td>${escapeHtml(t.definition)}</td></tr>`)
    .join('')}</tbody></table>`;

  const examHtml = `<h2>Examination Focus Points</h2><ul>${notes.examPoints
    .map((pt) => `<li>${escapeHtml(pt)}</li>`)
    .join('')}</ul><div class="callout"><strong>Module Summary</strong><p style="margin:4px 0 0">${escapeHtml(notes.summary)}</p></div>`;

  const customHtml = customNote?.trim()
    ? `<h2>Faculty Supplementary Notes</h2><div class="callout"><p>${escapeHtml(customNote).replace(/\n/g, '<br/>')}</p></div>`
    : '';

  const refsHtml = `<h2>References</h2><ol>${notes.references
    .map((r) => `<li><strong>${escapeHtml(r.org)}</strong> (${escapeHtml(r.year)}). ${escapeHtml(r.title)}. <a href="${escapeHtml(r.url)}">${escapeHtml(r.url)}</a></li>`)
    .join('')}</ol>`;

  const html = wrapAcademicDoc(
    `Lecture ${lecture.id}: ${lecture.officialTitle}`,
    `Video Title: ${lecture.videoTitle} · Study Guide & Complete Revision Sheet`,
    `${sectionsHtml}<h2>Comparison & Classification Tables</h2>${tablesHtml}${termsHtml}${examHtml}${customHtml}${refsHtml}`
  );
  downloadHtmlFile(`24CEO07-L${lecture.id}-Study-Notes.html`, html);
}

export function downloadTablesHtml(lecture: LectureMeta, notes: LectureNoteContent): void {
  const body = notes.tables
    .map((t) => {
      const head = t.columns.map((c) => `<th>${escapeHtml(c)}</th>`).join('');
      const rows = t.rows
        .map((r) => `<tr>${r.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`)
        .join('');
      return `<h2>${escapeHtml(t.title)}</h2><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table><p>${escapeHtml(t.explanation)}</p>${
        t.source ? `<p style="font-size:11.5px;color:#526056"><em>Source: ${escapeHtml(t.source)}</em></p>` : ''
      }`;
    })
    .join('');

  downloadHtmlFile(
    `24CEO07-L${lecture.id}-Comparison-Tables.html`,
    wrapAcademicDoc(
      `Comparison Tables — Lecture ${lecture.id}`,
      lecture.officialTitle,
      body
    )
  );
}

export function downloadQuestionBankHtml(questions: ExamQuestion[], label: string): void {
  const body = questions
    .map(
      (q, i) => `<div class="qa">
        <div class="badge">Q${q.originalNumber ? escapeHtml(q.originalNumber) : i + 1} · Lecture ${q.lectureId} · ${q.marks} Marks · ${q.source === 'uploaded' ? 'Official Uploaded QB' : 'Additional Practice'}</div>
        <p style="margin:6px 0"><strong>${escapeHtml(q.question)}</strong></p>
        <p style="margin:4px 0;color:#2e3d33"><strong>Answer:</strong> ${escapeHtml(q.answer)}</p>
      </div>`
    )
    .join('');

  downloadHtmlFile(
    `24CEO07-Question-Bank.html`,
    wrapAcademicDoc(label, `${questions.length} Questions with Model Answers`, body)
  );
}

export function downloadMcqSheetHtml(mcqs: McqItem[], label: string): void {
  const qHtml = mcqs
    .map((m, i) => {
      const opts = m.options
        .map((opt, idx) => `<li><strong>${['A', 'B', 'C', 'D'][idx]}.</strong> ${escapeHtml(opt)}</li>`)
        .join('');
      return `<div class="qa"><div class="badge">Q${i + 1} · L0${m.lectureId} · ${escapeHtml(m.topicTag)} · ${escapeHtml(m.difficulty)}</div><p style="margin:6px 0"><strong>${escapeHtml(m.question)}</strong></p><ul style="list-style:none;padding-left:10px;margin:4px 0">${opts}</ul></div>`;
    })
    .join('');

  const keyHtml = `<h2>Answer Key & Explanations</h2><table><thead><tr><th>#</th><th>Ans</th><th>Explanation</th></tr></thead><tbody>${mcqs
    .map(
      (m, i) => `<tr><td>${i + 1}</td><td><strong>${['A', 'B', 'C', 'D'][m.correctIndex]}</strong></td><td>${escapeHtml(m.explanation)}</td></tr>`
    )
    .join('')}</tbody></table>`;

  downloadHtmlFile(
    `24CEO07-MCQ-Practice-Sheet.html`,
    wrapAcademicDoc(label, `${mcqs.length} Multiple-Choice Questions with Answer Key`, qHtml + keyHtml)
  );
}
