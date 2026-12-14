const exam3 = [
  {
    id: "p005",
    lecture: 11,
    prompt:
      "A 3 kg cart travels east at 5 m/s. A 2 kg cart travels west at 4 m/s. Take east as positive.",
    figure: {
      file: "p005.svg",
      label: "Momentum · setup",
      collapsed: false,
    },
    parts: [
      {
        question: "What is the total signed momentum?",
        value: 7,
        unit: "kg·m/s",
        answer: "7 kg·m/s",
        hints: ["Assign signs before adding."],
        solution: "3(5) + 2(−4) = +7 kg·m/s, east.",
      },
    ],
  },
  {
    id: "p061",
    lecture: 11,
    prompt:
      "A rocket starts from rest in deep space with total mass 8,000 kg, including 5,000 kg of fuel. Its exhaust velocity relative to the rocket is 2,500 m/s. It burns fuel at a constant rate of 40 kg/s. Assume negligible gravity.",
    figure: {
      file: "p061.svg",
      label: "Momentum · setup",
      collapsed: false,
    },
    parts: [
      {
        question: "Calculate final mass after burning all fuel.",
        value: 3000,
        unit: "kg",
        answer: "3000 kg",
        hints: ["Subtract fuel"],
        solution: "m_f=8000−5000=3000",
      },
      {
        question: "Calculate final velocity after burning all fuel.",
        value: 2452.0731325293154,
        unit: "m/s",
        answer: "2452.07 m/s",
        hints: ["Natural log; initial divided by final mass"],
        solution:
          "m_f=8000−5000=3000 Δv=2500 ln(8000/3000)=2452.073133 Starts from rest, so v_f=Δv",
      },
      {
        question: "Calculate thrust.",
        value: 100000,
        unit: "N",
        answer: "100000 N",
        hints: ["Mass flow rate already per second"],
        solution: "F=v_e q=2500(40)=100000",
      },
      {
        question:
          "Calculate acceleration immediately after ignition (before appreciable mass loss).",
        value: 12.5,
        unit: "m/s²",
        answer: "12.5 m/s²",
        hints: ["Nonzero thrust even at zero velocity"],
        solution: "a_i=F/m_i=100000/8000=12.500000",
      },
      {
        question: "Calculate acceleration just before running out of fuel.",
        value: 33.333333333333336,
        unit: "m/s²",
        answer: "33.3333 m/s²",
        hints: ["Use dry mass and same thrust"],
        solution: "a_f=F/m_f=100000/3000=33.333333",
      },
    ],
  },
  {
    id: "p062",
    lecture: 11,
    prompt:
      "A rocket starts from rest in deep space with total mass 12,000 kg, including 8,000 kg of fuel. Its exhaust velocity relative to the rocket is 3,000 m/s. It burns fuel at a constant rate of 60 kg/s. Assume negligible gravity.",
    figure: {
      file: "p062.svg",
      label: "Momentum · setup",
      collapsed: false,
    },
    parts: [
      {
        question: "Calculate final velocity after burning all fuel.",
        value: 3295.8368660043293,
        unit: "m/s",
        answer: "3295.84 m/s",
        hints: ["Natural log; initial divided by final mass"],
        solution:
          "m_f=12000−8000=4000 Δv=3000 ln(12000/4000)=3295.836866 Starts from rest, so v_f=Δv",
      },
      {
        question: "Calculate thrust.",
        value: 180000,
        unit: "N",
        answer: "180000 N",
        hints: ["Mass flow rate already per second"],
        solution: "F=v_e q=3000(60)=180000",
      },
      {
        question:
          "Calculate acceleration immediately after ignition (before appreciable mass loss).",
        value: 15.0,
        unit: "m/s²",
        answer: "15.0 m/s²",
        hints: ["Nonzero thrust even at zero velocity"],
        solution: "a_i=F/m_i=180000/12000=15.000000",
      },
      {
        question: "Calculate acceleration just before running out of fuel.",
        value: 45.0,
        unit: "m/s²",
        answer: "45.0 m/s²",
        hints: ["Use dry mass and same thrust"],
        solution: "a_f=F/m_f=180000/4000=45.000000",
      },
      {
        question: "How long does it take to burn all fuel?",
        value: 133.33333333333334,
        unit: "s",
        answer: "133.333 s",
        hints: ["Constant burn rate"],
        solution: "t=m_fuel/q=8000/60=133.333333",
      },
    ],
  },
  {
    id: "p063",
    lecture: 12,
    prompt:
      "A 4 kg cart travels to the right at 8 m/s. A 2 kg cart travels to the left at 3 m/s. They collide on a frictionless track. Scenario 1: carts stick together. Scenario 2: perfectly elastic collision. Take rightward as positive.",
    figure: {
      file: "p063.svg",
      label: "Impulse & Collisions · setup",
      collapsed: false,
    },
    parts: [
      {
        question: "Calculate final velocity when they stick together.",
        value: 4.333333333333333,
        unit: "m/s",
        answer: "4.33333 m/s right",
        hints: ["Conserve momentum"],
        solution: "p_i=4(8)+2(-3)=26 v_f=26/6=4.333333",
      },
      {
        question: "Calculate total kinetic energy before collision.",
        value: 137.0,
        unit: "J",
        answer: "137.0 J",
        hints: ["Square velocities"],
        solution: "K_i=½(4)(8)²+½(2)(-3)²=137.0",
      },
      {
        question: "Calculate kinetic energy lost in inelastic collision.",
        value: 80.66666666666667,
        unit: "J",
        answer: "80.6667 J",
        hints: ["Subtract final from initial"],
        solution:
          "K_f=½(6)(4.333333)²=56.333333 K_lost=137.0−56.333333=80.666667",
      },
      {
        question:
          "Calculate final velocity of each cart for perfectly elastic collision.",
        value: null,
        unit: "m/s",
        answer: "[0.666667, 11.6667] m/s cart 1 then cart 2; negative is left",
        hints: ["Use signed velocity in both formulas"],
        solution:
          "v_1f=[(4−2)(8)+2(2)(-3)]/6=0.666667 v_2f=[2(4)(8)+(2−4)(-3)]/6=11.666667 Check total momentum=26",
      },
      {
        question: "Calculate total final kinetic energy for elastic collision.",
        value: 137.0,
        unit: "J",
        answer: "137.0 J",
        hints: ["Elastic K conserved"],
        solution: "K_f=½(4)(0.666667)²+½(2)(11.666667)²=137.0 Equals K_i",
      },
    ],
  },
  {
    id: "p064",
    lecture: 12,
    prompt:
      "A 6 kg cart travels to the right at 10 m/s. A 4 kg cart travels to the left at 5 m/s. They collide on a frictionless track. Scenario 1: carts stick together. Scenario 2: perfectly elastic collision. Take rightward as positive.",
    figure: {
      file: "p064.svg",
      label: "Impulse & Collisions · setup",
      collapsed: false,
    },
    parts: [
      {
        question: "Calculate final velocity when they stick together.",
        value: 4.0,
        unit: "m/s",
        answer: "4.0 m/s right",
        hints: ["Conserve momentum"],
        solution: "p_i=6(10)+4(-5)=40 v_f=40/10=4.000000",
      },
      {
        question: "Calculate total kinetic energy before collision.",
        value: 350.0,
        unit: "J",
        answer: "350.0 J",
        hints: ["Square velocities"],
        solution: "K_i=½(6)(10)²+½(4)(-5)²=350.0",
      },
      {
        question: "Calculate kinetic energy lost in inelastic collision.",
        value: 270.0,
        unit: "J",
        answer: "270.0 J",
        hints: ["Subtract final from initial"],
        solution:
          "K_f=½(10)(4.000000)²=80.000000 K_lost=350.0−80.000000=270.000000",
      },
      {
        question:
          "Calculate final velocity of each cart for perfectly elastic collision.",
        value: null,
        unit: "m/s",
        answer: "[-2.0, 13.0] m/s cart 1 then cart 2; negative is left",
        hints: ["Use signed velocity in both formulas"],
        solution:
          "v_1f=[(6−4)(10)+2(4)(-5)]/10=-2.000000 v_2f=[2(6)(10)+(4−6)(-5)]/10=13.000000 Check total momentum=40",
      },
      {
        question: "Calculate total final kinetic energy for elastic collision.",
        value: 350.0,
        unit: "J",
        answer: "350.0 J",
        hints: ["Elastic K conserved"],
        solution: "K_f=½(6)(-2.000000)²+½(4)(13.000000)²=350.0 Equals K_i",
      },
    ],
  },
  {
    id: "p065",
    lecture: 12,
    prompt:
      "A 0.15 kg baseball travels toward a batter at 40 m/s. The batter hits it, sending it back in the opposite direction at 55 m/s. The bat is in contact with the ball for 0.004 seconds. Take the ball’s initial direction as positive.",
    figure: {
      file: "p065.svg",
      label: "Impulse & Collisions · setup",
      collapsed: false,
    },
    parts: [
      {
        question: "Calculate initial momentum.",
        value: 6,
        unit: "kg·m/s",
        answer: "6 kg·m/s",
        hints: ["Use positive direction"],
        solution: "p_i=.15(40)=6",
      },
      {
        question: "Calculate final momentum.",
        value: -8.25,
        unit: "kg·m/s",
        answer: "-8.25 kg·m/s",
        hints: ["Ball reverses"],
        solution: "p_f=.15(−55)=−8.25",
      },
      {
        question: "Calculate impulse delivered to ball.",
        value: -14.25,
        unit: "N·s",
        answer: "-14.25 N·s",
        hints: ["Subtract initial momentum"],
        solution: "J=p_f−p_i=−8.25−6=−14.25",
      },
      {
        question:
          "Calculate magnitude and direction of average force exerted by bat.",
        value: 3562.5,
        unit: "N",
        answer: "3562.5 N opposite initial direction",
        hints: ["Use impulse over contact time"],
        solution: "F_avg=−14.25/.004=−3562.5 N Magnitude 3562.5",
      },
      {
        question: "Calculate change in kinetic energy.",
        value: 106.875,
        unit: "J",
        answer: "106.875 J",
        hints: ["Square signed speeds"],
        solution: "K_i=.5(.15)(40²)=120 K_f=.5(.15)(55²)=226.875 ΔK=106.875",
      },
    ],
  },
  {
    id: "p006",
    lecture: 13,
    prompt:
      "A 40 N force pulls a sled 5 m horizontally at a constant angle of 60° above the ground.",
    figure: {
      file: "p006.svg",
      label: "Energy · setup",
      collapsed: false,
    },
    parts: [
      {
        question: "How much work does the pulling force do?",
        value: 100,
        unit: "J",
        answer: "100 J",
        hints: ["Project the force onto the displacement."],
        solution: "W = 40(5) cos 60° = 100 J.",
      },
    ],
  },
  {
    id: "p066",
    lecture: 13,
    prompt:
      "A 1,200 kg car accelerates from 10 m/s to 25 m/s over 8 seconds on a horizontal road. A constant resistive force of 400 N opposes its motion. Assume constant acceleration.",
    figure: {
      file: "p066.svg",
      label: "Velocity vs. time",
      collapsed: true,
    },
    parts: [
      {
        question: "Calculate change in kinetic energy.",
        value: 315000,
        unit: "J",
        answer: "315000 J",
        hints: ["Final minus initial"],
        solution: "ΔK=½(1200)(25²−10²)=315000",
      },
      {
        question: "Calculate distance traveled during acceleration.",
        value: 140,
        unit: "m",
        answer: "140 m",
        hints: ["Use constant acceleration"],
        solution:
          "a=(25−10)/8=1.875 d=10(8)+½(1.875)(8²)=140 Alternative d=(10+25)8/2=140",
      },
      {
        question: "Calculate work done by resistive force.",
        value: -56000,
        unit: "J",
        answer: "-56000 J",
        hints: ["Fd is force times distance"],
        solution:
          "θ=180° between resistance and displacement W=400(140)cos180°=−56000",
      },
      {
        question: "Calculate total work done by engine.",
        value: 371000,
        unit: "J",
        answer: "371000 J",
        hints: ["Net work includes resistance"],
        solution: "W_engine+W_r=ΔK W_engine=315000−(−56000)=371000",
      },
      {
        question: "Calculate average power delivered by engine in kilowatts.",
        value: 46.375,
        unit: "kW",
        answer: "46.375 kW",
        hints: ["Use engine work"],
        solution: "P=371000/8=46375 W divide by 1000=46.375 kW",
      },
    ],
  },
  {
    id: "p067",
    lecture: 14,
    prompt:
      "A 5 kg block is released from rest at a height of 4 m on a frictionless ramp. At the bottom, it travels across a 3 m rough horizontal surface with coefficient of kinetic friction 0.25. It then compresses a spring with spring constant 800 N/m on a frictionless surface.",
    figure: {
      file: "p067.svg",
      label: "Energy Conservation · setup",
      collapsed: false,
    },
    parts: [
      {
        question: "What is speed at bottom of ramp?",
        value: 8.854377448471462,
        unit: "m/s",
        answer: "8.85438 m/s",
        hints: ["Energy conservation"],
        solution: "mgh=½mv² v=√(2(9.8)(4))=8.8544",
      },
      {
        question: "How much work does friction do?",
        value: -36.75,
        unit: "J",
        answer: "-36.75 J",
        hints: ["Force times distance; opposite sign"],
        solution: "f_k=0.25(5)(9.8)=12.2500 N W_f=−f_k(3)=-36.7500",
      },
      {
        question: "What is speed immediately before contacting spring?",
        value: 7.981227975693966,
        unit: "m/s",
        answer: "7.98123 m/s",
        hints: ["Subtract energy loss"],
        solution: "E_i=196.0000 J K=E_i+W_f=159.2500 J v=√(2K/m)=7.9812",
      },
      {
        question: "What is maximum compression of spring?",
        value: 0.6309714732061982,
        unit: "m",
        answer: "0.630971 m",
        hints: ["All remaining kinetic energy becomes spring energy"],
        solution:
          "At maximum compression v=0 ½kx²=159.2500 x=√(2(159.2500)/800)=0.6310",
      },
    ],
  },
  {
    id: "p068",
    lecture: 14,
    prompt:
      "A 4 kg block is released from rest at a height of 6 m on a frictionless ramp. At the bottom, it travels across a 5 m rough horizontal surface with coefficient of kinetic friction 0.3. It then compresses a spring with spring constant 600 N/m on a frictionless surface.",
    figure: {
      file: "p068.svg",
      label: "Energy Conservation · setup",
      collapsed: false,
    },
    parts: [
      {
        question: "What is speed at bottom of ramp?",
        value: 10.844353369380768,
        unit: "m/s",
        answer: "10.8444 m/s",
        hints: ["Energy conservation"],
        solution: "mgh=½mv² v=√(2(9.8)(6))=10.8444",
      },
      {
        question: "How much work does friction do?",
        value: -58.8,
        unit: "J",
        answer: "-58.8 J",
        hints: ["Force times distance; opposite sign"],
        solution: "f_k=0.3(4)(9.8)=11.7600 N W_f=−f_k(5)=-58.8000",
      },
      {
        question: "What is speed immediately before contacting spring?",
        value: 9.391485505499118,
        unit: "m/s",
        answer: "9.39149 m/s",
        hints: ["Subtract energy loss"],
        solution: "E_i=235.2000 J K=E_i+W_f=176.4000 J v=√(2K/m)=9.3915",
      },
      {
        question: "What is maximum compression of spring?",
        value: 0.7668115805072326,
        unit: "m",
        answer: "0.766812 m",
        hints: ["All remaining kinetic energy becomes spring energy"],
        solution:
          "At maximum compression v=0 ½kx²=176.4000 x=√(2(176.4000)/600)=0.7668",
      },
      {
        question:
          "How much mechanical energy is lost throughout entire process?",
        value: 58.8,
        unit: "J",
        answer: "58.8 J",
        hints: ["Spring stores energy"],
        solution: "Only friction dissipates energy E_lost=−W_f=58.8000",
      },
    ],
  },
  {
    id: "p069",
    lecture: 15,
    prompt:
      "A 3 kg block is released from rest at a height of 5 m on a frictionless ramp. At the bottom, it collides with a stationary 2 kg block. The blocks stick together and then travel across a rough horizontal surface with a coefficient of kinetic friction of 0.30.",
    figure: {
      file: "p069.svg",
      label: "Energy, Momentum, and Motion · setup",
      collapsed: false,
    },
    parts: [
      {
        question:
          "Calculate velocity of first block immediately before collision.",
        value: 9.899494936611665,
        unit: "m/s",
        answer: "9.89949 m/s",
        hints: ["Energy on frictionless ramp"],
        solution: "mgh=½mv² v=√(2gh)=√98",
      },
      {
        question:
          "Calculate velocity of combined blocks immediately after collision.",
        value: 5.939696961966999,
        unit: "m/s",
        answer: "5.9397 m/s",
        hints: ["Conserve momentum"],
        solution: "3√98+2(0)=5v_f v_f=.6√98≈5.94",
      },
      {
        question: "Calculate kinetic energy lost during collision.",
        value: 58.8,
        unit: "J",
        answer: "58.8 J",
        hints: ["Subtract after from before"],
        solution: "K_i=3(9.8)(5)=147 K_f=½(5)(.6²)(98)=88.2 K_lost=58.8",
      },
      {
        question: "Calculate acceleration of combined blocks on rough surface.",
        value: -2.94,
        unit: "m/s²",
        answer: "-2.94 m/s²",
        hints: ["Friction opposes motion"],
        solution: "f_k=.3(5)(9.8)=14.7 a=−14.7/5=−2.94",
      },
      {
        question: "Calculate how far combined blocks travel before stopping.",
        value: 6,
        unit: "m",
        answer: "6 m",
        hints: ["Use speed after collision"],
        solution: "0=(.6²)(98)+2(−2.94)d d=35.28/5.88=6",
      },
    ],
  },
  {
    id: "p070",
    lecture: 15,
    prompt:
      "A 2 kg ball attached to a 1.5 m rope travels in a vertical circle. At the bottom of the circle, its speed is 9 m/s. Ignore air resistance.",
    figure: {
      file: "p070.svg",
      label: "Vertical circle · side view",
      collapsed: false,
    },
    parts: [
      {
        question: "Calculate tension in rope at bottom.",
        value: 127.6,
        unit: "N",
        answer: "127.6 N",
        hints: ["Inward direction is upward"],
        solution: "T−mg=mv²/r=2(81)/1.5=108 T=108+19.6=127.6",
      },
      {
        question: "Calculate speed at top using conservation of energy.",
        value: 4.711687595755898,
        unit: "m/s",
        answer: "4.71169 m/s",
        hints: ["Height difference 2r"],
        solution:
          "½mv_b²=½mv_t²+mg(2r) v_t²=81−4(9.8)(1.5)=22.2 v_t=√22.2≈4.71",
      },
      {
        question: "Calculate tension at top.",
        value: 10,
        unit: "N",
        answer: "10 N",
        hints: ["Gravity assists inward force"],
        solution: "T+mg=m(22.2)/1.5=29.6 T=29.6−19.6=10",
      },
      {
        question: "Calculate minimum speed at top for rope to remain taut.",
        value: 3.8340579025361627,
        unit: "m/s",
        answer: "3.83406 m/s",
        hints: ["Set tension zero"],
        solution: "T=0 mg=mv²/r v=√(gr)",
      },
      {
        question: "Calculate minimum speed at bottom to complete full circle.",
        value: 8.573214099741124,
        unit: "m/s",
        answer: "8.57321 m/s",
        hints: ["Combine energy and top threshold"],
        solution: "v_b²=v_t²+4gr At minimum v_t²=gr v_b,min=√(5gr)=8.573",
      },
    ],
  },
];
