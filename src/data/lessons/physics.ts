import type { LessonDraft } from './types';

/** Physics lessons, in the order a course would teach them. */
export const PHYSICS_LESSONS: LessonDraft[] = [
  {
    topic: "Mechanics",
    summary: "Forces, Newton's laws, and the resolution of forces into components.",
    concepts: [
      "A force is a push or pull measured in newtons. When several forces act on a body, the resultant is found by adding them as vectors. Forces in the same direction add, forces in opposite directions subtract, and forces at an angle are resolved into perpendicular components before adding.",
      "Newton's first law says a body stays at rest or in uniform motion unless a resultant force acts on it. The second law states that the resultant force equals mass times acceleration, F = ma. The third law says that action and reaction are equal in size, opposite in direction, and act on different bodies.",
    ],
    facts: [
      "Weight W = mg, where g ≈ 9.8 m/s² (or 10 m/s² in most exam questions).",
      "Resolve a force F at angle θ: horizontal F cos θ, vertical F sin θ.",
      "Equilibrium: the resultant force and the resultant moment are both zero.",
    ],
    pitfalls: [
      "Confusing mass (kg) with weight (N).",
      "Treating the action and reaction forces as if they cancel. They act on different bodies, so they do not.",
    ],
  },
  {
    topic: "Kinematics",
    summary: "Motion in a straight line: displacement, velocity, acceleration and the equations of motion.",
    concepts: [
      "Kinematics describes motion without considering its cause. Velocity is the rate of change of displacement, and acceleration is the rate of change of velocity. A velocity–time graph gives acceleration as its gradient and displacement as the area under it.",
      "For motion with constant acceleration, the equations of motion are v = u + at, s = ut + ½at², v² = u² + 2as and s = ½(u + v)t. Choose the equation that contains the three quantities you know and the one you need. Take one direction as positive and keep signs consistent throughout.",
    ],
    facts: [
      "Speed is a scalar; velocity is a vector.",
      "A body thrown upward reaches its highest point with v = 0.",
      "Free fall: a = g = 9.8 m/s² downward, with u = 0 when dropped from rest.",
    ],
    pitfalls: [
      "Using distance where displacement is required, which matters when the direction changes.",
      "Using an equation that assumes constant acceleration when the acceleration varies.",
    ],
  },
  {
    topic: "Projectile motion",
    summary: "The path of a projectile, treated as independent horizontal and vertical motions.",
    concepts: [
      "A projectile moves under gravity alone, ignoring air resistance. Its horizontal velocity stays constant, and its vertical velocity changes at g. Treat the two directions separately: the horizontal motion gives the time of flight and range, and the vertical motion gives the height.",
      "For a projectile launched at speed u and angle θ, the horizontal velocity is u cos θ and the vertical velocity is u sin θ. The time to reach the highest point is u sin θ / g, the time of flight is twice that, and the range is u² sin 2θ / g. The range is greatest at 45°.",
    ],
    facts: [
      "At the highest point, vertical velocity is zero but horizontal velocity is not.",
      "Maximum height H = u² sin²θ / 2g.",
      "Two angles that add to 90° give the same range.",
    ],
    pitfalls: [
      "Using the full speed u in the horizontal motion instead of u cos θ.",
      "Forgetting that the time of flight is double the time to the top.",
    ],
  },
  {
    topic: "Circular motion",
    summary: "Uniform circular motion, centripetal acceleration and centripetal force.",
    concepts: [
      "A body moving in a circle at constant speed is accelerating, because its velocity changes direction. The acceleration points towards the centre and is called centripetal. The force that provides it, the centripetal force, also points to the centre and is never a separate force of its own.",
      "The centripetal acceleration is v²/r or ω²r, and the centripetal force is mv²/r or mω²r. Here ω is the angular velocity in radians per second, related to the period T by ω = 2π/T. Forces such as tension, friction or gravity can supply the centripetal force.",
    ],
    facts: [
      "Frequency f = 1/T, and ω = 2πf.",
      "Speed v = ωr = 2πr/T.",
      "A car on a bend: friction supplies the centripetal force, so the maximum speed is √(μrg).",
    ],
    pitfalls: [
      "Drawing a centrifugal force pointing outward on the body, which is not a real force in the inertial frame.",
      "Using the period in seconds where the angular velocity in radians per second is needed.",
    ],
  },
  {
    topic: "Momentum",
    summary: "Linear momentum, the conservation of momentum and impulse.",
    concepts: [
      "Momentum is the product of mass and velocity, p = mv, and is a vector. In a closed system with no external force, the total momentum before a collision equals the total momentum after it. This holds for every type of collision, elastic or inelastic.",
      "Impulse is the change in momentum, equal to force times time, Ft. A large force for a short time can produce the same impulse as a small force for a long time. Airbags and crumple zones work by increasing the time over which momentum changes, which reduces the force.",
    ],
    facts: [
      "Momentum before = momentum after, with velocities taken in consistent directions.",
      "Impulse = FΔt = Δp.",
      "In an elastic collision kinetic energy is also conserved; in an inelastic one it is not.",
    ],
    pitfalls: [
      "Ignoring direction, so that a backward velocity is added instead of subtracted.",
      "Confusing impulse with force.",
    ],
  },
  {
    topic: "Energy",
    summary: "Kinetic and potential energy, the conservation of energy and work done.",
    concepts: [
      "Energy is the capacity to do work and is measured in joules. Kinetic energy is ½mv² and gravitational potential energy is mgh. Energy cannot be created or destroyed; it changes form. In most problems the total energy at the start equals the total energy at the end, once energy lost to heat or sound is included.",
      "Work done is force times displacement in the direction of the force, W = Fs cos θ. Work done against friction turns into heat, so the energy lost equals the friction force times the distance moved.",
    ],
    facts: [
      "Power = work ÷ time = energy ÷ time, in watts.",
      "Efficiency = useful energy output ÷ total energy input × 100%.",
      "Conservation: ½mv² + mgh = constant in a frictionless system.",
    ],
    pitfalls: [
      "Using the displacement in place of the distance when a force acts at an angle.",
      "Forgetting energy lost to friction when comparing starting and finishing energies.",
    ],
  },
  {
    topic: "Power",
    summary: "The rate of doing work, the power of machines, and efficiency.",
    concepts: [
      "Power is the rate at which work is done or energy is transferred, P = W/t, and it is measured in watts. For a constant force moving an object at speed v, the power is P = Fv. Power rated for a machine is the maximum it can deliver, and its actual output is less because of losses.",
      "Efficiency compares useful output with total input. A machine that wastes half the energy input is 50% efficient. Because some energy is always lost, no machine can have an efficiency of 100%.",
    ],
    facts: [
      "1 horsepower ≈ 746 W.",
      "Power = Fv for a body moving at constant velocity.",
      "Kilowatt-hour is a unit of energy: 1 kWh = 3.6 × 10⁶ J.",
    ],
    pitfalls: [
      "Confusing power with energy: a high-power device does not necessarily use more energy.",
      "Using efficiency as a percentage in a formula without dividing by 100.",
    ],
  },
  {
    topic: "Density",
    summary: "Mass per unit volume, and how density decides whether a body floats or sinks.",
    concepts: [
      "Density is mass per unit volume, ρ = m/V, measured in kg/m³ or g/cm³. Substances with a higher density have more mass packed into the same space. A solid of density greater than the fluid it is placed in will sink, and one of lower density will float.",
      "The relative density of a substance is its density divided by the density of water, which is a number with no units. A body floats when its weight equals the weight of the fluid it displaces, which is Archimedes' principle.",
    ],
    facts: [
      "Density of water = 1000 kg/m³ = 1 g/cm³.",
      "1 g/cm³ = 1000 kg/m³.",
      "m = ρV: rearrange to find mass or volume.",
    ],
    pitfalls: [
      "Mixing units: g/cm³ and kg/m³ differ by a factor of 1000.",
      "Using the total volume of a floating body when only the submerged volume displaces fluid.",
    ],
  },
  {
    topic: "Pressure",
    summary: "Pressure in solids and fluids, hydrostatic pressure and atmospheric pressure.",
    concepts: [
      "Pressure is force per unit area, P = F/A, measured in pascals. A sharp point concentrates a force over a small area and produces high pressure. In a fluid at rest, the pressure at depth h is P = ρgh, plus the atmospheric pressure acting on the surface.",
      "Pressure in a fluid acts equally in all directions at a given depth and does not depend on the shape of the container. This is why water seeks its own level in connected vessels.",
    ],
    facts: [
      "1 Pa = 1 N/m². Atmospheric pressure ≈ 1.01 × 10⁵ Pa.",
      "Total pressure at depth = ρgh + P₀.",
      "Force on a surface = pressure × area.",
    ],
    pitfalls: [
      "Using the depth of the whole container when the question asks for the depth of a point.",
      "Forgetting the atmospheric pressure when the question asks for absolute pressure.",
    ],
  },
  {
    topic: "Fluids",
    summary: "Fluid pressure, upthrust, Archimedes' principle and the flow of fluids.",
    concepts: [
      "A fluid exerts an upward force, the upthrust, on any body immersed in it. By Archimedes' principle the upthrust equals the weight of the fluid displaced. A body floats when the upthrust equals its weight, and sinks when its weight is greater than the upthrust.",
      "For an ideal fluid in streamline flow, Bernoulli's principle says that where the speed is higher the pressure is lower. The continuity equation A₁v₁ = A₂v₂ shows that the speed rises when the cross-section narrows.",
    ],
    facts: [
      "Upthrust = ρ_fluid × V_displaced × g.",
      "Apparent weight in a fluid = true weight − upthrust.",
      "Continuity: Av = constant for an incompressible fluid.",
    ],
    pitfalls: [
      "Using the full volume of a body when only the submerged volume displaces fluid.",
      "Stating that a fluid pressure rises as the speed of flow rises.",
    ],
  },
  {
    topic: "Gravitation",
    summary: "Newton's law of gravitation, gravitational field strength and orbits.",
    concepts: [
      "Every two masses attract each other with a force F = Gm₁m₂/r², where r is the distance between their centres and G = 6.67 × 10⁻¹¹ N m² kg⁻². The gravitational field strength at a point is the force per unit mass there, g = GM/r². Near the Earth's surface this gives g ≈ 9.8 N/kg.",
      "A satellite in a circular orbit is in free fall around the planet. The gravitational force supplies the centripetal force, so GMm/r² = mv²/r, which gives v = √(GM/r). The orbital period follows from this, and the higher the orbit, the slower the satellite moves.",
    ],
    facts: [
      "Gravitational potential energy between masses: −GMm/r.",
      "Escape velocity from the surface: v = √(2GM/R).",
      "Geostationary orbit: period of 24 hours, above the equator.",
    ],
    pitfalls: [
      "Using the surface radius in place of the distance from the centre of the planet.",
      "Confusing the field strength g with the acceleration of the satellite.",
    ],
  },
  {
    topic: "Vectors",
    summary: "Scalar and vector quantities, resultants and the resolution of vectors.",
    concepts: [
      "A scalar has magnitude only, such as mass, speed or energy. A vector has magnitude and direction, such as displacement, velocity, force or acceleration. Two vectors add by the parallelogram or triangle rule, and the resultant is the single vector that has the same effect as both together.",
      "Resolve a vector into two perpendicular components with trigonometry. The horizontal component is V cos θ and the vertical component is V sin θ. To find a resultant of two perpendicular components, use Pythagoras for its magnitude and tan θ for its direction.",
    ],
    facts: [
      "Magnitude of resultant: R = √(X² + Y²).",
      "Direction: tan θ = Y/X.",
      "Distance is a scalar and displacement is a vector.",
    ],
    pitfalls: [
      "Adding magnitudes of vectors that point in different directions.",
      "Using the wrong angle, measured from a different axis.",
    ],
  },
  {
    topic: "Heat",
    summary: "Heat capacity, specific heat capacity, latent heat and the transfer of thermal energy.",
    concepts: [
      "Heat is energy transferred because of a temperature difference. The energy needed to raise the temperature of a body is Q = mcΔθ, where c is the specific heat capacity. During a change of state the temperature stays constant, and the energy absorbed is the latent heat, Q = mL.",
      "Heat is transferred by conduction through solids, by convection in fluids, and by radiation through space. Good conductors such as metals transfer heat quickly, while good insulators such as wood and air trap it.",
    ],
    facts: [
      "Specific heat capacity of water = 4200 J kg⁻¹ K⁻¹.",
      "Latent heat of fusion of ice = 334 kJ/kg; of vaporisation of water = 2.26 MJ/kg.",
      "During melting or boiling the temperature remains constant.",
    ],
    pitfalls: [
      "Using latent heat in a calculation where the temperature is changing, or specific heat when the state is changing.",
      "Using the temperature in Celsius when a kelvin difference is needed. The size of a degree is the same, so a difference is unchanged.",
    ],
  },
  {
    topic: "Thermal expansion",
    summary: "How solids, liquids and gases expand when heated, and why it matters.",
    concepts: [
      "Most materials expand when heated, because their particles vibrate more and take up more space. The linear expansion of a solid is ΔL = αLΔθ, where α is its linear expansion coefficient. Volume expansion follows the same pattern, with a coefficient about three times as large.",
      "Expansion has practical consequences. Gaps are left in bridges and railway lines so they can expand in summer, bimetallic strips bend because the two metals expand at different rates, and liquids in thermometers rise along a narrow tube.",
    ],
    facts: [
      "Linear expansion: L₂ = L₁(1 + αΔθ).",
      "Volume expansion: V₂ = V₁(1 + γΔθ), with γ ≈ 3α for a solid.",
      "Water is an exception: it contracts between 0 °C and 4 °C, and is densest at 4 °C.",
    ],
    pitfalls: [
      "Using the coefficient for the wrong dimension: linear and volume coefficients differ.",
      "Confusing the temperature change with the final temperature.",
    ],
  },
  {
    topic: "Gas laws",
    summary: "Boyle's law, Charles's law, the pressure law and the combined gas equation.",
    concepts: [
      "For a fixed mass of gas, Boyle's law says that pressure times volume is constant at constant temperature: P₁V₁ = P₂V₂. Charles's law says volume is proportional to absolute temperature at constant pressure, and the pressure law says pressure is proportional to absolute temperature at constant volume.",
      "Combine the three into P₁V₁/T₁ = P₂V₂/T₂. Temperatures must be in kelvin, obtained by adding 273 to the Celsius value. The ideal gas equation PV = nRT extends this to the amount of gas, n in moles, with R = 8.31 J mol⁻¹ K⁻¹.",
    ],
    facts: [
      "T in kelvin = °C + 273.",
      "Kinetic theory: gas pressure results from molecules colliding with the walls.",
      "At constant pressure, V/T is constant.",
    ],
    pitfalls: [
      "Using Celsius temperatures in the gas law equations.",
      "Mixing pressure units, such as atmospheres and kilopascals, within one calculation.",
    ],
  },
  {
    topic: "Waves",
    summary: "Wave terms, the wave equation, transverse and longitudinal waves, and reflection.",
    concepts: [
      "A wave transfers energy without transferring matter. In a transverse wave the particles vibrate at right angles to the direction of travel, as in light. In a longitudinal wave they vibrate along it, as in sound. The wavelength λ is the distance between successive crests, the frequency f is the number of waves per second, and the amplitude is the maximum displacement.",
      "The wave speed is v = fλ. The period is the reciprocal of the frequency, T = 1/f. When a wave is reflected the angle of incidence equals the angle of reflection. When it passes into a different medium it changes speed and, usually, direction, which is refraction.",
    ],
    facts: [
      "Wave equation: v = fλ.",
      "Speed of sound in air ≈ 330–340 m/s; in water it is faster, and in steel faster still.",
      "Electromagnetic waves all travel at 3 × 10⁸ m/s in a vacuum.",
    ],
    pitfalls: [
      "Confusing the wavelength with the amplitude.",
      "Using the period where the frequency is needed.",
    ],
  },
  {
    topic: "Stationary waves",
    summary: "Standing waves on strings and in pipes, nodes, antinodes and harmonics.",
    concepts: [
      "A stationary wave forms when two identical waves travelling in opposite directions superpose. It has nodes, where the displacement is always zero, and antinodes, where the displacement is largest. The distance between adjacent nodes is half a wavelength.",
      "On a string fixed at both ends, the frequencies are f = nv/2L, with n = 1, 2, 3 and so on. In a pipe, the open and closed ends affect the harmonics. An open pipe supports all harmonics, while a pipe closed at one end supports only the odd ones.",
    ],
    facts: [
      "Fundamental frequency of a string: f = v/2L.",
      "Closed pipe: f = nv/4L with n = 1, 3, 5.",
      "Open pipe: f = nv/2L with n = 1, 2, 3.",
    ],
    pitfalls: [
      "Counting nodes at the ends as antinodes, or the reverse.",
      "Applying the closed-pipe formula to an open pipe.",
    ],
  },
  {
    topic: "Oscillations",
    summary: "Simple harmonic motion, its period and the energy in an oscillating system.",
    concepts: [
      "Simple harmonic motion is oscillation in which the acceleration is proportional to the displacement from the equilibrium point and always directed towards it. A pendulum and a mass on a spring both show it for small displacements. The period depends on the properties of the system, not on the amplitude.",
      "For a simple pendulum the period is T = 2π√(L/g). For a mass m on a spring of stiffness k, T = 2π√(m/k). At the centre of the motion the speed is greatest and the kinetic energy is greatest; at the extremes the potential energy is greatest.",
    ],
    facts: [
      "Frequency f = 1/T.",
      "Maximum speed v_max = Aω = 2πA/T.",
      "Total energy is constant: ½kA².",
    ],
    pitfalls: [
      "Making the period depend on the amplitude, which it does not for simple harmonic motion.",
      "Using the length of the string in place of its distance from the pivot to the centre of the bob.",
    ],
  },
  {
    topic: "Refraction",
    summary: "Bending of light at a boundary between media, Snell's law and the refractive index.",
    concepts: [
      "Light changes speed when it moves from one medium into another, and so changes direction at the boundary. Its frequency stays the same. Snell's law states that n₁ sin θ₁ = n₂ sin θ₂, where n is the refractive index and θ is the angle measured from the normal.",
      "The refractive index of a medium is n = c/v, the speed of light in a vacuum divided by its speed in the medium. Light bends towards the normal when it enters a denser medium with a higher refractive index, and away from the normal when it leaves one. At the critical angle the refracted ray grazes the surface, and beyond it total internal reflection occurs.",
    ],
    facts: [
      "Refractive index of water ≈ 1.33; of glass ≈ 1.5.",
      "Critical angle: sin C = 1/n.",
      "Real depth ÷ apparent depth = refractive index for viewing from above.",
    ],
    pitfalls: [
      "Measuring the angle from the surface instead of from the normal.",
      "Saying light bends away from the normal when entering a denser medium.",
    ],
  },
  {
    topic: "Optics",
    summary: "Reflection by plane and curved mirrors, and the formation of images.",
    concepts: [
      "A plane mirror forms a virtual image of the same size as the object, at the same distance behind the mirror, and laterally inverted. The angle of incidence equals the angle of reflection. A curved mirror, concave or convex, uses the mirror formula 1/f = 1/u + 1/v, where f is the focal length, u the object distance and v the image distance.",
      "A concave mirror can form real or virtual images depending on where the object is placed. A convex mirror always forms a virtual, upright and diminished image. Draw a ray diagram with the principal rays to check the nature and position of the image.",
    ],
    facts: [
      "Magnification m = v/u = image height ÷ object height.",
      "Focal length of a spherical mirror is half its radius of curvature.",
      "Real images are formed where the rays actually meet; virtual images only where they appear to diverge from.",
    ],
    pitfalls: [
      "Using the sign convention inconsistently for real and virtual distances.",
      "Stating that a convex mirror can form a real image.",
    ],
  },
  {
    topic: "Lenses",
    summary: "Converging and diverging lenses, the lens formula and magnification.",
    concepts: [
      "A converging (convex) lens brings parallel rays to a focus at its focal point. A diverging (concave) lens spreads them out. The lens formula 1/f = 1/u + 1/v applies to both, with the sign of f set by the type of lens. The power of a lens in dioptres is 1/f, where f is in metres.",
      "A convex lens forms a real, inverted image when the object lies beyond the focal length, and a virtual, upright, magnified image when it lies within it. A concave lens always forms a virtual, upright and diminished image.",
    ],
    facts: [
      "Power P = 1/f (f in metres). Two thin lenses in contact: P = P₁ + P₂.",
      "Magnification m = v/u for a lens.",
      "A converging lens used as a magnifying glass has the object inside its focal length.",
    ],
    pitfalls: [
      "Forgetting to make the focal length negative for a diverging lens.",
      "Using centimetres for f and metres for the power.",
    ],
  },
  {
    topic: "Magnetism",
    summary: "Magnetic fields, the field of a current-carrying wire and the force on a conductor.",
    concepts: [
      "A magnetic field is a region where a magnetic material or a moving charge experiences a force. Field lines run from north to south outside a magnet, and the closer together they are, the stronger the field. Like poles repel and unlike poles attract.",
      "A current-carrying wire produces a circular magnetic field around it. A conductor carrying a current at right angles to a magnetic field experiences a force, F = BIL, given by Fleming's left-hand rule: First finger for the field, SeCond finger for the current, and thuMb for the motion or force.",
    ],
    facts: [
      "Force on a conductor: F = BIL sin θ.",
      "Force on a moving charge: F = BQv sin θ.",
      "The magnetic field of a long straight wire decreases with distance from the wire.",
    ],
    pitfalls: [
      "Applying the left-hand rule with the right hand.",
      "Confusing the magnetic force on a moving charge with the electric force on a stationary one.",
    ],
  },
  {
    topic: "Electricity",
    summary: "Current, potential difference, resistance, Ohm's law, and circuits in series and parallel.",
    concepts: [
      "Electric current is the rate of flow of charge, I = Q/t, measured in amperes. Potential difference, measured in volts, is the energy transferred per coulomb of charge, and resistance, in ohms, is the opposition to the current. Ohm's law, V = IR, holds for a conductor at constant temperature.",
      "In a series circuit the current is the same through each component and the voltages add. In a parallel circuit the voltage is the same across each branch and the currents add. Resistors in series add directly, while for resistors in parallel 1/R = 1/R₁ + 1/R₂ + …. Electrical power is P = VI = I²R = V²/R.",
    ],
    facts: [
      "Energy transferred: E = VIt = Pt.",
      "Resistance of a wire: R = ρL/A.",
      "Current flows from positive to negative in a circuit diagram by convention; electrons flow the other way.",
    ],
    pitfalls: [
      "Adding parallel resistances directly instead of their reciprocals.",
      "Using the wrong power formula when the current or the voltage is not given.",
    ],
  },
  {
    topic: "Capacitance",
    summary: "Capacitors, charge and energy stored, and capacitors in series and parallel.",
    concepts: [
      "A capacitor stores charge on two conducting plates separated by an insulator. Its capacitance, C = Q/V, is measured in farads and is the charge stored per volt. The charge is proportional to the voltage across the capacitor, and the energy stored is ½CV² = ½QV = ½Q²/C.",
      "Capacitors in parallel add directly, C = C₁ + C₂. In series, 1/C = 1/C₁ + 1/C₂. The time constant of a capacitor and resistor in series is RC, and it governs how quickly the capacitor charges or discharges.",
    ],
    facts: [
      "Parallel plate capacitor: C = ε₀A/d.",
      "Dielectric increases capacitance by a factor equal to its relative permittivity.",
      "1 farad = 1 coulomb per volt; practical capacitors are measured in µF and pF.",
    ],
    pitfalls: [
      "Adding capacitors in series as if they were resistors in parallel.",
      "Mixing microfarads with farads in the energy formula.",
    ],
  },
  {
    topic: "Electromagnetic induction",
    summary: "Induced emf, Faraday's and Lenz's laws, and the generator.",
    concepts: [
      "A changing magnetic flux through a circuit induces an emf in it. Faraday's law says the induced emf equals the rate of change of flux linkage, ε = −N ΔΦ/Δt. Lenz's law gives the direction: the induced current opposes the change that produces it. The minus sign in Faraday's law is Lenz's law.",
      "A moving conductor cutting magnetic field lines has an emf induced across it, ε = Blv. A generator rotates a coil in a magnetic field, so the flux changes continuously and produces an alternating emf.",
    ],
    facts: [
      "Motional emf: ε = Blv, with the conductor, field and motion at right angles.",
      "The peak emf of a rotating coil is NBAω.",
      "Increasing the speed of motion or the number of turns increases the induced emf.",
    ],
    pitfalls: [
      "Omitting the minus sign, or forgetting that Lenz's law gives the direction.",
      "Using the flux instead of the rate of change of flux.",
    ],
  },
  {
    topic: "Transformers",
    summary: "How transformers change voltage and current, and why power is transmitted at high voltage.",
    concepts: [
      "A transformer changes an alternating voltage using two coils wound on an iron core. For an ideal transformer, V_p/V_s = N_p/N_s. Power is conserved, so V_p I_p = V_s I_s. A step-up transformer has more turns on its secondary coil and raises the voltage, while a step-down transformer does the reverse.",
      "Electricity is transmitted at high voltage because the current is lower for the same power, and the power lost in the cables, I²R, falls as the square of the current. The voltage is stepped up at the power station and stepped down near the consumer.",
    ],
    facts: [
      "Turns ratio: V_s/V_p = N_s/N_p.",
      "Efficiency = (P_out ÷ P_in) × 100%.",
      "A transformer works only with alternating current; direct current gives no changing flux.",
    ],
    pitfalls: [
      "Stepping the current up as well as the voltage. In a step-up transformer the current falls.",
      "Ignoring the efficiency when the question gives it.",
    ],
  },
  {
    topic: "Photoelectric effect",
    summary: "Photon energy, the threshold frequency and the photoelectric equation.",
    concepts: [
      "Light striking a metal surface can eject electrons. Each photon carries energy E = hf, where h is Planck's constant. Electrons are emitted only if the frequency is above the threshold frequency f₀, whatever the intensity. Increasing the intensity increases the number of electrons emitted, not their energy.",
      "The photoelectric equation is hf = φ + ½mv²max, where φ is the work function of the metal, the minimum energy needed to free an electron. The stopping potential V₀ measures the maximum kinetic energy, eV₀ = ½mv²max.",
    ],
    facts: [
      "Threshold frequency: f₀ = φ/h.",
      "Planck's constant h = 6.63 × 10⁻³⁴ J s.",
      "Electron-volt: 1 eV = 1.6 × 10⁻¹⁹ J.",
    ],
    pitfalls: [
      "Stating that increasing the intensity increases the maximum kinetic energy of the electrons.",
      "Using the wavelength in place of the frequency in E = hf.",
    ],
  },
  {
    topic: "Quantum physics",
    summary: "Energy levels, quanta, and the emission and absorption of photons by atoms.",
    concepts: [
      "Energy is quantised: an atom can have only certain energy levels. When an electron falls from a higher level to a lower one, it emits a photon whose energy equals the difference between the levels, hf = E₂ − E₁. Absorption works in reverse, with a photon of exactly the right energy raising an electron to a higher level.",
      "The lines in an atomic emission spectrum correspond to these transitions, so each element has its own line spectrum. This is evidence that atoms have discrete energy levels.",
    ],
    facts: [
      "Photon energy: E = hf = hc/λ.",
      "Energy difference between levels gives the frequency, and so the wavelength, of the line.",
      "Hydrogen's ground-state energy is −13.6 eV.",
    ],
    pitfalls: [
      "Using E₁ − E₂ instead of the size of the difference, which gives a negative photon energy.",
      "Assuming the photon energy depends on the intensity of the light.",
    ],
  },
  {
    topic: "Nuclear physics",
    summary: "Nuclear structure, isotopes, mass defect and binding energy.",
    concepts: [
      "The nucleus contains protons and neutrons, collectively called nucleons. A nuclide is written ᴬZX, where A is the mass number (protons plus neutrons) and Z is the atomic number (protons). Isotopes have the same Z and different A, so they have the same chemical behaviour but different masses and stabilities.",
      "The mass of a nucleus is less than the total mass of its separate nucleons. This difference, the mass defect, is converted to binding energy by E = mc², which holds the nucleus together. Binding energy per nucleon is highest near iron, which is why fusion of light nuclei and fission of heavy ones both release energy.",
    ],
    facts: [
      "Mass defect Δm = (Zm_p + (A − Z)m_n) − m_nucleus.",
      "Binding energy = Δm c².",
      "1 atomic mass unit ≈ 931.5 MeV in energy equivalent.",
    ],
    pitfalls: [
      "Confusing the mass number with the atomic number.",
      "Forgetting that the mass defect is positive and the binding energy is also positive.",
    ],
  },
  {
    topic: "Radioactivity",
    summary: "Alpha, beta and gamma radiation, half-life and the decay law.",
    concepts: [
      "Unstable nuclei emit alpha particles (helium nuclei), beta particles (electrons or positrons) or gamma rays (high-energy photons). In alpha decay the mass number falls by 4 and the atomic number by 2. In beta-minus decay a neutron becomes a proton, so the atomic number rises by 1 and the mass number stays the same.",
      "Radioactive decay is random, but the rate of decay of a large sample is predictable. The half-life is the time for half the nuclei in a sample to decay. After n half-lives the fraction remaining is (1/2)ⁿ, and the activity falls by the same factor.",
    ],
    facts: [
      "Alpha is stopped by paper; beta by a few mm of aluminium; gamma needs thick lead or concrete.",
      "Activity A = λN, where λ is the decay constant.",
      "Half-life: N = N₀(1/2)^(t/T½).",
    ],
    pitfalls: [
      "Writing the wrong change in mass or atomic number for beta decay.",
      "Counting the half-life as the time for the whole sample to decay.",
    ],
  },
];
