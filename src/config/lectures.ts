import type { LectureMeta } from '../types/portal';

// Official Institutional Constants
export const COLLEGE_INFO = {
  name: 'AGNI COLLEGE OF TECHNOLOGY',
  courseCode: '24CEO07',
  courseName: 'ENVIRONMENT AND AGRICULTURE',
  unitNumber: 'UNIT I',
  unitTitle: 'ENVIRONMENTAL CONCERNS',
  department: 'Department of Engineering',
  targetStudents: 'Undergraduate Engineering Students',
  themeName: 'Growing Knowledge – Learning Through Nature',
  tagline: 'Every lesson is a seed. Every concept is growth. Every student blooms with knowledge.',
};

// Centralised Video URL Configuration (Administrators can also override these in the Admin Panel)
export const LECTURE_01_VIDEO_URL = 'INSERT_VIDEO_1_URL';
export const LECTURE_02_VIDEO_URL = 'INSERT_VIDEO_2_URL';
export const LECTURE_03_VIDEO_URL = 'INSERT_VIDEO_3_URL';
export const LECTURE_04_VIDEO_URL = 'INSERT_VIDEO_4_URL';
export const LECTURE_05_VIDEO_URL = 'INSERT_VIDEO_5_URL';
export const LECTURE_06_VIDEO_URL = 'INSERT_VIDEO_6_URL';

export const VIDEO_URL_MAP: Record<number, string> = {
  1: LECTURE_01_VIDEO_URL,
  2: LECTURE_02_VIDEO_URL,
  3: LECTURE_03_VIDEO_URL,
  4: LECTURE_04_VIDEO_URL,
  5: LECTURE_05_VIDEO_URL,
  6: LECTURE_06_VIDEO_URL,
};

export function isConfiguredExternalUrl(url: string | undefined): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed || trimmed.startsWith('INSERT_VIDEO_')) return false;
  return /^https?:\/\//i.test(trimmed) || trimmed.startsWith('/');
}

export function getYouTubeEmbedUrl(url: string): string | null {
  try {
    const u = new URL(url);
    if (u.hostname.includes('youtube.com')) {
      const v = u.searchParams.get('v');
      if (v) return `https://www.youtube-nocookie.com/embed/${v}`;
      if (u.pathname.startsWith('/embed/')) return url;
    }
    if (u.hostname.includes('youtu.be')) {
      const id = u.pathname.replace('/', '');
      if (id) return `https://www.youtube-nocookie.com/embed/${id}`;
    }
  } catch {
    return null;
  }
  return null;
}

export const GUIDED_STEPS = [
  { step: 1, label: 'View Lecture Video' },
  { step: 2, label: 'Read Detailed Study Notes' },
  { step: 3, label: 'Explore Scientific Diagrams' },
  { step: 4, label: 'Study Comparison Tables' },
  { step: 5, label: 'Review Important Terminology' },
  { step: 6, label: 'Attempt MCQ Assessment' },
  { step: 7, label: 'Read Examination Q&A' },
  { step: 8, label: 'Complete Topic Revision' },
];

