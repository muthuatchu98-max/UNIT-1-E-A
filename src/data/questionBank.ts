import type { ExamQuestion } from '../types/portal';

export const OFFICIAL_DOCUMENT_STATUS = {
  syllabusDoc: 'E & A SYLL PORTRAIT WITH HEADER.pdf',
  qbDoc: 'UNIT 1 QB WITH ANSWERS.pdf',
  note: 'Both official documents are attached, downloadable, and integrated: 20 Part-A (2 Marks) + 10 Part-B (16 Marks) official questions with answers alongside 108 separately generated Additional Practice Examination Questions.',
};

interface SeedExam {
  twoMark: [string, string][];
  fiveMark: [string, string][];
  sixteenMark: [string, string][];
}

const SEEDS: Record<number, SeedExam> = {
  1: {
    twoMark: [
      ['Define agriculture and food security.', 'Agriculture is cultivating soil, growing crops, and raising livestock. Food security (FAO) exists when all people at all times have physical, social, and economic access to sufficient, safe, and nutritious food.'],
      ['List the four environmental pillars required for crop growth.', 'Sunlight (PAR solar energy), Soil (anchorage and nutrients), Water (solvent and transport), and Air (CO₂ and O₂).'],
      ['What is Photosynthetically Active Radiation (PAR)?', 'Solar radiation in the 400–700 nm wavelength band absorbed by chlorophyll pigments to drive photosynthesis.'],
      ['Write the balanced chemical equation of photosynthesis.', '6CO₂ + 6H₂O + Light Energy → C₆H₁₂O₆ + 6O₂.'],
      ['What are the four primary horizons of a soil profile?', 'Topsoil (O/A-horizon), Subsoil (B-horizon), Parent Material (C-horizon), and Bedrock (R-horizon).'],
      ['State the primary roles of Nitrogen, Phosphorus, and Potassium.', 'N builds chlorophyll/leaves; P supports roots, ATP, and flowering; K regulates stomata, water balance, and immunity.'],
      ['Define evapotranspiration (ET).', 'Combined loss of water to the atmosphere from soil evaporation and plant leaf transpiration.'],
      ['State Liebig’s Law of Minimum.', 'Crop growth and yield are controlled by the scarcest essential resource (limiting factor), not total resource supply.'],
      ['Give two examples each of C3 and C4 crops.', 'C3: rice, wheat, pulses. C4: maize, sorghum (jowar), sugarcane, pearl millet.'],
      ['What is soil chlorosis?', 'Yellowing of green leaves due to insufficient chlorophyll, commonly caused by N, Mg, or Fe deficiency.'],
    ],
    fiveMark: [
      ['Explain the interdependent relationship between environment, agriculture, and food security.', 'Describe environmental inputs (radiation, soil, water, air), agricultural transformation (seeds, management, engineering), and human food/livelihood outcomes. Highlight how degradation weakens food security via a negative feedback loop.'],
      ['Describe the soil profile horizons and their functions in crop production.', 'Detail Topsoil (dark humus, roots, microbes), Subsoil (leached clay, deep anchorage, moisture reserve), Parent Material (weathered rock), and Bedrock (solid base).'],
      ['Compare C3 and C4 crops with physiological differences and Indian examples.', 'Compare carbon fixation product (3-PGA vs OAA), optimal temperatures (15–25°C vs 30–40°C), photorespiration loss, water-use efficiency, and Indian examples (rice/wheat vs maize/sorghum).'],
      ['Illustrate Liebig’s Law of Minimum with a worked barrel example.', 'Set up inputs: Sunlight 6.0, Water 5.8, N 5.5, K 5.6, and P 3.2 t/ha. Show why yield stops at 3.2 t/ha and rises only after addressing P deficiency.'],
      ['Explain sustainable vs unsustainable agricultural practices affecting soil and water.', 'Contrast urea-only vs soil-test NPK, flood vs drip irrigation, bare slopes vs contour mulching, monoculture vs crop rotation, and chemical vs IPM pest control.'],
    ],
    sixteenMark: [
      ['Discuss in detail the environmental basis for agriculture and food production with neat diagrams of soil profile, water cycle, and photosynthesis.', 'Structured outline: (1) Intro & FAO food security definition; (2) Natural resource triad; (3) Soil profile (O/A, B, C, R) + NPK roles; (4) Agricultural water cycle (rain → infiltration → uptake → transpiration); (5) Photosynthesis & stomata; (6) C3/C4 comparison; (7) Liebig’s Law worked example; (8) Sustainable Indian practices.'],
      ['Explain how climatic factors (temperature, rainfall, sunlight, humidity) govern crop suitability and food security in India.', 'Include cardinal temperatures, PAR, rainfall distribution, Indo-Gangetic rice–wheat belt, semi-arid Tamil Nadu drip irrigation, Vertisols, climate-change heat stress, and mitigation via C4 millets and agro-climatic zoning.'],
      ['Critically analyse environmental challenges of intensive agriculture and propose engineering solutions for sustainable crop production.', 'Cover topsoil erosion, aquifer depletion, salinity, N₂O emissions, declining marginal yield response; propose micro-irrigation, moisture sensors, check dams, contour bunds, solar pumps, balanced nutrition, and green manure.'],
    ],
  },
  2: {
    twoMark: [
      ['Distinguish between land cover and land use.', 'Land cover is the physical/biological surface material (forest, water, concrete); land use is the human purpose (conservation, irrigation, housing).'],
      ['Define prime agricultural land.', 'Fertile, level, well-drained farmland capable of sustained high crop yields with minimal erosion risk.'],
      ['What is Net Area Sown (NSA)?', 'Total physical area sown and harvested at least once during an agricultural year (counted once even if double-cropped).'],
      ['How does Gross Cropped Area differ from Net Area Sown?', 'GCA counts land cropped more than once in the same year multiple times; Cropping Intensity = (GCA / NSA) × 100.'],
      ['Define Culturable Waste Land under MoSPI classification.', 'Land available for cultivation left uncultivated for 5 or more consecutive years (including the current year).'],
      ['What is Current Fallow land?', 'Cropped land kept uncultivated during the current agricultural year only to restore moisture or fertility.'],
      ['Define urban sprawl.', 'Unplanned, low-density outward expansion of cities over surrounding fertile farmland and natural ecosystems.'],
      ['Name the three elements of landscape structure.', 'Patches (distinct habitat areas), Corridors (linear connectors), and Matrix (dominant background landscape).'],
      ['What is habitat fragmentation?', 'Breaking a continuous ecosystem into smaller, isolated patches separated by roads, farms, or urban development.'],
      ['State one advantage of East Kolkata Wetlands.', 'Roughly 12,500 ha Ramsar wetland that naturally treats city wastewater while supporting aquaculture and vegetable farming.'],
    ],
    fiveMark: [
      ['Tabulate India’s official nine-fold land-use classification with definitions.', 'List all 9 MoSPI categories in order: Forests, Non-Ag Uses, Barren/Unculturable, Permanent Pastures, Misc Tree Crops, Culturable Waste (5+ yrs), Other Fallows (1–5 yrs), Current Fallows (1 yr), and Net Area Sown.'],
      ['Explain the Patch–Corridor–Matrix concept and how highways cause fragmentation.', 'Define each component, show how linear highways slice corridors, stop wildlife movement, create roadkill risk, and propose wildlife overpasses/green belts.'],
      ['Describe the environmental consequences of wetland filling in Indian cities.', 'Cover loss of flood attenuation, reduced groundwater recharge, urban heat islands, biodiversity decline, citing Pallikaranai Marsh and Bengaluru Lakes.'],
      ['Outline the five-step GIS and remote sensing workflow for change detection.', '1. Image acquisition → 2. Georeferencing/pre-processing → 3. Classification → 4. Multi-year change overlay → 5. Sustainable zoning policy output.'],
      ['Compare natural and human-induced drivers of land-use transformation.', 'Contrast episodic/gradual natural events (floods, landslides, river shifts) with rapid, permanent human conversions (deforestation, urban sprawl, mining, roads).'],
    ],
    sixteenMark: [
      ['Explain India’s nine-fold land-use classification in detail and discuss causes and consequences of land degradation with mitigation strategies.', 'Full outline covering MoSPI reporting area (~305–306 M ha), all 9 definitions, fallow thresholds, deforestation/mining/sprawl impacts, soil erosion gullies, flooding, and compact urban planning/terracing.'],
      ['Analyse landscape transformation from farmland to town using Indian case studies (Pallikaranai Marsh, Bengaluru Lakes, East Kolkata Wetlands).', 'Compare ecological degradation in Chennai and Bengaluru against sustainable wastewater-aquaculture management in Kolkata; include patch–corridor–matrix diagram and policy lessons.'],
      ['Discuss the role of GIS, satellite remote sensing, and sustainable land-use zoning in protecting prime agricultural land and wetlands.', 'Detail spectral classification, change-detection maps, compact transit-oriented towns, green belts, permeable pavements, wildlife crossings, and slope afforestation.'],
    ],
  },
  3: {
    twoMark: [
      ['Define water quality and water pollution.', 'Water quality describes physical, chemical, and biological suitability for a designated use; pollution is undesirable alteration harming ecosystems or health.'],
      ['Give the unit and meaning of turbidity.', 'Measured in NTU (Nephelometric Turbidity Units); indicates cloudiness caused by suspended silt, clay, or plankton.'],
      ['What is Dissolved Oxygen (DO)?', 'Concentration of free molecular oxygen (mg/L) dissolved in water, required by fish and aquatic organisms.'],
      ['Define BOD₅.', 'Biochemical Oxygen Demand (mg/L) consumed by aerobic bacteria over 5 days at 20°C while decomposing organic matter.'],
      ['State the CPCB Class A criteria for pH, DO, and BOD.', 'pH 6.5–8.5, DO ≥ 6 mg/L, BOD₅ ≤ 2 mg/L (Total Coliforms ≤ 50 MPN/100 mL).'],
      ['State the maximum Electrical Conductivity (EC) allowed for CPCB Class E irrigation.', 'EC ≤ 2,250 µmhos/cm (with SAR ≤ 26 and Boron ≤ 2 mg/L).'],
      ['Distinguish surface runoff from leaching.', 'Runoff is fast horizontal overland flow carrying silt/P; leaching is slow vertical percolation carrying soluble nitrate (NO₃⁻) to groundwater.'],
      ['Define eutrophication.', 'Nutrient enrichment (N and P) causing explosive algal blooms, light blockage, bacterial decay, and oxygen collapse.'],
      ['Why do fish die during an advanced algal bloom?', 'When algae die and sink, decomposer bacteria consume dissolved oxygen, driving DO below ~2 mg/L (hypoxia).'],
      ['What is non-point source pollution?', 'Diffuse contamination originating across wide agricultural areas rather than a single industrial discharge pipe.'],
    ],
    fiveMark: [
      ['Classify water-quality parameters into physical, chemical, and biological groups with units.', 'Build a structured table citing Turbidity/Temp/TSS (NTU, °C), pH/DO/BOD/EC/NO₃⁻ (mg/L, µmhos/cm), and Coliforms/Algae (MPN/100 mL).'],
      ['Present the five CPCB Designated Best Use Classes (A–E) and distinguish drinking from irrigation criteria.', 'Cover Classes A–E with exact pH, DO, BOD, and Class E EC/SAR/Boron limits. Emphasize why nitrate and EC affect drinking vs irrigation differently.'],
      ['Explain the five-stage mechanism of eutrophication with a flow diagram.', 'Nutrient entry → Rapid algal bloom → Sunlight blocked/submerged plants die → Bacterial decomposition/high BOD → DO < 2 mg/L & fish kill.'],
      ['Compare surface-water runoff and groundwater leaching in tabular form.', 'Contrast direction, speed, visibility, primary pollutants (sediment/P vs nitrate), water body affected, and remediation cost.'],
      ['Describe field-level preventive measures that keep agricultural pollutants out of rivers and aquifers.', 'Soil-test dosing, grass buffer strips, precision drip irrigation, IPM, slow-release fertilizers, and routine pH/EC/nitrate testing.'],
    ],
    sixteenMark: [
      ['Explain agricultural water pollution pathways, eutrophication, and water-quality monitoring with neat diagrams and CPCB Classes A–E.', 'Complete university outline covering runoff vs leaching, physical/chemical/biological parameters, full CPCB table, 5-stage eutrophication diagram, sampling workflow, and field prevention.'],
      ['Discuss major Indian agricultural water-quality case studies: Punjab/Haryana groundwater nitrate, Dal Lake eutrophication, and Kuttanad salinity.', 'Include sources, health/ecosystem impacts, monitoring parameters, and tailored engineering/agronomic remediation for each region.'],
      ['Design an integrated watershed management plan to prevent diffuse agricultural water pollution while maintaining crop yields.', 'Address nutrient management (Soil Health Cards), vegetative buffer strips, drip irrigation, constructed wetlands, IPM, and community monitoring kits.'],
    ],
  },
  4: {
    twoMark: [
      ['Distinguish subsistence farming from market-oriented agriculture.', 'Subsistence grows food mainly for family consumption; market-oriented farming buys inputs and sells surplus commercially.'],
      ['Define land fragmentation.', 'Progressive subdivision of a farm into smaller, often scattered plots across generations.'],
      ['State India’s average operational holding size in 1970–71 and 2015–16.', '2.28 hectares (1970–71) declining to 1.08 hectares (2015–16) per Agriculture Census, GoI.'],
      ['Define marginal and small farmers in India.', 'Marginal farmer: below 1.0 ha. Small farmer: 1.0–2.0 ha (together >86% of holdings).'],
      ['What is a remittance?', 'Cash earned by migrant workers in urban or overseas jobs sent back to support rural households.'],
      ['What is a Custom Hiring Centre (CHC)?', 'A shared local facility renting tractors, harvesters, and implements hourly to smallholders.'],
      ['Define Farmer Producer Organisation (FPO).', 'A registered farmer-owned collective aggregating inputs, machinery, storage, and market sales.'],
      ['What is e-NAM?', 'Electronic National Agriculture Market linking APMC mandis digitally for transparent price discovery.'],
      ['Give two rural push factors behind youth migration.', 'Low/volatile farm income and shrinking landholdings / seasonal underemployment.'],
      ['What is meant by feminisation of agriculture?', 'Growing proportion of rural women managing daily farming and livestock tasks as men migrate to cities.'],
    ],
    fiveMark: [
      ['Contrast traditional family farming with modern market-oriented agriculture.', 'Compare power source, seeds/inputs, goal, labour pattern, and ecological loop across a 5-row table.'],
      ['Explain India’s shrinking operational landholding trend using Agriculture Census data.', 'List 1970–71 (2.28 ha), 1980–81 (1.84), 1990–91 (1.55), 2000–01 (1.33), 2010–11 (1.15), 2015–16 (1.08 ha) and economic implications.'],
      ['Evaluate benefits and limitations of agricultural mechanisation in India.', 'Benefits: timely operations, lower drudgery, overcoming labour shortage. Limits: high cost for <1 ha farms, diesel emissions, stubble burning.'],
      ['Categorise rural push and urban pull factors driving rural-to-urban migration.', 'Table + short note on remittances vs peak-season rural labour shortages.'],
      ['Compare traditional agricultural cooperatives with modern FPOs.', 'Compare legal structure, governance, focus (credit/milk vs end-to-end branding), and market agility.'],
    ],
    sixteenMark: [
      ['Trace the changing social structure and economic focus of Indian villages from traditional farming to modern digital cooperation.', 'Include traditional village baseline, Green Revolution inputs/mechanisation, census land-holding decline (2.28 → 1.08 ha), migration/remittances, women’s roles, FPOs/CHC/e-NAM solutions, and sustainability pillars.'],
      ['Analyse the causes, consequences, and policy remedies of rural-to-urban youth migration in India.', 'Cover push/pull drivers, remittances, combine harvesting, stubble burning, women’s workload, agro-processing entrepreneurship, solar agri-tech, and dignified rural jobs.'],
      ['Explain how collective models (cooperatives, FPOs, CHCs) and digital platforms empower marginal and small farmers in India.', 'Include AMUL/dairy cooperative model, FPO value-chain diagram, shared cold storage, bulk input procurement, e-NAM, and weather/price mobile advisories.'],
    ],
  },
  5: {
    twoMark: [
      ['Define agricultural globalization.', 'Integration of domestic farm production, input markets, processing, and food trade into a worldwide economy.'],
      ['What is a phytosanitary certificate?', 'Official plant-health certificate confirming exported produce is free of regulated pests and diseases.'],
      ['Define Maximum Residue Limit (MRL).', 'Highest legally permitted pesticide residue concentration allowed on traded agricultural food.'],
      ['What are food miles?', 'Total transport distance food travels from production field to final consumer (~5–6% of total food-system GHG emissions).'],
      ['Define virtual water.', 'Total freshwater embedded in growing and processing a traded agricultural commodity.'],
      ['State India’s basmati rice exports in 2023–24 and 2024–25 (APEDA/DGCIS).', 'Approximately 5.24 million MT in 2023–24 and 6.07 million MT in 2024–25.'],
      ['Name two major agricultural imports of India.', 'Edible oils (palm, soybean, sunflower) and pulses.'],
      ['What is the WTO Amber Box?', 'Trade-distorting farm subsidies directly linked to production volume or market prices.'],
      ['Give two environmental risks of global agricultural trade.', 'Transport CO₂ emissions, virtual water depletion, and tropical deforestation for soy/palm oil.'],
      ['Why is the farmer’s share of overseas retail price often small?', 'Downstream milling, packaging, freight, customs duties, and retail margins add substantially along the chain.'],
    ],
    fiveMark: [
      ['Trace the 8-stage international farm-to-market supply chain with an Indian example.', 'Farm → Collection → Milling/Processing → Grading & Packing → Port/Customs → Ocean/Air Freight → Import Distribution → Supermarket Retail.'],
      ['Outline India’s agricultural export and import profile with verified basmati data.', 'Major exports (rice, spices, tea, marine), imports (edible oils, pulses), and APEDA/DGCIS 2023–24 & 2024–25 figures.'],
      ['Explain WTO Agreement on Agriculture support boxes and non-tariff barriers.', 'Contrast Amber, Blue, and Green boxes; define SPS/phytosanitary and MRL compliance hurdles for unorganized smallholders.'],
      ['Compare economic benefits against environmental costs of agricultural trade.', 'Table linking export income, tech, and jobs against virtual water, air-freight CO₂, deforestation, and loss of local varieties.'],
      ['Discuss how Indian FPOs can overcome export challenges sustainably.', 'Shared residue-testing labs, GAP training, cold rooms, sea freight preference, deforestation-free certification, and variety conservation.'],
    ],
    sixteenMark: [
      ['Examine the journey of an Indian basmati rice export from farm to foreign consumer, analysing value addition, standards, and sustainability.', 'Full case study with 8-stage diagram, APEDA 2023–25 stats, phytosanitary/MRL checks, retail share chart note, virtual water trade, and fair-trade balance.'],
      ['Critically assess the economic, social, and environmental impacts of agricultural globalization on Indian farmers.', 'Balance export growth & technology access against price swings, corporate contract asymmetry, small-farmer exclusion, food miles (~5–6%), virtual water, and deforestation.'],
      ['Propose a sustainable global agricultural trade framework protecting farmers, consumers, and ecosystems.', 'Cover WTO fairness, FPO compliance hubs, sustainable labeling, cold-chain loss reduction, AWD rice water savings, and indigenous seed preservation.'],
    ],
  },
  6: {
    twoMark: [
      ['Define an agro-ecosystem.', 'A human-managed ecological community (such as a rice paddy or orchard) designed to produce food, feed, or fibre.'],
      ['Name three abiotic and three biotic components of a paddy field.', 'Abiotic: sunlight, water, soil. Biotic: rice plants, frogs, fish, earthworms, microbes.'],
      ['Write a 5-step paddy-field food chain.', 'Rice plant → Grasshopper → Frog → Snake → Eagle.'],
      ['State Lindeman’s Ten Percent Law.', 'On average only ~10% of energy stored at one trophic level transfers to the next; ~90% is lost as metabolic heat.'],
      ['Why is the Pyramid of Energy always upright?', 'Because energy dissipates irreversibly as heat at every trophic transfer, never increasing upward.'],
      ['What is Azolla and why is it valued in paddy farming?', 'A floating aquatic fern hosting nitrogen-fixing cyanobacterium (Anabaena) that supplies natural organic nitrogen.'],
      ['Define pest resurgence.', 'Explosive rebound of target pests above initial levels after broad-spectrum pesticides kill natural predators.'],
      ['Distinguish food chain from food web.', 'Food chain is one linear path; food web is an interconnected network of feeding links offering greater stability.'],
      ['Name three beneficial natural predators in rice fields.', 'Frogs, wolf spiders, and dragonflies (plus insectivorous birds and paddy fish).'],
      ['What are the four pillars of a healthy diversified farm?', 'Diversify, recycle, integrate, and conserve.'],
    ],
    fiveMark: [
      ['Differentiate energy flow from nutrient cycling in tabular form.', 'Direction (unidirectional vs circular), loss (~90% heat vs conserved), replenishment (sunlight vs decomposers & N₂ fixation).'],
      ['Compare the three types of ecological pyramids.', 'Numbers, Biomass, and Energy pyramids — units, typical paddy shape, and why only Energy can never invert.'],
      ['Draw and explain the paddy-field nitrogen cycle.', 'Cover N₂ fixation (Azolla/legumes), ammonification, nitrification (NO₃⁻), root uptake, harvest removal, and denitrification.'],
      ['Explain how broad-spectrum insecticides trigger pest resurgence.', 'Walk through killing beneficial frogs/spiders/fish → faster rebound of planthoppers → worse crop damage & chemical treadmill.'],
      ['Describe an integrated rice–fish–Azolla–biogas farming system.', 'Show how fish/ducks eat weeds & pests, Azolla fixes N, dung feeds biogas, slurry enriches soil, and income diversifies.'],
    ],
    sixteenMark: [
      ['Describe the structure and functioning of a paddy-field agro-ecosystem with labelled diagrams of components, food web, energy pyramid, and nutrient cycle.', 'Comprehensive outline: biotic/abiotic tables, producers/consumers/decomposers, linear food chain vs web, 10,000 → 1,000 → 100 → 10 pyramid, N/C cycles, and sustainability.'],
      ['Explain why energy flows unidirectionally while nutrients cycle continuously, and evaluate the ecological consequences of breaking the food web with pesticides.', 'Thermodynamics + Lindeman’s law, closed biogeochemical loops, pest resurgence case mechanism, and IPM/biological alternatives.'],
      ['Design a diversified, climate-resilient integrated farming model for Indian smallholders contrasting it with conventional monoculture.', 'Include rice–fish–duck, bund trees, flowering borders, cattle + biogas, light traps, 7-row comparison table, and multi-stream farmer income benefits.'],
    ],
  },
};

