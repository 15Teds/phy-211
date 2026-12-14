const lessons = {
  1: {
    title: "Equations of Motion",
    summary:
      "Choose a positive direction and convert units first. Distance counts the full path. Displacement compares the endpoints.",
    formulas: ["Δx = x − x₀", "v̄ = Δx / Δt", "ā = Δv / Δt"],
    example:
      "Walk 12 m east and 4 m west in 4 s. Displacement is 8 m east, so average velocity is 2 m/s east. Speed averages 16 / 4 = 4 m/s.",
  },
  2: {
    title: "Motion in 1 Dimension",
    summary:
      "For constant acceleration, pick the equation missing the variable you do not need. Break a changing motion into stages and carry the ending velocity into the next stage. In free fall with up positive, use a = −g.",
    formulas: ["v = v₀ + at", "Δx = v₀t + ½at²", "v² = v₀² + 2aΔx"],
    example:
      "Stopping from 12 m/s at −3 m/s² takes 4 s. Average velocity is (12 + 0)/2, giving a stopping distance of 24 m.",
  },
  3: {
    title: "Vectors",
    summary:
      "Resolve each vector using its angle measured from positive x. Add signed components separately. Check the quadrant before reporting a direction.",
    formulas: ["Aₓ = A cos θ", "Aᵧ = A sin θ", "A = √(Aₓ² + Aᵧ²)"],
    example:
      "A 10 N pull at 30° above horizontal has components 8.66 N right and 5 N up. If the angle were measured from vertical, these would swap.",
  },
  4: {
    title: "Motion in 2 Dimensions",
    summary:
      "With negligible drag, horizontal motion is uniform while vertical velocity changes. Solve the vertical equation for flight time, then use that same time horizontally. For relative motion, add the velocity of the moving reference frame.",
    formulas: ["x = x₀ + v₀ₓt", "y = y₀ + v₀ᵧt − ½gt²", "vᵧ = v₀ᵧ − gt"],
    example:
      "A marble leaves a 4.9 m ledge horizontally at 3 m/s. Set y = 0. Then 4.9 = 4.9t² gives t = 1 s, so it lands 3 m away.",
  },
  6: {
    title: "Forces and Motion",
    summary:
      "Isolate one object. Draw only forces acting on it, then project onto your axes. For connected objects, use a separate equation for each mass and a shared acceleration magnitude for a taut, fixed-length rope over a fixed pulley.",
    formulas: ["ΣFₓ = maₓ", "ΣFᵧ = maᵧ", "W = mg"],
    example:
      "A 60 kg rider accelerates upward at 2 m/s². The scale reads N, so N − mg = ma gives N = 60(9.8 + 2) = 708 N.",
  },
  7: {
    title: "Friction and Other Forces",
    summary:
      "Choose axes along and normal to a slope. Static friction supplies just enough force to prevent slipping up to its limit. If motion starts, switch to kinetic friction. For quadratic drag, terminal speed occurs when drag balances weight.",
    formulas: [
      "fₛ ≤ μₛN",
      "fₖ = μₖN",
      "N = mg cos θ (no other normal forces)",
      "vₜ = √(2mg / ρCᴅA)",
    ],
    example:
      "For a 10 kg box at 30°, gravity pulls 49 N downhill. If μₛ = 0.4, the maximum friction is 0.4(84.9) = 34 N. The box slides.",
  },
  8: {
    title: "Circular Motion",
    summary:
      "Point the radial axis toward the center. The inward net force comes from existing forces such as tension, friction and gravity. On a frictionless bank, divide the radial equation by the vertical equation.",
    formulas: [
      "ΣFᵣ = mv²/r",
      "T = 2πr/v",
      "tan θ = v²/(rg) (frictionless bank)",
    ],
    example:
      "At the bottom of a vertical circle, tension points inward and weight outward. For 1 kg at 6 m/s on a 2 m string, tension is 18 + 9.8 = 27.8 N.",
  },
  9: {
    title: "Gravity",
    summary:
      "Measure r from the center of the attracting body. For circular orbits gravity supplies exactly the required inward force. Escape speed follows from reaching infinity with zero speed.",
    formulas: ["F = GMm/r²", "vₒ = √(GM/r)", "vₑ = √(2GM/r)", "T = 2πr/vₒ"],
    example:
      "At twice the orbital radius, gravity falls to one quarter and circular speed falls to 1/√2 of its previous value.",
  },
  11: {
    title: "Momentum",
    summary:
      "Define the system and one positive direction. Total momentum stays constant when the net external impulse is negligible. A rocket gains forward momentum by ejecting exhaust backward. Use the natural logarithm for an ideal burn with negligible external forces.",
    formulas: [
      "p = mv",
      "xᴄᴍ = Σ(mx)/Σm",
      "Δv = vₑ ln(mᵢ/m_f)",
      "thrust = vₑ × fuel mass flow rate",
    ],
    example:
      "If the mass halves and exhaust speed is 2,000 m/s, the speed gain is 2,000 ln 2 ≈ 1,386 m/s. Use total masses including the remaining fuel.",
  },
  12: {
    title: "Impulse & Collisions",
    summary:
      "Impulse is the signed area under a force–time graph. In a collision conserve system momentum if external impulse is negligible. Only elastic collisions also conserve kinetic energy. In 1D elastic collisions the relative velocity reverses.",
    formulas: [
      "J = Fₐᵥ Δt = Δp",
      "v(stuck) = (m₁u₁ + m₂u₂)/(m₁ + m₂)",
      "v₂ − v₁ = u₁ − u₂ (elastic)",
    ],
    example:
      "A 2 kg cart at 3 m/s sticks to a stationary 1 kg cart. Their shared velocity is 6/3 = 2 m/s. Kinetic energy drops from 9 J to 6 J.",
  },
  13: {
    title: "Energy",
    summary:
      "Work measures energy transferred along a displacement. For a constant force use the angle between force and displacement. Net work changes kinetic energy. Power measures how quickly work is done.",
    formulas: [
      "W = Fd cos θ",
      "Wₙₑₜ = ΔK",
      "K = ½mv²",
      "Pₐᵥ = W/Δt",
      "P = Fv cos θ",
    ],
    example:
      "Speeding a 2 kg cart from 3 to 5 m/s takes ½(2)(25 − 9) = 16 J of net work. Over 4 s this averages 4 W.",
  },
  14: {
    title: "Energy Conservation",
    summary:
      "Choose one zero of height. Add external or dissipative work once. A compressed spring stores energy even if its mass is stationary. A horizontal rough surface removes mechanical energy through friction.",
    formulas: [
      "Kᵢ + Uᵢ + W(other) = K_f + U_f",
      "U = mgh + ½kx²",
      "U(gravity) = −GMm/r (large distances)",
    ],
    example:
      "A 2 kg block descends 1 m from rest and loses 4 J to friction. Its final kinetic energy is 19.6 − 4 = 15.6 J, so v = √15.6 = 3.95 m/s.",
  },
  15: {
    title: "Energy, Momentum, and Motion",
    summary:
      "Split a mixed problem at each change of interaction. Use energy on a smooth ramp, momentum across a brief impact, then work or kinematics for stopping. For a loop, use energy to find speed before applying radial force balance.",
    formulas: [
      "mgh = ½mv² (smooth descent from rest)",
      "Σpᵢ = Σp_f (isolated impact)",
      "d = v²/(2μₖg) (level skid)",
    ],
    example:
      "A block drops 1.8 m and reaches 5.94 m/s. It sticks to an equal mass at rest, halving the speed to 2.97 m/s. At μₖ = 0.3 the pair slides 2.97²/(2 × 0.3 × 9.8) = 1.50 m.",
  },
  17: {
    title: "Rotational Motion",
    summary:
      "Use radians. Each point on a rigid wheel shares angular speed, but points farther from the axis move faster. The first two relations assume constant angular acceleration.",
    formulas: ["ω = ω₀ + αt", "Δθ = ω₀t + ½αt²", "v = rω", "aₜ = rα"],
    example:
      "From rest at 2 rad/s² for 3 s, a wheel reaches 6 rad/s and turns 9 rad. A point 0.5 m from its center moves at 3 m/s.",
  },
  18: {
    title: "Forces and Torques",
    summary:
      "Choose an axis and a positive rotation direction. Torque depends on the perpendicular lever arm. For a fixed axle use net torque. For rolling without slipping include both translational and rotational kinetic energy.",
    formulas: [
      "τ = rF sin θ",
      "Στ = Iα",
      "Kᵣ = ½Iω²",
      "vᴄᴍ = Rω",
      "I = ½MR² (solid disk), ⅖MR² (solid sphere), ML²/3 (end-pivoted rod)",
    ],
    example:
      "A 2 kg solid disk of radius 0.5 m has I = 0.25 kg·m². A tangential 4 N pull at its edge gives 2 N·m, so α = 2/0.25 = 8 rad/s².",
  },
  19: {
    title: "Angular Momentum",
    summary:
      "Angular momentum about a fixed axis is conserved when net external torque about that axis is zero. Internal work can change rotational kinetic energy even when angular momentum is constant.",
    formulas: ["L = Iω", "Iᵢωᵢ = I_fω𝒻", "Kᵣ = L²/(2I)"],
    example:
      "A skater with inertia 6 kg·m² spins at 2 rad/s. Pulling in to 3 kg·m² raises speed to 4 rad/s. Energy doubles from 12 J to 24 J.",
  },
  20: {
    title: "Stability",
    summary:
      "For static equilibrium require both zero net force and zero net torque. Pivot about an unknown support to remove its torque. At tipping the support force shifts to the last edge touching the ground.",
    formulas: [
      "ΣFₓ = ΣFᵧ = 0",
      "Στ = 0",
      "Fh = mgw/2 (uniform block at tipping)",
    ],
    example:
      "A 100 N cabinet is 0.6 m wide. A horizontal push at 1.5 m must supply 100(0.3) = 30 N·m. It tips at 20 N if it does not slide.",
  },
  21: {
    title: "Simple Harmonic Motion",
    summary:
      "In simple harmonic motion the acceleration points toward equilibrium and grows with displacement. Speed peaks at equilibrium. At the endpoints the speed is zero and all the oscillator’s energy is potential.",
    formulas: [
      "ω = √(k/m)",
      "T = 2π/ω",
      "a = −ω²x",
      "vₘₐₓ = ωA",
      "E = ½kA²",
      "T(pendulum) = 2π√(ℓ/g) (small angles)",
    ],
    example:
      "With k = 50 N/m and m = 2 kg, ω = 5 rad/s. A 0.1 m amplitude gives a peak speed of 0.5 m/s and a period of 1.26 s.",
  },
};
