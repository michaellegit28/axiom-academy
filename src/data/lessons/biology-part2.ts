import type { LessonDraft } from './types';

/** Biology lessons, part 2 (alphabetical by topic). */
export const BIOLOGY_PART_2: LessonDraft[] = [
  {
    topic: "Hardy–Weinberg",
    summary: "The Hardy–Weinberg equation for allele and genotype frequencies in a population at equilibrium.",
    concepts: [
      "The Hardy–Weinberg principle describes allele frequencies in a population that is not evolving. For two alleles, p is the frequency of the dominant allele and q is that of the recessive, with p + q = 1. The genotype frequencies are p² for homozygous dominant, 2pq for heterozygous, and q² for homozygous recessive, so p² + 2pq + q² = 1.",
      "The principle assumes no mutation, no migration, no selection, random mating and a large population. When a question gives q² for a recessive phenotype, take the square root to find q, then find p from p = 1 − q.",
    ],
    facts: [
      "p + q = 1 and p² + 2pq + q² = 1.",
      "If q² = 0.04, then q = 0.2 and p = 0.8.",
      "Carriers, the heterozygotes, have frequency 2pq.",
    ],
    pitfalls: [
      "Using q instead of q² for the recessive phenotype frequency.",
      "Forgetting the factor of 2 for heterozygotes.",
    ],
  },
  {
    topic: "Homeostasis",
    summary: "Negative feedback, the control of blood glucose and body temperature, and the role of the brain.",
    concepts: [
      "Homeostasis keeps internal conditions steady despite changes outside the body. It works by negative feedback: a change is detected by a receptor, the information goes to a control centre, and an effector makes a response that reverses the change. The control centre is often the brain or the pancreas.",
      "Blood glucose is controlled by insulin, released when glucose is high, which makes cells take up glucose and the liver store it as glycogen. Glucagon is released when glucose is low, and the liver breaks glycogen down to glucose. Body temperature is controlled by the hypothalamus, which triggers sweating and vasodilation when the body is too hot, and shivering and vasoconstriction when it is too cold.",
    ],
    facts: [
      "Insulin lowers blood glucose; glucagon raises it.",
      "Type 1 diabetes: the pancreas makes too little insulin.",
      "Feedback in homeostasis is negative; positive feedback amplifies a change.",
    ],
    pitfalls: [
      "Confusing the effects of insulin and glucagon.",
      "Describing a homeostatic response as positive feedback.",
    ],
  },
  {
    topic: "Hormones",
    summary: "Endocrine glands, the hormones they secrete, and how hormones differ from nerve impulses.",
    concepts: [
      "Hormones are chemical messengers released by endocrine glands directly into the blood. They travel to target cells that have specific receptors. Hormonal responses are slower and last longer than nervous responses, which travel as electrical impulses along nerves and act over a short time.",
      "Adrenaline prepares the body for fight or flight by raising the heart rate and the blood glucose level. Oestrogen and progesterone control the menstrual cycle, and testosterone controls male secondary sexual characteristics. Insulin and glucagon control blood glucose, and ADH controls water reabsorption in the kidney.",
    ],
    facts: [
      "Insulin is made in the islets of Langerhans in the pancreas.",
      "Thyroxine, from the thyroid, controls the basal metabolic rate.",
      "Hormones are not usually stored in large amounts in endocrine glands.",
    ],
    pitfalls: [
      "Saying that hormones travel along nerves.",
      "Confusing the glands that make the hormones with the organs they act on.",
    ],
  },
  {
    topic: "Immunity",
    summary: "Innate and adaptive immunity, the roles of phagocytes, lymphocytes and antibodies.",
    concepts: [
      "The immune system defends the body against pathogens. Innate immunity is the non-specific first line of defence, including skin, mucus and phagocytes that engulf pathogens. Adaptive immunity is specific: lymphocytes recognise an antigen, a molecule on the surface of a pathogen, and respond to it.",
      "B lymphocytes produce antibodies that bind to a specific antigen, and T lymphocytes kill infected cells or help activate other immune cells. Memory cells remain after an infection and respond quickly if the same pathogen returns. This is why vaccination and a previous infection give long-term protection.",
    ],
    facts: [
      "Antibodies are proteins, made by plasma cells derived from B lymphocytes.",
      "Phagocytosis is the engulfing of a pathogen by a phagocyte.",
      "Primary response is slow; secondary response is faster and stronger.",
    ],
    pitfalls: [
      "Stating that antibodies kill pathogens directly, when they usually mark them for destruction.",
      "Confusing B cells with T cells in their roles.",
    ],
  },
  {
    topic: "Membranes",
    summary: "The structure of the cell membrane and how substances cross it.",
    concepts: [
      "The cell membrane is a phospholipid bilayer, with hydrophilic heads facing outward and hydrophobic tails facing inward. Proteins are embedded in it, some acting as channels or carriers and others as receptors. The fluid mosaic model describes the membrane as a mosaic of these components that move within the layer.",
      "Small non-polar molecules, such as oxygen and carbon dioxide, diffuse directly through the bilayer. Charged and large polar molecules need a protein channel or carrier, and substances can be moved against a gradient by active transport, which requires energy from ATP.",
    ],
    facts: [
      "Cholesterol in animal membranes stabilises the membrane.",
      "Facilitated diffusion uses carrier proteins but no energy.",
      "Active transport moves substances against a concentration gradient.",
    ],
    pitfalls: [
      "Saying that large molecules diffuse freely through the bilayer.",
      "Confusing active transport with facilitated diffusion.",
    ],
  },
  {
    topic: "Molecular genetics",
    summary: "DNA structure, base pairing, DNA replication and the molecular basis of inheritance.",
    concepts: [
      "DNA is a double helix made of two antiparallel strands of nucleotides. Each nucleotide contains a sugar, a phosphate and one of four bases: adenine, thymine, guanine and cytosine. Adenine pairs with thymine by two hydrogen bonds, and guanine pairs with cytosine by three. The sequence of bases carries the genetic information.",
      "DNA replicates semi-conservatively. The helix unwinds, each strand acts as a template for a new complementary strand, and each new molecule contains one original and one new strand. DNA polymerase adds nucleotides to the new strand in the 5′ to 3′ direction.",
    ],
    facts: [
      "A = T, and G ≡ C in base composition.",
      "A DNA strand with the sequence ATG has a complement TAC.",
      "Semi-conservative replication was shown by Meselson and Stahl.",
    ],
    pitfalls: [
      "Pairing adenine with cytosine.",
      "Stating that both DNA strands are copied in the same direction.",
    ],
  },
  {
    topic: "Mutation",
    summary: "Types of mutation, their causes, and their effect on the protein and the organism.",
    concepts: [
      "A mutation is a change in the base sequence of DNA. A gene mutation may be a substitution, insertion or deletion of bases. Mutations arise spontaneously during DNA replication or may be caused by mutagens such as ionising radiation, UV light and certain chemicals.",
      "A mutation may have no effect, because of the degeneracy of the genetic code. It may change one amino acid, altering the protein, or it may cause a frameshift when an insertion or deletion alters the reading frame of every codon after it. A frameshift usually has a severe effect on the protein made.",
    ],
    facts: [
      "Sickle cell anaemia: a substitution changes one amino acid in haemoglobin.",
      "Mutations in gametes can be inherited; mutations in body cells usually are not.",
      "Most mutations are neutral or harmful; a few are beneficial and drive evolution.",
    ],
    pitfalls: [
      "Stating that every mutation changes the protein.",
      "Calling a mutation harmful in every case.",
    ],
  },
  {
    topic: "Nerve impulses",
    summary: "The resting potential, the action potential, and how impulses travel along neurones.",
    concepts: [
      "A neurone at rest has a resting potential of about −70 mV, maintained by the sodium–potassium pump, which moves three sodium ions out and two potassium ions in for each ATP used. When a stimulus opens sodium channels, sodium ions flow in, depolarising the membrane. Potassium channels then open, and the membrane repolarises.",
      "The action potential is an all-or-nothing event. Once the threshold is reached, the impulse travels along the axon. Myelin sheaths insulate the axon and make the impulse jump between the nodes of Ranvier, which is called saltatory conduction. This makes transmission much faster.",
    ],
    facts: [
      "Resting potential: about −70 mV.",
      "Refractory period prevents the impulse from travelling backwards.",
      "Neurones carry impulses from receptors to the central nervous system and from there to effectors.",
    ],
    pitfalls: [
      "Stating that the action potential becomes larger when the stimulus is stronger; the size is constant, and a stronger stimulus increases the frequency.",
      "Confusing the sodium and potassium ion movements.",
    ],
  },
  {
    topic: "Nitrogen cycle",
    summary: "The conversion of nitrogen between the air, soil, plants and animals, and the role of bacteria.",
    concepts: [
      "Nitrogen makes up about 78% of the air, but most organisms cannot use it directly. Nitrogen-fixing bacteria, some living in root nodules of legumes, convert nitrogen gas to ammonia. Nitrifying bacteria convert ammonia to nitrites and then nitrates, which plants absorb and use to make amino acids and proteins.",
      "Animals gain nitrogen by eating plants or other animals. Decomposers break down dead matter and excreta into ammonia, which is returned to the soil. Denitrifying bacteria convert nitrates back into nitrogen gas, completing the cycle.",
    ],
    facts: [
      "Nitrogen fixation: N₂ → NH₃, by Rhizobium in root nodules or by lightning.",
      "Nitrification: NH₃ → NO₂⁻ → NO₃⁻.",
      "Denitrification: nitrate → nitrogen gas, in waterlogged soils.",
    ],
    pitfalls: [
      "Stating that plants absorb nitrogen gas directly from the air.",
      "Confusing nitrifying bacteria with nitrogen-fixing bacteria.",
    ],
  },
  {
    topic: "Osmosis",
    summary: "The movement of water across a partially permeable membrane, and its effect on cells.",
    concepts: [
      "Osmosis is the net movement of water molecules across a partially permeable membrane, from a region of higher water potential, the dilute solution, to a region of lower water potential, the concentrated solution. It is a special case of diffusion involving water only.",
      "In plant cells, osmosis causes the cell to become turgid when placed in dilute solution, because the vacuole swells and presses against the cell wall. In concentrated solution the cell becomes plasmolysed, as the cytoplasm shrinks away from the wall. In animal cells, placed in dilute solution the cell may burst, and in concentrated solution it shrinks.",
    ],
    facts: [
      "Water potential of pure water is zero; solutions have negative water potential.",
      "Osmosis requires a partially permeable membrane.",
      "Turgor pressure keeps herbaceous plants upright.",
    ],
    pitfalls: [
      "Describing water movement from a more concentrated to a more dilute solution.",
      "Stating that osmosis requires energy from respiration.",
    ],
  },
  {
    topic: "Photosynthesis",
    summary: "The light-dependent and light-independent reactions, limiting factors and the products of photosynthesis.",
    concepts: [
      "Photosynthesis converts light energy into chemical energy, making glucose from carbon dioxide and water. The light-dependent reaction happens in the thylakoid membranes. Light energy splits water, releasing oxygen, and produces ATP and reduced NADP. The light-independent reaction, the Calvin cycle, takes place in the stroma, where carbon dioxide is fixed by the enzyme rubisco and reduced to glucose using ATP and NADPH.",
      "Photosynthesis is limited by light intensity, carbon dioxide concentration and temperature. The rate is the slowest of these factors at any moment. At low light, the light-dependent reaction limits the rate; at high light, a different factor is usually limiting.",
    ],
    facts: [
      "Equation: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ in light.",
      "Chlorophyll absorbs mainly red and blue light and reflects green.",
      "Rubisco is the most abundant enzyme on Earth.",
    ],
    pitfalls: [
      "Stating that the oxygen released comes from carbon dioxide.",
      "Saying that the light-independent reaction needs light.",
    ],
  },
  {
    topic: "Plant tissues",
    summary: "The main tissues of plants: xylem, phloem, epidermis, mesophyll and meristem, and their functions.",
    concepts: [
      "Plant tissues are groups of cells that work together. Xylem is made of dead, hollow vessels with lignified walls, which carry water and mineral ions up the plant. Phloem is made of living sieve tubes and companion cells, which carry sucrose and amino acids in both directions.",
      "The epidermis covers the leaf and has a waxy cuticle to reduce water loss. The mesophyll is the photosynthetic tissue, and it lies between the upper and lower epidermis. Meristems are regions of rapidly dividing cells, found at the tips of roots and shoots.",
    ],
    facts: [
      "Xylem vessels have no end walls and no living contents at maturity.",
      "Phloem transport is called translocation.",
      "Stomata are guarded by two guard cells that control gas exchange.",
    ],
    pitfalls: [
      "Stating that phloem carries water.",
      "Describing xylem as living tissue.",
    ],
  },
];
