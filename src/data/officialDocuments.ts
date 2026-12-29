export interface OfficialPdfDocument {
  id: 'syllabus' | 'qb';
  title: string;
  originalFileName: string;
  url: string;
  downloadName: string;
  pages: number;
  summary: string;
  meta: string;
}

export const OFFICIAL_PDF_DOCUMENTS: OfficialPdfDocument[] = [
  {
    id: 'syllabus',
    title: 'Official Course Syllabus — 24CEO07',
    originalFileName: 'E & A SYLL PORTRAIT WITH HEADER.pdf',
    url: '/assets/aistudio/E___A_SYLL_PORTRAIT_WITH_HEADER_16adb344.pdf',
    downloadName: '24CEO07-Environment-and-Agriculture-Syllabus.pdf',
    pages: 2,
    summary:
      'Complete official syllabus for Units I–V along with prescribed textbooks and reference books (Agni College of Technology, Autonomous Institution, OMR Chennai).',
    meta: 'Course Code: 24CEO07 · Units I–V · 2 Textbooks & 5 References',
  },
  {
    id: 'qb',
    title: 'Unit I — Question Bank with Answers (IAT 1)',
    originalFileName: 'UNIT 1 QB WITH ANSWERS.pdf',
    url: '/assets/aistudio/UNIT_1_QB_WITH_ANSWERS_5857e68f.pdf',
    downloadName: '24CEO07-Unit-1-Question-Bank-with-Answers.pdf',
    pages: 21,
    summary:
      'Official Department of Information Technology (Common to Chemical Engineering) Unit I Question Bank containing 20 Part-A (2 Marks) and 10 Part-B (16 Marks) questions with full answers, diagrams, and tables.',
    meta: 'Academic Year 2026–2027 (Even) · III / VI / A & B · CO1',
  },
];

export const OFFICIAL_COURSE_DETAILS = {
  institution: 'Agni College of Technology (An Autonomous Institution)',
  accreditation: 'Accredited by NBA, NAAC with A+ Grade · Estd. 2001 · Approved by AICTE · Affiliated to Anna University, Chennai',
  address: 'OMR, Chennai · www.act.edu.in',
  department: 'Department of Information Technology (Common to Chemical Engineering)',
  academicYear: '2026–2027 (Even Semester)',
  yearSemSec: 'III / VI / A & B',
  teachers: 'AN. Muthuckannal / Shalini N',
  courseCode: '24CEO07',
  courseName: 'Environment and Agriculture',
  co1: 'Understand the environmental basis of agriculture, land-use changes, water quality issues, globalization and agro-ecosystems. (BT Level: Understanding)',
  units: [
    {
      number: 'UNIT I',
      title: 'ENVIRONMENTAL CONCERNS',
      topics:
        'Environmental basis for agriculture and food – Land use and landscape changes – Water quality issues – Changing social structure and economic focus – Globalization and its impacts – Agro-ecosystems.',
    },
    {
      number: 'UNIT II',
      title: 'ENVIRONMENTAL IMPACTS',
      topics:
        'Irrigation development and watersheds – mechanized agriculture and soil cover impacts – Erosion and problems of deposition in irrigation systems – Agricultural drainage and downstream impacts – Agriculture versus urban impacts.',
    },
    {
      number: 'UNIT III',
      title: 'CLIMATE CHANGE',
      topics:
        'Global warming and changing environment – Ecosystem changes – Changing blue-green-grey water cycles – Water scarcity and water shortages – Desertification.',
    },
    {
      number: 'UNIT IV',
      title: 'ECOLOGICAL DIVERSITY AND AGRICULTURE',
      topics:
        'Ecological diversity, wildlife and agriculture – GM crops and their impacts on the environment – Insects and agriculture – Pollination crisis – Ecological farming principles – Forest fragmentation and agriculture – Agricultural biotechnology concerns.',
    },
    {
      number: 'UNIT V',
      title: 'EMERGING ISSUES',
      topics:
        'Global environmental governance – alternative culture systems – Mega farms and vertical farms – Virtual water trade and its impacts on local environment – Agricultural environment policies and its impacts – Sustainable agriculture.',
    },
  ],
  textbooks: [
    'Muhammad Farooq, Nirmali Gogoi & Michele Pisante (Eds.), Sustainable Agriculture and the Environment, 1st Edition, 2023.',
    'Rukhsana & Asraful Alam (Eds.), Agriculture, Environment and Sustainable Development: Experiences and Case Studies, 1st Edition, 2022 (Softcover 2023).',
  ],
  references: [
    'T.C. Byerly, Environment and Agriculture, United States Dept. of Agriculture, Economic Research Service, 2006.',
    'Robert D. Havener, Steven A. Breth, Environment and agriculture: rethinking development issues for the 21st century: proceedings of a symposium, Winrock International Institute for Agricultural Development, 1994.',
    'Environment and agriculture: environmental problems affecting agriculture in Asia and Pacific region; World Food Day Symposium, Bangkok, Thailand, 1989.',
    'M. Lakshmi Narasaiah, Environment and Agriculture, Discovery Pub. House, 2006.',
    'Arvind Kumar, Environment and Agriculture, ABH Publications, New Delhi, 2005.',
  ],
};
