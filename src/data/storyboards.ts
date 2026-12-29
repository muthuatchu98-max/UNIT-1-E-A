import type { StoryboardSpec } from '../types/storyboard';

export const STORYBOARDS: StoryboardSpec[] = [
  {
    id: 'sb1',
    number: 1,
    shortTitle: 'How a Crop Is Made',
    title: 'Storyboard 1: How a Crop Is Made',
    forDeck: 'PPT 1, Environmental Basis for Agriculture and Food (UNIT I: Environmental Concerns)',
    placement: 'After slide 14, "Plant growth requirements (build 2 of 2)"',
    duration: 120,
    style: '2D educational animation with labels and arrows',
    learningGoal:
      'Students see how sunlight, soil, water and air work together to turn a seed into food.',
    accentColor: '#2d7a45',
    previewTime: 30,
    scenes: [
      {
        number: 1,
        start: 0,
        end: 20,
        timeRange: '0:00 to 0:20',
        title: 'A seed in the field',
        visual:
          'Sun rises over a brown field. A hand drops a seed into a furrow. A cut-away shows the seed under the soil.',
        onScreenText: 'Every food begins in a field',
        narration:
          'Every plate of food begins in a field. A seed is planted in soil, but the seed alone is not enough. To grow into a healthy crop, it needs support from sunlight, soil, water and air working together.',
        animation: 'Slow zoom from the wide field into the soil. Sun rays fade in.',
      },
      {
        number: 2,
        start: 20,
        end: 40,
        timeRange: '0:20 to 0:40',
        title: 'Soil: anchor, store and supply',
        visual:
          'Soil layers are shown in cross-section: topsoil, subsoil. Roots grow and spread. Small icons show water drops and nutrient particles (N, P, K) inside the soil.',
        onScreenText: 'Soil: anchors roots, stores water, supplies nutrients (N, P, K)',
        narration:
          'Soil anchors the roots, stores water and holds nutrients such as nitrogen, phosphorus and potassium. Topsoil holds organic matter while subsoil anchors deeper roots so the young plant stays upright.',
        animation: 'Labels appear one by one with a small pop. Roots grow downward.',
      },
      {
        number: 3,
        start: 40,
        end: 60,
        timeRange: '0:40 to 1:00',
        title: 'Water enters the roots',
        visual:
          'Rain falls, soaks into the soil. Blue arrows move up the roots and stem. Show a pump and drip pipe as a second water source.',
        onScreenText: 'Water: carries nutrients to the plant',
        narration:
          'Rain and irrigation fill the soil. Roots absorb the water, and it travels up the stem carrying dissolved nutrients. Efficient drip irrigation delivers steady moisture directly to the root zone.',
        animation: 'Blue arrows animate upward along the stem; rain drops fall.',
      },
      {
        number: 4,
        start: 60,
        end: 84,
        timeRange: '1:00 to 1:24',
        title: 'Air enters the leaf',
        visual:
          'Zoom into a leaf. Tiny pores (stomata) open. Green arrows (CO2) enter; blue arrows (O2) leave.',
        onScreenText: 'Air: CO2 in, oxygen out (stomata)',
        narration:
          'Through tiny pores called stomata, the leaf takes in carbon dioxide from the air and releases oxygen. These microscopic pores open and close to balance gas exchange and water loss.',
        animation: 'Pores open and close; arrows move in and out.',
      },
      {
        number: 5,
        start: 84,
        end: 104,
        timeRange: '1:24 to 1:44',
        title: 'Sunlight makes sugars',
        visual:
          'Golden light strikes the leaf. Inside a chloroplast, water and CO2 combine and sugar molecules appear.',
        onScreenText: 'CO2 + H2O + light energy = sugars + O2',
        narration:
          'Sunlight provides the energy. Inside the leaf, water and carbon dioxide are turned into sugars. This is photosynthesis, the remarkable process inside chloroplasts that powers nearly all food on Earth.',
        animation: 'Light beams sweep across; the equation builds word by word.',
      },
      {
        number: 6,
        start: 104,
        end: 120,
        timeRange: '1:44 to 2:00',
        title: 'From crop to food',
        visual:
          'Time-lapse: the plant grows, ripens, is harvested, and ends as a plate of rice and vegetables. Final frame shows four icons: soil, water, air, sunlight.',
        onScreenText: 'Protect soil, water, air and climate',
        narration:
          'These sugars become grain, fruit and fodder. Protect soil, water, air and climate, and they will keep feeding us. Caring for these four natural foundations secures food for every generation.',
        animation: 'Fast time-lapse, then icons fade in with a soft chime.',
      },
    ],
    fullNarration:
      'Every plate of food begins in a field. A seed is planted in soil, but the seed alone is not enough. To grow into a healthy crop, it needs support from sunlight, soil, water and air working together. Soil anchors the roots, stores water and holds nutrients such as nitrogen, phosphorus and potassium. Topsoil holds organic matter while subsoil anchors deeper roots so the young plant stays upright. Rain and irrigation fill the soil. Roots absorb the water, and it travels up the stem carrying dissolved nutrients. Efficient drip irrigation delivers steady moisture directly to the root zone. Through tiny pores called stomata, the leaf takes in carbon dioxide from the air and releases oxygen. These microscopic pores open and close to balance gas exchange and water loss. Sunlight provides the energy. Inside the leaf, water and carbon dioxide are turned into sugars. This is photosynthesis, the remarkable process inside chloroplasts that powers nearly all food on Earth. These sugars become grain, fruit and fodder. Protect soil, water, air and climate, and they will keep feeding us. Caring for these four natural foundations secures food for every generation.',
    aiPrompt:
      'Create a 2-minute (120-second) 2D educational animation, 16:9, flat vector style with a green, blue and earth-brown colour palette, friendly and clean, suitable for university students. Scene 1: sunrise over an Indian farm field, a seed dropped into soil, cut-away view. Scene 2: soil cross-section with roots, water drops and nutrient particles. Scene 3: rain soaking into soil and blue arrows moving up the roots and stem, with a drip irrigation pipe. Scene 4: close-up of a leaf with tiny pores, green arrows going in and blue arrows going out. Scene 5: golden sunlight hitting a leaf and sugar molecules forming inside a chloroplast. Scene 6: time-lapse of the crop growing and being harvested, ending with a plate of food and four icons for soil, water, air and sunlight. Smooth camera moves, no characters speaking, soft instrumental background music. Do not render any text in the video; text labels will be added in editing.',
    colorKey: [
      { label: 'Soil', color: '#8b5e3c', meaning: 'Topsoil, subsoil, root anchor and stored N, P, K nutrients' },
      { label: 'Water', color: '#2e95d6', meaning: 'Rainwater, drip irrigation and upward nutrient flow' },
      { label: 'Air & plant', color: '#2d8a4e', meaning: 'Leaves, chloroplasts, stomata and CO₂ intake' },
      { label: 'Sunlight', color: '#d9a41e', meaning: 'Solar energy driving photosynthesis and sugar creation' },
    ],
    productionNotes: [
      'Add the on-screen text in the editor (PowerPoint, Canva or CapCut), because AI video tools often misspell labels.',
      'Record the narration in simple English at a slow pace, or use a text-to-speech voice. Add subtitles.',
      'Use music with a licence that allows educational use.',
      'In PowerPoint: Insert > Video > This Device, then set "Start: On Click".',
      'Do not use videos or images from other sources without permission.',
    ],
  },
  {
    id: 'sb2',
    number: 2,
    shortTitle: 'From Farmland to Town',
    title: 'Storyboard 2: From Farmland to Town',
    forDeck: 'PPT 2, Land Use and Landscape Changes (UNIT I: Environmental Concerns)',
    placement: 'After slide 10, "Before-and-after land-use transformation"',
    duration: 120,
    style: '2D educational animation, aerial (bird’s-eye) view with labels',
    learningGoal:
      'Students see how forest and farmland are converted to urban and industrial land, what is lost, and how planning can protect land.',
    accentColor: '#1d6b48',
    previewTime: 10,
    scenes: [
      {
        number: 1,
        start: 0,
        end: 20,
        timeRange: '0:00 to 0:20',
        title: 'A farming landscape',
        visual:
          'Aerial view of a village: fields in rows, a pond, a forest patch, a river and a few houses.',
        onScreenText: 'Land cover: forest, crops, water. Land use: farming, settlement',
        narration:
          'This is a farming landscape: fields, a pond, a patch of forest and a village. Each patch has a land cover and a land use. Forest, crops and water show what covers the surface, while farming and homes show how people use it.',
        animation: 'Slow drone-style pan. Labels fade in over each patch.',
      },
      {
        number: 2,
        start: 20,
        end: 40,
        timeRange: '0:20 to 0:40',
        title: 'Forest cleared for fields',
        visual:
          'Part of the forest is cleared. Stumps remain, then new crop rows appear in the cleared land. Soil on the bare slope turns brown and a small gully forms.',
        onScreenText: 'Deforestation: forest to cropland',
        narration:
          'To grow more food, some forest is cleared. Without tree cover, rain washes soil from the slope, and the land begins to degrade. Stumps remain behind, crop rows replace trees, and a small erosion gully starts cutting downhill.',
        animation: 'Trees fade out one by one; crop rows wipe in; brown streaks flow downhill.',
      },
      {
        number: 3,
        start: 40,
        end: 60,
        timeRange: '0:40 to 1:00',
        title: 'A road arrives',
        visual:
          'A highway is drawn across the landscape. A fuel station, shops and a bus stop appear beside it. Land price tags rise on the plots next to the road.',
        onScreenText: 'Roads raise land prices',
        narration:
          'A new road arrives. Land near the road becomes more valuable for shops and houses than for crops. Fuel stations, small shops and a bus stop soon appear, and rising land prices tempt owners to sell farmland.',
        animation: 'Road draws itself from left to right. Price tags pop up and increase.',
      },
      {
        number: 4,
        start: 60,
        end: 84,
        timeRange: '1:00 to 1:24',
        title: 'Fields become plots',
        visual:
          'Farmers sell land. Fields are divided into a grid of plots with boundary stones. Houses and apartment blocks appear. The city edge spreads outward as a grey ring.',
        onScreenText: 'Urban sprawl: city grows over farmland',
        narration:
          'Farmers sell their land. Fields are divided into plots, and the city spreads outward over fertile farmland. Boundary stones mark each new lot as green crop rows give way to houses, apartments and an expanding grey urban ring.',
        animation: 'Green rows dissolve into grey plots; the grey ring expands.',
      },
      {
        number: 5,
        start: 84,
        end: 104,
        timeRange: '1:24 to 1:44',
        title: 'Concrete, runoff and floods',
        visual:
          'A factory and a mine appear. The pond shrinks and is filled. During a storm, water cannot soak into the concrete and flows through streets as a flood. Wildlife icons stop at the road.',
        onScreenText: 'Less land, less recharge, more floods, habitat split',
        narration:
          'Factories and roads cover the soil. The pond is filled, rainwater cannot soak in, floods increase, and wildlife habitats are split. During heavy storms, runoff rushes across concrete streets while animals are blocked by the busy highway.',
        animation: 'Rain falls; blue flood layer rises in the streets; red cross on the animal path.',
      },
      {
        number: 6,
        start: 104,
        end: 120,
        timeRange: '1:44 to 2:00',
        title: 'Planning for the future',
        visual:
          'Rewind to a planned version: compact town, protected farmland zone, wetland and green belt, terraced slopes with trees and a restored pond.',
        onScreenText: 'Zoning, protection, restoration',
        narration:
          'With planning, we can protect prime farmland, wetlands and forests. Land is limited, so choose its use wisely. Compact towns, green belts, terraced slopes and restored ponds keep both people and ecosystems resilient.',
        animation: 'Screen wipes back to a green plan view with coloured zones fading in.',
      },
    ],
    fullNarration:
      'This is a farming landscape: fields, a pond, a patch of forest and a village. Each patch has a land cover and a land use. Forest, crops and water show what covers the surface, while farming and homes show how people use it. To grow more food, some forest is cleared. Without tree cover, rain washes soil from the slope, and the land begins to degrade. Stumps remain behind, crop rows replace trees, and a small erosion gully starts cutting downhill. A new road arrives. Land near the road becomes more valuable for shops and houses than for crops. Fuel stations, small shops and a bus stop soon appear, and rising land prices tempt owners to sell farmland. Farmers sell their land. Fields are divided into plots, and the city spreads outward over fertile farmland. Boundary stones mark each new lot as green crop rows give way to houses, apartments and an expanding grey urban ring. Factories and roads cover the soil. The pond is filled, rainwater cannot soak in, floods increase, and wildlife habitats are split. During heavy storms, runoff rushes across concrete streets while animals are blocked by the busy highway. With planning, we can protect prime farmland, wetlands and forests. Land is limited, so choose its use wisely. Compact towns, green belts, terraced slopes and restored ponds keep both people and ecosystems resilient.',
    aiPrompt:
      'Create a 2-minute (120-second) 2D educational animation, 16:9, flat vector style, aerial view, green, blue, grey and earth-brown palette, suitable for university students. Scene 1: an Indian farming landscape from above with crop fields, a pond, a forest patch, a river and a few houses. Scene 2: trees are cleared, crop rows appear, brown soil washes down a slope forming a gully. Scene 3: a highway is drawn across the land with shops and a fuel station. Scene 4: fields turn into a grid of plots and apartment blocks, a grey city ring expands outward. Scene 5: a factory and mine appear, the pond is filled, rain runs over concrete and floods streets, animals stop at a road. Scene 6: rewind to a planned landscape with protected farmland, a green belt, a restored pond and terraced hills. Smooth transitions, no speaking characters, soft instrumental music. Do not render text in the video; labels will be added in editing.',
    colorKey: [
      { label: 'Vegetation', color: '#4c9452', meaning: 'Forests, crops, green belts, terraced slopes' },
      { label: 'Water', color: '#3988b8', meaning: 'River, pond, wetland, storm runoff' },
      { label: 'Built-up land', color: '#7b8287', meaning: 'Highway, plots, houses, apartments, factory' },
      { label: 'Bare soil', color: '#9c6e44', meaning: 'Cleared slope, erosion gully, exposed mine' },
    ],
    productionNotes: [
      'Add labels and price tags in the editor so spelling stays correct.',
      'Use the same colour code across scenes: green for vegetation, grey for built-up land, blue for water.',
      'Record narration at a slow, calm pace (about 2 minutes total), add subtitles, and export.',
      'In PowerPoint: Insert > Video > This Device; set "Start: On Click".',
      'Do not use videos or images from other sources without permission.',
    ],
  },
  {
    id: 'sb3',
    number: 3,
    shortTitle: 'From Field to River',
    title: 'Storyboard 3: From Field to River',
    forDeck: 'PPT 3, Water Quality Issues (UNIT I: Environmental Concerns)',
    placement: 'After slide 15, "Eutrophication and algal bloom formation"',
    duration: 120,
    style: '2D educational animation with cut-away views of soil and water',
    learningGoal:
      'Students follow fertilizer and pesticide from the field into surface water and groundwater, see eutrophication step by step, and learn how it can be prevented.',
    accentColor: '#0e6ba8',
    previewTime: 72,
    scenes: [
      {
        number: 1,
        start: 0,
        end: 20,
        timeRange: '0:00 to 0:20',
        title: 'Inputs applied to the field',
        visual:
          'A farmer spreads fertilizer and sprays a pesticide on a sloping field next to a pond and a village well.',
        onScreenText: 'Fertilizer (N, P) and pesticides applied',
        narration:
          'A farmer applies fertilizer and pesticide to a crop. The crop takes up only part of the nutrients. The rest stays in the soil. Notice the colour code: yellow dots stand for nutrients like nitrogen and phosphorus, and red dots stand for pesticides.',
        animation: 'Yellow dots (nutrients) and red dots (pesticide) scatter over the soil surface.',
      },
      {
        number: 2,
        start: 20,
        end: 40,
        timeRange: '0:20 to 0:40',
        title: 'Heavy rain and runoff',
        visual:
          'Dark clouds and heavy rain. Brown water flows over the soil surface, carrying yellow and red dots, and enters the pond. The pond water turns brown.',
        onScreenText: 'Runoff carries nutrients, pesticides and sediment',
        narration:
          'Heavy rain causes runoff. Water flows over the field, carrying soil, nutrients and pesticide into the nearby pond. Brown sediment clouds the water and turns the pond murky within a single storm event.',
        animation: 'Brown stream animates downhill; the pond colour shifts to brown.',
      },
      {
        number: 3,
        start: 40,
        end: 60,
        timeRange: '0:40 to 1:00',
        title: 'Leaching to groundwater',
        visual:
          'Cut-away view of soil. Yellow dots move down through the soil to the water table. A well draws the contaminated water. A test strip shows high nitrate.',
        onScreenText: 'Leaching: nitrate reaches groundwater',
        narration:
          'Some nutrients, especially nitrate, move down through the soil and reach groundwater. This is slow, hidden and difficult to clean. When a village well draws from this aquifer, test strips detect dangerously high nitrate levels.',
        animation: 'Dots drift downward; the water table line turns yellow; a gauge rises.',
      },
      {
        number: 4,
        start: 60,
        end: 84,
        timeRange: '1:00 to 1:24',
        title: 'Nutrients and the algal bloom',
        visual:
          'In the pond, green algae multiply, forming a thick green layer on the surface. Sunlight cannot reach the plants below.',
        onScreenText: 'Eutrophication: nutrient enrichment, algal bloom',
        narration:
          'In the pond, extra nitrogen and phosphorus make algae grow very fast. A green bloom covers the surface and blocks sunlight. Without light, submerged water plants weaken and slowly fade away beneath the thick surface mat.',
        animation: 'Green layer spreads across the water; underwater plants fade.',
      },
      {
        number: 5,
        start: 84,
        end: 104,
        timeRange: '1:24 to 1:44',
        title: 'Oxygen runs out',
        visual:
          'Dead algae sink and decay. Bacteria icons multiply. A dissolved-oxygen meter falls from 8 mg/L to below 2 mg/L. Fish turn belly-up.',
        onScreenText: 'Decay uses oxygen: fish die',
        narration:
          'When the algae die, bacteria decompose them and use up the dissolved oxygen. Fish and other aquatic life die. Watch the oxygen meter drop from 8 milligrams per litre to below 2 milligrams per litre, suffocating the pond.',
        animation: 'Oxygen meter needle falls; fish icons turn grey.',
      },
      {
        number: 6,
        start: 104,
        end: 120,
        timeRange: '1:44 to 2:00',
        title: 'Prevention and testing',
        visual:
          'The same field now has a grass buffer strip, drip irrigation, and a farmer holding a soil-test card. A scientist uses a pH meter and an EC meter on the pond. Water turns clear.',
        onScreenText: 'Right dose, buffer strips, efficient irrigation, test water',
        narration:
          'Apply the right dose using a soil test, keep buffer strips, irrigate efficiently, and test the water. Prevention starts in the field. With simple monitoring using pH and EC meters, the pond recovers and runs clear again.',
        animation: 'Pond colour wipes from green to blue. Icons appear one by one.',
      },
    ],
    fullNarration:
      'A farmer applies fertilizer and pesticide to a crop. The crop takes up only part of the nutrients. The rest stays in the soil. Notice the colour code: yellow dots stand for nutrients like nitrogen and phosphorus, and red dots stand for pesticides. Heavy rain causes runoff. Water flows over the field, carrying soil, nutrients and pesticide into the nearby pond. Brown sediment clouds the water and turns the pond murky within a single storm event. Some nutrients, especially nitrate, move down through the soil and reach groundwater. This is slow, hidden and difficult to clean. When a village well draws from this aquifer, test strips detect dangerously high nitrate levels. In the pond, extra nitrogen and phosphorus make algae grow very fast. A green bloom covers the surface and blocks sunlight. Without light, submerged water plants weaken and slowly fade away beneath the thick surface mat. When the algae die, bacteria decompose them and use up the dissolved oxygen. Fish and other aquatic life die. Watch the oxygen meter drop from 8 milligrams per litre to below 2 milligrams per litre, suffocating the pond. Apply the right dose using a soil test, keep buffer strips, irrigate efficiently, and test the water. Prevention starts in the field. With simple monitoring using pH and EC meters, the pond recovers and runs clear again.',
    aiPrompt:
      'Create a 2-minute (120-second) 2D educational animation, 16:9, flat vector style with cut-away views, palette of green, blue, brown and yellow, suitable for university students. Scene 1: a farmer spreads fertilizer and sprays pesticide on a sloping crop field beside a pond and village well; yellow and red dots on the soil. Scene 2: heavy rain and brown runoff carrying dots into the pond. Scene 3: cut-away of soil with yellow dots moving down to the water table and a well. Scene 4: pond covered with a thick green algal bloom. Scene 5: algae decaying, a dissolved-oxygen meter dropping, fish floating dead. Scene 6: the same field with grass buffer strips and drip irrigation, a farmer with a soil-test card, a pH and EC meter at the pond, water turning clear. Smooth transitions, no speaking characters, soft instrumental music. Do not render text in the video; labels will be added in editing.',
    colorKey: [
      { label: 'Nutrients (N, P)', color: '#e5b822', meaning: 'Yellow dots for fertilizer nutrients and nitrate' },
      { label: 'Pesticides', color: '#d4453a', meaning: 'Red dots for chemical spray residue' },
      { label: 'Sediment', color: '#8f5e36', meaning: 'Brown particles carried by surface runoff' },
      { label: 'Algal bloom', color: '#4c9e35', meaning: 'Rapid green surface growth blocking sunlight' },
    ],
    productionNotes: [
      'Add the on-screen text and the oxygen-meter numbers in the editor.',
      'Keep the colour code constant: yellow dots for nutrients, red dots for pesticides, brown for sediment.',
      'Pause after scene 5 (1:44) in class and ask: "Where could we have stopped this?" Then play scene 6.',
      'In PowerPoint: Insert > Video > This Device; set "Start: On Click".',
      'Do not use videos or images from other sources without permission.',
    ],
    pausePrompt: {
      afterScene: 5,
      atSecond: 104,
      question: 'Where could we have stopped this?',
      note: 'Recommended classroom pause after Scene 5 (1:44) before revealing Scene 6.',
    },
  },
  {
    id: 'sb4',
    number: 4,
    shortTitle: 'A Village Changes',
    title: 'Storyboard 4: A Village Changes',
    forDeck: 'PPT 4, Changing Social Structure and Economic Focus (UNIT I: Environmental Concerns)',
    placement: 'After slide 8, "Rural-to-urban migration"',
    duration: 120,
    style: '2D educational animation, side-view village and city scenes with simple characters',
    learningGoal:
      'Students see how a traditional farming community changes through mechanisation, shrinking landholdings, migration and market-oriented farming, and how cooperation can help small farmers.',
    accentColor: '#b36b1e',
    previewTime: 8,
    scenes: [
      {
        number: 1,
        start: 0,
        end: 20,
        timeRange: '0:00 to 0:20',
        title: 'A traditional village',
        visual:
          'Morning in a village. A farmer ploughs with bullocks, women transplant rice, children walk to school. The harvest is shared among the family.',
        onScreenText: 'Traditional farming: family labour, animal power, food for the family',
        narration:
          'In a traditional village, families farm together. Bullocks plough, family members work in the fields, and most of the food is for the family. Daily life revolves around shared labour, local knowledge and seasonal harvests.',
        animation: 'Gentle horizontal pan across the village. Characters move in a loop.',
      },
      {
        number: 2,
        start: 20,
        end: 40,
        timeRange: '0:20 to 0:40',
        title: 'New seeds, tractors and markets',
        visual:
          'A tractor replaces the bullocks. Fertilizer bags and improved seed packets appear. A truck carries sacks to the market. Rupee icons float up.',
        onScreenText: 'Mechanisation, purchased inputs, market sale',
        narration:
          'New seeds, fertilizer and tractors raise yields. Farmers begin to sell more of their crop in the market. As machines replace animal power, farming shifts from growing food at home toward buying inputs and earning cash income.',
        animation: 'Bullocks slide out; tractor slides in. Yield bars grow taller.',
      },
      {
        number: 3,
        start: 40,
        end: 60,
        timeRange: '0:40 to 1:00',
        title: 'Smaller farms, rising costs',
        visual:
          'One large field is divided between brothers into smaller plots. A bar chart shows farm size falling from 2.28 hectares to 1.08 hectares. Cost icons (seed, fuel, labour) grow while the crop price tag stays low.',
        onScreenText: 'Average farm size: 2.28 ha (1970-71) to 1.08 ha (2015-16)',
        narration:
          'With each generation, land is divided. The average farm in India is now about one hectare, while costs keep rising. Seed, fuel and labour expenses climb steadily, yet the price paid for crops often remains low and uncertain.',
        animation: 'Field splits into plots; bars shrink; cost icons expand.',
      },
      {
        number: 4,
        start: 60,
        end: 84,
        timeRange: '1:00 to 1:24',
        title: 'Young people move to the city',
        visual:
          'A young man boards a bus with a bag. In the city he works on construction and in a small factory. Money (remittance) travels by phone back to the village. In the village, an older farmer hires a combine for harvest and women do more field work.',
        onScreenText: 'Migration, remittances, labour shortage',
        narration:
          'Low farm income pushes many young people to cities for work. They send money home, but villages face a shortage of farm labour. Older farmers must hire machines at harvest while women carry a growing share of field work.',
        animation: 'Bus drives left to right; coin icons travel back along a dotted line.',
      },
      {
        number: 5,
        start: 84,
        end: 104,
        timeRange: '1:24 to 1:44',
        title: 'Cooperation and digital markets',
        visual:
          'Farmers meet under a tree and form a producer organisation. A shared cold storage and a custom hiring centre appear. A farmer checks market price and weather on a smartphone; a dairy cooperative collects milk.',
        onScreenText: 'FPOs, cooperatives, custom hiring, e-NAM, mobile advisories',
        narration:
          'When small farmers work together in cooperatives and producer organisations, they share machines, storage and markets. Mobile phones bring prices and weather alerts. Collective strength lowers costs and helps farmers earn fairer prices.',
        animation: 'Farmer icons link with lines into a group; the phone screen pops up.',
      },
      {
        number: 6,
        start: 104,
        end: 120,
        timeRange: '1:44 to 2:00',
        title: 'A balanced future',
        visual:
          'A village with mixed crops, trees, a solar pump, a tractor and bullock side by side, and children going to school. Final frame: three icons for economic, social and environmental sustainability.',
        onScreenText: 'Profitable, fair and sustainable',
        narration:
          'Modern farming should be profitable, fair to all farmers and kind to the environment. Balancing economic stability, social equity and ecological care builds thriving villages for future generations.',
        animation: 'Slow zoom out; three icons fade in with a soft chime.',
      },
    ],
    fullNarration:
      'In a traditional village, families farm together. Bullocks plough, family members work in the fields, and most of the food is for the family. Daily life revolves around shared labour, local knowledge and seasonal harvests. New seeds, fertilizer and tractors raise yields. Farmers begin to sell more of their crop in the market. As machines replace animal power, farming shifts from growing food at home toward buying inputs and earning cash income. With each generation, land is divided. The average farm in India is now about one hectare, while costs keep rising. Seed, fuel and labour expenses climb steadily, yet the price paid for crops often remains low and uncertain. Low farm income pushes many young people to cities for work. They send money home, but villages face a shortage of farm labour. Older farmers must hire machines at harvest while women carry a growing share of field work. When small farmers work together in cooperatives and producer organisations, they share machines, storage and markets. Mobile phones bring prices and weather alerts. Collective strength lowers costs and helps farmers earn fairer prices. Modern farming should be profitable, fair to all farmers and kind to the environment. Balancing economic stability, social equity and ecological care builds thriving villages for future generations.',
    aiPrompt:
      'Create a 2-minute (120-second) 2D educational animation, 16:9, flat vector style, warm earthy and green palette, simple friendly characters, suitable for university students. Scene 1: an Indian village in the morning with a farmer ploughing with bullocks, women transplanting rice, children walking to school. Scene 2: a tractor replaces bullocks, fertilizer bags and seed packets appear, a truck takes sacks to a market. Scene 3: a large field splits into smaller plots while cost icons grow and a bar chart shrinks. Scene 4: a young man boards a bus to the city, works on construction, sends money home by phone; an older farmer hires a combine at harvest. Scene 5: farmers meet under a tree and form a cooperative, shared cold storage, a farmer reading prices on a smartphone, a dairy cooperative collecting milk. Scene 6: a balanced village with mixed crops, trees, a solar pump, a tractor and a bullock cart, ending with three icons. Smooth transitions, no lip-synced speaking, soft instrumental music. Do not render text in the video; labels will be added in editing.',
    colorKey: [
      { label: 'Agriculture & green', color: '#5c9a47', meaning: 'Rice fields, trees, mixed crops, solar balance' },
      { label: 'Warm village earth', color: '#c48341', meaning: 'Houses, soil, grain sacks, morning sun' },
      { label: 'Urban & machinery', color: '#5d6b78', meaning: 'Tractor, bus, city skyline, factory, combine' },
      { label: 'Income & markets', color: '#d99a1e', meaning: 'Rupee icons, remittances, e-NAM digital links' },
    ],
    productionNotes: [
      'Add numbers and labels (2.28 ha, 1.08 ha) in the editor, using the Agriculture Census figures from slide 11 of the PPT.',
      'Keep characters respectful and realistic; avoid stereotypes.',
      'Pause after scene 4 (1:24) and ask: "What would make farming attractive for young people?"',
      'In PowerPoint: Insert > Video > This Device; set "Start: On Click".',
      'Do not use videos or images from other sources without permission.',
    ],
    pausePrompt: {
      afterScene: 4,
      atSecond: 84,
      question: 'What would make farming attractive for young people?',
      note: 'Recommended classroom pause after Scene 4 (1:24) before showing cooperative solutions.',
    },
  },
  {
    id: 'sb5',
    number: 5,
    shortTitle: 'Journey of a Farm Product',
    title: 'Storyboard 5: The Journey of a Farm Product',
    forDeck: 'PPT 5, Globalization and Its Impacts (UNIT I: Environmental Concerns)',
    placement: 'After slide 9, "Farm-to-market international supply chain"',
    duration: 120,
    style: '2D motion graphics with a world map, route lines and icons',
    learningGoal:
      'Students follow a product (basmati rice or mango pulp) from an Indian farm through packing, port and shipping to a foreign consumer, and see the benefits and the environmental costs along the way.',
    accentColor: '#c45d1f',
    previewTime: 72,
    scenes: [
      {
        number: 1,
        start: 0,
        end: 20,
        timeRange: '0:00 to 0:20',
        title: 'On the farm',
        visual:
          'A basmati rice field in Punjab at harvest. A farmer and an FPO officer check grain quality. A quality-standards checklist icon appears.',
        onScreenText: 'Production to export standards',
        narration:
          'Our journey begins on a farm. The farmer grows basmati rice to the quality and residue standards that overseas buyers demand. Together with an officer, every batch is checked for grain length, moisture, safety and full traceability.',
        animation: 'Camera zooms into the field; a checklist ticks off.',
      },
      {
        number: 2,
        start: 20,
        end: 40,
        timeRange: '0:20 to 0:40',
        title: 'Grading, packing and processing',
        visual:
          'Trucks carry the grain to a mill. Machines clean, grade and pack the rice into labelled bags. A food-safety inspector tests samples.',
        onScreenText: 'Collection, grading, processing, packing',
        narration:
          'The grain is cleaned, milled, graded and packed. Each step adds value and must meet food-safety rules. Along the conveyor line, inspectors test samples before stamping every bag as ready for international export.',
        animation: 'Conveyor belt moves bags from left to right; stamps appear on bags.',
      },
      {
        number: 3,
        start: 40,
        end: 60,
        timeRange: '0:40 to 1:00',
        title: 'Port, customs and containers',
        visual:
          'Bags are loaded into a container at a port. Customs officers check papers, including a phytosanitary certificate. A crane lifts the container on to a ship.',
        onScreenText: 'Export paperwork, customs, containers',
        narration:
          'At the port, officials check the paperwork and a plant-health certificate. A crane loads the container onto a ship. Once the phytosanitary document is approved, the sealed container joins hundreds of others bound overseas.',
        animation: 'Crane arm moves; the container slides on board; document icon stamps approved.',
      },
      {
        number: 4,
        start: 60,
        end: 84,
        timeRange: '1:00 to 1:24',
        title: 'Across the ocean',
        visual:
          'A world map. A ship travels from India to the Gulf and Europe, a plane carries flowers to Europe. Other arrows show soybean from Brazil and edible oil to India. A small cloud of CO2 trails the ship and the plane.',
        onScreenText: 'Global trade routes: sea and air freight',
        narration:
          'Ships and planes carry farm products across continents. India exports rice, spices and tea, and imports edible oil and pulses. Every long journey uses fuel and creates transport emissions, connecting farms and ecosystems worldwide.',
        animation: 'Dotted route lines draw across the map; ship and plane icons move along them.',
      },
      {
        number: 5,
        start: 84,
        end: 104,
        timeRange: '1:24 to 1:44',
        title: 'Into a foreign market',
        visual:
          'The container is unloaded at a foreign port, trucked to a supermarket, and a shopper picks a bag of basmati rice. A price tag shows several times the farm-gate price.',
        onScreenText: 'Retail: the farmer’s share is small',
        narration:
          'Finally, the rice reaches a shop in another country. By then the price is many times what the farmer received. Milling, shipping, duties and retail margins grow step by step, leaving a small share at the farm gate.',
        animation: 'Price tag grows as it moves through stages; the farmer’s share is shown as a small slice of a pie chart.',
      },
      {
        number: 6,
        start: 104,
        end: 120,
        timeRange: '1:44 to 2:00',
        title: 'Benefits and costs',
        visual:
          'A balance scale. Left pan: export income, technology and jobs. Right pan: price swings, chemical limits, deforestation for palm oil and soy, emissions and loss of local varieties. A sustainability label is stamped on the bag.',
        onScreenText: 'Trade can help farmers and the environment, if managed well',
        narration:
          'Global trade brings income and technology, but also risks to farmers and the environment. Good standards and fair chains can balance them. Responsible sourcing helps protect forests, biodiversity and farmer livelihoods.',
        animation: 'Scale tips left and right, then levels as a green label appears.',
      },
    ],
    fullNarration:
      'Our journey begins on a farm. The farmer grows basmati rice to the quality and residue standards that overseas buyers demand. Together with an officer, every batch is checked for grain length, moisture, safety and full traceability. The grain is cleaned, milled, graded and packed. Each step adds value and must meet food-safety rules. Along the conveyor line, inspectors test samples before stamping every bag as ready for international export. At the port, officials check the paperwork and a plant-health certificate. A crane loads the container onto a ship. Once the phytosanitary document is approved, the sealed container joins hundreds of others bound overseas. Ships and planes carry farm products across continents. India exports rice, spices and tea, and imports edible oil and pulses. Every long journey uses fuel and creates transport emissions, connecting farms and ecosystems worldwide. Finally, the rice reaches a shop in another country. By then the price is many times what the farmer received. Milling, shipping, duties and retail margins grow step by step, leaving a small share at the farm gate. Global trade brings income and technology, but also risks to farmers and the environment. Good standards and fair chains can balance them. Responsible sourcing helps protect forests, biodiversity and farmer livelihoods.',
    aiPrompt:
      'Create a 2-minute (120-second) 2D motion-graphics educational video, 16:9, flat vector style with a green, blue, orange and earth-brown palette, suitable for university students. Scene 1: a basmati rice field at harvest, a farmer and an officer inspecting grain. Scene 2: trucks, a rice mill, a conveyor belt with labelled bags and a food-safety inspector. Scene 3: a port with a crane loading a container onto a ship and customs officers stamping papers. Scene 4: a stylised world map with dotted route lines from India to the Gulf and Europe, with a ship and a plane following the routes, and other lines for soybean and edible oil. Scene 5: a foreign supermarket where a shopper picks up a bag of rice, with a price tag growing through the supply chain and a pie chart showing a small farmer share. Scene 6: a balance scale weighing benefits against costs, ending with a sustainability label on the bag. Smooth transitions, no speaking characters, soft instrumental music. Do not render text in the video; labels will be added in editing.',
    colorKey: [
      { label: 'Export routes', color: '#d97024', meaning: 'Basmati rice, spices, tea & flowers leaving India' },
      { label: 'Import routes', color: '#2b7aa8', meaning: 'Soybean, edible oil & pulses arriving in India' },
      { label: 'Farm & standards', color: '#458f4f', meaning: 'Crop field, approved stamps, sustainability label' },
      { label: 'Trade logistics', color: '#7b5b3c', meaning: 'Milling, containers, retail supply chain' },
    ],
    productionNotes: [
      'Do not show real company brand names or logos.',
      'The farmer’s share pie chart is illustrative; use data from a published source if you show real numbers.',
      'Pause at scene 4 (1:24) and ask: "What are the environmental effects of long supply chains?" Compare with the slide on food miles (transport is only about 5 to 6% of food-system emissions).',
      'In PowerPoint: Insert > Video > This Device; set "Start: On Click".',
      'Do not use videos or images from other sources without permission.',
    ],
    pausePrompt: {
      afterScene: 4,
      atSecond: 84,
      question: 'What are the environmental effects of long supply chains?',
      note: 'Compare with the slide on food miles (transport is ~5–6% of food-system emissions).',
    },
  },
  {
    id: 'sb6',
    number: 6,
    shortTitle: 'Life in a Rice Field',
    title: 'Storyboard 6: Life in a Rice Field',
    forDeck: 'PPT 6, Agro-ecosystems (UNIT I: Environmental Concerns)',
    placement: 'After slide 11, "Nutrient cycling in an agro-ecosystem"',
    duration: 120,
    style: '2D educational animation with a cut-away of a paddy field (above and below the water)',
    learningGoal:
      'Students see the components of an agro-ecosystem, follow a food chain and energy flow, understand nutrient cycling, and see how a broad-spectrum pesticide can break the ecosystem.',
    accentColor: '#2d7a4b',
    previewTime: 48,
    scenes: [
      {
        number: 1,
        start: 0,
        end: 20,
        timeRange: '0:00 to 0:20',
        title: 'Meet the paddy ecosystem',
        visual:
          'A flooded rice field in cut-away. Above water: rice plants, insects, birds, sun and rain. Below water: fish, frogs, Azolla, and soil with microbes and earthworms.',
        onScreenText: 'Abiotic: sun, water, soil, air. Biotic: crops, animals, microbes',
        narration:
          'A paddy field is an agro-ecosystem. It has non-living parts, such as sun, water and soil, and living parts, such as rice, insects, frogs, fish and microbes. Above and below the water, every species plays an important role.',
        animation: 'Labels pop up over each component with a soft sound.',
      },
      {
        number: 2,
        start: 20,
        end: 40,
        timeRange: '0:20 to 0:40',
        title: 'A food chain in the field',
        visual:
          'A grasshopper eats a rice leaf; a frog catches the grasshopper; a snake catches the frog; an eagle swoops down. Arrows follow each step.',
        onScreenText: 'Rice to grasshopper to frog to snake to eagle',
        narration:
          'Rice makes food from sunlight. A grasshopper eats the rice, a frog eats the grasshopper, a snake eats the frog, and an eagle eats the snake. Each link connects energy and natural pest control across the field.',
        animation: 'Highlight moves along the chain; arrows draw in sequence.',
      },
      {
        number: 3,
        start: 40,
        end: 60,
        timeRange: '0:40 to 1:00',
        title: 'Energy flows one way',
        visual:
          'An energy pyramid appears beside the chain: 10,000 units at rice, 1,000 at the grasshopper, 100 at the frog, 10 at the snake. Heat waves rise from each level.',
        onScreenText: 'Only about 10% of energy passes to the next level',
        narration:
          'Energy flows in one direction. At each step, only about ten percent passes to the next level. The rest is lost as heat. That is why ten thousand units at rice leave only ten units by the time energy reaches the snake.',
        animation: 'Bars grow from bottom to top, each one a tenth the length of the one below.',
      },
      {
        number: 4,
        start: 60,
        end: 84,
        timeRange: '1:00 to 1:24',
        title: 'Nutrients go round',
        visual:
          'Dead leaves, dung and dead animals fall into the soil. Earthworms, fungi and bacteria break them down. Glowing nutrient particles move back to the roots. Azolla and legumes pull nitrogen from the air. A harvest basket removes some nutrients and a fertilizer bag adds some.',
        onScreenText: 'Decomposers recycle nutrients; nitrogen fixation adds more',
        narration:
          'Nutrients move in a cycle. Decomposers break down dead matter and release nutrients for the plants. Azolla and legumes add nitrogen from the air. Unlike energy, nutrients return to the soil again and again unless carried away at harvest.',
        animation: 'Circular arrow rotates; glowing particles travel from soil to roots to plants to soil.',
      },
      {
        number: 5,
        start: 84,
        end: 104,
        timeRange: '1:24 to 1:44',
        title: 'When the web breaks',
        visual:
          'A sprayer applies a broad-spectrum insecticide. Frogs, spiders and fish fall, then planthoppers multiply and cover the rice. A red cross appears over the food web.',
        onScreenText: 'Pesticide kills helpers too: pest resurgence',
        narration:
          'If a broad-spectrum pesticide is sprayed, it kills the helpful frogs and spiders as well. The pests return in greater numbers. Without natural enemies keeping them in check, planthoppers rebound quickly and damage the crop.',
        animation: 'Natural enemies fade out; pest icons multiply; the web lines break.',
      },
      {
        number: 6,
        start: 104,
        end: 120,
        timeRange: '1:44 to 2:00',
        title: 'A healthier farm',
        visual:
          'A diversified farm: rice with fish, ducks, trees on the bunds, flowering plants along the edge, a cow with a biogas unit, and a farmer using a light trap. The food web is complete again.',
        onScreenText: 'Diversify, recycle, integrate, conserve',
        narration:
          'A healthy farm keeps its ecosystem working. Diversify, recycle nutrients, integrate crops and animals, and protect nature’s helpers. Rice-fish systems, ducks, flowering borders and bund trees restore balance across the landscape.',
        animation: 'Pan across the farm; the four words appear one by one.',
      },
    ],
    fullNarration:
      'A paddy field is an agro-ecosystem. It has non-living parts, such as sun, water and soil, and living parts, such as rice, insects, frogs, fish and microbes. Above and below the water, every species plays an important role. Rice makes food from sunlight. A grasshopper eats the rice, a frog eats the grasshopper, a snake eats the frog, and an eagle eats the snake. Each link connects energy and natural pest control across the field. Energy flows in one direction. At each step, only about ten percent passes to the next level. The rest is lost as heat. That is why ten thousand units at rice leave only ten units by the time energy reaches the snake. Nutrients move in a cycle. Decomposers break down dead matter and release nutrients for the plants. Azolla and legumes add nitrogen from the air. Unlike energy, nutrients return to the soil again and again unless carried away at harvest. If a broad-spectrum pesticide is sprayed, it kills the helpful frogs and spiders as well. The pests return in greater numbers. Without natural enemies keeping them in check, planthoppers rebound quickly and damage the crop. A healthy farm keeps its ecosystem working. Diversify, recycle nutrients, integrate crops and animals, and protect nature’s helpers. Rice-fish systems, ducks, flowering borders and bund trees restore balance across the landscape.',
    aiPrompt:
      'Create a 2-minute (120-second) 2D educational animation, 16:9, flat vector style, bright green, blue and earth-brown palette, cut-away view of a flooded Indian paddy field, suitable for university students. Scene 1: the paddy field with rice plants, insects, birds, sun and rain above the water, and fish, frogs, floating Azolla, earthworms and soil microbes below. Scene 2: a grasshopper eats a rice leaf, a frog catches it, a snake catches the frog, an eagle swoops down, with arrows. Scene 3: an energy pyramid appears beside the chain, with heat waves rising from each level. Scene 4: dead leaves and dung fall to the soil, earthworms, fungi and bacteria break them down, glowing nutrient particles move back to rice roots in a circular cycle, Azolla and legumes pull nitrogen from the air. Scene 5: a sprayer applies insecticide, frogs, spiders and fish die, planthoppers multiply across the rice. Scene 6: a diversified farm with rice-fish, ducks, trees on bunds, flowering border plants, a cow with a biogas unit, and a complete food web. Smooth transitions, no speaking characters, soft instrumental music. Do not render text in the video; labels will be added in editing.',
    colorKey: [
      { label: 'Producers & flora', color: '#4c9e45', meaning: 'Rice crop, Azolla, bund trees, border flowers' },
      { label: 'Flooded water', color: '#3b95c4', meaning: 'Paddy water layer, fish habitat, rain' },
      { label: 'Soil & decomposers', color: '#7a5234', meaning: 'Soil bed, microbes, earthworms, fungi' },
      { label: 'Energy & nutrients', color: '#f0b92d', meaning: 'Sunlight, recycled nutrient glow, heat waves' },
    ],
    productionNotes: [
      'Use the same icons as the PPT food-chain and nutrient-cycle slides (slides 9 to 11) for consistency.',
      'Add the pyramid numbers (10,000, 1,000, 100, 10) and the labels in the editor.',
      'Pause after scene 5 (1:44) and ask: "How did our actions break the food web?" Then play scene 6.',
      'In PowerPoint: Insert > Video > This Device; set "Start: On Click".',
      'Do not use videos or images from other sources without permission.',
    ],
    pausePrompt: {
      afterScene: 5,
      atSecond: 104,
      question: 'How did our actions break the food web?',
      note: 'Recommended classroom pause after Scene 5 (1:44) before revealing the diversified farm.',
    },
  },
];

export const getStoryboardById = (id: string): StoryboardSpec =>
  STORYBOARDS.find((sb) => sb.id === id) ?? STORYBOARDS[0];
