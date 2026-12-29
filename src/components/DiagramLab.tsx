import React, { useEffect, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  ZoomIn,
  ZoomOut,
  Eye,
  EyeOff,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react';
import type { DiagramSpec } from '../types/portal';
import { INITIAL_LECTURES } from '../config/lectures';

export const DIAGRAM_CATALOG: DiagramSpec[] = [
  // Module 1
  {
    id: 'm1-soil',
    lectureId: 1,
    title: 'Soil Profile Horizons (O/A, B, C, R)',
    caption: 'Vertical cross-section showing rooting depth, moisture storage, and bedrock.',
    explanation:
      'Soil anchors roots and stores water and nutrients across four main horizons. Topsoil (A) holds organic humus and active roots; subsoil (B) stores leached minerals and clay; parent material (C) comprises weathered rock; bedrock (R) provides the unweathered geological base.',
    steps: [
      'Organic litter & dark humus enrich Topsoil (A-horizon).',
      'Subsoil (B-horizon) stores percolated moisture and anchors deep roots.',
      'Parent Material (C-horizon) weathers slowly into new mineral particles.',
      'Solid Bedrock (R-horizon) forms the impermeable base.',
    ],
    legend: [
      { color: '#5c3c22', label: 'Topsoil (O/A)' },
      { color: '#8f5f38', label: 'Subsoil (B)' },
      { color: '#a88662', label: 'Parent Material (C)' },
      { color: '#575552', label: 'Bedrock (R)' },
    ],
  },
  {
    id: 'm1-water-cycle',
    lectureId: 1,
    title: 'Agricultural Water Cycle & Photosynthesis',
    caption: 'Rainfall → Infiltration → Soil Moisture → Root Uptake → Transpiration + CO₂/Light.',
    explanation:
      'Water enters crops via soil infiltration and root osmosis, ascends xylem vessels driven by transpiration pull, and combines inside chloroplasts with CO₂ and sunlight (PAR) to form sugars and oxygen.',
    steps: [
      'Rainfall infiltrates into pore spaces of the topsoil.',
      'Roots absorb water and dissolved N, P, K nutrients.',
      'Water rises upward through xylem vessels inside the stem.',
      'Leaves take in CO₂, capture sunlight, release O₂, and transpire water vapour.',
    ],
    legend: [
      { color: '#2b7fb8', label: 'Water Flow' },
      { color: '#eab308', label: 'Sunlight (PAR)' },
      { color: '#2d7a45', label: 'Crop Biomass / CO₂' },
    ],
  },
  {
    id: 'm1-liebig',
    lectureId: 1,
    title: 'Liebig’s Law of Minimum (Limiting-Factor Barrel)',
    caption: 'Yield capacity stops at the shortest essential nutrient or input stave.',
    explanation:
      'Even when sunlight (6.0 t/ha), water (5.8 t/ha), nitrogen (5.5 t/ha), and potassium (5.6 t/ha) are abundant, a limiting phosphorus supply (3.2 t/ha) restricts total harvest to 3.2 t/ha.',
    steps: [
      'Identify the shortest stave: Phosphorus (P) = 3.2 t/ha.',
      'Adding extra Nitrogen alone spills over without increasing yield.',
      'Supplying Phosphorus lifts the yield ceiling up to the next shortest stave (Nitrogen, 5.5 t/ha).',
    ],
    legend: [
      { color: '#c94a38', label: 'Limiting Factor (P)' },
      { color: '#2d7a45', label: 'Adequate Factors' },
      { color: '#3894cc', label: 'Yield Water Level' },
    ],
  },
  // Module 2
  {
    id: 'm2-pcm',
    lectureId: 2,
    title: 'Landscape Structure: Patches, Corridors & Matrix',
    caption: 'Spatial ecology framework explaining how roads fragment wildlife habitats.',
    explanation:
      'A healthy landscape connects distinct habitat patches (forest, pond, wetland) using green corridors across the matrix. Urban highways slice corridors and isolate populations.',
    steps: [
      'Patches represent discrete ecosystems (forest grove, pond, farmland).',
      'Corridors (riverbank trees, wildlife crossings) link patches safely.',
      'Urban roads bisect corridors, causing habitat fragmentation.',
      'Green belts and overpasses restore ecological connectivity.',
    ],
    legend: [
      { color: '#2d7a45', label: 'Forest Patch / Corridor' },
      { color: '#348ac4', label: 'Wetland / River' },
      { color: '#6f777d', label: 'Built-Up Matrix / Road' },
    ],
  },
  {
    id: 'm2-gis',
    lectureId: 2,
    title: 'GIS & Remote Sensing Change-Detection Workflow',
    caption: 'Satellite imagery converted into actionable land-use zoning policy.',
    explanation:
      'Engineers track multi-year urban sprawl and wetland shrinkage by acquiring satellite bands, georeferencing images, classifying cover types, running change-detection overlays, and enforcing zoning.',
    steps: [
      'Acquire multi-date satellite imagery (e.g., Landsat / ISRO Resourcesat).',
      'Pre-process & georeference images onto matching map coordinates.',
      'Classify pixels into Forest, Crops, Water, and Built-Up classes.',
      'Overlay dates to quantify loss & inform sustainable zoning maps.',
    ],
    legend: [
      { color: '#17314a', label: 'Satellite / GIS Data' },
      { color: '#2d7a45', label: 'Policy Output' },
    ],
  },
  // Module 3
  {
    id: 'm3-eutro',
    lectureId: 3,
    title: 'Eutrophication & Dissolved Oxygen Depletion',
    caption: 'Nutrient Enrichment → Algal Bloom → Decomposition → Hypoxia → Fish Mortality.',
    explanation:
      'Runoff delivers excess nitrogen and phosphorus into ponds. Rapidly multiplying surface algae block sunlight; when the bloom dies, bacteria consume dissolved oxygen (DO < 2 mg/L), killing fish.',
    steps: [
      'Excess N & P wash off fields into surface ponds during heavy rain.',
      'Algae multiply rapidly into a thick green mat, blocking sunlight.',
      'Submerged plants die; dying algae sink to the pond bottom.',
      'Bacteria decompose dead biomass, driving DO below 2 mg/L and causing fish kills.',
    ],
    legend: [
      { color: '#eab308', label: 'Nutrients (N, P)' },
      { color: '#4d9e38', label: 'Algal Bloom' },
      { color: '#c94a38', label: 'Low DO / Fish Kill' },
    ],
  },
  {
    id: 'm3-runoff-leach',
    lectureId: 3,
    title: 'Surface Runoff versus Groundwater Leaching',
    caption: 'Contrasting visible overland erosion with hidden vertical nitrate percolation.',
    explanation:
      'Surface runoff moves fast and carries sediment, bound phosphorus, and pesticides directly into ponds. Leaching moves slowly downward carrying soluble nitrate (NO₃⁻) into drinking-water aquifers.',
    steps: [
      'Heavy rain falls onto a fertilized sloping field.',
      'Surface runoff carries brown silt & phosphorus horizontally to the pond.',
      'Soluble nitrate leaches vertically through soil pores into the aquifer.',
      'Grass buffer strips stop runoff; drip irrigation reduces leaching.',
    ],
    legend: [
      { color: '#8f5e36', label: 'Surface Runoff (Sediment/P)' },
      { color: '#d9b526', label: 'Leaching (Nitrate NO₃⁻)' },
      { color: '#2b7fb8', label: 'Aquifer / Well Water' },
    ],
  },
  // Module 4
  {
    id: 'm4-fragment',
    lectureId: 4,
    title: 'Land Fragmentation (1970–71 to 2015–16)',
    caption: 'India’s average operational holding shrunk from 2.28 ha to 1.08 ha.',
    explanation:
      'Subdivision across generations lowered average farm size below half of its 1970–71 baseline (Agriculture Census, GoI). Marginal (<1 ha) and small (1–2 ha) farms now exceed 86% of holdings.',
    steps: [
      '1970–71: Average holding was 2.28 ha.',
      '1990–91: Holding dropped to 1.55 ha as plots split.',
      '2015–16: Average reached 1.08 ha — raising unit cost pressure.',
      'FPOs and Custom Hiring Centres restore shared economies of scale.',
    ],
    legend: [
      { color: '#2d7a45', label: '1970–71 Baseline (2.28 ha)' },
      { color: '#c45d1f', label: '2015–16 Average (1.08 ha)' },
    ],
  },
  {
    id: 'm4-fpo',
    lectureId: 4,
    title: 'FPO Structure & Rural Value Chain',
    caption: 'Smallholders unite to share storage, machinery, digital prices, and markets.',
    explanation:
      'Individual 1-hectare growers face high input prices and weak bargaining power. By pooling inside an FPO, they operate custom hiring centres, cold rooms, grading lines, and direct e-NAM sales.',
    steps: [
      'Small & marginal farmers aggregate into a Farmer Producer Organisation.',
      'Shared bulk buying cuts seed & fertilizer unit costs.',
      'Custom Hiring Centre rents tractors & implements hourly.',
      'Direct grading, cold storage & e-NAM sales raise net farm income.',
    ],
    legend: [
      { color: '#144a31', label: 'Farmer Group / FPO Hub' },
      { color: '#17314a', label: 'Digital Market / e-NAM' },
    ],
  },
  // Module 5
  {
    id: 'm5-chain',
    lectureId: 5,
    title: '8-Stage International Farm-to-Market Supply Chain',
    caption: 'Value addition, phytosanitary checks, ocean freight, and retail share.',
    explanation:
      'Basmati rice moves from Punjab farm → aggregation → milling & grading → packaging → port customs & phytosanitary clearance → ocean container freight → foreign import → supermarket retail.',
    steps: [
      'Export-grade harvest verified for grain quality & safe MRLs.',
      'Milling, grading, and sealed packaging add value.',
      'Customs approve phytosanitary certificate; cranes load container ship.',
      'Retail price multiplies along the chain while farm share remains modest.',
    ],
    legend: [
      { color: '#2d7a45', label: 'Farm & Standards' },
      { color: '#c45d1f', label: 'Logistics / Freight' },
      { color: '#17314a', label: 'Global Retail' },
    ],
  },
  // Module 6
  {
    id: 'm6-pyramid',
    lectureId: 6,
    title: 'Food Chain & 10% Ecological Energy Pyramid',
    caption: 'Unidirectional energy transfer (10,000 → 1,000 → 100 → 10 units).',
    explanation:
      'Rice captures solar energy and supports grasshoppers, frogs, snakes, and eagles. At each trophic transfer, ~90% dissipates as metabolic heat—explaining why the Energy Pyramid is ALWAYS upright.',
    steps: [
      'Producers (Rice) store 10,000 units of chemical energy.',
      'Primary consumers (Grasshopper) retain ~1,000 units (10%).',
      'Secondary consumers (Frog) retain ~100 units (10%).',
      'Tertiary consumers (Snake) retain ~10 units (10%); rest exits as heat.',
    ],
    legend: [
      { color: '#2d7a45', label: 'Producers (10,000)' },
      { color: '#70b338', label: 'Primary (1,000)' },
      { color: '#d99a1e', label: 'Secondary (100)' },
      { color: '#c94a35', label: 'Tertiary (10)' },
    ],
  },
  {
    id: 'm6-ncycle',
    lectureId: 6,
    title: 'Nutrient & Nitrogen Cycling in a Paddy Field',
    caption: 'Circular recycling via decomposers, Azolla, and soil microbes.',
    explanation:
      'Unlike energy, matter circulates in closed loops. Earthworms, fungi, and bacteria break down straw and dung into reusable mineral ions, while Azolla and legumes fix atmospheric N₂ into plant-available nitrogen.',
    steps: [
      'Crop residues, dead leaves & dung fall onto paddy soil.',
      'Earthworms, fungi & bacteria decompose matter into mineral ions.',
      'Azolla & legumes fix atmospheric N₂ directly into the root zone.',
      'Roots reabsorb recycled nutrients to power the next rice crop.',
    ],
    legend: [
      { color: '#2b7fb8', label: 'Atmospheric N₂ Fixation' },
      { color: '#eab308', label: 'Recycled Mineral Loop' },
      { color: '#8b5e3c', label: 'Soil Decomposers' },
    ],
  },
];

interface DiagramLabProps {
  initialLectureId?: number;
  onExploreDiagram?: (lectureId: number) => void;
  animationsEnabled: boolean;
}

export const DiagramLab: React.FC<DiagramLabProps> = ({
  initialLectureId,
  onExploreDiagram,
  animationsEnabled,
}) => {
  const [lectureFilter, setLectureFilter] = useState<number>(initialLectureId ?? 0);
  const filtered =
    lectureFilter === 0
      ? DIAGRAM_CATALOG
      : DIAGRAM_CATALOG.filter((d) => d.lectureId === lectureFilter);

  const [activeId, setActiveId] = useState<string>(filtered[0]?.id ?? DIAGRAM_CATALOG[0].id);
  const [playing, setPlaying] = useState<boolean>(animationsEnabled);
  const [staticMode, setStaticMode] = useState<boolean>(false);
  const [showLabels, setShowLabels] = useState<boolean>(true);
  const [zoom, setZoom] = useState<number>(1);
  const [stepIdx, setStepIdx] = useState<number>(0);

  const diagram =
    filtered.find((d) => d.id === activeId) ?? filtered[0] ?? DIAGRAM_CATALOG[0];

  useEffect(() => {
    if (initialLectureId) {
      setLectureFilter(initialLectureId);
      const first = DIAGRAM_CATALOG.find((d) => d.lectureId === initialLectureId);
      if (first) setActiveId(first.id);
    }
  }, [initialLectureId]);

  useEffect(() => {
    onExploreDiagram?.(diagram.lectureId);
  }, [diagram.id, diagram.lectureId, onExploreDiagram]);

  useEffect(() => {
    if (!playing || staticMode) return;
    const id = window.setInterval(() => {
      setStepIdx((prev) => (prev + 1) % diagram.steps.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, [playing, staticMode, diagram.steps.length]);

  const handleSelectDiagram = (spec: DiagramSpec) => {
    setActiveId(spec.id);
    setStepIdx(0);
    setZoom(1);
  };

  return (
    <div className="space-y-5 anim-fade-up">
      {/* Header & Module Filter */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
        <div>
          <div className="text-xs font-medium text-[#526056]">
            Interactive Scientific Visualization
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-[#17201a]">
            Diagram Laboratory
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              setLectureFilter(0);
              setActiveId(DIAGRAM_CATALOG[0].id);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
              lectureFilter === 0
                ? 'bg-[#144a31] text-white'
                : 'bg-white border border-[#dce4de] text-[#39473e] hover:bg-[#edf5f0]'
            }`}
          >
            All ({DIAGRAM_CATALOG.length})
          </button>
          {INITIAL_LECTURES.map((lec) => (
            <button
              key={lec.id}
              type="button"
              onClick={() => {
                setLectureFilter(lec.id);
                const first = DIAGRAM_CATALOG.find((d) => d.lectureId === lec.id);
                if (first) handleSelectDiagram(first);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                lectureFilter === lec.id
                  ? 'bg-[#144a31] text-white'
                  : 'bg-white border border-[#dce4de] text-[#39473e] hover:bg-[#edf5f0]'
              }`}
            >
              L0{lec.id}
            </button>
          ))}
        </div>
      </div>

      {/* Main Two-Column Lab Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Diagram Picker List */}
        <div className="lg:col-span-4 space-y-2 max-h-[640px] overflow-y-auto pr-1">
          {filtered.map((spec) => {
            const active = spec.id === diagram.id;
            return (
              <button
                key={spec.id}
                type="button"
                onClick={() => handleSelectDiagram(spec)}
                className={`w-full text-left p-3.5 rounded-xl border transition-colors ${
                  active
                    ? 'bg-[#edf6f0] border-[#2d7a45]'
                    : 'bg-white border-[#dfe5dd] hover:bg-[#f7f9f5]'
                }`}
              >
                <div className="text-[11px] font-mono text-[#526056]">
                  Lecture 0{spec.lectureId}
                </div>
                <div
                  className={`mt-0.5 text-sm font-semibold ${
                    active ? 'text-[#144a31]' : 'text-[#17201a]'
                  }`}
                >
                  {spec.title}
                </div>
                <div className="mt-1 text-xs text-[#526056] line-clamp-2">{spec.caption}</div>
              </button>
            );
          })}
        </div>

        {/* Active Interactive SVG Stage */}
        <div className="lg:col-span-8 bg-white border border-[#dfe5dd] rounded-2xl overflow-hidden flex flex-col">
          {/* Controls Toolbar */}
          <div className="px-4 py-3 border-b border-[#e8ece5] flex flex-wrap items-center justify-between gap-2 bg-[#fafbf9]">
            <div className="min-w-0">
              <h3 className="text-sm font-semibold text-[#17201a] truncate">
                {diagram.title}
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setStaticMode(false);
                  setPlaying((p) => !p);
                }}
                className="inline-flex items-center gap-1 px-2.5 h-8 rounded-lg bg-[#144a31] text-white text-xs font-medium hover:bg-[#0f3825] whitespace-nowrap"
              >
                {playing && !staticMode ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {playing && !staticMode ? 'Pause' : 'Play'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setStepIdx(0);
                  setStaticMode(false);
                  setPlaying(true);
                }}
                title="Replay diagram"
                className="w-8 h-8 rounded-lg border border-[#d6ddd6] bg-white flex items-center justify-center text-[#39473e] hover:bg-[#edf5f0]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setShowLabels((v) => !v)}
                className="inline-flex items-center gap-1 px-2.5 h-8 rounded-lg border border-[#d6ddd6] bg-white text-xs font-medium text-[#39473e] hover:bg-[#edf5f0] whitespace-nowrap"
              >
                {showLabels ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                {showLabels ? 'Hide Labels' : 'Show Labels'}
              </button>
              <button
                type="button"
                onClick={() => setStaticMode((v) => !v)}
                className={`px-2.5 h-8 rounded-lg border text-xs font-medium whitespace-nowrap ${
                  staticMode
                    ? 'bg-[#17314a] text-white border-[#17314a]'
                    : 'bg-white text-[#39473e] border-[#d6ddd6] hover:bg-[#edf5f0]'
                }`}
              >
                {staticMode ? 'Exam Static Mode' : 'Animated Mode'}
              </button>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.8, Number((z - 0.15).toFixed(2))))}
                aria-label="Zoom out"
                className="w-8 h-8 rounded-lg border border-[#d6ddd6] bg-white flex items-center justify-center text-[#39473e] hover:bg-[#edf5f0]"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(1.6, Number((z + 0.15).toFixed(2))))}
                aria-label="Zoom in"
                className="w-8 h-8 rounded-lg border border-[#d6ddd6] bg-white flex items-center justify-center text-[#39473e] hover:bg-[#edf5f0]"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* SVG Viewport */}
          <div className="p-4 bg-[#f4f7f2] overflow-auto flex items-center justify-center min-h-[340px]">
            <div
              className="transition-transform duration-150 origin-center w-full max-w-[740px]"
              style={{ transform: `scale(${zoom})` }}
            >
              <ScientificSvg
                id={diagram.id}
                showLabels={showLabels}
                stepIdx={stepIdx}
                animated={playing && !staticMode && animationsEnabled}
              />
            </div>
          </div>

          {/* Step-by-Step Explanation & Legend */}
          <div className="p-4 border-t border-[#e8ece5] space-y-3">
            <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-[#edf6f0] border border-[#cde0d3]">
              <button
                type="button"
                aria-label="Previous step"
                onClick={() =>
                  setStepIdx((p) => (p - 1 + diagram.steps.length) % diagram.steps.length)
                }
                className="w-7 h-7 rounded-md bg-white flex items-center justify-center text-[#144a31] hover:bg-[#e1eee5] shrink-0"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="text-xs text-[#17201a] text-center flex-1">
                <span className="font-semibold text-[#144a31] mr-1.5">
                  Step {stepIdx + 1}/{diagram.steps.length}:
                </span>
                {diagram.steps[stepIdx]}
              </div>
              <button
                type="button"
                aria-label="Next step"
                onClick={() => setStepIdx((p) => (p + 1) % diagram.steps.length)}
                className="w-7 h-7 rounded-md bg-white flex items-center justify-center text-[#144a31] hover:bg-[#e1eee5] shrink-0"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-[#4b564e] leading-relaxed">{diagram.explanation}</p>

            <div className="flex flex-wrap gap-3 pt-1">
              {diagram.legend.map((l) => (
                <div key={l.label} className="inline-flex items-center gap-1.5 text-[11px] text-[#39473e]">
                  <span
                    className="w-3 h-3 rounded-sm border border-black/10"
                    style={{ backgroundColor: l.color }}
                  />
                  {l.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// High-craft labelled scientific SVG renderer for all 12 core Unit I diagrams
const ScientificSvg: React.FC<{
  id: string;
  showLabels: boolean;
  stepIdx: number;
  animated: boolean;
}> = ({ id, showLabels, stepIdx, animated }) => {
  const dashClass = animated ? 'anim-water-flow' : '';

  if (id === 'm1-soil') {
    return (
      <svg viewBox="0 0 720 380" className="w-full h-auto rounded-xl bg-white border border-[#dce4de]">
        <rect x="0" y="0" width="720" height="72" fill="#d7eefc" />
        <rect x="0" y="72" width="720" height="82" fill="#5c3c22" opacity={stepIdx === 0 ? 1 : 0.9} />
        <rect x="0" y="154" width="720" height="90" fill="#8f5f38" opacity={stepIdx === 1 ? 1 : 0.88} />
        <rect x="0" y="244" width="720" height="70" fill="#a88662" opacity={stepIdx === 2 ? 1 : 0.88} />
        <rect x="0" y="314" width="720" height="66" fill="#575552" opacity={stepIdx === 3 ? 1 : 0.92} />
        <rect x="0" y="66" width="720" height="12" fill="#469643" />
        {/* Plant + roots */}
        <path d="M260 72 L260 22" stroke="#2d7a45" strokeWidth="6" strokeLinecap="round" />
        <ellipse cx="242" cy="40" rx="18" ry="7" fill="#48a34f" transform="rotate(-25 242 40)" />
        <ellipse cx="278" cy="36" rx="18" ry="7" fill="#48a34f" transform="rotate(25 278 36)" />
        <path d="M260 72 Q256 140 264 218 M260 110 Q218 140 198 180 M260 120 Q306 150 322 192" stroke="#ebdcb8" strokeWidth="4" fill="none" strokeLinecap="round" />
        {showLabels && (
          <g fontFamily="Plus Jakarta Sans, sans-serif" fontSize="14" fontWeight="600" fill="#ffffff">
            <text x="410" y="114">Topsoil (A-Horizon) — Humus &amp; Active Roots</text>
            <text x="410" y="204">Subsoil (B-Horizon) — Minerals &amp; Water Store</text>
            <text x="410" y="284" fill="#1b1b1b">Parent Material (C-Horizon) — Weathered Rock</text>
            <text x="410" y="352">Bedrock (R-Horizon) — Solid Base</text>
          </g>
        )}
      </svg>
    );
  }

  if (id === 'm1-water-cycle') {
    return (
      <svg viewBox="0 0 720 380" className="w-full h-auto rounded-xl bg-white border border-[#dce4de]">
        <rect width="720" height="235" fill="#d9f0fc" />
        <rect y="235" width="720" height="145" fill="#8b5e3c" />
        <rect y="228" width="720" height="14" fill="#4c9942" />
        {/* Sun */}
        <circle cx="590" cy="70" r="34" fill="#f5c542" />
        {/* Cloud + Rain */}
        <ellipse cx="180" cy="68" rx="68" ry="28" fill="#8fb3cc" />
        <path d="M140 105 L128 220 M180 105 L168 220 M220 105 L208 220" stroke="#2b7fb8" strokeWidth="4" strokeDasharray="10 8" className={dashClass} />
        {/* Plant */}
        <path d="M390 232 L390 120" stroke="#2d7a45" strokeWidth="9" strokeLinecap="round" />
        <ellipse cx="350" cy="158" rx="44" ry="16" fill="#429c4a" transform="rotate(-22 350 158)" />
        <ellipse cx="430" cy="150" rx="44" ry="16" fill="#429c4a" transform="rotate(22 430 150)" />
        {/* Root uptake */}
        <path d="M230 280 Q320 290 386 245" stroke="#3ba5e8" strokeWidth="6" strokeDasharray="12 8" fill="none" className={dashClass} />
        <path d="M390 235 L390 135" stroke="#62c1ff" strokeWidth="4" strokeDasharray="8 6" className={dashClass} />
        {/* Sunlight rays */}
        <path d="M556 96 L445 144" stroke="#eab308" strokeWidth="5" strokeDasharray="10 6" className={dashClass} />
        {showLabels && (
          <g fontFamily="Plus Jakarta Sans, sans-serif" fontSize="14" fontWeight="600" fill="#17201a">
            <text x="112" y="34">1. Rainfall</text>
            <text x="112" y="270" fill="#ffffff">2. Infiltration</text>
            <text x="275" y="325" fill="#ffffff">3. Root Uptake (H₂O + N,P,K)</text>
            <text x="485" y="138">4. Sunlight (PAR)</text>
            <text x="285" y="102">CO₂ In · O₂ &amp; Vapour Out</text>
          </g>
        )}
      </svg>
    );
  }

  if (id === 'm1-liebig') {
    const staves = [
      { label: 'Sunlight', val: '6.0', h: 210, c: '#2d7a45' },
      { label: 'Water', val: '5.8', h: 200, c: '#2b7fb8' },
      { label: 'Nitrogen', val: '5.5', h: 185, c: '#3d8f52' },
      { label: 'P (Limit!)', val: '3.2', h: 108, c: '#c94a38' },
      { label: 'Potassium', val: '5.6', h: 192, c: '#489458' },
    ];
    return (
      <svg viewBox="0 0 720 380" className="w-full h-auto rounded-xl bg-white border border-[#dce4de]">
        <rect width="720" height="380" fill="#fafcf8" />
        {/* Water fill capped by shortest stave (P = 108px height from y=300) */}
        <rect x="145" y="192" width="430" height="108" rx="8" fill="#3894cc" opacity="0.28" />
        <line x1="130" y1="192" x2="590" y2="192" stroke="#2b7fb8" strokeWidth="3" strokeDasharray="8 6" className={dashClass} />
        {staves.map((st, idx) => {
          const sx = 160 + idx * 82;
          return (
            <g key={st.label}>
              <rect x={sx} y={300 - st.h} width="66" height={st.h} rx="6" fill={st.c} />
              {showLabels && (
                <>
                  <text x={sx + 33} y={290 - st.h} textAnchor="middle" fontSize="13" fontWeight="700" fill={st.c}>
                    {st.val} t/ha
                  </text>
                  <text x={sx + 33} y="328" textAnchor="middle" fontSize="13" fontWeight="600" fill="#17201a">
                    {st.label}
                  </text>
                </>
              )}
            </g>
          );
        })}
        {showLabels && (
          <text x="360" y="38" textAnchor="middle" fontSize="15" fontWeight="700" fill="#144a31">
            Maximum Attainable Yield = 3.2 t/ha (Capped by Shortest Stave: P)
          </text>
        )}
      </svg>
    );
  }

  if (id === 'm2-pcm') {
    return (
      <svg viewBox="0 0 720 380" className="w-full h-auto rounded-xl bg-white border border-[#dce4de]">
        <rect width="720" height="380" fill="#b9c4a6" />
        {/* Forest patches */}
        <ellipse cx="165" cy="125" rx="115" ry="72" fill="#2d7a45" />
        <ellipse cx="555" cy="125" rx="110" ry="72" fill="#2d7a45" />
        {/* Connecting corridor */}
        <rect x="260" y="102" width="200" height="44" rx="10" fill="#469653" />
        {/* Pond patch */}
        <ellipse cx="185" cy="290" rx="105" ry="52" fill="#348ac4" />
        {/* Urban matrix bisection */}
        <rect x="330" y="0" width="60" height="380" fill="#596268" />
        <line x1="360" y1="0" x2="360" y2="380" stroke="#f2d36b" strokeWidth="4" strokeDasharray="16 14" />
        {/* Wildlife overpass */}
        <rect x="322" y="96" width="76" height="56" rx="8" fill="#4c9c56" stroke="#1e5426" strokeWidth="3" />
        {showLabels && (
          <g fontFamily="Plus Jakarta Sans, sans-serif" fontSize="14" fontWeight="700" fill="#ffffff" textAnchor="middle">
            <text x="165" y="130">Forest Patch A</text>
            <text x="555" y="130">Forest Patch B</text>
            <text x="360" y="128">Corridor</text>
            <text x="185" y="295">Pond Patch</text>
            <text x="545" y="295" fill="#17201a">Agricultural Matrix</text>
            <text x="360" y="362" fontSize="12">Highway (Barrier)</text>
          </g>
        )}
      </svg>
    );
  }

  if (id === 'm2-gis') {
    const boxes = ['1. Satellite Data', '2. Georeference', '3. Classify Cover', '4. Change Map', '5. Policy Zoning'];
    return (
      <svg viewBox="0 0 720 380" className="w-full h-auto rounded-xl bg-white border border-[#dce4de]">
        <rect width="720" height="380" fill="#f3f7fa" />
        {boxes.map((b, i) => {
          const x = 28 + i * 136;
          const active = i === stepIdx;
          return (
            <g key={b}>
              <rect x={x} y="140" width="116" height="92" rx="12" fill={active ? '#144a31' : '#ffffff'} stroke={active ? '#144a31' : '#17314a'} strokeWidth="2.5" />
              {showLabels && (
                <text x={x + 58} y="191" textAnchor="middle" fontSize="12" fontWeight="700" fill={active ? '#ffffff' : '#17314a'}>
                  {b}
                </text>
              )}
              {i < boxes.length - 1 && (
                <line x1={x + 116} y1="186" x2={x + 136} y2="186" stroke="#2d7a45" strokeWidth="4" />
              )}
            </g>
          );
        })}
        {showLabels && (
          <text x="360" y="75" textAnchor="middle" fontSize="16" fontWeight="700" fill="#17314a">
            Remote Sensing &amp; GIS Land-Use Monitoring Workflow
          </text>
        )}
      </svg>
    );
  }

  if (id === 'm3-eutro') {
    const stages = [
      { t: '1. N & P Runoff', c: '#eab308' },
      { t: '2. Algal Bloom', c: '#4d9e38' },
      { t: '3. Plants Die', c: '#7a8a44' },
      { t: '4. Bacterial Decay', c: '#c97a26' },
      { t: '5. DO < 2 mg/L', c: '#c94a38' },
    ];
    return (
      <svg viewBox="0 0 720 380" className="w-full h-auto rounded-xl bg-white border border-[#dce4de]">
        <rect width="720" height="380" fill="#eef6fb" />
        {stages.map((st, i) => {
          const x = 22 + i * 138;
          const active = i === stepIdx;
          return (
            <g key={st.t}>
              <rect x={x} y={active ? 116 : 128} width="122" height="104" rx="14" fill={st.c} opacity={active ? 1 : 0.85} />
              {showLabels && (
                <text x={x + 61} y="178" textAnchor="middle" fontSize="13" fontWeight="700" fill="#ffffff">
                  {st.t}
                </text>
              )}
              {i < stages.length - 1 && (
                <path d={`M${x + 122} 174 L${x + 138} 174`} stroke="#17314a" strokeWidth="4" />
              )}
            </g>
          );
        })}
        {showLabels && (
          <text x="360" y="310" textAnchor="middle" fontSize="14" fontWeight="600" fill="#17314a">
            Eutrophication Cascade — Stopping Stage 1 Prevents Fish Mortality
          </text>
        )}
      </svg>
    );
  }

  if (id === 'm3-runoff-leach') {
    return (
      <svg viewBox="0 0 720 380" className="w-full h-auto rounded-xl bg-white border border-[#dce4de]">
        <rect width="720" height="150" fill="#d7edf9" />
        <polygon points="0,130 390,190 720,190 720,380 0,380" fill="#8b5e3c" />
        <rect x="0" y="295" width="720" height="58" fill="#2b7fb8" />
        <path d="M390,190 Q460,275 560,275 Q660,275 700,190 Z" fill="#3a8bc2" />
        {/* Runoff arrow */}
        <path d="M90,132 L405,186" stroke="#c98436" strokeWidth="8" strokeDasharray="12 8" className={dashClass} />
        {/* Leaching vertical arrows */}
        <path d="M190,175 L190,295 M270,185 L270,295" stroke="#f2c229" strokeWidth="6" strokeDasharray="10 8" className={dashClass} />
        {showLabels && (
          <g fontFamily="Plus Jakarta Sans, sans-serif" fontSize="14" fontWeight="700" fill="#ffffff">
            <text x="150" y="122" fill="#17201a">Surface Runoff (Sediment, P, Pesticides)</text>
            <text x="72" y="252">Leaching ↓ (NO₃⁻)</text>
            <text x="275" y="330">Groundwater Aquifer</text>
            <text x="515" y="232">Pond</text>
          </g>
        )}
      </svg>
    );
  }

  if (id === 'm4-fragment') {
    const years = [
      { y: '1970–71', v: 2.28, c: '#2d7a45' },
      { y: '1980–81', v: 1.84, c: '#3d8f52' },
      { y: '1990–91', v: 1.55, c: '#8aa345' },
      { y: '2000–01', v: 1.33, c: '#d99a1e' },
      { y: '2010–11', v: 1.15, c: '#cf6f29' },
      { y: '2015–16', v: 1.08, c: '#c44b2f' },
    ];
    return (
      <svg viewBox="0 0 720 380" className="w-full h-auto rounded-xl bg-white border border-[#dce4de]">
        <rect width="720" height="380" fill="#fafcf8" />
        {years.map((item, idx) => {
          const h = (item.v / 2.5) * 230;
          const x = 68 + idx * 102;
          return (
            <g key={item.y}>
              <rect x={x} y={305 - h} width="64" height={h} rx="8" fill={item.c} />
              {showLabels && (
                <>
                  <text x={x + 32} y={295 - h} textAnchor="middle" fontSize="14" fontWeight="700" fill="#17201a">
                    {item.v} ha
                  </text>
                  <text x={x + 32} y="334" textAnchor="middle" fontSize="12" fontWeight="600" fill="#4b564e">
                    {item.y}
                  </text>
                </>
              )}
            </g>
          );
        })}
        {showLabels && (
          <text x="360" y="38" textAnchor="middle" fontSize="15" fontWeight="700" fill="#144a31">
            India Average Operational Holding Size (Agriculture Census, GoI)
          </text>
        )}
      </svg>
    );
  }

  if (id === 'm4-fpo') {
    const nodes = [
      { x: 140, y: 120, l: 'Small Farmers' },
      { x: 140, y: 260, l: 'Marginal Farmers' },
      { x: 360, y: 190, l: 'FPO Hub' },
      { x: 580, y: 110, l: 'Cold Storage / CHC' },
      { x: 580, y: 270, l: 'e-NAM / Retail' },
    ];
    return (
      <svg viewBox="0 0 720 380" className="w-full h-auto rounded-xl bg-white border border-[#dce4de]">
        <rect width="720" height="380" fill="#f5f8f3" />
        <line x1="210" y1="120" x2="290" y2="190" stroke="#2d7a45" strokeWidth="5" />
        <line x1="210" y1="260" x2="290" y2="190" stroke="#2d7a45" strokeWidth="5" />
        <line x1="430" y1="190" x2="500" y2="110" stroke="#17314a" strokeWidth="5" />
        <line x1="430" y1="190" x2="500" y2="270" stroke="#17314a" strokeWidth="5" />
        {nodes.map((n, i) => (
          <g key={n.l}>
            <rect x={n.x - 80} y={n.y - 34} width="160" height="68" rx="14" fill={i === 2 ? '#144a31' : i > 2 ? '#17314a' : '#4a9650'} />
            {showLabels && (
              <text x={n.x} y={n.y + 5} textAnchor="middle" fontSize="14" fontWeight="700" fill="#ffffff">
                {n.l}
              </text>
            )}
          </g>
        ))}
      </svg>
    );
  }

  if (id === 'm5-chain') {
    const chain = ['Farm', 'Collect', 'Mill', 'Pack', 'Port', 'Ship', 'Retail', 'Plate'];
    return (
      <svg viewBox="0 0 720 380" className="w-full h-auto rounded-xl bg-white border border-[#dce4de]">
        <rect width="720" height="380" fill="#f3f7fa" />
        {chain.map((st, i) => {
          const row = i < 4 ? 0 : 1;
          const col = i < 4 ? i : 7 - i;
          const x = 68 + col * 160;
          const y = row === 0 ? 118 : 250;
          const bg = i < 2 ? '#2d7a45' : i < 6 ? '#c45d1f' : '#17314a';
          return (
            <g key={st}>
              <rect x={x - 58} y={y - 34} width="116" height="68" rx="12" fill={bg} opacity={stepIdx === Math.floor(i / 2) ? 1 : 0.85} />
              {showLabels && (
                <text x={x} y={y + 5} textAnchor="middle" fontSize="14" fontWeight="700" fill="#ffffff">
                  {i + 1}. {st}
                </text>
              )}
            </g>
          );
        })}
        <path d="M126 118 L548 118 L548 250 L126 250" stroke="#7c8a91" strokeWidth="4" strokeDasharray="10 8" fill="none" className={dashClass} />
      </svg>
    );
  }

  if (id === 'm6-pyramid') {
    const tiers = [
      { l: 'Snake — 10 units', w: 120, c: '#c94a35' },
      { l: 'Frog — 100 units', w: 230, c: '#d99a1e' },
      { l: 'Grasshopper — 1,000 units', w: 360, c: '#70b338' },
      { l: 'Rice (Producer) — 10,000 units', w: 510, c: '#2d7a45' },
    ];
    return (
      <svg viewBox="0 0 720 380" className="w-full h-auto rounded-xl bg-white border border-[#dce4de]">
        <rect width="720" height="380" fill="#f7faf5" />
        {tiers.map((tr, i) => {
          const y = 70 + i * 68;
          return (
            <g key={tr.l}>
              <rect x={360 - tr.w / 2} y={y} width={tr.w} height="54" rx="10" fill={tr.c} />
              {showLabels && (
                <text x="360" y={y + 32} textAnchor="middle" fontSize="14" fontWeight="700" fill="#ffffff">
                  {tr.l}
                </text>
              )}
            </g>
          );
        })}
        {showLabels && (
          <text x="360" y="356" textAnchor="middle" fontSize="13" fontWeight="600" fill="#526056">
            Only ~10% transfers upward · ~90% lost as metabolic heat at every trophic step
          </text>
        )}
      </svg>
    );
  }

  // m6-ncycle
  return (
    <svg viewBox="0 0 720 380" className="w-full h-auto rounded-xl bg-white border border-[#dce4de]">
      <rect width="720" height="380" fill="#f4f8f5" />
      <circle cx="360" cy="192" r="118" fill="none" stroke="#eab308" strokeWidth="10" strokeDasharray="18 12" className={dashClass} />
      <rect x="275" y="42" width="170" height="52" rx="12" fill="#2b7fb8" />
      <rect x="445" y="166" width="170" height="52" rx="12" fill="#2d7a45" />
      <rect x="265" y="286" width="190" height="52" rx="12" fill="#8b5e3c" />
      <rect x="95" y="166" width="175" height="52" rx="12" fill="#4f6d7a" />
      {showLabels && (
        <g fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13" fontWeight="700" fill="#ffffff" textAnchor="middle">
          <text x="360" y="73">Air N₂ / Azolla Fixation</text>
          <text x="530" y="197">Rice Plant Uptake</text>
          <text x="360" y="317">Soil Decomposers</text>
          <text x="182" y="197">Dead Leaves &amp; Dung</text>
        </g>
      )}
    </svg>
  );
};