export const INITIAL_LECTURES: LectureMeta[] = [
  {
    id: 1,
    code: 'L01',
    storyboardId: 'sb1',
    officialTitle: 'Environmental basis for agriculture and food.',
    videoTitle: 'HOW A CROP IS MADE',
    shortDesc:
      'Explore how sunlight, soil horizons, water cycling, atmospheric gases, and Liebig’s Law of Minimum work together to transform a seed into nourishing food.',
    durationLabel: '2:00',
    videoUrl: LECTURE_01_VIDEO_URL,
    published: true,
    accentColor: '#2d7a45',
    objectives: [
      'Explain the interdependence among environment, agriculture, and food security.',
      'Describe soil profile horizons, essential macronutrients (N, P, K), and fertility.',
      'Trace the agricultural water cycle and photosynthesis equation accurately.',
      'Apply Liebig’s Law of Minimum to identify limiting factors in crop yield.',
    ],
    caseStudies: ['Indo-Gangetic Alluvial Soil Fertility', 'Drip Irrigation in Tamil Nadu'],
  },
  {
    id: 2,
    code: 'L02',
    storyboardId: 'sb2',
    officialTitle: 'Land use and landscape changes.',
    videoTitle: 'FROM FARMLAND TO TOWN',
    shortDesc:
      'Understand land use versus land cover, India’s official nine-fold classification, landscape fragmentation, urban sprawl, and remote sensing monitoring.',
    durationLabel: '2:00',
    videoUrl: LECTURE_02_VIDEO_URL,
    published: true,
    accentColor: '#1d6b48',
    objectives: [
      'Distinguish clearly between land use and land cover with examples.',
      'Classify land under India’s official nine-fold MoSPI/MoA&FW framework.',
      'Analyze patch–corridor–matrix landscape structure and habitat fragmentation.',
      'Evaluate GIS and remote sensing workflows for sustainable land-use planning.',
    ],
    caseStudies: ['Pallikaranai Marsh (Chennai)', 'Bengaluru Lakes', 'East Kolkata Wetlands'],
  },
  {
    id: 3,
    code: 'L03',
    storyboardId: 'sb3',
    officialTitle: 'Water quality issues.',
    videoTitle: 'FROM FIELD TO RIVER',
    shortDesc:
      'Track physical, chemical, and biological water parameters, runoff versus leaching, nitrate contamination, eutrophication, dissolved oxygen loss, and CPCB standards.',
    durationLabel: '2:00',
    videoUrl: LECTURE_03_VIDEO_URL,
    published: true,
    accentColor: '#0e6ba8',
    objectives: [
      'Classify physical, chemical, and biological water-quality parameters with units.',
      'Distinguish surface runoff from subsurface leaching and groundwater pollution.',
      'Explain eutrophication step-by-step from nutrient enrichment to fish mortality.',
      'Apply CPCB Designated Best Use Classes (A–E) to drinking and irrigation contexts.',
    ],
    caseStudies: ['Punjab & Haryana Nitrate Groundwater', 'Dal Lake Eutrophication', 'Kuttanad Salinity'],
  },
  {
    id: 4,
    code: 'L04',
    storyboardId: 'sb4',
    officialTitle: 'Changing social structure and economic focus.',
    videoTitle: 'A VILLAGE CHANGES',
    shortDesc:
      'Examine how traditional family farming evolved through mechanisation, shrinking operational holdings, rural-to-urban migration, women’s roles, and Farmer Producer Organisations.',
    durationLabel: '2:00',
    videoUrl: LECTURE_04_VIDEO_URL,
    published: true,
    accentColor: '#b36b1e',
    objectives: [
      'Contrast traditional subsistence farming with modern market-oriented agriculture.',
      'Interpret Indian Agriculture Census land-holding decline (2.28 ha to 1.08 ha).',
      'Identify rural push and urban pull factors driving youth migration.',
      'Compare agricultural cooperatives and Farmer Producer Organisations (FPOs).',
    ],
    caseStudies: ['Agriculture Census Land Fragmentation', 'e-NAM & Dairy Cooperatives in India'],
  },
  {
    id: 5,
    code: 'L05',
    storyboardId: 'sb5',
    officialTitle: 'Globalization and its impacts.',
    videoTitle: 'THE JOURNEY OF A FARM PRODUCT',
    shortDesc:
      'Follow Indian agricultural products across international value chains, WTO frameworks, export standards, transport carbon footprint, virtual water, and equitable trade.',
    durationLabel: '2:00',
    videoUrl: LECTURE_05_VIDEO_URL,
    published: true,
    accentColor: '#c45d1f',
    objectives: [
      'Trace the end-to-end international farm-to-market supply chain and value addition.',
      'Analyze verified Indian agricultural export and import patterns (e.g., basmati rice).',
      'Assess WTO rules, phytosanitary standards, and small-farmer market challenges.',
      'Evaluate environmental costs including food miles, emissions, and virtual water trade.',
    ],
    caseStudies: ['Indian Basmati Rice Export Case Study (APEDA 2023–25)'],
  },
  {
    id: 6,
    code: 'L06',
    storyboardId: 'sb6',
    officialTitle: 'Agro-ecosystems.',
    videoTitle: 'LIFE IN A RICE FIELD',
    shortDesc:
      'Study biotic and abiotic paddy components, food chains and webs, the 10% energy law, nutrient cycling, biological pest control, and integrated farming systems.',
    durationLabel: '2:00',
    videoUrl: LECTURE_06_VIDEO_URL,
    published: true,
    accentColor: '#2d7a4b',
    objectives: [
      'Differentiate biotic and abiotic components inside a paddy agro-ecosystem.',
      'Construct trophic food chains, food webs, and ecological energy pyramids.',
      'Explain why energy flows unidirectionally while nutrients cycle continuously.',
      'Design diversified integrated farming practices that avoid pest resurgence.',
    ],
    caseStudies: ['Flooded Paddy Agro-Ecosystem', 'Rice-Fish & Azolla Integrated Farming'],
  },
];
