import type { LectureNoteContent } from '../../types/portal';

export const MODULE_1_NOTES: LectureNoteContent = {
  lectureId: 1,
  sections: [
    {
      number: '1.0',
      heading: 'Introduction',
      paragraphs: [
        'Agriculture is the most fundamental interface between human society and the biophysical environment. Every grain of rice, pulse, vegetable, fruit, and fibre consumed by humanity originates from the coordinated functioning of four environmental pillars: solar radiation, soil, water, and atmospheric gases. Unlike enclosed industrial assembly lines, crop production takes place in open ecosystems governed by climatic rhythms, biogeochemical nutrient cycles, and soil biodiversity.',
        'For undergraduate engineering students, understanding the environmental basis of agriculture clarifies why sustainable infrastructure, water engineering, soil conservation, and energy management are indispensable to long-term food security. According to the Food and Agriculture Organization (FAO), global agriculture must simultaneously raise productivity for growing populations and safeguard the land, soil, and water foundations on which yields depend.',
      ],
      citation: 'FAO Land, Soil and Water Portal (fao.org/land-water/en)',
    },
    {
      number: '1.1',
      heading: 'Definitions and Important Terminology',
      paragraphs: [
        'Before studying physiological and climatic processes, the following foundational terms establish precision for academic analysis and university examinations:',
      ],
      bullets: [
        'Agriculture: The science, art, and practice of cultivating soil, growing crops, and raising livestock for food, feed, fibre, fuel, and medicinal products.',
        'Food Security (FAO): A situation that exists when all people, at all times, have physical, social, and economic access to sufficient, safe, and nutritious food meeting dietary needs and preferences.',
        'Photosynthesis: The photochemical process in chloroplasts where green plants convert carbon dioxide and water into glucose and oxygen using light energy.',
        'Soil Fertility: The inherent capacity of a soil to supply essential plant nutrients in adequate amounts and balanced proportions.',
        'Evapotranspiration (ET): Combined water loss to the atmosphere through direct evaporation from soil surfaces and transpiration through leaf stomata.',
        'Liebig’s Law of Minimum: Growth and yield are governed not by the total supply of all resources, but by the single scarcest essential factor.',
      ],
    },
    {
      number: '1.2',
      heading: 'Background and Basic Concepts: Environment–Agriculture–Food Link',
      paragraphs: [
        'The relationship among environment, agriculture, and food security forms a closed, interdependent triad. Environmental systems supply raw inputs (photosynthetically active radiation, rainfall, mineral nutrients, atmospheric CO₂, and pollinators). Agricultural systems transform these inputs using seeds, agronomic management, and engineering tools into harvestable biomass. That biomass sustains human nutrition, livelihoods, and agro-based industries.',
        'When environmental integrity degrades—through soil erosion, aquifer depletion, salinity, or extreme weather—agricultural output falters immediately, threatening both availability and affordability of food. Conversely, poorly managed agriculture accelerates deforestation, greenhouse-gas emissions, and water pollution, creating a negative feedback loop.',
      ],
    },
    {
      number: '1.3',
      heading: 'Classification and Components: Natural Resources for Crop Production',
      paragraphs: [
        'Natural resources supporting farming are broadly grouped into climatic resources (solar energy, temperature, rainfall, wind, and relative humidity), edaphic or soil resources (mineral particles, organic matter, soil water, soil air, and microorganisms), hydrological resources (precipitation, surface runoff, rivers, ponds, and groundwater aquifers), and biological resources (genetic diversity of crops, soil decomposers, nitrogen-fixing bacteria, and pollinators).',
      ],
    },
    {
      number: '1.4',
      heading: 'Detailed Scientific Explanation',
      paragraphs: [
        'Soil acts simultaneously as a mechanical anchor, a hydrological sponge, and a biochemical nutrient bank. A vertical soil profile displays four primary horizons: the O/A-horizon (Topsoil), rich in dark humus, roots, and microbial activity; the B-horizon (Subsoil), denser and containing leached clays, iron oxides, and deep anchorage roots; the C-horizon (Parent Material), composed of partially weathered rock fragments; and the R-horizon (Bedrock), solid unweathered rock beneath.',
        'Essential plant macronutrients include Nitrogen (N) for chlorophyll and leaf biomass, Phosphorus (P) for ATP energy transfer, root initiation, and flowering, and Potassium (K) for stomatal regulation, water balance, and disease resistance. Secondary macronutrients (Ca, Mg, S) and micronutrients (Fe, Zn, Mn, B, Cu, Mo, Cl) complete balanced crop nutrition.',
        'Sunlight drives crop growth through Photosynthetically Active Radiation (PAR), spanning wavelengths from 400 to 700 nm. Chlorophyll pigments in chloroplasts absorb blue and red wavelengths preferentially and reflect green light. Water moves from soil into root hairs via osmosis, ascends through xylem vessels driven by transpiration pull, and dissolves mineral ions so they reach growing meristems.',
        'Atmospheric air supplies carbon dioxide (CO₂, ~0.04% by volume) entering leaves through adjustable microscopic pores called stomata. While absorbing CO₂ for carbon fixation, stomata release oxygen (O₂) produced during photolysis of water and transpire water vapour to cool leaf tissue. Temperature, rainfall distribution, and relative humidity determine agro-climatic crop suitability across India’s diverse zones.',
      ],
    },
    {
      number: '1.5',
      heading: 'Processes and Working Principles: Photosynthesis & Liebig’s Law',
      paragraphs: [
        'Photosynthesis proceeds in two coupled phases: light-dependent reactions inside thylakoid membranes (splitting H₂O to generate ATP, NADPH, and releasing O₂) and the Calvin cycle inside the stroma (fixing CO₂ into carbohydrates). The summary equation is: 6CO₂ + 6H₂O + Light Energy → C₆H₁₂O₆ + 6O₂.',
        'Crop species follow distinct carbon-fixation pathways. C3 crops (such as rice, wheat, pulses, and soybean) fix CO₂ directly into a 3-carbon compound and perform best under cool-to-moderate temperatures. C4 crops (such as maize, sorghum, pearl millet, and sugarcane) concentrate CO₂ in bundle-sheath cells, lowering photorespiration losses and achieving higher water-use and light-use efficiency in hot, bright tropical climates.',
      ],
      callout: {
        title: 'Worked Example — Liebig’s Law of Minimum',
        body: 'Imagine a wooden barrel whose staves represent required inputs for paddy growth: Sunlight allows 6.0 t/ha, Water allows 5.8 t/ha, Nitrogen allows 5.5 t/ha, Potassium allows 5.6 t/ha, but Phosphorus supply is only sufficient for 3.2 t/ha. Under Liebig’s Law, the harvestable yield cannot exceed 3.2 t/ha—water spills out of the shortest stave. Adding extra Nitrogen alone will not raise yield; only correcting the limiting Phosphorus deficiency raises the maximum attainable yield to the next shortest stave (Nitrogen, 5.5 t/ha).',
      },
    },
    {
      number: '1.6',
      heading: 'Relevant Indian Examples',
      paragraphs: [
        'India’s Indo-Gangetic Plains contain deep alluvial topsoils replenished historically by Himalayan river sediments, enabling intensive rice–wheat cropping systems that anchor national grain supply. In semi-arid regions of Tamil Nadu, Maharashtra, and Gujarat, where rainfall is erratic and evapotranspiration is high, precision drip irrigation and mulching reduce non-beneficial evaporation and protect yields during dry spells. Across Peninsular India, black cotton soils (Vertisols) retain moisture well for cotton, sorghum, and pulses.',
      ],
      citation: 'ICAR (icar.org.in); Ministry of Agriculture & Farmers Welfare, GoI',
    },
    {
      number: '1.7',
      heading: 'Real-World Engineering Applications',
      paragraphs: [
        'Agricultural and civil engineers translate environmental principles directly into field infrastructure: designing micro-irrigation and drip networks matched to soil infiltration rates, installing soil-moisture and canopy-temperature sensors, building contour bunds and check dams to maximise recharge, and sizing solar-powered pumping systems aligned to crop evapotranspiration demand.',
      ],
    },
    {
      number: '1.8',
      heading: 'Environmental Impacts of Poor Resource Management',
      paragraphs: [
        'When farming exceeds environmental carrying capacity, topsoil erosion strips away nutrient-rich humus far faster than pedogenesis can replace it. Over-pumping groundwater drops water tables, increases energy required for lifting, and triggers salinity in coastal and arid belts. Excessive nitrogen fertilizer elevates nitrous oxide (N₂O) emissions and contaminates water bodies, while unbalanced monocropping diminishes soil microbial diversity.',
      ],
    },
    {
      number: '1.9',
      heading: 'Advantages and Disadvantages of Intensive Input Use',
      paragraphs: [
        'High-input agriculture (improved seeds, assured irrigation, mineral fertilizers) rapidly multiplied cereal harvests in India since the 1960s, averting famine and raising farmer incomes. However, prolonged over-reliance on synthetic inputs without organic matter recycling causes declining marginal yield response, soil acidification or compaction, groundwater depletion, and higher vulnerability to heat stress and pest outbreaks.',
      ],
    },
    {
      number: '1.10',
      heading: 'Sustainable Management and Mitigation Measures',
      paragraphs: [
        'Sustainable agriculture protects the biophysical base while maintaining economic productivity. Core practices include soil-test-based balanced fertilization (avoiding blind NPK application), incorporation of farmyard manure and green manure to rebuild humus, drip and sprinkler irrigation coupled with rainwater harvesting, selection of drought-tolerant and locally adapted C4 millets alongside staples, crop rotation with nitrogen-fixing legumes, and conservation tillage to curb wind and water erosion.',
      ],
      citation: 'FAO Agroecology Knowledge Hub (fao.org/agroecology/en)',
    },
    {
      number: '1.11',
      heading: 'Scientific Diagrams and Explanations',
      paragraphs: [
        'Open the Diagram Laboratory for Module 01 to interact with six labelled animated scientific diagrams: (A) Environment–Agriculture–Food relationship triad, (B) Soil profile horizons (topsoil, subsoil, parent material, bedrock), (C) Agricultural water cycle (rainfall → infiltration → soil moisture → uptake → transpiration), (D) Photosynthesis chloroplast mechanism, (E) Environmental factors affecting crop growth, and (F) Liebig’s Law of Minimum limiting-factor barrel.',
      ],
    },
    {
      number: '1.12',
      heading: 'Comparison and Classification Tables',
      paragraphs: [
        'The five structured tables below summarize natural resource functions, essential nutrients, C3 versus C4 crop physiology, climatic effects on crop growth, and sustainable versus unsustainable management choices.',
      ],
    },
    {
      number: '1.13',
      heading: 'Important Examination Points',
      paragraphs: [
        'University examiners frequently test clear distinctions between C3 and C4 crops, accurate labelling of the four soil profile horizons, the balanced photosynthesis chemical equation, definitions of infiltration versus evapotranspiration, and worked numerical/conceptual illustrations of Liebig’s Law of Minimum.',
      ],
    },
    {
      number: '1.14',
      heading: 'Summary',
      paragraphs: [
        'Food production rests squarely on four interdependent natural pillars: fertile soil (anchor, water store, nutrient supplier), water (solvent, transport medium, cooling agent), air (CO₂ source for carbon fixation), and sunlight (energy source driving photosynthesis). Applying Liebig’s Law of Minimum and matching crop choice to agro-climatic conditions allows engineers and farmers to raise yields sustainably without depleting finite natural capital.',
      ],
    },
    {
      number: '1.15',
      heading: 'Important Questions and Answers',
      paragraphs: [
        'Practise the full set of Module 01 two-mark, five-mark, and sixteen-mark descriptive questions inside the Question Bank section, including structured answer outlines and diagram cues.',
      ],
    },
    {
      number: '1.16',
      heading: 'MCQ Assessment',
      paragraphs: [
        'Complete all 20 Module 01 multiple-choice questions inside the MCQ Assessments tab to test definitions, photosynthesis concepts, diagram interpretation, Liebig’s Law applications, and Indian case knowledge.',
      ],
    },
    {
      number: '1.17',
      heading: 'References and Further Reading',
      paragraphs: [
        'Consult the verified international and Indian government publications listed in the References panel below for deeper reading and official statistical updates.',
      ],
    },
  ],
  tables: [
    {
      id: 'm1-t1',
      title: 'Table 1.1: Natural Resources and Their Agricultural Functions',
      columns: ['Resource Pillar', 'Key Form / Source', 'Primary Function in Crop Production', 'Degradation Risk'],
      rows: [
        ['Soil', 'Mineral particles, humus, microbes', 'Anchors roots, stores water, supplies N, P, K & trace elements', 'Erosion, compaction, salinization'],
        ['Water', 'Rainfall, rivers, lakes, aquifers', 'Solvent for nutrients, cell turgor, transpiration cooling', 'Over-extraction, runoff, contamination'],
        ['Sunlight', 'PAR (400–700 nm solar spectrum)', 'Energy source powering photosynthesis & photoperiodism', 'Cloudiness, haze, poor canopy spacing'],
        ['Air', 'CO₂, O₂, N₂ in atmosphere', 'CO₂ for carbon fixation; O₂ for root respiration; N₂ for fixation', 'Air pollution, elevated temperature stress'],
        ['Biodiversity', 'Soil microbes, pollinators, crop genes', 'Nutrient cycling, pollination, pest control, stress resilience', 'Monoculture, pesticide overuse'],
      ],
      explanation: 'Balanced functioning of all five components is necessary; weakness in any single pillar restricts crop productivity.',
      source: 'FAO Land & Water',
    },
    {
      id: 'm1-t2',
      title: 'Table 1.2: Essential Soil Nutrients and Their Physiological Roles',
      columns: ['Nutrient', 'Category', 'Primary Plant Role', 'Common Deficiency Symptom'],
      rows: [
        ['Nitrogen (N)', 'Primary Macro', 'Chlorophyll, amino acids, proteins, leaf growth', 'Yellowing (chlorosis) starting on older leaves'],
        ['Phosphorus (P)', 'Primary Macro', 'ATP energy transfer, root development, flowering, seed set', 'Purplish tint on leaves, stunted roots'],
        ['Potassium (K)', 'Primary Macro', 'Stomatal regulation, water balance, stalk strength, immunity', 'Scorched/brown leaf margins on older foliage'],
        ['Calcium (Ca)', 'Secondary Macro', 'Cell wall structure and membrane stability', 'Distorted young leaf tips, blossom-end rot'],
        ['Magnesium (Mg)', 'Secondary Macro', 'Central atom in chlorophyll molecule', 'Interveinal chlorosis on older leaves'],
        ['Sulphur (S)', 'Secondary Macro', 'Protein synthesis, oil content in oilseeds', 'Uniform yellowing in younger upper leaves'],
      ],
      explanation: 'Soil-test-based balanced application avoids both nutrient deficiency and wasteful environmental leaching.',
    },
    {
      id: 'm1-t3',
      title: 'Table 1.3: Comparison of C3 and C4 Crop Pathways',
      columns: ['Feature', 'C3 Crops', 'C4 Crops'],
      rows: [
        ['First Stable Carbon Product', '3-PGA (3-carbon compound)', 'Oxaloacetate (4-carbon compound)'],
        ['Optimal Temperature Range', 'Cool to moderate (15–25 °C)', 'Warm to hot (30–40 °C)'],
        ['Photorespiration Loss', 'High under heat and water stress', 'Very low (CO₂ concentrated internally)'],
        ['Water-Use Efficiency', 'Lower (more water lost per g biomass)', 'Higher (better suited to semi-arid zones)'],
        ['Typical Indian Examples', 'Rice, wheat, pulses, potato, soybean', 'Maize, sorghum (jowar), pearl millet (bajra), sugarcane'],
      ],
      explanation: 'Climate warming favors integrating drought-resilient C4 millets alongside traditional C3 staples.',
    },
    {
      id: 'm1-t4',
      title: 'Table 1.4: Environmental Factors and Effects on Crop Growth',
      columns: ['Factor', 'Favourable Condition', 'Deficiency / Excess Effect'],
      rows: [
        ['Temperature', 'Crop-specific optimum cardinal range', 'Frost damage (low) or pollen sterility & heat stress (high)'],
        ['Rainfall', 'Well-distributed matching growth stages', 'Drought wilting (low) or waterlogging & root hypoxia (high)'],
        ['Humidity', 'Moderate (40–70%) for balanced transpiration', 'Slow nutrient uptake (very high) or rapid wilting (very low)'],
        ['Soil pH', 'Near neutral (6.0–7.5) for most crops', 'Reduced phosphorus & micronutrient availability outside range'],
      ],
      explanation: 'Agro-climatic zoning matches each crop’s physiological optima to regional weather and soil realities.',
    },
    {
      id: 'm1-t5',
      title: 'Table 1.5: Sustainable versus Unsustainable Agricultural Practices',
      columns: ['Management Area', 'Unsustainable Practice', 'Sustainable Practice'],
      rows: [
        ['Nutrient Supply', 'Blind overuse of synthetic urea alone', 'Soil-test-based balanced NPK + organic manure & legumes'],
        ['Irrigation', 'Flooding porous soils with unlined canals', 'Drip/sprinkler irrigation timed to soil moisture'],
        ['Tillage & Soil Cover', 'Leaving bare slopes exposed to heavy rain', 'Contour bunding, mulching, cover crops, reduced tillage'],
        ['Cropping Pattern', 'Continuous water-intensive monoculture', 'Crop rotation & diversified climate-resilient crops'],
        ['Pest Management', 'Routine broad-spectrum chemical spraying', 'Integrated Pest Management (IPM) & beneficial predators'],
      ],
      explanation: 'Sustainable practices preserve productive capacity across decades while lowering input waste and pollution.',
    },
  ],
  terminology: [
    { term: 'PAR (Photosynthetically Active Radiation)', definition: 'Solar radiation in the 400–700 nm wavelength band absorbed by plant pigments for photosynthesis.' },
    { term: 'Stomata', definition: 'Adjustable microscopic pores on leaf surfaces regulating CO₂ intake, O₂ release, and water vapour transpiration.' },
    { term: 'Infiltration', definition: 'Downward entry of surface rainfall or irrigation water into the soil pore matrix.' },
    { term: 'Transpiration', definition: 'Release of water vapour from internal leaf tissues to the atmosphere through stomata.' },
    { term: 'Humus', definition: 'Dark, stable organic matter formed by microbial decomposition that boosts soil moisture and nutrient retention.' },
    { term: 'Chlorosis', definition: 'Yellowing of green leaf tissue caused by insufficient chlorophyll, frequently linked to N, Mg, or Fe deficiency.' },
    { term: 'Limiting Factor', definition: 'The single environmental variable in shortest supply that restricts overall crop growth (Liebig’s Law).' },
  ],
  examPoints: [
    'Always include all four soil horizons (Topsoil, Subsoil, Parent Material, Bedrock) when sketching the soil profile.',
    'Write the balanced photosynthesis equation accurately: 6CO₂ + 6H₂O + Light Energy → C₆H₁₂O₆ + 6O₂.',
    'Distinguish clearly between infiltration (soil entry), surface runoff (overland flow), and evapotranspiration (total vapour loss).',
    'In Liebig’s Law questions, illustrate with the barrel-stave diagram and a clear limiting-factor example.',
    'Give at least three Indian crop examples each for C3 (rice, wheat, pulses) and C4 (maize, sorghum, sugarcane).',
  ],
  summary:
    'Crop production integrates sunlight, soil, water, and atmospheric gases into edible biomass. Soil provides physical support, moisture storage, and balanced nutrients; water transports dissolved ions; stomata regulate CO₂ entry and O₂ release; and chlorophyll converts solar energy into sugars via photosynthesis. Understanding Liebig’s Law of Minimum and C3/C4 adaptations helps engineers design sustainable, resilient Indian agricultural systems.',
  references: [
    { org: 'FAO', title: 'Land, Soil and Water Portal', year: '2025', url: 'https://www.fao.org/land-water/en' },
    { org: 'FAO', title: 'Agroecology Knowledge Hub', year: '2025', url: 'https://www.fao.org/agroecology/en' },
    { org: 'ICAR', title: 'Indian Council of Agricultural Research', year: '2025', url: 'https://icar.org.in' },
  ],
};
