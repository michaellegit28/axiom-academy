import type { LessonDraft } from './types';

/** Biology lessons, part 1 (alphabetical by topic). */
export const BIOLOGY_PART_1: LessonDraft[] = [
  {
    topic: "Cell division",
    summary: "Mitosis and meiosis: the stages, what each produces, and why both matter.",
    concepts: [
      "Mitosis produces two genetically identical daughter cells, each with the same number of chromosomes as the parent. It is used for growth, repair and asexual reproduction. The stages are prophase, when chromosomes condense; metaphase, when they line up at the equator; anaphase, when sister chromatids are pulled apart; and telophase, when two nuclei form.",
      "Meiosis produces four genetically different haploid cells from one diploid cell, in two divisions. Crossing over in prophase I and independent assortment in metaphase I shuffle the alleles, which creates variation. Meiosis is the source of gametes in sexually reproducing organisms.",
    ],
    facts: [
      "Mitosis: 2n → 2 × 2n cells. Meiosis: 2n → 4 × n cells.",
      "Interphase precedes mitosis and includes DNA replication.",
      "Cytokinesis divides the cytoplasm, often at the same time as telophase.",
    ],
    pitfalls: [
      "Stating that meiosis produces identical cells.",
      "Confusing the number of chromosomes with the number of chromatids.",
    ],
  },
  {
    topic: "Cell structure",
    summary: "Organelles of animal and plant cells, their functions, and how to tell prokaryotes from eukaryotes.",
    concepts: [
      "Eukaryotic cells contain a nucleus and membrane-bound organelles. The nucleus holds the DNA, mitochondria release energy in respiration, and ribosomes make proteins. Plant cells also have a cell wall of cellulose, chloroplasts for photosynthesis, and a large central vacuole that keeps the cell turgid.",
      "Prokaryotic cells, such as bacteria, have no nucleus or membrane-bound organelles. Their DNA lies in the cytoplasm as a single loop, and they have smaller 70S ribosomes. Bacteria may also have a capsule, a cell wall of peptidoglycan, and plasmids.",
    ],
    facts: [
      "Electron microscopes resolve much finer detail than light microscopes.",
      "Magnification = image size ÷ actual size.",
      "Mitochondria have their own DNA and double membrane.",
    ],
    pitfalls: [
      "Naming the cell wall as present in animal cells.",
      "Stating that a bacterium has a nucleus.",
    ],
  },
  {
    topic: "Circulation",
    summary: "The heart, the blood vessels and the double circulatory system in humans.",
    concepts: [
      "The human circulatory system is a double circulation. The right side of the heart pumps deoxygenated blood to the lungs, and the left side pumps oxygenated blood to the body. Arteries carry blood away from the heart under high pressure and have thick, elastic walls. Veins carry blood back at lower pressure and have valves. Capillaries have thin walls, allowing exchange of substances with the tissues.",
      "The heartbeat is controlled by the sinoatrial node, which acts as a pacemaker. The atria contract together, then the ventricles, and the valves prevent backflow. Blood pressure is highest in the arteries and lowest in the veins.",
    ],
    facts: [
      "Pulmonary artery carries deoxygenated blood; pulmonary vein carries oxygenated blood.",
      "Red blood cells have no nucleus, which leaves more room for haemoglobin.",
      "Plasma carries carbon dioxide, glucose, urea and hormones.",
    ],
    pitfalls: [
      "Stating that all arteries carry oxygenated blood.",
      "Confusing the position of the valves in the heart with those in veins.",
    ],
  },
  {
    topic: "Diffusion",
    summary: "The net movement of particles down a concentration gradient, and the factors affecting its rate.",
    concepts: [
      "Diffusion is the net movement of particles from a region of higher concentration to a region of lower concentration, down a concentration gradient. It is passive, requiring no energy from the cell. The rate of diffusion depends on the size of the concentration gradient, the surface area, the distance and the temperature.",
      "Gases such as oxygen and carbon dioxide diffuse across the alveolar membrane and the capillary walls. Surface area is increased by the folds of the villi, the alveoli and the root hairs, which makes exchange faster.",
    ],
    facts: [
      "Rate of diffusion increases with surface area and gradient, and decreases with distance.",
      "Diffusion is slower in liquids than in gases.",
      "Diffusion needs no energy from ATP.",
    ],
    pitfalls: [
      "Describing diffusion as moving against a gradient.",
      "Stating that diffusion requires energy from respiration.",
    ],
  },
  {
    topic: "Digestion and absorption",
    summary: "Enzymes that digest starch, proteins and fats, and where the products are absorbed.",
    concepts: [
      "Digestion breaks large insoluble molecules into small soluble ones. Carbohydrases break starch into maltose and then glucose, proteases break proteins into amino acids, and lipases break fats into fatty acids and glycerol. Each enzyme has an optimum pH: amylase works in the mouth and small intestine, pepsin in the acidic stomach, and trypsin in the alkaline small intestine.",
      "The products are absorbed in the small intestine. Glucose and amino acids enter the blood by active transport and facilitated diffusion, while fatty acids and glycerol are absorbed into the lacteals. The villi increase surface area for absorption.",
    ],
    facts: [
      "Bile is alkaline and neutralises stomach acid; it emulsifies fats but contains no enzymes.",
      "Amylase: starch → maltose. Maltase: maltose → glucose.",
      "Sodium ions are absorbed by active transport, and glucose is carried with them.",
    ],
    pitfalls: [
      "Stating that bile contains digestive enzymes.",
      "Naming the enzyme that breaks down proteins as amylase.",
    ],
  },
  {
    topic: "Disease",
    summary: "Causes of infectious and non-infectious diseases, their transmission and prevention.",
    concepts: [
      "A pathogen is an organism that causes disease. Bacteria, viruses, fungi, protists and worms are all pathogens. Infectious diseases can be spread by direct contact, air, water, food, or a vector such as a mosquito. Non-infectious diseases, such as cancer and heart disease, are caused by genetic or environmental factors and are not passed on.",
      "Prevention includes vaccination, hygiene, controlling vectors, safe water and sanitation. A vaccine provokes an immune response without causing the disease, so the body can respond quickly if the real pathogen arrives.",
    ],
    facts: [
      "Malaria is caused by a protist, Plasmodium, and spread by female Anopheles mosquitoes.",
      "HIV attacks the helper T cells and weakens the immune system.",
      "Cholera is caused by a bacterium spread through contaminated water.",
    ],
    pitfalls: [
      "Stating that antibiotics kill viruses.",
      "Classifying cancer as an infectious disease.",
    ],
  },
  {
    topic: "Ecology",
    summary: "Ecosystems, food chains and webs, energy flow, pyramids and the interactions between organisms.",
    concepts: [
      "An ecosystem includes all the living organisms and their physical environment in an area. Producers make food by photosynthesis, consumers feed on other organisms, and decomposers break down dead material and return nutrients to the soil. Food chains show the flow of energy from one organism to the next, and food webs link many chains together.",
      "Energy passes along a food chain but is lost at each step. Only about 10% of the energy at one trophic level is passed to the next, because energy is lost as heat in respiration, in excretion and in material that is not eaten. This limits the number of trophic levels in a chain.",
    ],
    facts: [
      "Pyramid of energy is always upright; pyramids of numbers can be inverted.",
      "Biomass pyramids are usually upright, but can be inverted in aquatic systems.",
      "Decomposers include bacteria and fungi.",
    ],
    pitfalls: [
      "Stating that the transfer efficiency between trophic levels is 100%.",
      "Drawing a food chain with the arrows pointing towards the producer.",
    ],
  },
  {
    topic: "Enzymes",
    summary: "The structure and action of enzymes, and the effects of temperature and pH on their activity.",
    concepts: [
      "Enzymes are biological catalysts made of protein. Each enzyme has an active site whose shape matches a specific substrate, which is the lock-and-key model. The enzyme lowers the activation energy of the reaction and is not used up.",
      "Enzyme activity rises with temperature until the optimum, because more collisions occur with enough energy. Above the optimum the enzyme denatures: the hydrogen and ionic bonds that hold its three-dimensional shape break, and the active site changes shape. The optimum pH is different for each enzyme, and extreme pH denatures it too.",
    ],
    facts: [
      "Enzymes are specific: one enzyme acts on one substrate.",
      "Denaturation is usually irreversible.",
      "Low temperatures slow enzymes down but do not denature them.",
    ],
    pitfalls: [
      "Saying that enzymes are used up in the reaction.",
      "Saying that a high temperature increases the number of enzyme molecules, rather than denaturing them.",
    ],
  },
  {
    topic: "Evolution",
    summary: "Natural selection, variation and adaptation, and the evidence for evolution.",
    concepts: [
      "Natural selection is the process by which individuals with favourable characteristics survive and reproduce more successfully, passing their alleles to the next generation. Variation within a population arises from mutation and from sexual reproduction, and selection acts on this variation. Over many generations the frequency of advantageous alleles increases.",
      "Evidence for evolution includes fossils, which show a sequence of changing forms; homologous structures, such as the forelimb of a bat and a human, which share a common origin; and the resistance of bacteria to antibiotics, which can be observed within a few generations.",
    ],
    facts: [
      "Adaptation is a feature that increases an organism's chance of survival.",
      "Selection acts on the phenotype, but evolution changes the allele frequencies.",
      "Antibiotic resistance is a result of selection, not of bacteria choosing to become resistant.",
    ],
    pitfalls: [
      "Saying that organisms evolve because they need to.",
      "Describing an individual organism as evolving during its lifetime.",
    ],
  },
  {
    topic: "Excretion",
    summary: "Excretory products, the kidney and its nephron, and the control of water and salt balance.",
    concepts: [
      "Excretion removes the metabolic waste products of the body, such as carbon dioxide, urea and excess water and salts. The kidney removes urea from the blood. Its functional unit, the nephron, filters the blood in the Bowman's capsule, reabsorbs useful substances such as glucose and most water in the proximal tubule and loop, and secretes unwanted substances.",
      "The amount of water reabsorbed is controlled by antidiuretic hormone (ADH), released by the pituitary gland. When the blood is dilute, less ADH is released and more dilute urine is produced. When the blood is concentrated, more ADH is released and less water is lost.",
    ],
    facts: [
      "Urea is made in the liver from the breakdown of excess amino acids.",
      "The Bowman's capsule filtrate contains glucose, amino acids, urea and salts, but no proteins.",
      "The loop of Henle creates a salt gradient in the medulla.",
    ],
    pitfalls: [
      "Stating that glucose is excreted in normal urine.",
      "Confusing the role of ADH with that of insulin.",
    ],
  },
  {
    topic: "Eye",
    summary: "The structure of the eye, how it focuses light, and the causes of common defects.",
    concepts: [
      "Light enters the eye through the cornea and is focused by the cornea and lens onto the retina. The ciliary muscles and suspensory ligaments change the shape of the lens. For distant objects the ciliary muscles relax and the lens is thin. For near objects they contract, and the lens becomes fatter and refracts more.",
      "Long-sight, or hypermetropia, occurs when the eye is too short or the lens too weak, and is corrected with a convex lens. Short-sight, or myopia, occurs when the eye is too long or the lens too strong, and is corrected with a concave lens.",
    ],
    facts: [
      "Rods are sensitive in dim light; cones detect colour in bright light.",
      "The blind spot is where the optic nerve leaves the eye and has no photoreceptors.",
      "The iris controls the size of the pupil.",
    ],
    pitfalls: [
      "Stating that the lens is the main refracting surface; most of the refraction takes place at the cornea.",
      "Assigning the correct lens type to the wrong defect.",
    ],
  },
  {
    topic: "Gene expression",
    summary: "How genes control the production of proteins, and the role of transcription and translation.",
    concepts: [
      "A gene is a section of DNA that codes for a protein or a functional RNA. Gene expression is the process by which the information in a gene is used to make a product. Some genes are switched on or off in different cells, which is why cells with the same DNA can perform different functions.",
      "Gene expression involves transcription, in which a section of DNA is copied into mRNA in the nucleus, and translation, in which the mRNA is read by a ribosome to make a polypeptide. The mRNA codons are read in triplets, and each codon specifies one amino acid.",
    ],
    facts: [
      "Transcription occurs in the nucleus; translation occurs at the ribosome.",
      "Each amino acid is coded for by a codon of three bases.",
      "The genetic code is degenerate: more than one codon can code for the same amino acid.",
    ],
    pitfalls: [
      "Stating that translation occurs in the nucleus.",
      "Calling a codon a single base.",
    ],
  },
  {
    topic: "Genetics",
    summary: "Alleles, dominance and recessiveness, monohybrid and dihybrid crosses, and the use of Punnett squares.",
    concepts: [
      "A gene exists in different forms called alleles. A dominant allele is expressed when present in the genotype, while a recessive allele is expressed only when two copies are present. The genotype is the genetic make-up, and the phenotype is the observable characteristic. A homozygous individual has two identical alleles and a heterozygous one has two different alleles.",
      "A monohybrid cross follows one gene and has a 3 : 1 phenotype ratio in the offspring of two heterozygotes. A dihybrid cross follows two genes and gives a 9 : 3 : 3 : 1 ratio when the genes are independent. Use a Punnett square to show every combination of gametes.",
    ],
    facts: [
      "Heterozygote × heterozygote gives 1 : 2 : 1 genotypes and 3 : 1 phenotypes.",
      "Gametes carry one allele of each gene.",
      "Use capital letters for dominant alleles and lower case for recessive ones.",
    ],
    pitfalls: [
      "Writing the genotype of a recessive phenotype as heterozygous.",
      "Forgetting to show the gametes on the Punnett square.",
    ],
  },
];
