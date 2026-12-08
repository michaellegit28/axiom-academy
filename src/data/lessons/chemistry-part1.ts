import type { LessonDraft } from './types';

/** Chemistry lessons, part 1 (alphabetical by topic). */
export const CHEMISTRY_PART_1: LessonDraft[] = [
  {
    topic: "Acids and bases",
    summary: "Acids donate protons, bases accept them; pH, strong and weak acids and neutralisation.",
    concepts: [
      "An acid is a substance that donates protons (H⁺) in solution, and a base is one that accepts protons. The pH scale runs from 0 to 14: pH = −log₁₀[H⁺]. Each whole unit of pH is a tenfold change in hydrogen-ion concentration, so a solution of pH 2 is a hundred times more acidic than one of pH 4.",
      "A strong acid, such as hydrochloric acid, ionises completely in water, so [H⁺] equals its concentration. A weak acid, such as ethanoic acid, ionises only partly, and its strength is described by the acid dissociation constant Ka. Neutralisation of an acid by a base gives a salt and water.",
    ],
    facts: [
      "pH = −log₁₀[H⁺]; pOH = −log₁₀[OH⁻]; pH + pOH = 14 at 25 °C.",
      "Strong acids: HCl, HNO₃, H₂SO₄. Weak acids: ethanoic, methanoic, carbonic.",
      "Neutralisation: acid + base → salt + water, H⁺ + OH⁻ → H₂O.",
    ],
    pitfalls: [
      "Treating a weak acid as fully ionised when calculating its pH.",
      "Reading pH as a linear scale; it is logarithmic.",
    ],
  },
  {
    topic: "Alcohols",
    summary: "The homologous series of alcohols, their naming, reactions and oxidation.",
    concepts: [
      "Alcohols contain the -OH functional group attached to a carbon chain. They are named by replacing the -e of the alkane with -ol, with a number showing the position of the -OH group. Primary, secondary and tertiary alcohols have the -OH on a carbon bonded to one, two or three other carbons.",
      "Alcohols burn in oxygen and react with sodium to release hydrogen. Oxidation depends on the type of alcohol: a primary alcohol forms an aldehyde and then a carboxylic acid, a secondary alcohol forms a ketone, and a tertiary alcohol is not easily oxidised.",
    ],
    facts: [
      "Ethanol, CH₃CH₂OH, is made by fermentation of sugars or by hydration of ethene.",
      "Primary → aldehyde → carboxylic acid; secondary → ketone.",
      "Acidified potassium dichromate turns from orange to green when an alcohol is oxidised.",
    ],
    pitfalls: [
      "Oxidising a tertiary alcohol and expecting a product.",
      "Forgetting that a primary alcohol is oxidised twice, first to an aldehyde and then to an acid.",
    ],
  },
  {
    topic: "Alkanes",
    summary: "Saturated hydrocarbons: general formula, naming, combustion and substitution.",
    concepts: [
      "Alkanes are saturated hydrocarbons with single bonds only, following the general formula CₙH₂ₙ₊₂. They are named from the number of carbons: methane, ethane, propane and butane. Alkanes are unreactive in most conditions, but they burn in plenty of oxygen to give carbon dioxide and water.",
      "In sunlight, alkanes react with chlorine or bromine by free-radical substitution, in which a hydrogen atom is replaced by a halogen atom. The reaction proceeds in three steps: initiation, propagation and termination.",
    ],
    facts: [
      "Methane: CH₄. Ethane: C₂H₆. Propane: C₃H₈.",
      "Complete combustion: CH₄ + 2O₂ → CO₂ + 2H₂O.",
      "Substitution is not addition; the product still has single bonds.",
    ],
    pitfalls: [
      "Writing an alkene formula for an alkane.",
      "Stating that chlorine adds across the single bond of an alkane.",
    ],
  },
  {
    topic: "Alkenes",
    summary: "Unsaturated hydrocarbons with a C=C double bond, addition reactions and tests.",
    concepts: [
      "Alkenes contain a carbon–carbon double bond and have the general formula CₙH₂ₙ. The double bond makes them unsaturated, so they readily undergo addition reactions, in which a small molecule such as hydrogen, a halogen or water adds across the double bond.",
      "Bromine water is decolourised by alkenes, which is the standard test for unsaturation. Hydration of ethene with steam and an acid catalyst gives ethanol. Alkenes can also polymerise, forming long chains called addition polymers.",
    ],
    facts: [
      "Ethene: C₂H₄. Propene: C₃H₆.",
      "Test for C=C: bromine water goes from orange-brown to colourless.",
      "C₂H₄ + H₂O → C₂H₅OH under acid catalysis.",
    ],
    pitfalls: [
      "Writing an alkene with a single bond.",
      "Forgetting that addition across a double bond leaves one bond between the two carbons.",
    ],
  },
  {
    topic: "Atomic structure",
    summary: "Protons, neutrons and electrons; mass number, atomic number and isotopes.",
    concepts: [
      "An atom has a small, dense nucleus of protons and neutrons, surrounded by electrons. The atomic number Z is the number of protons, which also equals the number of electrons in a neutral atom. The mass number A is the number of protons plus neutrons, so the number of neutrons is A − Z.",
      "Isotopes are atoms of the same element with different numbers of neutrons. They have the same chemical properties but different masses. The relative atomic mass of an element is the weighted average of the masses of its isotopes, taking into account their abundances.",
    ],
    facts: [
      "Neutrons = A − Z.",
      "Ions: cations have lost electrons; anions have gained them.",
      "Relative atomic mass = Σ(isotope mass × % abundance) ÷ 100.",
    ],
    pitfalls: [
      "Using the mass number as the number of protons.",
      "Calculating a relative atomic mass as a simple average when the abundances are unequal.",
    ],
  },
  {
    topic: "Bond energy",
    summary: "Bond energies as the energy needed to break covalent bonds, and their use in calculating enthalpy.",
    concepts: [
      "Bond energy is the energy required to break one mole of a particular covalent bond in the gas phase. Breaking bonds requires energy and is endothermic; forming bonds releases energy and is exothermic. The overall enthalpy change of a reaction can be estimated as the energy of the bonds broken minus the energy of the bonds formed.",
      "Use the bond energies as a table: write out each bond in the reactants and products, count the bonds of each type, multiply by the bond energy, and take the difference. The result is an estimate, because bond energies are averages across different compounds.",
    ],
    facts: [
      "ΔH = Σ(bonds broken) − Σ(bonds formed).",
      "A higher bond energy means a stronger, shorter bond.",
      "Breaking bonds is endothermic; forming bonds is exothermic.",
    ],
    pitfalls: [
      "Reversing the sign convention: broken bonds give a positive contribution, formed bonds negative.",
      "Forgetting to multiply by the number of bonds of each type.",
    ],
  },
  {
    topic: "Bonding",
    summary: "Ionic, covalent and metallic bonding, and how bonding determines properties.",
    concepts: [
      "Ionic bonding is the electrostatic attraction between oppositely charged ions, formed when electrons are transferred from a metal to a non-metal. Covalent bonding is the sharing of electron pairs between non-metal atoms. Metallic bonding is the attraction between a lattice of positive ions and a sea of delocalised electrons.",
      "The type of bonding explains the properties of a substance. Ionic compounds have high melting points and conduct when molten or dissolved. Simple covalent molecules have low melting points and do not conduct. Metals conduct electricity and are malleable because the delocalised electrons can move and the layers can slide.",
    ],
    facts: [
      "Dative covalent bond: both electrons come from one atom.",
      "Electronegativity difference > 1.7 usually gives an ionic bond.",
      "Giant covalent structures (diamond, silicon dioxide) have very high melting points.",
    ],
    pitfalls: [
      "Stating that ionic compounds conduct when solid.",
      "Describing a metallic bond as a sharing of electron pairs.",
    ],
  },
  {
    topic: "Buffers",
    summary: "Solutions that resist changes in pH, and how they are made from a weak acid and its salt.",
    concepts: [
      "A buffer solution resists a change in pH when small amounts of acid or base are added. An acidic buffer is made from a weak acid and its salt, for example ethanoic acid with sodium ethanoate. Adding a base uses up the weak acid, and adding an acid is absorbed by the ethanoate ions.",
      "The pH of a buffer can be calculated from the Henderson–Hasselbalch equation, pH = pKa + log([salt]/[acid]). The pH is equal to the pKa when the concentrations of the acid and its salt are equal.",
    ],
    facts: [
      "pKa = −log₁₀ Ka.",
      "Buffer pH = pKa when [acid] = [salt].",
      "Dilution alone does not change the pH of a buffer much, because the ratio of acid to salt stays the same.",
    ],
    pitfalls: [
      "Using a strong acid and its salt as a buffer.",
      "Assuming a buffer keeps the pH perfectly constant; it resists change, but only within limits.",
    ],
  },
  {
    topic: "Carbonyl compounds",
    summary: "Aldehydes and ketones, the C=O group, and their oxidation and reduction.",
    concepts: [
      "The carbonyl group, C=O, is present in aldehydes and ketones. In an aldehyde the group sits at the end of the chain, so it has a hydrogen attached; in a ketone it sits within the chain, bonded to two carbons. The name of an aldehyde ends in -al, and that of a ketone in -one.",
      "Aldehydes are oxidised to carboxylic acids by Tollens' reagent or Fehling's solution, while ketones are not. Tollens' reagent gives a silver mirror with an aldehyde. Both aldehydes and ketones are reduced to alcohols by hydrogen with a catalyst, or by sodium tetrahydridoborate.",
    ],
    facts: [
      "Aldehyde: RCHO. Ketone: RCOR′.",
      "Propanone (acetone) is the simplest ketone.",
      "Tollens' test: silver mirror with aldehydes, no change with ketones.",
    ],
    pitfalls: [
      "Expecting a ketone to react with Tollens' reagent.",
      "Confusing the name endings -al and -one.",
    ],
  },
  {
    topic: "Carboxylic acids",
    summary: "The -COOH group, acid strength, esterification and the reactions of carboxylic acids.",
    concepts: [
      "A carboxylic acid contains the -COOH group, which is written as -CO₂H in some formulae. Carboxylic acids are weak acids, because only a small proportion of the molecules ionise. They react with metals, bases and carbonates, releasing hydrogen, forming salts and water, or releasing carbon dioxide respectively.",
      "Carboxylic acids react with alcohols in the presence of a strong acid catalyst to form esters and water. This reaction is reversible, and an ester can be hydrolysed back into the acid and alcohol. Esters often have pleasant, fruity smells.",
    ],
    facts: [
      "Ethanoic acid: CH₃COOH. Methanoic acid: HCOOH.",
      "Carboxylic acid + carbonate → salt + water + carbon dioxide.",
      "Esterification: RCOOH + R′OH ⇌ RCOOR′ + H₂O.",
    ],
    pitfalls: [
      "Stating that a carboxylic acid is a strong acid.",
      "Writing the ester without the water released.",
    ],
  },
  {
    topic: "Combustion",
    summary: "Complete and incomplete combustion of fuels, and the products formed.",
    concepts: [
      "Combustion is the burning of a substance in oxygen, releasing energy. In complete combustion there is enough oxygen, and a hydrocarbon forms carbon dioxide and water. In incomplete combustion there is too little oxygen, and carbon monoxide or carbon (soot) is formed instead.",
      "Carbon monoxide is poisonous because it binds to haemoglobin more strongly than oxygen does. Sulfur-containing fuels produce sulfur dioxide, which contributes to acid rain. Combustion is exothermic, so the enthalpy change of combustion is negative.",
    ],
    facts: [
      "Complete: CH₄ + 2O₂ → CO₂ + 2H₂O.",
      "Incomplete: 2CH₄ + 3O₂ → 2CO + 4H₂O.",
      "Enthalpy of combustion is always negative.",
    ],
    pitfalls: [
      "Writing carbon monoxide as the product of complete combustion.",
      "Forgetting to balance the oxygen in the equation.",
    ],
  },
  {
    topic: "Concentration",
    summary: "Concentration in mol/dm³ and g/dm³, and calculations of amount from concentration and volume.",
    concepts: [
      "The concentration of a solution is the amount of solute dissolved per unit volume. In mol/dm³ it is c = n/V, where n is the amount in moles and V is the volume in dm³. To convert from cm³ to dm³, divide by 1000.",
      "The concentration in g/dm³ is the mass of solute divided by the volume in dm³. Multiplying by the molar mass converts between the two units. Dilution keeps the amount of solute the same, so c₁V₁ = c₂V₂.",
    ],
    facts: [
      "n = c × V (V in dm³).",
      "1 dm³ = 1000 cm³ = 1 litre.",
      "Concentration (g/dm³) = concentration (mol/dm³) × molar mass.",
    ],
    pitfalls: [
      "Using cm³ directly in n = cV without converting to dm³.",
      "Forgetting that dilution changes the volume but not the amount of solute.",
    ],
  },
  {
    topic: "Electrochemistry",
    summary: "Electrode potentials, the electrochemical cell and the reactions at its electrodes.",
    concepts: [
      "An electrochemical cell produces a current from a redox reaction. Its electrodes are connected through a salt bridge, and electrons flow from the more negative electrode, the anode where oxidation takes place, to the more positive one, the cathode where reduction takes place. The cell emf is E°cell = E°(cathode) − E°(anode).",
      "Standard electrode potentials are measured against the standard hydrogen electrode, which is set at 0.00 V. A more positive value means a greater tendency to be reduced. A reaction is feasible when the overall cell potential is positive.",
    ],
    facts: [
      "Oxidation at the anode, reduction at the cathode (for a cell).",
      "E°cell = E°(right) − E°(left) when the cell is written in the standard convention.",
      "A positive E°cell means the reaction is spontaneous under standard conditions.",
    ],
    pitfalls: [
      "Using the reduction potential of the anode in the cell equation instead of that of the cathode.",
      "Confusing the names: the anode is where oxidation occurs in a cell but in electrolysis it is the positive electrode.",
    ],
  },
  {
    topic: "Electrolysis",
    summary: "The decomposition of ionic compounds by electricity, products at each electrode and Faraday's laws.",
    concepts: [
      "Electrolysis decomposes an ionic compound, molten or in solution, when a direct current is passed through it. Positive ions, cations, move to the cathode, which is negative, and are reduced there. Negative ions, anions, move to the anode, which is positive, and are oxidised there.",
      "In aqueous solution, water molecules can also be discharged. The ion that is discharged depends on its position in the reactivity series and on the concentration of the ions present. Faraday's law states that the mass of a substance produced is proportional to the quantity of charge passed, m = ZQ, where Z is the electrochemical equivalent.",
    ],
    facts: [
      "Q = It. The amount of electrons transferred is Q/F, with F = 96 500 C/mol.",
      "Copper sulfate solution with inert electrodes: copper forms at the cathode, oxygen at the anode.",
      "Concentrated sodium chloride solution: hydrogen at the cathode, chlorine at the anode.",
    ],
    pitfalls: [
      "Writing the product at the cathode as the metal that is more reactive than hydrogen. Hydrogen is released from water instead.",
      "Confusing the signs of the electrodes: the cathode is negative in electrolysis.",
    ],
  },
  {
    topic: "Electronic structure",
    summary: "Electron shells, subshells, orbitals and the filling order of electrons.",
    concepts: [
      "Electrons occupy shells around the nucleus, each shell containing a set number of subshells: s, p, d and f. An s subshell holds two electrons, a p subshell six, a d subshell ten and an f subshell fourteen. Electrons fill the lowest-energy subshells first, following the Aufbau principle, and each orbital holds at most two electrons with opposite spins.",
      "Hund's rule says that electrons fill orbitals of equal energy singly before pairing up. The electronic configuration of an element can be written in spdf notation, such as 1s² 2s² 2p⁶, and it explains the position of the element in the periodic table.",
    ],
    facts: [
      "Filling order: 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, …",
      "Chromium is [Ar] 3d⁵ 4s¹, and copper is [Ar] 3d¹⁰ 4s¹, which are exceptions to the simple order.",
      "Ions: transition metal ions lose their 4s electrons before their 3d electrons.",
    ],
    pitfalls: [
      "Filling the 3d subshell before the 4s subshell.",
      "Forgetting the exceptions for chromium and copper.",
    ],
  },
  {
    topic: "Empirical formula",
    summary: "Finding the simplest whole-number ratio of atoms from percentage composition or masses.",
    concepts: [
      "The empirical formula gives the simplest whole-number ratio of the atoms in a compound. To find it, divide the mass or percentage of each element by its relative atomic mass to find the number of moles, then divide all the mole values by the smallest one. If the results are not whole numbers, multiply them all by a suitable factor.",
      "The molecular formula is a multiple of the empirical formula. The multiple is found by dividing the molar mass of the compound by the mass of the empirical formula.",
    ],
    facts: [
      "Moles = mass ÷ M_r.",
      "Ratio: divide each mole value by the smallest.",
      "Molecular formula = (empirical formula)ₙ, where n = molar mass ÷ empirical mass.",
    ],
    pitfalls: [
      "Dividing mass by the atomic number instead of the relative atomic mass.",
      "Stopping at 1.5 instead of multiplying by 2 to get whole numbers.",
    ],
  },
  {
    topic: "Energetics",
    summary: "Enthalpy changes, exothermic and endothermic reactions, and energy profile diagrams.",
    concepts: [
      "Enthalpy, H, is the heat content of a system at constant pressure. The enthalpy change ΔH is negative for an exothermic reaction, where heat is released to the surroundings, and positive for an endothermic reaction, where heat is taken in. Energy profile diagrams show the enthalpy of the reactants and products, with the activation energy as the barrier between them.",
      "The heat change in a reaction can be measured by a calorimeter, using q = mcΔT. The enthalpy change per mole is then ΔH = −q/n, with the sign reversed because the heat transferred to the water is the heat lost by the reaction.",
    ],
    facts: [
      "q = mcΔT, with c = 4.18 J g⁻¹ K⁻¹ for water.",
      "ΔH = −q/n for a calorimetry experiment.",
      "The activation energy is the minimum energy needed for a reaction to occur.",
    ],
    pitfalls: [
      "Forgetting the minus sign when converting the heat measured to ΔH.",
      "Using the mass of the solid in the calculation of q, instead of the mass of the solution.",
    ],
  },
  {
    topic: "Enthalpy changes",
    summary: "Standard enthalpy of formation, combustion and neutralisation, and their calculations.",
    concepts: [
      "The standard enthalpy change of formation is the enthalpy change when one mole of a compound is formed from its elements in their standard states. The standard enthalpy change of combustion is the enthalpy change when one mole of a substance is burned completely in oxygen. The enthalpy change of neutralisation is the heat released when one mole of water is formed from an acid and an alkali.",
      "For a reaction, ΔH = Σ ΔHf(products) − Σ ΔHf(reactants). For a combustion calculation, use the heat released to find the enthalpy change per mole of fuel.",
    ],
    facts: [
      "Enthalpy of formation of an element in its standard state is zero.",
      "Combustion enthalpies are always negative.",
      "Neutralisation of a strong acid and a strong base is about −57 kJ/mol.",
    ],
    pitfalls: [
      "Using the reactants' enthalpies of formation with the same sign as the products.",
      "Forgetting to multiply by the number of moles in the equation.",
    ],
  },
  {
    topic: "Equilibrium",
    summary: "Dynamic equilibrium, the equilibrium constant Kc, and Le Chatelier's principle.",
    concepts: [
      "A reversible reaction reaches dynamic equilibrium in a closed system when the forward and backward reactions occur at the same rate, so the concentrations stop changing. At equilibrium the concentrations are constant but not necessarily equal.",
      "The equilibrium constant Kc is the ratio of the product concentrations to the reactant concentrations, each raised to the power of its coefficient. Le Chatelier's principle states that when a system at equilibrium is disturbed, it shifts to oppose the change. Raising the temperature favours the endothermic direction, raising the pressure favours the side with fewer gas molecules, and a catalyst does not change the position of equilibrium.",
    ],
    facts: [
      "For aA + bB ⇌ cC + dD: Kc = [C]ᶜ[D]ᵈ / [A]ᵃ[B]ᵇ.",
      "Kc changes only with temperature, not with concentration or a catalyst.",
      "Exothermic reactions: higher temperature lowers the yield.",
    ],
    pitfalls: [
      "Stating that a catalyst changes the yield at equilibrium.",
      "Writing the Kc expression with the reactants on top.",
    ],
  },
  {
    topic: "Fermentation",
    summary: "The anaerobic breakdown of glucose by yeast to form ethanol and carbon dioxide.",
    concepts: [
      "Fermentation is the anaerobic breakdown of glucose by yeast enzymes to produce ethanol and carbon dioxide: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂. The reaction works best at about 30 to 35 °C, and above about 40 °C the yeast enzymes are denatured.",
      "Ethanol produced by fermentation is limited to about 15% by volume, because at higher concentrations ethanol kills the yeast. To obtain higher concentrations, the mixture is distilled.",
    ],
    facts: [
      "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂.",
      "Fermentation occurs in the absence of oxygen.",
      "The yeast enzymes are denatured by high temperature.",
    ],
    pitfalls: [
      "Stating that fermentation requires oxygen.",
      "Forgetting that the ethanol concentration limit is set by the toxicity of ethanol to the yeast.",
    ],
  },
  {
    topic: "Formulae",
    summary: "Writing chemical formulae for ionic and covalent compounds, and naming them.",
    concepts: [
      "A chemical formula shows the atoms in a compound. For an ionic compound the formula is found by combining the ions so that the total charge is zero. For example, the ions Mg²⁺ and Cl⁻ combine in the ratio 1 : 2 to give MgCl₂. For a covalent compound the formula is found from the valency of each element, and the prefixes di-, tri- and so on show the number of atoms in a name.",
      "Transition metal ions and polyatomic ions have their own charges, which must be learned. Brackets are used when a polyatomic ion appears more than once, as in Ca(OH)₂.",
    ],
    facts: [
      "Common ions: NO₃⁻, SO₄²⁻, CO₃²⁻, PO₄³⁻, OH⁻, NH₄⁺.",
      "Net charge of a compound is zero.",
      "Brackets: Al₂(SO₄)₃ has two aluminium and three sulfate ions.",
    ],
    pitfalls: [
      "Writing the formula of an ionic compound with the charges not balanced.",
      "Forgetting the brackets around a polyatomic ion that appears more than once.",
    ],
  },
  {
    topic: "Gas laws",
    summary: "Boyle's and Charles's laws for gases, and the ideal gas equation PV = nRT.",
    concepts: [
      "For a fixed mass of gas at constant temperature, the volume is inversely proportional to the pressure, PV = constant. At constant pressure, the volume is directly proportional to the absolute temperature. Together these give the ideal gas equation, PV = nRT, where P is in pascals, V in m³, n in moles, R is 8.31 J mol⁻¹ K⁻¹ and T in kelvin.",
      "Use PV = nRT to find the molar mass of a gas, since n = m/M. Remember that temperatures must be converted to kelvin, and volumes to m³ when using SI values.",
    ],
    facts: [
      "T (K) = T (°C) + 273.",
      "1 atm = 1.01 × 10⁵ Pa; 1 dm³ = 10⁻³ m³.",
      "At s.t.p. one mole of an ideal gas occupies 22.4 dm³.",
    ],
    pitfalls: [
      "Using Celsius in the gas equation.",
      "Forgetting to convert cm³ or dm³ to m³ when using R in SI units.",
    ],
  },
  {
    topic: "Gas volumes",
    summary: "The molar volume of gases and calculations of volume from moles at s.t.p. and r.t.p.",
    concepts: [
      "Equal volumes of gases at the same temperature and pressure contain equal numbers of molecules, which is Avogadro's law. At s.t.p. (273 K and 1 atm) one mole of any gas occupies 22.4 dm³. At room temperature and pressure (298 K and 1 atm) the molar volume is 24.0 dm³.",
      "Volume calculations use the molar volume in the same way as concentration calculations use molar mass. Gas volumes in a reaction are in the same ratio as the coefficients of the equation, when the temperature and pressure are the same throughout.",
    ],
    facts: [
      "Volume (dm³) = moles × 22.4 at s.t.p.",
      "At r.t.p., volume (dm³) = moles × 24.",
      "Gas volumes in an equation are in the ratio of their coefficients.",
    ],
    pitfalls: [
      "Using 22.4 dm³ at room temperature.",
      "Using the molar mass to find a volume directly.",
    ],
  },
  {
    topic: "Group 17",
    summary: "The halogens: trends in properties, reactions with metals and hydrogen, and displacement.",
    concepts: [
      "The halogens are the elements of Group 17: fluorine, chlorine, bromine and iodine. They are diatomic, and they exist as coloured molecules that become darker and less reactive down the group. The melting and boiling points rise down the group because the van der Waals forces between the larger molecules are stronger.",
      "Halogens react with metals to form ionic halides, and with hydrogen to form hydrogen halides. A more reactive halogen displaces a less reactive one from its halide solution: chlorine displaces bromine from potassium bromide, but bromine does not displace chlorine.",
    ],
    facts: [
      "Reactivity decreases down the group.",
      "Hydrogen halides dissolve in water to give acidic solutions.",
      "Chlorine + sodium chloride: no reaction; chlorine + potassium iodide → iodine.",
    ],
    pitfalls: [
      "Stating that reactivity increases down the group, which is the opposite of the actual trend.",
      "Assuming every halogen displaces every other halogen.",
    ],
  },
  {
    topic: "Hess’s law",
    summary: "The total enthalpy change of a reaction is independent of the route taken.",
    concepts: [
      "Hess's law states that the total enthalpy change of a reaction is the same whichever route is taken, as long as the initial and final conditions are the same. It allows the enthalpy change of a reaction that cannot be measured directly to be calculated from other reactions whose enthalpy changes are known.",
      "To apply it, arrange the known equations so that they add up to the target equation. Reverse an equation and change the sign of its ΔH when you reverse it, and multiply an equation and its ΔH by the same factor when you multiply it.",
    ],
    facts: [
      "Reversing an equation changes the sign of ΔH.",
      "Multiplying an equation by n multiplies ΔH by n.",
      "ΔH(target) = sum of the ΔH values of the steps.",
    ],
    pitfalls: [
      "Reversing an equation without changing the sign of its enthalpy change.",
      "Forgetting to multiply the enthalpy change when the equation is multiplied.",
    ],
  },
  {
    topic: "Indicators",
    summary: "Acid–base indicators, their colours, and choosing one for a titration.",
    concepts: [
      "An indicator is a dye that changes colour over a particular pH range. Methyl orange changes from red to yellow between pH 3.1 and 4.4, and phenolphthalein changes from colourless to pink between pH 8.2 and 10.0. The colour change occurs when the pH passes through the indicator's range.",
      "For a titration, choose an indicator whose colour change range falls within the sharp part of the pH curve at the equivalence point. A strong acid and a strong base have a sharp rise, so most indicators work. A weak acid and a strong base have an equivalence point above pH 7, so phenolphthalein is the suitable choice.",
    ],
    facts: [
      "Methyl orange: red in acid, yellow in alkali.",
      "Phenolphthalein: colourless in acid, pink in alkali.",
      "Universal indicator gives a range of colours across the pH scale.",
    ],
    pitfalls: [
      "Choosing an indicator whose colour change does not occur at the equivalence point.",
      "Assuming all indicators change colour at pH 7.",
    ],
  },
];
