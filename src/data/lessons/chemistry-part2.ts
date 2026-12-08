import type { LessonDraft } from './types';

/** Chemistry lessons, part 2 (alphabetical by topic). */
export const CHEMISTRY_PART_2: LessonDraft[] = [
  {
    topic: "Intermolecular forces",
    summary: "Van der Waals forces, dipole–dipole attraction and hydrogen bonding, and their effect on boiling points.",
    concepts: [
      "Intermolecular forces are attractions between molecules, which are much weaker than the covalent bonds inside them. Van der Waals forces act between all molecules and grow stronger as the molecules get larger. Polar molecules also have permanent dipole–dipole attractions. Hydrogen bonding is the strongest of these, and occurs when H is bonded to N, O or F.",
      "Stronger intermolecular forces need more energy to overcome, so they raise the boiling point. Hydrogen bonding explains why water boils at 100 °C while the other Group 16 hydrides boil far lower, and why ethanol boils higher than an alkane of similar mass.",
    ],
    facts: [
      "Hydrogen bonding requires H bonded directly to N, O or F.",
      "Boiling point rises with molecular size because van der Waals forces increase.",
      "Breaking intermolecular forces does not break covalent bonds.",
    ],
    pitfalls: [
      "Saying that boiling breaks the covalent bonds in a molecule.",
      "Forgetting the hydrogen bonding requirement that H must be bonded to N, O or F.",
    ],
  },
  {
    topic: "Limiting reagent",
    summary: "Finding which reactant runs out first and calculating the maximum product formed.",
    concepts: [
      "In a reaction where the reactants are not present in the exact stoichiometric ratio, one reactant is used up first. This is the limiting reagent, and it controls how much product can form. The other reactant is in excess and is left over at the end.",
      "To find the limiting reagent, convert each reactant amount to moles, divide each by its coefficient in the equation, and identify the smaller result. Use the limiting reagent to calculate the maximum amount of product.",
    ],
    facts: [
      "Limiting reagent: smallest value of moles ÷ coefficient.",
      "Product formed depends on the limiting reagent only.",
      "Excess reagent remaining = total moles − moles reacted.",
    ],
    pitfalls: [
      "Choosing the reactant with the smaller mass rather than the smaller number of moles.",
      "Forgetting to divide by the coefficients when comparing.",
    ],
  },
  {
    topic: "Metals",
    summary: "Properties of metals, the reactivity series and reactions with water, acids and oxygen.",
    concepts: [
      "Metals are good conductors of heat and electricity, malleable and ductile, and typically have high melting points. Their reactions are arranged in the reactivity series, from most reactive, potassium, to least reactive, gold. A metal higher in the series displaces a metal lower in the series from its compounds.",
      "Metals react with dilute acids to produce a salt and hydrogen, provided the metal is above hydrogen in the series. Reactive metals such as sodium and calcium react with cold water, while less reactive ones such as iron react only with steam. Copper, silver and gold do not react with dilute acid.",
    ],
    facts: [
      "Metal + dilute acid → salt + hydrogen.",
      "The reactivity series: K, Na, Ca, Mg, Al, Zn, Fe, Pb, (H), Cu, Ag, Au.",
      "Metal oxides of the less reactive metals are reduced by carbon.",
    ],
    pitfalls: [
      "Writing a reaction between copper and dilute acid that releases hydrogen.",
      "Placing a metal in the wrong position in the reactivity series.",
    ],
  },
  {
    topic: "Mole concept",
    summary: "The mole as the unit of amount, Avogadro's constant and calculations of mass, moles and particles.",
    concepts: [
      "The mole is the SI unit of amount of substance. One mole contains 6.02 × 10²³ particles, Avogadro's constant. The molar mass of a substance is the mass of one mole of it, in g/mol, and is numerically equal to its relative molecular or formula mass.",
      "The three basic relationships are moles = mass ÷ molar mass, moles = number of particles ÷ Avogadro's constant, and, for solutions, moles = concentration × volume in dm³. Most chemical calculations combine these in a chain.",
    ],
    facts: [
      "n = m/M; n = N/Nₐ; n = cV.",
      "Molar mass of water = 18 g/mol.",
      "Molar mass of CO₂ = 44 g/mol.",
    ],
    pitfalls: [
      "Using the atomic number instead of the mass when calculating molar mass.",
      "Forgetting to convert cm³ to dm³ before finding moles from a concentration.",
    ],
  },
  {
    topic: "Organic chemistry",
    summary: "Homologous series, functional groups, structural isomerism and naming organic compounds.",
    concepts: [
      "Organic compounds contain carbon, and they are classified into homologous series, families with the same functional group and a common general formula. Each member differs from the next by a CH₂ unit. Functional groups determine the chemical reactions a compound undergoes.",
      "Structural isomers have the same molecular formula but different arrangements of atoms. Chain isomers differ in the carbon skeleton, position isomers differ in the position of the functional group, and functional group isomers have different functional groups. Names follow IUPAC rules: find the longest chain, number it from the end nearest a substituent, and name the substituents alphabetically.",
    ],
    facts: [
      "Homologous series: alkanes, alkenes, alcohols, halogenoalkanes, carboxylic acids, esters.",
      "Butane and methylpropane are chain isomers, both C₄H₁₀.",
      "Number the chain to give the lowest number to the functional group.",
    ],
    pitfalls: [
      "Naming a molecule without numbering the chain from the correct end.",
      "Treating two drawings of the same compound as different isomers.",
    ],
  },
  {
    topic: "Organic reactions",
    summary: "The main reaction types of organic compounds: addition, substitution, elimination and oxidation.",
    concepts: [
      "Organic reactions are classified by the change they bring about. Addition reactions break a double bond and add atoms to it. Substitution replaces one atom or group by another. Elimination removes atoms from a molecule to form a double bond. Oxidation adds oxygen or removes hydrogen.",
      "Learning the reaction types helps you predict products. For example, a halogenoalkane is substituted by hydroxide ions to form an alcohol, and an alkene is hydrated by steam over a catalyst to form an alcohol.",
    ],
    facts: [
      "Addition: alkene + halogen → dihalogenoalkane.",
      "Substitution: halogenoalkane + OH⁻ → alcohol + halide ion.",
      "Elimination: alcohol → alkene + water, with concentrated sulfuric acid.",
    ],
    pitfalls: [
      "Calling a reaction of an alkane with chlorine an addition reaction.",
      "Forgetting the reagent conditions that decide whether the product is an alkene or an alcohol.",
    ],
  },
  {
    topic: "Oxidation states",
    summary: "Assigning oxidation numbers and identifying oxidation and reduction by change in state.",
    concepts: [
      "An oxidation state is the charge an atom would have if its bonding electrons were assigned to the more electronegative atom. Oxidation is an increase in oxidation state, and reduction is a decrease. The sum of oxidation states in a neutral compound is zero, and in an ion it equals the ion's charge.",
      "Rules: an element in its free state has an oxidation state of 0; oxygen is usually −2; hydrogen is usually +1; a Group 1 metal is +1 and a Group 2 metal is +2. Fluorine is always −1 in its compounds.",
    ],
    facts: [
      "Oxygen is −2, except in peroxides (−1) and OF₂ (+2).",
      "Hydrogen is +1, except in metal hydrides (−1).",
      "In MnO₄⁻, Mn is +7 because 4(−2) + x = −1.",
    ],
    pitfalls: [
      "Forgetting that the ion charge is the sum, not zero, when the species is an ion.",
      "Assigning oxygen as −2 in a peroxide.",
    ],
  },
  {
    topic: "Percentage purity",
    summary: "Calculating the purity of a sample from the mass of pure substance it contains.",
    concepts: [
      "A sample of a chemical is rarely completely pure. Its percentage purity is the mass of pure substance divided by the total mass of the sample, multiplied by 100. To use an impure sample in a calculation, first find the mass of pure substance it contains.",
      "The mass of pure substance is the sample mass multiplied by the percentage purity divided by 100. Use this mass, not the sample mass, when you calculate moles, and then use the reaction equation as usual.",
    ],
    facts: [
      "Purity (%) = mass of pure substance ÷ mass of sample × 100.",
      "Pure mass = sample mass × purity/100.",
      "Impurities do not react in the expected way and are excluded from the calculation.",
    ],
    pitfalls: [
      "Using the mass of the impure sample in the mole calculation.",
      "Forgetting to convert the percentage to a decimal fraction.",
    ],
  },
  {
    topic: "Periodicity",
    summary: "Trends across periods 2 and 3 and down groups, and their explanation in terms of structure.",
    concepts: [
      "Elements in the periodic table show regular trends in their properties. Across a period, atomic radius decreases and first ionisation energy generally increases, because the nuclear charge rises while the electrons stay in the same shell. Down a group, atomic radius increases because each element adds a new shell.",
      "Across period 3, the melting points rise from sodium to silicon, which is giant metallic or covalent, then fall to the small molecules of phosphorus, sulfur and chlorine. The oxides change from basic to acidic across the period, with the most acidic oxides on the right.",
    ],
    facts: [
      "First ionisation energy dips between Be and B, and between N and O.",
      "Atomic radius: Na > Mg > Al > Si > P > S > Cl.",
      "Period 3 oxides: Na₂O and MgO are basic, Al₂O₃ amphoteric, SiO₂ to SO₃ acidic.",
    ],
    pitfalls: [
      "Stating that ionisation energy always rises across a period; there are two exceptions.",
      "Describing the trend in radius without naming the cause, which is the nuclear charge.",
    ],
  },
  {
    topic: "Polymers",
    summary: "Addition and condensation polymers, their repeat units and how they are drawn.",
    concepts: [
      "Polymers are long chains made from many repeating small molecules, called monomers. Addition polymers form from alkenes that open their double bonds, with no other product. Condensation polymers form from monomers with two functional groups, with a small molecule such as water released at each link.",
      "The repeat unit of an addition polymer is found by opening the double bond and drawing the monomer's atoms within square brackets, with the bonds extending outwards. For a condensation polymer, the repeat unit contains the atoms of both monomers less the small molecule that is lost.",
    ],
    facts: [
      "Poly(ethene) from ethene: –(CH₂–CH₂)ₙ–.",
      "Polyester forms from a diol and a dicarboxylic acid, releasing water.",
      "Addition polymers have no small molecule as a by-product.",
    ],
    pitfalls: [
      "Writing the repeat unit of an addition polymer with the double bond left in.",
      "Omitting the small molecule lost in a condensation polymerisation.",
    ],
  },
  {
    topic: "Qualitative analysis",
    summary: "Chemical tests for cations, anions and gases, and the observations that identify them.",
    concepts: [
      "Qualitative analysis identifies the ions or gases in an unknown sample by carrying out tests and recording the observations. For cations, sodium hydroxide solution is often used: copper(II) gives a blue precipitate, iron(II) a green precipitate, iron(III) a brown precipitate, and aluminium a white precipitate that dissolves in excess.",
      "For anions, dilute nitric acid is added first, then silver nitrate, which gives a white precipitate with chloride, cream with bromide and yellow with iodide. Gases are identified by their own tests: hydrogen burns with a squeaky pop, oxygen relights a glowing splint, and carbon dioxide turns limewater milky.",
    ],
    facts: [
      "Sulfate: barium chloride or barium nitrate gives a white precipitate.",
      "Carbonate: dilute acid produces carbon dioxide, which turns limewater milky.",
      "Ammonia gas turns damp red litmus paper blue.",
    ],
    pitfalls: [
      "Stating a precipitate colour without the reagent that produced it.",
      "Using silver nitrate alone for an anion without first acidifying with nitric acid.",
    ],
  },
  {
    topic: "Rates of reaction",
    summary: "Factors that change the rate of a reaction, collision theory and the role of catalysts.",
    concepts: [
      "The rate of reaction is the change in amount of reactant or product per unit time. Collision theory says a reaction happens when particles collide with enough energy, the activation energy, and with the correct orientation. Increasing the concentration, the pressure, the surface area or the temperature all increase the rate, for different reasons.",
      "Raising the temperature increases the proportion of particles that have energy above the activation energy, which has a larger effect than the small increase in collision frequency. A catalyst provides an alternative pathway with a lower activation energy, so more collisions are successful, and it is not used up in the reaction.",
    ],
    facts: [
      "Rate = amount ÷ time, or the gradient of a graph of amount against time.",
      "A 10 °C rise roughly doubles the rate of many reactions.",
      "Catalysts do not change the enthalpy change of the reaction.",
    ],
    pitfalls: [
      "Attributing the effect of temperature to an increase in collision frequency alone.",
      "Stating that a catalyst is used up or changes the yield.",
    ],
  },
  {
    topic: "Redox",
    summary: "Oxidation and reduction as electron transfer, identifying the oxidising and reducing agents.",
    concepts: [
      "Oxidation is the loss of electrons, and reduction is the gain of electrons. These always happen together, so a reaction in which one substance is oxidised and another is reduced is a redox reaction. The substance that is reduced is the oxidising agent, and the substance that is oxidised is the reducing agent.",
      "Redox equations are balanced by ensuring that the electrons lost equal the electrons gained, and by using the change in oxidation states to show which species is oxidised and which is reduced.",
    ],
    facts: [
      "Oxidising agent: is reduced and gains electrons.",
      "Reducing agent: is oxidised and loses electrons.",
      "Zn + Cu²⁺ → Zn²⁺ + Cu: zinc is oxidised and copper is reduced.",
    ],
    pitfalls: [
      "Identifying the oxidising agent as the substance that is oxidised.",
      "Balancing the atoms but not the electrons.",
    ],
  },
  {
    topic: "Redox titration",
    summary: "Titrations in which an oxidising agent reacts with a reducing agent, and the endpoint.",
    concepts: [
      "Redox titrations measure the amount of an oxidising or reducing agent by reacting it with a standard solution of the other. Potassium manganate(VII) is a common oxidising titrant, because it is intensely purple and acts as its own indicator: the endpoint is the first permanent pale pink colour.",
      "Calculate the moles of titrant from its concentration and volume, use the balanced ionic equation to find the moles of the analyte, and then find the concentration or the mass of the analyte. Remember that the ratio of moles comes from the balanced ionic equation, not from the formulae alone.",
    ],
    facts: [
      "Potassium manganate(VII) with iron(II) in acid: MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O.",
      "The ratio 1 : 5 comes from the electron count in the ionic equation.",
      "Repeat the titration until two titres agree within 0.1 cm³.",
    ],
    pitfalls: [
      "Using the ratio from the molecular formula rather than the ionic equation.",
      "Forgetting the endpoint colour change for manganate(VII).",
    ],
  },
  {
    topic: "Salts",
    summary: "Preparing soluble and insoluble salts, and the reactions that form them.",
    concepts: [
      "A salt is formed when the hydrogen ion of an acid is replaced by a metal or ammonium ion. Soluble salts are prepared by reacting an acid with an excess of an insoluble base, such as a metal oxide or carbonate. The excess solid is filtered off, and the solution is evaporated to crystallise the salt.",
      "Insoluble salts are prepared by precipitation: mix a solution of the cation with a solution of the anion, filter off the precipitate, wash and dry it. The solubility rules determine which salts precipitate.",
    ],
    facts: [
      "Acid + metal oxide → salt + water.",
      "Acid + carbonate → salt + water + carbon dioxide.",
      "All nitrates and all sodium, potassium and ammonium salts are soluble.",
    ],
    pitfalls: [
      "Using an excess of acid and not filtering to remove the unreacted base.",
      "Evaporating the solution to dryness rather than crystallising it.",
    ],
  },
  {
    topic: "Shapes of molecules",
    summary: "VSEPR theory, predicting the shapes and bond angles of molecules and ions.",
    concepts: [
      "The shape of a molecule is determined by the repulsion between electron pairs around the central atom, which keeps them as far apart as possible. This is the valence shell electron pair repulsion model, VSEPR. Lone pairs repel more strongly than bonding pairs, so a lone pair reduces the bond angles.",
      "Count the bonding pairs and lone pairs on the central atom to find the shape. Two pairs give a linear shape at 180°, three pairs trigonal planar at 120°, four pairs tetrahedral at 109.5°, and five pairs trigonal bipyramidal. Water has two lone pairs and is bent at 104.5°, and ammonia has one lone pair and is pyramidal at 107°.",
    ],
    facts: [
      "Tetrahedral (CH₄): 109.5°. Pyramidal (NH₃): 107°. Bent (H₂O): 104.5°.",
      "Lone pair–lone pair repulsion is greater than lone pair–bond pair repulsion.",
      "Linear: CO₂, BeCl₂.",
    ],
    pitfalls: [
      "Counting the lone pairs as bonding pairs when deciding the shape.",
      "Quoting 109.5° for every shape with four pairs; a lone pair lowers the angle.",
    ],
  },
  {
    topic: "Soaps and detergents",
    summary: "How soaps and detergents work, their structure, and the difference between them in hard water.",
    concepts: [
      "Soaps are the sodium or potassium salts of long-chain carboxylic acids. Their molecules have a hydrophilic head that dissolves in water and a hydrophobic tail that dissolves in grease. The tails surround oil droplets, lifting them off the surface, and the droplets stay suspended in the water.",
      "Detergents are sodium salts of sulfonic acids or sulfates. They work in the same way as soaps but do not form scum with calcium and magnesium ions in hard water. Soaps react with these ions to form an insoluble scum, which wastes soap and reduces its cleaning power.",
    ],
    facts: [
      "Soap: RCOO⁻Na⁺. Detergent: RSO₃⁻Na⁺.",
      "Hard water contains Ca²⁺ and Mg²⁺ ions.",
      "Detergents do not form scum in hard water.",
    ],
    pitfalls: [
      "Stating that soap and detergent molecules dissolve grease in the same part of the molecule.",
      "Saying that detergents are better because they make more foam.",
    ],
  },
  {
    topic: "Solubility",
    summary: "Solubility of solids in water, saturated solutions and the effect of temperature.",
    concepts: [
      "The solubility of a substance is the maximum mass that dissolves in 100 g of solvent at a given temperature, to give a saturated solution. Most solids become more soluble as the temperature rises, but some, such as sodium chloride, change very little. Solubility curves show this relationship graphically.",
      "To find the mass that crystallises when a saturated solution is cooled, read the solubility at the two temperatures from the graph and subtract. Calculations often work with 100 g of water, so the solubility value can be used directly as the mass in grams.",
    ],
    facts: [
      "Solubility is given in g per 100 g of water.",
      "Mass that crystallises = solubility at high temperature − solubility at low temperature (per 100 g water).",
      "Gases are less soluble as the temperature rises.",
    ],
    pitfalls: [
      "Using the mass of the solution instead of the mass of water in the solubility calculation.",
      "Stating that all solids become more soluble when heated.",
    ],
  },
  {
    topic: "Solubility product",
    summary: "The solubility product Ksp, its calculation and its use in predicting precipitation.",
    concepts: [
      "A sparingly soluble salt in a saturated solution is in equilibrium with its ions. The solubility product, Ksp, is the product of the ion concentrations, each raised to the power of its coefficient in the equilibrium. For barium sulfate, Ksp = [Ba²⁺][SO₄²⁻].",
      "Ksp can be used to calculate the solubility of a salt or to predict whether a precipitate will form. If the ionic product exceeds Ksp, a precipitate forms. If it is less than Ksp, no precipitate forms.",
    ],
    facts: [
      "For AgCl: Ksp = [Ag⁺][Cl⁻].",
      "For Mg(OH)₂: Ksp = [Mg²⁺][OH⁻]².",
      "Common ion effect: adding a common ion reduces the solubility of a salt.",
    ],
    pitfalls: [
      "Forgetting to square the concentration of an ion with a coefficient of 2.",
      "Using the solubility in g/dm³ directly as the concentration in mol/dm³ without converting.",
    ],
  },
  {
    topic: "Stoichiometry",
    summary: "Using balanced equations to calculate the masses, moles and volumes of reactants and products.",
    concepts: [
      "A balanced equation gives the mole ratio of the reactants and products. Stoichiometry uses this ratio to find an unknown quantity from a known one. Convert the given quantity to moles, use the ratio from the equation, and convert the moles of the required substance to the unit asked for.",
      "The steps are always the same: write the balanced equation, find the moles of the substance you know, use the mole ratio, then convert to mass, volume or concentration. Check the answer's units and whether it is reasonable.",
    ],
    facts: [
      "Mass → moles → ratio → moles → mass.",
      "For gases at the same conditions, volume ratio = mole ratio.",
      "Always balance the equation before using it.",
    ],
    pitfalls: [
      "Using the coefficients of an unbalanced equation.",
      "Mixing up the ratio in the equation: the coefficient belongs to the substance, not to its mass.",
    ],
  },
  {
    topic: "Structure and properties",
    summary: "How the structure and bonding of a substance explains its melting point, conductivity and hardness.",
    concepts: [
      "Substances fall into four structural types: giant ionic, giant covalent, giant metallic and simple molecular. Each type has characteristic properties. Giant ionic and giant covalent substances have high melting points, but only ionic substances conduct when molten or dissolved. Simple molecular substances have low melting points and do not conduct.",
      "Giant covalent structures such as diamond are very hard, because every atom is held by strong bonds in all directions, while graphite conducts because it has delocalised electrons between its layers. Metals are malleable because the layers of ions can slide over one another while the electron sea holds them together.",
    ],
    facts: [
      "Diamond: four covalent bonds per carbon; no free electrons.",
      "Graphite: three bonds per carbon; one delocalised electron per carbon.",
      "Simple molecular solids melt at low temperatures because only intermolecular forces are broken.",
    ],
    pitfalls: [
      "Stating that a simple molecular substance has a high melting point because its molecules are large.",
      "Saying that graphite does not conduct because it is a non-metal.",
    ],
  },
  {
    topic: "Titration",
    summary: "Acid–base titrations, the endpoint, concordant titres and the titration calculation.",
    concepts: [
      "A titration determines the concentration of a solution by reacting it with a solution of known concentration, the standard solution. The volume of one solution that exactly reacts with a known volume of the other is measured at the endpoint, when the indicator changes colour. Repeat until two titres agree within 0.1 cm³, which gives the concordant titres.",
      "Calculate the moles of the standard solution from its concentration and volume. Use the mole ratio from the balanced equation to find the moles of the other reactant, and then its concentration. Always work in dm³ when calculating moles.",
    ],
    facts: [
      "n = cV; use the concordant titres for the average.",
      "A pipette measures a fixed volume exactly; a burette measures a variable volume.",
      "The endpoint is when the indicator just changes colour, not when the solutions are equal in volume.",
    ],
    pitfalls: [
      "Using a rough titre in the average.",
      "Working in cm³ in the mole calculation without converting to dm³.",
    ],
  },
  {
    topic: "Transition metals",
    summary: "Properties of transition metals: variable oxidation states, coloured ions and catalytic activity.",
    concepts: [
      "Transition metals have partly filled d subshells in at least one of their ions. This gives them several characteristic properties: they form ions with variable oxidation states, their compounds are often coloured, and many of them act as catalysts. Their complex ions are formed when ligands bond to the central metal ion.",
      "The colour of a transition metal complex arises when d electrons absorb light of a particular energy and move between d orbitals. The colour seen is the complementary colour of the light absorbed. Iron, nickel and vanadium catalysts are used in several industrial processes.",
    ],
    facts: [
      "Iron(II) is green and iron(III) is yellow-brown in solution.",
      "Copper(II) compounds are usually blue.",
      "Iron is the catalyst in the Haber process; nickel hydrogenates alkenes.",
    ],
    pitfalls: [
      "Stating that scandium or zinc is a transition metal; their ions have no partly filled d subshell.",
      "Assuming that all compounds of a transition metal are the same colour.",
    ],
  },
  {
    topic: "Water",
    summary: "Water as a solvent: its properties, hardness, and methods of softening and purifying water.",
    concepts: [
      "Water is a polar molecule with a bent shape, which allows hydrogen bonding between molecules. This gives water its high boiling point and makes it an excellent solvent for ionic compounds and polar molecules. Water is the reference for many physical properties: its density is 1 g/cm³ at 4 °C.",
      "Hard water contains calcium and magnesium ions, and causes scum with soap and furring in pipes. Temporary hardness is removed by boiling, which precipitates the hydrogencarbonate ions. Permanent hardness, from sulfates and chlorides, is removed by ion exchange or by adding washing soda.",
    ],
    facts: [
      "Temporary hardness: Ca(HCO₃)₂ → CaCO₃ + H₂O + CO₂ on boiling.",
      "Ion exchange resins replace Ca²⁺ and Mg²⁺ with Na⁺.",
      "Water is most dense at 4 °C.",
    ],
    pitfalls: [
      "Stating that boiling removes permanent hardness.",
      "Confusing hard water with contaminated water; hardness refers to dissolved calcium and magnesium salts.",
    ],
  },
  {
    topic: "Weak bases",
    summary: "Weak bases partially ionise in water, their equilibrium, and the pH of their solutions.",
    concepts: [
      "A weak base, such as ammonia, accepts only some protons from water, so it produces a small concentration of hydroxide ions. The equilibrium NH₃ + H₂O ⇌ NH₄⁺ + OH⁻ lies well to the left. The base dissociation constant Kb describes the extent of this ionisation.",
      "The pH of a weak base solution is found from its concentration and Kb: first find [OH⁻], then pOH, and finally pH = 14 − pOH. A weak base has a lower pH than a strong base of the same concentration, but higher than a strong acid of the same concentration.",
    ],
    facts: [
      "Kb = [NH₄⁺][OH⁻] / [NH₃].",
      "For a weak base, [OH⁻] = √(Kb × c).",
      "Ammonia solution: pH about 11 at 0.1 mol/dm³.",
    ],
    pitfalls: [
      "Using the concentration of the base directly as [OH⁻], as if it were fully ionised.",
      "Forgetting to convert pOH to pH.",
    ],
  },
  {
    topic: "Yield",
    summary: "Percentage yield and the reasons a reaction gives less product than theory predicts.",
    concepts: [
      "The theoretical yield is the maximum mass of product that could be formed, calculated from the balanced equation and the limiting reagent. The percentage yield is the actual mass obtained divided by the theoretical yield, multiplied by 100. Real yields are less than 100% for many reasons.",
      "Losses occur during transfers between containers, during filtration and purification, and in reversible reactions that do not go to completion. A low yield can also come from side reactions that produce other products.",
    ],
    facts: [
      "Percentage yield = actual yield ÷ theoretical yield × 100.",
      "Theoretical yield comes from the limiting reagent.",
      "Atom economy measures how much of the reactant mass ends up in the desired product.",
    ],
    pitfalls: [
      "Dividing the theoretical yield by the actual yield.",
      "Calculating the theoretical yield from the reactant in excess.",
    ],
  },
];
