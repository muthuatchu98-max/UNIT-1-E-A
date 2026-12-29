import type { LectureNoteContent } from '../../types/portal';

export const MODULE_3_NOTES: LectureNoteContent = {
  lectureId: 3,
  sections: [
    {
      number: '3.0',
      heading: 'Introduction',
      paragraphs: [
        'Water quality is just as decisive as water quantity for agriculture, aquatic ecosystems, and public health. As intensive farming applies fertilizers, pesticides, and soil amendments across sloping watersheds, rainfall and irrigation carry excess substances either overland into rivers and ponds (surface runoff) or downward into underground aquifers (leaching).',
        'Engineering graduates must distinguish drinking-water safety standards from irrigation-water suitability criteria, measure key physical, chemical, and biological indicators accurately, and design field-level mitigation systems that keep agricultural landscapes productive without poisoning freshwater bodies.',
      ],
    },
    {
      number: '3.1',
      heading: 'Definitions and Important Terminology',
      paragraphs: [
        'Key terms used in environmental monitoring and Central Pollution Control Board (CPCB) assessments include:',
      ],
      bullets: [
        'Water Quality: The physical, chemical, and biological characteristics of water determining suitability for a designated use (drinking, fisheries, irrigation, bathing).',
        'Water Pollution: Any undesirable alteration in water characteristics caused by contaminants that harm ecosystems, crops, or human health.',
        'Surface Runoff: Overland flow of excess rainwater or irrigation carrying suspended soil, nutrients, and chemicals directly into streams, lakes, or ponds.',
        'Leaching: Downward percolation of dissolved soluble ions—especially nitrate (NO₃⁻)—through soil pores into groundwater tables.',
        'Eutrophication: Nutrient enrichment (chiefly N and P) of water bodies triggering explosive algal blooms, organic decay, and oxygen depletion.',
        'Dissolved Oxygen (DO): Concentration of free molecular oxygen (mg/L) dissolved in water, essential for fish and aquatic invertebrates.',
      ],
    },
    {
      number: '3.2',
      heading: 'Physical, Chemical and Biological Water-Quality Parameters',
      paragraphs: [
        'Comprehensive assessment groups indicators into three families. Physical parameters measure appearance and transport behavior (temperature, colour, odour, turbidity in NTU, and total suspended solids). Chemical parameters evaluate dissolved chemistry (pH, Dissolved Oxygen in mg/L, Biochemical Oxygen Demand BOD₅ at 20 °C, Electrical Conductivity EC in µS/cm or µmhos/cm indicating salinity, nitrates, phosphates, heavy metals, and pesticide residues). Biological parameters detect living organisms and pathogens (total coliforms, faecal coliforms/E. coli in MPN/100 mL, and algal/plankton indicators).',
      ],
      citation: 'Central Pollution Control Board (cpcb.nic.in); WHO (who.int)',
    },
    {
      number: '3.3',
      heading: 'Key Diagnostic Indicators: pH, Turbidity, DO, BOD & EC',
      paragraphs: [
        'pH (dimensionless, 0–14 scale) indicates acidity or alkalinity; CPCB mandates 6.5–8.5 for drinking water (Class A/B) and fisheries (Class D), while Class E irrigation allows 6.0–8.5. Turbidity (NTU) reflects suspended silt blocking sunlight penetration and clogging gills. Dissolved Oxygen (DO) must stay ≥ 6 mg/L for Class A pristine drinking sources and ≥ 4 mg/L for fish survival (Class D); falling below 2 mg/L causes hypoxia and fish kills.',
        'Biochemical Oxygen Demand (BOD₅ at 20 °C) measures the mg/L of oxygen consumed by aerobic microbes breaking down biodegradable organic matter over 5 days; Class A requires ≤ 2 mg/L and Classes B/C ≤ 3 mg/L. Electrical Conductivity (EC) estimates total dissolved salts; for irrigation (CPCB Class E), maximum allowable EC is 2,250 µmhos/cm (with Sodium Adsorption Ratio SAR ≤ 26 and Boron ≤ 2 mg/L). Never confuse drinking-water limits with irrigation criteria—high-nitrate water can harm infants yet supply fertilizer N to crops, whereas high-EC saline water ruins soil structure.',
      ],
    },
    {
      number: '3.4',
      heading: 'Agricultural Pollutants, Runoff vs Leaching',
      paragraphs: [
        'Major agricultural pollutants include nitrogen and phosphorus fertilizers, persistent chemical pesticides/herbicides, eroded clay/silt sediment, animal manure pathogens, and dissolved salts from brackish irrigation return flows. Runoff is fast, visible, overland transport following heavy storms—carrying phosphorus bound to soil particles, sediment, and pesticides straight into surface ponds. By contrast, leaching is slow, invisible vertical transport downward through sandy or permeable soils—carrying highly soluble nitrate (NO₃⁻) into deep village wells and aquifers that are extraordinarily difficult to remediate.',
      ],
    },
    {
      number: '3.5',
      heading: 'Step-by-Step Mechanism of Eutrophication',
      paragraphs: [
        'Eutrophication follows a predictable five-stage ecological cascade: (1) Excess N and P enter a lake or pond via runoff; (2) Algae and cyanobacteria multiply explosively, forming a thick green surface bloom; (3) The bloom blocks incoming sunlight, causing submerged aquatic plants to weaken and die; (4) When the short-lived algal bloom dies and sinks, decomposer bacteria proliferate and consume large quantities of Dissolved Oxygen (driving BOD upward); (5) DO collapses below ~2 mg/L, resulting in foul odours, hypoxia, and mass fish mortality.',
      ],
    },
    {
      number: '3.6',
      heading: 'Relevant Indian Case Studies',
      paragraphs: [
        '1. Punjab and Haryana Groundwater Contamination: Intensive fertilizer-based rice–wheat cultivation on permeable alluvial soils has caused elevated nitrate levels (above WHO’s 50 mg/L drinking-water guideline) in localized groundwater pockets, raising public-health risks including infant methemoglobinemia ("blue baby syndrome").',
        '2. Dal Lake Eutrophication (Srinagar, Jammu & Kashmir): Nutrient loading from agricultural runoff, untreated domestic sewage, and floating gardens has triggered dense algal blooms, invasive macrophytes, high turbidity, and declining open-water depth.',
        '3. Kuttanad Salinity Issues (Kerala): Below-sea-level paddy cultivation faces periodic saltwater intrusion and brackish-water EC elevation affecting soil fertility, drinking-water wells, and crop yields unless tidal bunds and sluices are carefully managed.',
      ],
    },
    {
      number: '3.7',
      heading: 'Water-Quality Testing and Monitoring Workflow',
      paragraphs: [
        'Standard monitoring follows five disciplined steps: (1) Representative sampling (avoiding stagnant edges, using sterile bottles for coliforms), (2) Field measurement of unstable parameters (temperature, pH, EC, DO probes), (3) Preservation and chain-of-custody transport to accredited labs, (4) Analytical testing (BOD₅ incubation, spectrophotometry for nitrate/phosphate, GC/LC for pesticides), and (5) Comparison against CPCB Designated Best Use Classes (A–E) or WHO guidelines.',
      ],
    },
    {
      number: '3.8',
      heading: 'Prevention and Sustainable Management',
      paragraphs: [
        'Because cleaning polluted aquifers and eutrophic lakes is enormously expensive, prevention begins directly in the field: applying the right nutrient dose guided by Soil Health Cards, maintaining vegetated grass buffer strips beside streams and ponds to trap sediment and phosphorus, adopting precision drip irrigation to stop deep leaching, using Integrated Pest Management (IPM) instead of blanket sprays, and conducting periodic pH, EC, and nitrate testing.',
      ],
    },
    {
      number: '3.9',
      heading: 'Effects on Soil, Crops, Fish and Human Health',
      paragraphs: [
        'Saline high-EC water causes osmotic drought in crops and sodic crusting of soils. Suspended sediment fills irrigation canals and chokes fish gills. Pesticide bioaccumulation harms birds and aquatic predators. High-nitrate drinking water poses acute risks to infants, while bacterial contamination spreads waterborne illnesses such as diarrhoea and cholera.',
      ],
    },
    {
      number: '3.10',
      heading: 'Summary of Mitigation Tools',
      paragraphs: [
        'Split nitrogen applications timed to crop demand, slow-release coated fertilizers, constructed wetlands treating agricultural drainage, organic mulching, rainwater recharge wells protected from field runoff, and community-level water-testing kits together safeguard both drinking water and agricultural livelihoods.',
      ],
    },
    {
      number: '3.11',
      heading: 'Scientific Diagrams and Explanations',
      paragraphs: [
        'Visit the Module 03 Diagram Laboratory to interact with animated SVG diagrams of Water-Quality Parameter Classification, Runoff vs Leaching pathways, Groundwater Aquifer Contamination, Five-Stage Eutrophication, and the Monitoring Workflow.',
      ],
    },
    {
      number: '3.12',
      heading: 'Comparison and Classification Tables',
      paragraphs: [
        'Study all five tables below, including the official CPCB Designated Best Use Classes (A–E) comparing pH, DO, BOD, and irrigation EC limits.',
      ],
    },
    {
      number: '3.13',
      heading: 'Important Examination Points',
      paragraphs: [
        'Never swap units: DO and BOD in mg/L, Turbidity in NTU, EC in µmhos/cm (or µS/cm), Coliforms in MPN/100 mL. Be ready to draw the eutrophication cascade cleanly and distinguish runoff (surface, sediment/P) from leaching (subsurface, nitrate).',
      ],
    },
    {
      number: '3.14',
      heading: 'Summary',
      paragraphs: [
        'Agricultural inputs boost harvests when retained in the root zone, but cause severe turbidity, nitrate leaching, eutrophication, and fish kills when washed or percolated away. Routine testing against CPCB/WHO benchmarks combined with buffer strips, soil-test dosing, and drip irrigation stops pollution at its source.',
      ],
    },
    {
      number: '3.15',
      heading: 'Important Questions and Answers',
      paragraphs: [
        'Access Module 03 2-mark, 5-mark, and 16-mark practice answers inside the Question Bank section.',
      ],
    },
    {
      number: '3.16',
      heading: 'MCQ Assessment',
      paragraphs: [
        'Complete all 20 Module 03 MCQs testing CPCB classes, eutrophication steps, DO/BOD interpretation, and Indian case studies.',
      ],
    },
    {
      number: '3.17',
      heading: 'References and Further Reading',
      paragraphs: [
        'Verified CPCB, WHO, FAO, and ICAR water-quality resources are listed below.',
      ],
    },
  ],
  tables: [
    {
      id: 'm3-t1',
      title: 'Table 3.1: Physical, Chemical and Biological Water-Quality Parameters',
      columns: ['Category', 'Key Parameters', 'Common Unit', 'Why Measured'],
      rows: [
        ['Physical', 'Turbidity, Temperature, Colour, TSS', 'NTU, °C, mg/L', 'Tracks silt erosion, heat stress & light penetration'],
        ['Chemical', 'pH, DO, BOD₅, EC, Nitrate, Phosphate', 'pH scale, mg/L, µmhos/cm', 'Assesses acidity, organic load, salinity & nutrients'],
        ['Biological', 'Total/Faecal Coliforms, Algae, Plankton', 'MPN/100 mL, cells/mL', 'Detects pathogen risk & eutrophication blooms'],
      ],
      explanation: 'Evaluating all three classes together prevents blind spots in water-safety decisions.',
    },
    {
      id: 'm3-t2',
      title: 'Table 3.2: CPCB Designated Best Use Water-Quality Criteria (Classes A–E)',
      columns: ['Class', 'Designated Best Use', 'pH', 'DO (mg/L)', 'BOD₅ (mg/L)', 'Key Limit'],
      rows: [
        ['A', 'Drinking source without treatment (disinfected)', '6.5–8.5', '≥ 6', '≤ 2', 'Total Coliform ≤ 50 MPN/100 mL'],
        ['B', 'Outdoor bathing (organized)', '6.5–8.5', '≥ 5', '≤ 3', 'Total Coliform ≤ 500 MPN/100 mL'],
        ['C', 'Drinking source with conventional treatment', '6.0–9.0', '≥ 4', '≤ 3', 'Total Coliform ≤ 5,000 MPN/100 mL'],
        ['D', 'Propagation of wildlife & fisheries', '6.5–8.5', '≥ 4', 'Managed via NH₃', 'Free Ammonia (N) ≤ 1.2 mg/L'],
        ['E', 'Irrigation, industrial cooling, waste disposal', '6.0–8.5', 'Not specified', 'Not specified', 'EC ≤ 2,250 µmhos/cm; SAR ≤ 26; B ≤ 2 mg/L'],
      ],
      explanation: 'Drinking-water standards and irrigation suitability criteria serve distinct purposes and must not be confused.',
      source: 'Central Pollution Control Board (CPCB), India',
    },
    {
      id: 'm3-t3',
      title: 'Table 3.3: Agricultural Pollutants, Sources and Impacts',
      columns: ['Pollutant', 'Agricultural Source', 'Primary Environmental Impact'],
      rows: [
        ['Nitrogen (NO₃⁻)', 'Excess urea/ammonium fertilizers, manure', 'Groundwater nitrate contamination & algal blooms'],
        ['Phosphorus (PO₄³⁻)', 'Phosphate fertilizers bound to eroded soil', 'Freshwater eutrophication & thick surface blooms'],
        ['Pesticides', 'Insecticides, herbicides, fungicides', 'Toxicity to beneficial insects, fish & food-chain accumulation'],
        ['Sediment', 'Tilled/bare sloping fields during storms', 'High turbidity, siltation of ponds & canals'],
        ['Dissolved Salts', 'Brackish irrigation water & evaporation', 'Elevated EC, soil salinization, reduced crop yields'],
      ],
      explanation: 'Most agricultural water pollution is diffuse (non-point source), requiring watershed-wide management.',
    },
    {
      id: 'm3-t4',
      title: 'Table 3.4: Surface-Water Runoff versus Groundwater Leaching',
      columns: ['Feature', 'Surface Runoff', 'Groundwater Leaching'],
      rows: [
        ['Direction', 'Horizontal overland across field slope', 'Vertical downward through soil pores'],
        ['Speed & Visibility', 'Rapid and visibly muddy during storms', 'Slow, hidden and detected only via well testing'],
        ['Main Pollutants', 'Sediment, bound phosphorus, pesticides', 'Highly soluble nitrate (NO₃⁻), dissolved salts'],
        ['Water Body Affected', 'Ponds, lakes, streams, rivers', 'Aquifers, borewells, open village wells'],
        ['Remediation Difficulty', 'Moderate (buffer strips, desilting)', 'Very difficult and costly once aquifer is tainted'],
      ],
      explanation: 'Grass buffer strips block surface runoff effectively; split dosing & drip irrigation are needed to stop leaching.',
    },
    {
      id: 'm3-t5',
      title: 'Table 3.5: Prevention and Management Methods',
      columns: ['Method', 'How It Works', 'Key Pollutant Controlled'],
      rows: [
        ['Soil-Test Dosing', 'Matches fertilizer application to actual soil deficit', 'Excess N and P'],
        ['Grass Buffer Strips', 'Vegetated border slows water and traps soil particles', 'Sediment, phosphorus, pesticides'],
        ['Drip Irrigation', 'Applies water slowly at roots with minimal deep percolation', 'Nitrate leaching & salinity'],
        ['Integrated Pest Mgmt', 'Uses traps, predators & thresholds instead of blanket sprays', 'Chemical pesticide runoff'],
        ['pH / EC / Nitrate Kits', 'Early detection before severe contamination sets in', 'All chemical & salinity risks'],
      ],
      explanation: 'Combining agronomic precision with physical edge-of-field buffers offers the highest protection per rupee spent.',
    },
  ],
  terminology: [
    { term: 'BOD₅', definition: 'Biochemical Oxygen Demand consumed by microorganisms over 5 days at 20 °C to decompose organic waste (mg/L).' },
    { term: 'Dissolved Oxygen (DO)', definition: 'Concentration of gaseous oxygen dissolved in water available to aquatic life (mg/L).' },
    { term: 'Electrical Conductivity (EC)', definition: 'Ability of water to conduct electric current, proportional to dissolved ion/salt concentration (µmhos/cm or µS/cm).' },
    { term: 'Turbidity', definition: 'Cloudiness caused by suspended silt, clay, or plankton measured in Nephelometric Turbidity Units (NTU).' },
    { term: 'Non-Point Source Pollution', definition: 'Diffuse contamination originating across wide agricultural areas rather than a single industrial pipe.' },
    { term: 'Hypoxia', definition: 'Severely depressed dissolved oxygen (typically < 2 mg/L) incapable of sustaining most fish species.' },
  ],
  examPoints: [
    'Clearly quote CPCB Class A (DO ≥ 6 mg/L, BOD ≤ 2 mg/L), Class D (DO ≥ 4 mg/L), and Class E (EC ≤ 2,250 µmhos/cm).',
    'Explain why dead algae—not living algae initially—cause the lethal drop in dissolved oxygen (via bacterial decomposition).',
    'Contrast surface runoff with subsurface leaching in tabular form with distinct pollutant examples.',
    'Note the distinction between WHO drinking-water nitrate guidance and agricultural irrigation suitability criteria.',
  ],
  summary:
    'Water quality links farm management directly to aquatic and human health. Runoff carries sediment, phosphorus, and pesticides to rivers and ponds, causing eutrophication and oxygen collapse, while leaching delivers soluble nitrate slowly to groundwater. CPCB monitoring classes, soil-test dosing, buffer strips, and drip irrigation stop pollution before it leaves the field.',
  references: [
    { org: 'CPCB, India', title: 'Designated Best Use Water Quality Criteria', year: '2025', url: 'https://cpcb.nic.in' },
    { org: 'WHO', title: 'World Health Organization — Water Quality & Health', year: '2025', url: 'https://www.who.int' },
    { org: 'FAO', title: 'Water Quality for Agriculture', year: '2025', url: 'https://www.fao.org/land-water/en' },
  ],
};
