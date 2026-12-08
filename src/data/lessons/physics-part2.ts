import type { LessonDraft } from './types';

/** Physics lessons, part 2. Every worked number was checked by hand. */
export const PHYSICS_PART_2: LessonDraft[] = [
  {
    topic: "Thermal expansion",
    summary: "How solids, liquids and gases change size when heated, and why it matters.",
    intuition: "Most materials get bigger when they get hotter, because their particles vibrate more and push each other apart. Engineers must allow for this, or bridges buckle and glass cracks.",
    concepts: [
      "Linear expansion is the increase in length of a solid. ΔL = αLΔθ, where α is the coefficient of linear expansion, L the original length and Δθ the temperature rise. A steel rail of length 20 m with α = 1.2 × 10⁻⁵ K⁻¹, heated by 30 K, grows by ΔL = 1.2 × 10⁻⁵ × 20 × 30 = 7.2 × 10⁻³ m, which is 7.2 mm. This is why rails have small gaps between sections.",
      "Expansion is not the same for every material. Aluminium expands more than steel for the same temperature rise, so when two different metals are bonded together, the join is stressed as the temperature changes. A bimetallic strip is made of two metals bonded face to face. When heated, the metal with the larger expansion becomes longer, so the strip bends toward the other metal. This bending is used in thermostats and in older fire alarms.",
      "Volume expansion is roughly three times the linear expansion for a solid, γ ≈ 3α. A liquid expands much more than a solid for the same heating, which is why liquid-in-glass thermometers work. Water behaves oddly between 0 °C and 4 °C: as it warms from 0 °C it contracts, and only above 4 °C does it expand. The densest water is at 4 °C, which is why ponds freeze from the top down and the water beneath stays liquid.",
      "Gases expand far more than solids or liquids for each degree of heating, and at constant pressure the change is proportional to the absolute temperature in kelvin. Always convert to kelvin when a ratio of temperatures is involved, but a difference in temperature is the same in kelvin and in degrees Celsius.",
    ],
    facts: [
      "Linear expansion: ΔL = αLΔθ.",
      "Volume expansion: ΔV = γVΔθ, with γ ≈ 3α for a solid.",
      "Water has its maximum density at 4 °C.",
      "A bimetallic strip bends toward the metal with the smaller expansion.",
    ],
    method: [
      "Identify the original length or volume, the coefficient of expansion and the temperature change.",
      "Substitute into ΔL = αLΔθ, or ΔV = γVΔθ for volume.",
      "Add the expansion to the original size to find the new size, if the question asks for it.",
      "Check that the change is small and in the expected direction.",
    ],
    pitfalls: [
      "Confusing linear and volume expansion, so α is used where γ is needed.",
      "Adding the expansion to the temperature instead of multiplying.",
      "Assuming water expands on every temperature rise, when it contracts between 0 °C and 4 °C.",
    ],
  },
  {
    topic: "Gas laws",
    summary: "Boyle's law, Charles's law, the pressure law and the combined gas law.",
    intuition: "A gas is a cloud of fast-moving particles in a container. Squeeze it and the particles hit the walls more often, so the pressure rises. Heat it and they hit harder, so the pressure rises too. These simple rules link pressure, volume and temperature.",
    concepts: [
      "Boyle's law states that, for a fixed mass of gas at constant temperature, the pressure is inversely proportional to the volume: pV = constant, so p₁V₁ = p₂V₂. A gas of 2.0 litres at 100 kPa, compressed slowly at constant temperature to 0.5 litres, has pressure 100 × 2.0 / 0.5 = 400 kPa. Halving the volume doubles the pressure only when the temperature is held fixed.",
      "Charles's law states that, at constant pressure, the volume is directly proportional to the absolute temperature: V/T = constant, so V₁/T₁ = V₂/T₂. Temperature must be in kelvin. A gas at 300 K and 1.5 litres, heated at constant pressure to 450 K, has volume 1.5 × 450 / 300 = 2.25 litres. Note that a 0 °C start is 273 K, not zero, so ratios are only meaningful in kelvin.",
      "The pressure law states that, at constant volume, the pressure is proportional to the absolute temperature: p/T = constant. The three laws combine into the general gas equation for a fixed mass, p₁V₁/T₁ = p₂V₂/T₂. Use this when two or more variables change at once, and cross out whichever variable is held constant.",
      "The kinetic theory explains the laws. Temperature measures the average kinetic energy of the molecules, so a hotter gas has faster molecules that strike the walls harder and more often. A smaller volume means more collisions per second, which is why pressure rises when a gas is compressed.",
    ],
    facts: [
      "Boyle's law (constant T): p₁V₁ = p₂V₂.",
      "Charles's law (constant p): V₁/T₁ = V₂/T₂, with T in kelvin.",
      "Pressure law (constant V): p₁/T₁ = p₂/T₂, with T in kelvin.",
      "Kelvin temperature = °C + 273.",
    ],
    method: [
      "Write down the values of p, V and T at the start and the end.",
      "Identify which variable is held constant, and choose the matching law.",
      "Convert every temperature to kelvin.",
      "Substitute and solve, then check that the direction of change is sensible.",
    ],
    pitfalls: [
      "Using degrees Celsius in a ratio, which gives the wrong answer.",
      "Applying Boyle's law when the temperature is not constant.",
      "Inverting the ratio, so that V and p are placed on the same side when they should be on opposite sides.",
    ],
  },
  {
    topic: "Waves",
    summary: "Wave terms, the wave equation v = fλ, and reflection, refraction and diffraction.",
    intuition: "A wave carries energy from one place to another without carrying the material along with it. Sound, light and water ripples all behave as waves, and the same few quantities describe them all.",
    concepts: [
      "Frequency f is the number of complete waves passing a point each second, in hertz (Hz). Period T is the time for one wave, with T = 1/f. Wavelength λ is the distance between two matching points on adjacent waves, and amplitude is the maximum displacement from the rest position. The wave speed is v = fλ. A wave of frequency 500 Hz and wavelength 0.68 m moves at 500 × 0.68 = 340 m/s, which is the speed of sound in air.",
      "A transverse wave has its vibrations at right angles to the direction of travel, as in light and ripples on water. A longitudinal wave has vibrations along the direction of travel, as in sound, where regions of compression and rarefaction move through the air. Both transfer energy, and neither moves the medium overall.",
      "Reflection occurs when a wave bounces off a surface, with the angle of incidence equal to the angle of reflection. Refraction occurs when a wave changes speed as it crosses a boundary, which bends it if it meets the boundary at an angle. Diffraction is the spreading of a wave as it passes through a gap or round an edge; it is greatest when the gap is about the same size as the wavelength.",
      "Interference happens when two waves overlap. Where crests meet crests, the waves reinforce each other, giving a larger amplitude. Where a crest meets a trough, they cancel. Two coherent sources in phase produce a pattern of maxima and minima, which is the evidence that light and sound behave as waves.",
    ],
    facts: [
      "Wave equation: v = fλ.",
      "Period T = 1/f.",
      "Transverse: vibration at right angles to travel. Longitudinal: vibration along travel.",
      "Diffraction is greatest when the gap is about the size of the wavelength.",
    ],
    method: [
      "List the known quantities, converting frequency or wavelength to Hz or metres as needed.",
      "Use v = fλ to find the unknown, or T = 1/f for the period.",
      "Check the answer in metres per second.",
      "For a sketch or description question, identify whether the wave is transverse or longitudinal.",
    ],
    pitfalls: [
      "Using the period where the frequency is needed, or the reverse.",
      "Confusing the amplitude with the wavelength.",
      "Thinking that a wave carries the medium along with it.",
    ],
  },
  {
    topic: "Stationary waves",
    summary: "Standing waves on strings and in pipes, with nodes, antinodes and harmonics.",
    intuition: "A stationary wave forms when two identical waves travel in opposite directions and overlap. Some points never move, called nodes, and others swing with maximum amplitude, called antinodes. The pattern fits the length of the string or pipe, so only certain frequencies can survive.",
    concepts: [
      "A stationary wave on a string fixed at both ends has nodes at the ends. The simplest pattern, the fundamental or first harmonic, has one loop, with the wavelength λ = 2L for a string of length L. Its frequency is f₀ = v/2L, where v is the wave speed on the string. A string of length 0.6 m with wave speed 120 m/s has fundamental frequency 120 / (2 × 0.6) = 100 Hz.",
      "Higher harmonics fit more loops on the same string. The nth harmonic has frequency n × f₀, so the second harmonic is 200 Hz and the third is 300 Hz in the example above. These harmonics give a musical note its quality, or timbre, as well as its pitch.",
      "A pipe open at both ends has antinodes at both ends, so its fundamental has λ = 2L and f₀ = v/2L. A pipe closed at one end has a node there and an antinode at the open end, so its fundamental has λ = 4L and f₀ = v/4L. An open pipe of length 0.34 m in air at 340 m/s has fundamental 340 / 0.68 = 500 Hz, while a closed pipe of the same length has 340 / 1.36 = 250 Hz.",
      "Resonance happens when a driving frequency matches a natural frequency of the system, and the amplitude builds up. Soldiers break step on bridges for this reason, and a singer can shatter a glass by matching its natural frequency.",
    ],
    facts: [
      "String fixed at both ends: f₀ = v/2L; harmonics n f₀.",
      "Open pipe: f₀ = v/2L. Closed pipe: f₀ = v/4L; only odd harmonics.",
      "Nodes have zero displacement; antinodes have maximum displacement.",
      "Resonance occurs when the driving frequency matches the natural frequency.",
    ],
    method: [
      "Identify whether the system is a string or a pipe, and whether it is open or closed.",
      "Choose the formula: f₀ = v/2L for an open pipe or a string, f₀ = v/4L for a closed pipe.",
      "For a harmonic, multiply the fundamental by the harmonic number.",
      "Check that the answer is in hertz and reasonable for the length.",
    ],
    pitfalls: [
      "Using the closed-pipe formula for an open pipe, or the reverse.",
      "Counting nodes as antinodes, or the reverse.",
      "Forgetting that a closed pipe only supports odd harmonics.",
    ],
  },
  {
    topic: "Oscillations",
    summary: "Simple harmonic motion, the simple pendulum, mass on a spring and energy in oscillation.",
    intuition: "A pendulum swings back and forth; a mass on a spring bobs up and down. In both cases the motion repeats, because the restoring force grows with displacement and always points back toward the middle.",
    concepts: [
      "Simple harmonic motion occurs when the acceleration is proportional to the displacement and directed toward the equilibrium point: a = −ω²x. The period T depends only on the system, not on the amplitude, as long as the displacement is small. The angular frequency is ω = 2π/T, and the frequency is f = 1/T.",
      "A simple pendulum of length L has period T = 2π√(L/g). For L = 1 m and g = 9.8 m/s², T = 2π√(1/9.8) ≈ 2.0 s. The period does not depend on the mass of the bob. A mass m on a spring of stiffness k has period T = 2π√(m/k). A 0.5 kg mass on a spring with k = 20 N/m has T = 2π√(0.5/20) ≈ 1.0 s.",
      "The energy of an oscillator swaps between kinetic and potential. At the centre of the swing the speed is greatest and the potential energy is zero; at the extremes the speed is zero and the potential energy is greatest. The total energy stays constant when there is no friction, and falls in a damped oscillator, so the amplitude decreases over time.",
      "Forced oscillations occur when a periodic driving force is applied. The amplitude is greatest at resonance, when the driving frequency equals the natural frequency. Damping reduces the amplitude, and light damping keeps the resonance peak high, while heavy damping flattens it.",
    ],
    facts: [
      "SHM: a = −ω²x; ω = 2π/T.",
      "Simple pendulum: T = 2π√(L/g), independent of mass and amplitude.",
      "Mass on a spring: T = 2π√(m/k).",
      "Resonance: amplitude is largest when the driving frequency equals the natural frequency.",
    ],
    method: [
      "Identify the system: a pendulum (length L) or a spring (mass m and stiffness k).",
      "Substitute into the matching formula for T.",
      "Convert to frequency f = 1/T or angular frequency ω = 2π/T if asked.",
      "Check that the result is in seconds and sensible for the system.",
    ],
    pitfalls: [
      "Including the mass in the pendulum formula, which does not depend on it.",
      "Using the amplitude in place of the length L in the pendulum formula.",
      "Confusing the period with the frequency.",
    ],
  },
  {
    topic: "Refraction",
    summary: "Snell's law, refractive index, the critical angle and total internal reflection.",
    intuition: "Light slows down in glass and water, and when it crosses the boundary at an angle, it bends. The bend is what makes a straw look broken in a glass of water, and what lets optical fibres carry signals round corners.",
    concepts: [
      "The refractive index of a material is n = c/v, the ratio of the speed of light in a vacuum to its speed in the material. Snell's law gives the relation at a boundary: n₁ sin θ₁ = n₂ sin θ₂, where θ is measured from the normal. Light passing from air (n = 1.0) into glass (n = 1.5) at 30° bends toward the normal, with sin θ₂ = sin 30° / 1.5 = 0.333, so θ₂ ≈ 19.5°.",
      "The critical angle is the angle of incidence in the denser medium that gives a refracted angle of 90°. It satisfies sin c = 1/n. For glass with n = 1.5, sin c = 0.667, so c ≈ 41.8°. If light in glass meets the boundary at an angle greater than c, it cannot escape, and is totally internally reflected. This is how optical fibres keep light inside the cable.",
      "Apparent depth is the depth at which an object seems to be when viewed from above through a denser medium. It equals real depth divided by the refractive index of the medium. A coin 2 m below the surface of water, with n = 1.33, appears at 2 / 1.33 ≈ 1.5 m. This is why a swimming pool looks shallower than it is.",
      "When light passes from a denser medium to a less dense one, it bends away from the normal. The frequency of the light stays the same across the boundary, but its wavelength and speed change. Dispersion, the splitting of white light into colours, occurs because the refractive index depends slightly on wavelength.",
    ],
    facts: [
      "Refractive index n = c/v; Snell's law n₁ sin θ₁ = n₂ sin θ₂.",
      "Critical angle: sin c = 1/n (denser to less dense).",
      "Apparent depth = real depth / n.",
      "Total internal reflection needs the angle of incidence to exceed the critical angle.",
    ],
    method: [
      "Identify which medium the light is leaving and which it is entering.",
      "Apply Snell's law, with the angles measured from the normal.",
      "For a critical angle, use sin c = 1/n and check that the light is in the denser medium.",
      "Check that light bends toward the normal when entering a denser medium.",
    ],
    pitfalls: [
      "Measuring angles from the surface instead of the normal.",
      "Assuming total internal reflection happens for any angle in the denser medium, when it needs an angle above c.",
      "Forgetting that the frequency does not change when light refracts.",
    ],
  },
  {
    topic: "Optics",
    summary: "Reflection at plane and curved mirrors, and the mirror equation.",
    intuition: "A plane mirror makes an image as far behind it as the object is in front, the right way round but reversed left to right. A curved mirror can make images that are enlarged, reduced, or upside down, depending on where the object stands.",
    concepts: [
      "The law of reflection says that the angle of incidence equals the angle of reflection, measured from the normal. A plane mirror forms a virtual image that is the same size as the object, the same distance behind the mirror as the object is in front, and laterally inverted. Two plane mirrors at 90° produce three images of an object placed between them, showing how the angles set the number of images.",
      "A concave mirror converges parallel rays to its principal focus, at a distance f from the mirror. The mirror formula is 1/f = 1/u + 1/v, where u is the object distance and v the image distance. With the real-is-positive convention for a concave mirror, a mirror of focal length 10 cm and an object 30 cm away gives 1/v = 1/10 − 1/30 = 1/15, so v = 15 cm. The image is real, inverted, and reduced, with magnification m = v/u = 0.5.",
      "A convex mirror diverges light, and its image is always virtual, upright and reduced. Convex mirrors are used on vehicles, because they give a wide field of view. The focal length of a convex mirror is treated as negative in the mirror formula, so the same equation covers both types of curved mirror.",
      "The principal focus is the point where rays parallel to the axis meet, or appear to come from, after reflection. Rays through the centre of curvature return along the same path. Drawing two of these rays from the top of the object is enough to locate its image.",
    ],
    facts: [
      "Law of reflection: angle of incidence = angle of reflection.",
      "Plane mirror: virtual, same size, same distance behind the mirror.",
      "Mirror formula: 1/f = 1/u + 1/v; magnification m = v/u.",
      "Convex mirror image: always virtual, upright and diminished.",
    ],
    method: [
      "Identify the type of mirror, and the focal length and object distance.",
      "Substitute into 1/f = 1/u + 1/v and solve for v.",
      "Use m = v/u to find the magnification, and check whether the image is real or virtual.",
      "Describe the image: size, orientation and whether it is real or virtual.",
    ],
    pitfalls: [
      "Taking the angle of reflection from the mirror surface instead of the normal.",
      "Using the wrong sign for the focal length of a convex mirror.",
      "Forgetting that a plane mirror image is laterally inverted, not upside down.",
    ],
  },
  {
    topic: "Lenses",
    summary: "Converging and diverging lenses, the lens formula, magnification and the magnifying glass.",
    intuition: "A converging lens bends light inward so it meets at a focus. Put an object beyond the focus and you get a real, inverted image. Put it inside the focus and you get a larger, upright, virtual image, which is how a magnifying glass works.",
    concepts: [
      "A converging (convex) lens brings parallel rays together at its principal focus, a distance f from its centre. A diverging (concave) lens spreads parallel rays so that they seem to come from a point on the same side as the object. The lens formula 1/f = 1/u + 1/v applies to both, with real images counted as positive for a converging lens and virtual images as negative.",
      "A converging lens of focal length 20 cm, with an object 30 cm away, gives 1/v = 1/20 − 1/30 = 1/60, so v = 60 cm. The image is real, inverted, and magnified by m = v/u = 60/30 = 2. Moving the object to 40 cm gives v = 40 cm, and a magnification of 1, which is the same size. This is useful for checking your working.",
      "A magnifying glass uses the lens with the object inside the focal length. With f = 10 cm and u = 5 cm, 1/v = 1/10 − 1/5 = −1/10, so v = −10 cm. The negative sign means the image is virtual, on the same side as the object, and magnified by m = 10/5 = 2. The eye sees this upright, enlarged image as though it were at a comfortable reading distance.",
      "A diverging lens always forms a virtual, upright, diminished image, whatever the object distance. The diverging lens corrects short sight, and a converging lens corrects long sight. Power of a lens, in dioptres, is P = 1/f with f in metres: a lens of focal length 0.5 m has power 2 D.",
    ],
    facts: [
      "Lens formula: 1/f = 1/u + 1/v; magnification m = v/u.",
      "Object beyond 2f: real, inverted, diminished. Between f and 2f: real, inverted, enlarged.",
      "Object inside f: virtual, upright, enlarged (magnifying glass).",
      "Power P = 1/f in dioptres, with f in metres.",
    ],
    method: [
      "Identify whether the lens is converging or diverging, and its focal length.",
      "Substitute the object distance u and the focal length f into 1/v = 1/f − 1/u.",
      "Use m = v/u for magnification, noting the sign of v.",
      "Describe the image: real or virtual, upright or inverted, enlarged or diminished.",
    ],
    pitfalls: [
      "Forgetting the sign of v when the image is virtual.",
      "Confusing a diverging lens with a converging one when identifying the eye defect it corrects.",
      "Using the power in dioptres without converting the focal length to metres.",
    ],
  },
];