export const ADDITIONAL_EXAM_QUESTIONS: ExamQuestion[] = Object.entries(SEEDS).flatMap(
  ([lecStr, group]) => {
    const lectureId = Number(lecStr);
    const two = group.twoMark.map(([question, answer], i) => ({
      id: `add-l${lectureId}-2m-${i + 1}`,
      lectureId,
      marks: 2 as const,
      question,
      answer,
      difficulty: (i < 4 ? 'Easy' : i < 8 ? 'Medium' : 'Difficult') as 'Easy' | 'Medium' | 'Difficult',
      bloom: i < 5 ? 'Remember' : 'Understand',
      co: 'CO1',
      source: 'additional' as const,
    }));
    const five = group.fiveMark.map(([question, answer], i) => ({
      id: `add-l${lectureId}-5m-${i + 1}`,
      lectureId,
      marks: 5 as const,
      question,
      answer,
      difficulty: (i < 2 ? 'Medium' : 'Difficult') as 'Easy' | 'Medium' | 'Difficult',
      bloom: i < 2 ? 'Understand' : 'Apply',
      co: 'CO1',
      source: 'additional' as const,
    }));
    const sixteen = group.sixteenMark.map(([question, answer], i) => ({
      id: `add-l${lectureId}-16m-${i + 1}`,
      lectureId,
      marks: 16 as const,
      question,
      answer,
      difficulty: 'Difficult' as const,
      bloom: 'Analyze',
      co: 'CO1',
      source: 'additional' as const,
    }));
    return [...two, ...five, ...sixteen];
  }
);
