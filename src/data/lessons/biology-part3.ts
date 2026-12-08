import type { LessonDraft } from './types';

/** Biology lessons, part 3 (alphabetical by topic). */
export const BIOLOGY_PART_3: LessonDraft[] = [
  {
    topic: "Population growth",
    summary: "Growth curves of populations, carrying capacity, and the factors that limit growth.",
    concepts: [
      "A population grows exponentially when resources are unlimited, producing a J-shaped curve, because the number of offspring is proportional to the size of the population. In reality resources are limited, so the growth slows and the population levels off at the carrying capacity, the maximum population the environment can support. This gives an S-shaped curve.",
      "Density-dependent factors, such as competition, disease and predation, become more intense as the population grows. Density-independent factors, such as weather and natural disasters, affect the population regardless of its size.",
    ],
    facts: [
      "Carrying capacity is shown by the horizontal part of the S-shaped curve.",
      "Birth rate minus death rate gives the net growth rate.",
      "The lag, log and stationary phases belong to bacterial population growth curves.",
    ],
    pitfalls: [
      "Stating that a population grows indefinitely in a natural environment.",
      "Confusing density-dependent and density-independent factors.",
    ],
  },
  {
    topic: "Protein synthesis",
    summary: "Transcription and translation: from DNA to mRNA, tRNA and polypeptide.",
    concepts: [
      "Protein synthesis converts genetic information into a polypeptide chain. In transcription, RNA polymerase uses one strand of DNA as a template to make a complementary mRNA strand, with uracil replacing thymine. The mRNA leaves the nucleus through a nuclear pore and attaches to a ribosome.",
      "In translation, tRNA molecules carry specific amino acids. Each tRNA has an anticodon that pairs with the mRNA codon. As the ribosome moves along the mRNA, amino acids are joined by peptide bonds in the order set by the codons, forming a polypeptide that folds into a protein.",
    ],
    facts: [
      "Start codon: AUG, which codes for methionine.",
      "Stop codons: UAA, UAG and UGA.",
      "Peptide bonds form between amino acids; the chain has a specific sequence.",
    ],
    pitfalls: [
      "Using thymine in mRNA.",
      "Saying that the anticodon is on the mRNA rather than on the tRNA.",
    ],
  },
  {
    topic: "Reproduction",
    summary: "Sexual and asexual reproduction, the human reproductive system, and fertilisation.",
    concepts: [
      "Asexual reproduction produces offspring genetically identical to the parent, by processes such as binary fission in bacteria and budding in yeast. Sexual reproduction involves the fusion of two haploid gametes, producing a zygote with genetic variation from both parents.",
      "In humans, sperm are produced in the testes, and the egg is released from the ovary during ovulation. Fertilisation normally takes place in the oviduct, and the zygote implants in the uterine wall. The placenta supplies the fetus with oxygen and nutrients and removes waste through the umbilical cord.",
    ],
    facts: [
      "Gametes are haploid; the zygote is diploid.",
      "The menstrual cycle lasts about 28 days, with ovulation around day 14.",
      "Sperm are motile and carry the male gamete's genetic material in the head.",
    ],
    pitfalls: [
      "Stating that the placenta is the same as the umbilical cord.",
      "Saying that asexual reproduction produces variation.",
    ],
  },
  {
    topic: "Respiration",
    summary: "Aerobic and anaerobic respiration, the stages that release energy, and the products formed.",
    concepts: [
      "Respiration releases energy from glucose and stores it as ATP. In aerobic respiration, glucose is oxidised completely in the presence of oxygen, to carbon dioxide and water. The process begins in the cytoplasm with glycolysis, which produces pyruvate and a small net gain of ATP. Pyruvate enters the mitochondria, where the Krebs cycle and oxidative phosphorylation produce most of the ATP.",
      "Anaerobic respiration occurs without oxygen. In animals, pyruvate is converted to lactate, which regenerates NAD so glycolysis can continue. In yeast and some plants, pyruvate is converted to ethanol and carbon dioxide. Anaerobic respiration releases far less energy per glucose molecule.",
    ],
    facts: [
      "Aerobic: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O (about 38 ATP at most in theory).",
      "Glycolysis: glucose → 2 pyruvate, with a net gain of 2 ATP.",
      "Oxygen debt: the extra oxygen needed after exercise to remove lactate.",
    ],
    pitfalls: [
      "Stating that the Krebs cycle takes place in the cytoplasm.",
      "Describing respiration as the same as breathing.",
    ],
  },
  {
    topic: "Sampling",
    summary: "Random and systematic sampling, quadrats and transects, and the estimation of population size.",
    concepts: [
      "Sampling is used to estimate the size or distribution of a population when it is impractical to count every individual. A random sample gives each member of the population an equal chance of being chosen, which avoids bias. Random positions are often generated with a random number table or by a computer.",
      "Quadrats are square frames placed in a habitat, and the organisms within them are counted. A systematic sample uses a transect, a line along which quadrats are placed at regular intervals, to show how a species varies across a gradient. The mark–release–recapture method estimates the population of a mobile animal.",
    ],
    facts: [
      "Population estimate = total area ÷ area sampled × mean count per quadrat.",
      "Mark–release–recapture: N = (marked in first sample × total in second) ÷ marked in second.",
      "Increasing the number of samples improves the reliability of the estimate.",
    ],
    pitfalls: [
      "Placing quadrats deliberately in the best-looking spots, which introduces bias.",
      "Forgetting to scale the mean count up to the whole area.",
    ],
  },
  {
    topic: "Sex linkage",
    summary: "Genes on the X chromosome, sex-linked inheritance, and the patterns seen in males and females.",
    concepts: [
      "Genes on the X chromosome are sex-linked. Males have one X and one Y, so a recessive allele on the X is expressed in males even when it is rare. Females have two X chromosomes, so a recessive sex-linked allele is expressed only when both copies are present.",
      "Haemophilia and red-green colour blindness are examples of recessive sex-linked conditions. A carrier mother can pass the allele to her sons, who will show the condition, while a father passes his X to all of his daughters and his Y to all of his sons. Use X^H and X^h for alleles on the X chromosome, with the Y written without an allele.",
    ],
    facts: [
      "A affected male has genotype X^h Y.",
      "A carrier female has genotype X^H X^h.",
      "Sex-linked traits are more common in males because they have only one X.",
    ],
    pitfalls: [
      "Writing a Y-linked allele as if it were on the X.",
      "Assuming a sex-linked condition is equally common in males and females.",
    ],
  },
  {
    topic: "Succession",
    summary: "Primary and secondary succession, the stages of community change, and the climax community.",
    concepts: [
      "Succession is the gradual change in the species that live in an area over time. Primary succession occurs on bare rock or newly formed land, where no soil exists. Pioneer species such as lichens and mosses colonise the surface, and their death builds up soil until larger plants can grow.",
      "Secondary succession happens where soil already exists, after a disturbance such as a fire or a flood. It is faster because the soil and seeds are already present. Succession continues until a stable climax community forms, which is determined mainly by climate.",
    ],
    facts: [
      "Pioneer species are typically small and fast-growing.",
      "Biodiversity usually increases during succession, then levels off.",
      "The climax community is in dynamic equilibrium with its environment.",
    ],
    pitfalls: [
      "Stating that primary succession begins with grasses.",
      "Describing the climax community as the first community to appear.",
    ],
  },
  {
    topic: "Synapses",
    summary: "How impulses pass from one neurone to another across a synapse, using neurotransmitters.",
    concepts: [
      "A synapse is the junction between two neurones. When an action potential reaches the presynaptic knob, calcium ions enter and cause vesicles of neurotransmitter to fuse with the membrane and release their contents into the synaptic cleft. The neurotransmitter diffuses across the gap and binds to receptors on the postsynaptic membrane, opening channels that trigger a new action potential.",
      "Synapses transmit impulses in one direction only, because neurotransmitter is released only from the presynaptic knob and binds only to receptors on the postsynaptic membrane. The neurotransmitter is then broken down or taken back up, so the response stops.",
    ],
    facts: [
      "Acetylcholine is a common neurotransmitter at neuromuscular junctions.",
      "A synapse delays the impulse slightly because of the diffusion across the cleft.",
      "Drugs can block or mimic synapses, which alters the response.",
    ],
    pitfalls: [
      "Stating that an impulse crosses a synapse as an electrical signal through the gap.",
      "Saying that neurotransmitter is made in the postsynaptic neurone.",
    ],
  },
  {
    topic: "Test cross",
    summary: "Using a homozygous recessive individual to determine the genotype of an organism with the dominant phenotype.",
    concepts: [
      "A test cross determines whether an individual with a dominant phenotype is homozygous or heterozygous. It is crossed with a homozygous recessive individual, which can pass on only recessive alleles. If all the offspring show the dominant phenotype, the individual is homozygous dominant. If some offspring show the recessive phenotype, it is heterozygous.",
      "The outcome is read from the offspring ratio. A 1 : 1 ratio of dominant to recessive offspring indicates a heterozygote, while all offspring dominant indicates a homozygote. A small sample can mislead, so the cross should be repeated with a larger number of offspring.",
    ],
    facts: [
      "Homozygous recessive genotype: aa.",
      "Heterozygote × aa gives a 1 : 1 phenotype ratio.",
      "All dominant offspring from the test cross means the individual is AA.",
    ],
    pitfalls: [
      "Crossing the unknown individual with another dominant individual, which does not reveal its genotype.",
      "Reading a result from too few offspring.",
    ],
  },
  {
    topic: "Transport in plants",
    summary: "Water uptake and transpiration, the cohesion–tension theory, and translocation in phloem.",
    concepts: [
      "Water enters the root by osmosis and moves up the xylem to the leaves. Transpiration is the loss of water vapour from the leaves, mainly through the stomata. The loss creates a tension that pulls water up the xylem as a continuous column, held together by the cohesion of water molecules and their adhesion to the xylem walls. This is the cohesion–tension theory.",
      "Translocation moves sucrose and amino acids from source tissues, such as leaves, to sink tissues, such as roots and growing regions, through the phloem. It uses active transport, which needs energy, and it can move substances in both directions.",
    ],
    facts: [
      "Transpiration is faster in warm, dry, windy conditions and in bright light.",
      "Stomata close at night and when the plant is short of water.",
      "Xylem transport is passive; phloem transport requires ATP.",
    ],
    pitfalls: [
      "Stating that water moves up the xylem by active transport.",
      "Confusing the direction of translocation with the direction of transpiration.",
    ],
  },
];
