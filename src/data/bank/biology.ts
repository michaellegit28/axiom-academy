import { build, type Row } from './author';

/**
 * Biology: 40 questions. Genetics items require a Punnett square or a
 * probability calculation, ecology items require the 10% energy rule, and
 * the rest test the detail of physiology. Five items carry diagrams: two
 * labelled leaf sections, a pH table, a genetics table and a bar chart.
 */

/** A transverse section of a leaf, drawn schematically (not to scale). */
const LEAF_SECTION = {
  type: 'labelled' as const,
  caption: 'Transverse section of a leaf (schematic)',
  width: 260,
  height: 200,
  parts: [
    { kind: 'rect' as const, x: 20, y: 20, w: 220, h: 26, label: 'A', side: 'left' as const, fill: '#bbf7d0' },
    { kind: 'rect' as const, x: 20, y: 46, w: 220, h: 56, label: 'B', side: 'left' as const, fill: '#86efac' },
    { kind: 'rect' as const, x: 20, y: 102, w: 220, h: 48, label: 'C', side: 'left' as const, fill: '#fde68a' },
    { kind: 'rect' as const, x: 20, y: 150, w: 220, h: 26, label: 'D', side: 'left' as const, fill: '#bbf7d0' },
  ],
};

const ROWS: Row[] = [
  // ---- Genetics ----
  ['bio-01', 'Genetics', 'medium', 'In a dihybrid cross, AaBb × AaBb, what proportion of the offspring are aabb?', ['1/16', '1/4', '1/8', '9/16'], 0, 'The chance of aa is 1/4 and the chance of bb is 1/4. Since the two genes assort independently, aabb = 1/4 × 1/4 = 1/16.'],
  ['bio-02', 'Genetics', 'medium', 'Two carriers of an autosomal recessive condition (Aa × Aa) have two children. What is the probability that both children have the condition?', ['1/4', '1/8', '1/16', '1/2'], 2, 'The probability that one child is affected (aa) is 1/4. For two independent children, the probability is 1/4 × 1/4 = 1/16.'],
  ['bio-03', 'Sex linkage', 'hard', 'A colour-blind man (XᵇY) marries a woman with normal vision who is homozygous for the normal allele (XᴮXᴮ). What is the probability that their son is colour-blind?', ['0', '1/4', '1/2', '1'], 0, 'A son receives his X chromosome from his mother, who passes on the normal allele Xᴮ. Sons are therefore not colour-blind. Daughters receive Xᵇ from their father and are carriers.'],
  ['bio-04', 'Hardy–Weinberg', 'hard', 'In a population, 16% of individuals show a recessive trait. What proportion are heterozygous carriers (2pq)?', ['0.16', '0.36', '0.48', '0.84'], 2, 'q² = 0.16, so q = 0.4 and p = 0.6. The heterozygote frequency is 2pq = 2 × 0.6 × 0.4 = 0.48.'],
  ['bio-05', 'Genetics', 'medium', 'The table shows the phenotypes of 160 offspring from a dihybrid cross. What is the ratio of tall to short plants?', ['1 : 1', '3 : 1', '9 : 7', '2 : 1'], 1, 'Tall plants: 90 + 30 = 120. Short plants: 30 + 10 = 40. The ratio 120 : 40 simplifies to 3 : 1.', { diagram: { type: 'table', caption: 'Phenotypes of 160 offspring', head: ['Phenotype', 'Number'], rows: [['Tall, round', '90'], ['Tall, wrinkled', '30'], ['Short, round', '30'], ['Short, wrinkled', '10']] } }],
  ['bio-06', 'Genetics', 'medium', 'A woman with blood group A (heterozygous, IᴬO) and a man with blood group B (heterozygous, IᴮO) have a child. What is the probability that the child has blood group O?', ['1/4', '1/2', '3/4', '1/8'], 0, 'Blood group O needs two i alleles, so the child must receive O from each parent. Each parent gives an O allele with probability 1/2, so the probability is 1/2 × 1/2 = 1/4.'],

  // ---- Ecology ----
  ['bio-07', 'Ecology', 'medium', 'Producers in a food chain contain 10 000 kJ of energy. Assuming 10% of the energy passes on at each level, how much energy reaches the secondary consumers?', ['10 kJ', '100 kJ', '1000 kJ', '10 000 kJ'], 1, 'Primary consumers receive 1000 kJ and secondary consumers receive 10% of that, which is 100 kJ.'],
  ['bio-08', 'Ecology', 'easy', 'Which process returns carbon to the atmosphere as carbon dioxide?', ['photosynthesis', 'respiration', 'nitrogen fixation', 'transpiration'], 1, 'Respiration by living organisms releases carbon dioxide. Photosynthesis removes it from the atmosphere.'],
  ['bio-09', 'Nitrogen cycle', 'hard', 'Which group of bacteria converts nitrates in the soil into nitrogen gas?', ['nitrifying bacteria', 'denitrifying bacteria', 'nitrogen-fixing bacteria', 'saprophytic fungi'], 1, 'Denitrifying bacteria reduce nitrates to nitrogen gas, which returns to the atmosphere. Nitrifying bacteria do the reverse, making nitrates from ammonium.'],
  ['bio-10', 'Ecology', 'medium', 'The bar chart shows the mean number of woodlice per quadrat in four habitats. How many more woodlice per quadrat are found in the hedgerow than in the pond edge?', ['8', '12', '16', '28'], 2, 'The hedgerow has 22 woodlice per quadrat and the pond edge has 6. The difference is 22 − 6 = 16.', { diagram: { type: 'bar', caption: 'Mean woodlice per quadrat', xLabel: 'Habitat', yLabel: 'Woodlice per quadrat', labels: ['Woodland', 'Meadow', 'Hedgerow', 'Pond edge'], values: [14, 9, 22, 6] } }],

  // ---- Plants ----
  ['bio-11', 'Photosynthesis', 'hard', 'At low light intensity, raising the light intensity increases the rate of photosynthesis, but raising the carbon dioxide concentration does not. What is the limiting factor at low light intensity?', ['light intensity', 'carbon dioxide concentration', 'temperature', 'water supply'], 0, 'When the rate responds to light but not to carbon dioxide, light is the factor limiting the rate.'],
  ['bio-12', 'Respiration', 'hard', 'What is the respiratory quotient (RQ) of glucose when it is completely oxidised?', ['0.7', '1.0', '1.3', '2.0'], 1, 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O. RQ = volume of CO₂ produced ÷ volume of O₂ consumed = 6/6 = 1.0.'],
  ['bio-13', 'Osmosis', 'easy', 'A plant cell placed in a solution loses turgor and becomes flaccid. The solution is most likely:', ['hypotonic', 'hypertonic', 'isotonic', 'pure water'], 1, 'Water leaves the cell by osmosis, so the surrounding solution has a lower water potential than the cell. It is hypertonic to the cell.'],
  ['bio-14', 'Transport in plants', 'easy', 'Which tissue transports sucrose through a plant?', ['xylem', 'phloem', 'cambium', 'epidermis'], 1, 'Phloem carries sugars from the leaves to the rest of the plant. Xylem carries water and mineral ions.'],
  ['bio-15', 'Transpiration', 'easy', 'Which environmental change INCREASES the rate of transpiration?', ['high humidity', 'strong wind', 'low temperature', 'darkness'], 1, 'Wind removes water vapour from around the leaf, which steepens the diffusion gradient and speeds up transpiration.'],

  // ---- Diagram questions: leaf section ----
  ['bio-16', 'Plant structure', 'easy', 'The diagram shows a transverse section of a leaf. Which label marks the upper epidermis?', ['A', 'B', 'C', 'D'], 0, 'A is the upper epidermis, the transparent layer on the top surface of the leaf.', { diagram: LEAF_SECTION }],
  ['bio-17', 'Plant structure', 'medium', 'Using the same leaf section, which label marks the spongy mesophyll, where most gas exchange takes place?', ['A', 'B', 'C', 'D'], 2, 'C is the spongy mesophyll. Its loosely packed cells have many air spaces, which allow gas exchange.', { diagram: LEAF_SECTION }],
  ['bio-18', 'Plant structure', 'medium', 'Using the same leaf section, which label marks the layer with the most chloroplasts, and so the main site of photosynthesis?', ['A', 'B', 'C', 'D'], 1, 'B is the palisade mesophyll, a layer of tall, tightly packed cells that contain the most chloroplasts.', { diagram: LEAF_SECTION }],

  // ---- Digestion and nutrition ----
  ['bio-19', 'Digestion', 'easy', 'Which enzyme begins the digestion of proteins in the stomach?', ['amylase', 'lipase', 'pepsin', 'maltase'], 2, 'Pepsin is secreted by the stomach lining and breaks proteins into smaller polypeptides. Amylase, lipase and maltase act elsewhere in the gut.'],
  ['bio-20', 'Digestion', 'medium', 'What is the function of bile in digestion?', ['It digests proteins into amino acids.', 'It emulsifies fats into smaller droplets.', 'It converts starch into maltose.', 'It kills bacteria in the stomach.'], 1, 'Bile contains bile salts, which emulsify fats and so increase their surface area for lipase.'],
  ['bio-21', 'Enzymes', 'medium', 'The table shows the rate of an enzyme-catalysed reaction at different pH values. At which pH is the enzyme most active?', ['pH 2', 'pH 6', 'pH 7', 'pH 10'], 2, 'The highest rate, 16 units, occurs at pH 7, so this is the optimum pH.', { diagram: { type: 'table', caption: 'Enzyme activity at different pH values', head: ['pH', 'Rate (units)'], rows: [['2', '3'], ['4', '9'], ['6', '15'], ['7', '16'], ['8', '10'], ['10', '1']] } }],

  // ---- Circulation, excretion and the kidney ----
  ['bio-22', 'Circulation', 'medium', 'During ventricular systole, which valves are closed?', ['atrioventricular valves', 'semilunar valves', 'both pairs of valves', 'neither pair of valves'], 0, 'As the ventricles contract, pressure forces the atrioventricular valves shut. The semilunar valves open to let blood into the aorta and pulmonary artery.'],
  ['bio-23', 'Excretion', 'medium', 'Ultrafiltration of the blood takes place in which part of the nephron?', ['loop of Henle', 'Bowman’s capsule and its glomerulus', 'collecting duct', 'ureter'], 1, 'Blood pressure forces water and small solutes out of the glomerulus into Bowman’s capsule. This is ultrafiltration.'],
  ['bio-24', 'Excretion', 'easy', 'What is the main nitrogenous waste product of protein metabolism in humans?', ['ammonia', 'urea', 'uric acid', 'creatinine'], 1, 'Ammonia is toxic and is converted in the liver to urea, which is excreted in urine.'],

  // ---- Hormones and the nervous system ----
  ['bio-25', 'Hormones', 'easy', 'Insulin is produced by which structures in the pancreas?', ['acinar cells', 'islets of Langerhans', 'bile ducts', 'liver cells'], 1, 'Insulin is made in the β cells of the islets of Langerhans, which are clusters of endocrine cells in the pancreas.'],
  ['bio-26', 'Hormones', 'easy', 'Which hormone triggers ovulation?', ['oestrogen', 'luteinising hormone', 'progesterone', 'testosterone'], 1, 'A surge of luteinising hormone (LH) from the pituitary gland triggers ovulation.'],
  ['bio-27', 'Nervous system', 'medium', 'Which part of the brain coordinates balance and fine movements?', ['cerebrum', 'cerebellum', 'medulla oblongata', 'hypothalamus'], 1, 'The cerebellum coordinates muscle movement and balance. The cerebrum handles conscious thought, and the medulla controls involuntary functions such as breathing.'],
  ['bio-28', 'Reflex action', 'medium', 'What is the correct order of the pathway in a simple reflex arc?', ['receptor → sensory neurone → relay neurone → motor neurone → effector', 'effector → motor neurone → relay neurone → sensory neurone → receptor', 'receptor → motor neurone → sensory neurone → effector', 'sensory neurone → receptor → effector → relay neurone'], 0, 'The impulse runs from the receptor, along a sensory neurone to the spinal cord, across a relay neurone, along a motor neurone to the effector.'],
  ['bio-29', 'Eye', 'easy', 'Which part of the eye changes its shape to focus on near objects?', ['cornea', 'iris', 'lens', 'retina'], 2, 'The ciliary muscles change the curvature of the lens so that near objects can be focused on the retina.'],

  // ---- Homeostasis, reproduction and cell division ----
  ['bio-30', 'Homeostasis', 'medium', 'When body temperature rises above normal, which responses help to cool the body?', ['sweating and vasodilation', 'shivering and vasoconstriction', 'a raised metabolic rate', 'erection of body hairs'], 0, 'Sweat evaporates and cools the skin, and vasodilation brings more blood to the surface to lose heat. The other responses generate or conserve heat.'],
  ['bio-31', 'Reproduction', 'easy', 'Where does fertilisation normally take place in humans?', ['uterus', 'ovary', 'oviduct (fallopian tube)', 'vagina'], 2, 'The egg is fertilised in the upper part of the oviduct, and the zygote then travels to the uterus.'],
  ['bio-32', 'Cell division', 'easy', 'The cells of a human contain 46 chromosomes. How many chromosomes does a sperm cell contain?', ['23', '46', '92', '44'], 0, 'Meiosis halves the chromosome number, so gametes contain 23 chromosomes.'],
  ['bio-33', 'Cell division', 'medium', 'A cell with a diploid number of 12 undergoes mitosis. How many chromosomes does each daughter cell have?', ['6', '12', '24', '3'], 1, 'Mitosis produces daughter cells that are genetically identical to the parent cell and so keep the diploid number of 12.'],

  // ---- Molecular biology and variation ----
  ['bio-34', 'Molecular genetics', 'medium', 'In a sample of DNA, 30% of the bases are adenine. What percentage of the bases are cytosine?', ['20%', '30%', '40%', '70%'], 0, 'Adenine pairs with thymine, so A = T = 30%. That leaves 40% for G + C, and since G = C, C = 20%.'],
  ['bio-35', 'Protein synthesis', 'easy', 'A DNA triplet on the template strand reads TAC. What is the complementary mRNA codon?', ['ATG', 'AUG', 'UAC', 'TAC'], 1, 'In transcription, T pairs with A, A pairs with U, and C pairs with G. TAC therefore gives the codon AUG.'],
  ['bio-36', 'Mutation', 'easy', 'Which statement describes a point mutation?', ['a change in the number of chromosomes', 'a change in a single base pair of DNA', 'the loss of a whole chromosome arm', 'an exchange of segments between homologous chromosomes'], 1, 'A point mutation changes one base pair. The other three options describe chromosome mutations or crossing over.'],
  ['bio-37', 'Classification', 'easy', 'Which kingdom contains organisms whose cell walls are made of chitin?', ['Plantae', 'Animalia', 'Fungi', 'Protoctista'], 2, 'Fungal cell walls are made of chitin. Plant cell walls are made of cellulose.'],

  // ---- Immunity and disease ----
  ['bio-38', 'Immunity', 'easy', 'Which cells produce antibodies?', ['T-helper cells', 'phagocytes', 'plasma (B) cells', 'red blood cells'], 2, 'Plasma cells, which develop from B lymphocytes, secrete antibodies.'],
  ['bio-39', 'Immunity', 'medium', 'Which cells does HIV mainly destroy?', ['red blood cells', 'helper T lymphocytes', 'B lymphocytes', 'neutrophils'], 1, 'HIV infects and destroys helper T cells, which weakens the immune system.'],
  ['bio-40', 'Population growth', 'hard', 'In a population growth curve, which phase is marked by no change in population size because births and deaths are equal?', ['lag phase', 'exponential (log) phase', 'stationary phase', 'death phase'], 2, 'In the stationary phase, limited resources mean that births and deaths balance, so the population size stays roughly constant.'],
];

export const BIOLOGY_QUESTIONS = build('biology', ROWS);
