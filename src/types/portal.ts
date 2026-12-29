import type { StoryboardId } from './storyboard';

export type PortalTab =
  | 'home'
  | 'dashboard'
  | 'lectures'
  | 'notes'
  | 'diagrams'
  | 'questions'
  | 'mcqs'
  | 'library'
  | 'progress';

export interface LectureMeta {
  id: number; // 1..6
  code: string; // 'L01'..'L06'
  storyboardId: StoryboardId;
  officialTitle: string;
  videoTitle: string;
  shortDesc: string;
  durationLabel: string;
  videoUrl: string; // empty or placeholder means use built-in animated video unless forced
  thumbnailUrl?: string;
  published: boolean;
  objectives: string[];
  accentColor: string;
  caseStudies: string[];
}

export interface NoteSection {
  number: string; // e.g. "1.0", "1.1"
  heading: string;
  paragraphs: string[];
  citation?: string;
  bullets?: string[];
  callout?: { title: string; body: string };
}

export interface ComparisonTable {
  id: string;
  title: string;
  columns: string[];
  rows: string[][];
  explanation: string;
  source?: string;
}

export interface TermDefinition {
  term: string;
  definition: string;
}

export interface LectureNoteContent {
  lectureId: number;
  sections: NoteSection[];
  tables: ComparisonTable[];
  terminology: TermDefinition[];
  examPoints: string[];
  summary: string;
  references: { org: string; title: string; year: string; url: string }[];
}

export interface DiagramSpec {
  id: string;
  lectureId: number;
  title: string;
  caption: string;
  explanation: string;
  steps: string[];
  legend: { color: string; label: string }[];
}

export interface ExamQuestion {
  id: string;
  lectureId: number;
  marks: 2 | 5 | 16;
  question: string;
  answer: string;
  bloom?: string;
  difficulty?: 'Easy' | 'Medium' | 'Difficult' | 'Tough';
  co?: string;
  source: 'uploaded' | 'additional';
  originalNumber?: string;
}

export interface McqItem {
  id: string;
  lectureId: number;
  number: number;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  topicTag: string;
  difficulty: 'Easy' | 'Medium' | 'Difficult';
  category: 'Definition' | 'Concept' | 'Diagram' | 'Application' | 'Case Study';
}

export interface ReferenceItem {
  id: string;
  lectureId?: number;
  org: string;
  title: string;
  year: string;
  url: string;
  accessDate: string;
  category: string;
}

export interface LectureProgress {
  completedSteps: number[]; // 1..8
  videoCompleted: boolean;
  notesViewed: boolean;
  diagramsExplored: boolean;
  tablesReviewed: boolean;
  terminologyReviewed: boolean;
  mcqBestScore: number | null; // percentage 0..100
  mcqAttempts: number;
  examReviewed: boolean;
  revisionCompleted: boolean;
}

export interface PortalProgressState {
  lectures: Record<number, LectureProgress>;
  lastActiveLectureId: number;
}
