const exam4 = [
  {
    id: "p007",
    lecture: 17,
    prompt: "A wheel of radius 0.3 m rotates at 8 rad/s about a fixed axle.",
    figure: {
      file: "p007.svg",
      label: "Circular motion · schematic",
      collapsed: false,
    },
    parts: [
      {
        question: "How fast does a point on its rim move?",
        value: 2.4,
        unit: "m/s",
        answer: "2.4 m/s",
        hints: ["Multiply radius by angular speed."],
        solution: "v = rω = 0.3 × 8 = 2.4 m/s.",
      },
    ],
  },
  {
    id: "p071",
    lecture: 17,
    prompt:
      "A flywheel starts at 10 rad/s and accelerates uniformly at 3 rad/s² for 8 seconds.",
    figure: {
      file: "p071.svg",
      label: "Angular velocity vs. time",
      collapsed: true,
    },
    parts: [
      {
        question: "Find its final angular velocity. (3 pts)",
        value: 34,
        unit: "rad/s",
        answer: "34 rad/s",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "ωf=ωi+αt=10+3(8)=34 rad/s",
        ],
        solution: "ωf=ωi+αt=10+3(8)=34 rad/s",
      },
      {
        question: "Find angular displacement during 8 seconds. (4 pts)",
        value: 176,
        unit: "rad",
        answer: "176 rad",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "Δθ=10(8)+½(3)(8²)=176 rad",
        ],
        solution: "Δθ=10(8)+½(3)(8²)=176 rad",
      },
      {
        question: "Radius 0.40 m: tangential speed at rim at end. (3 pts)",
        value: 13.6,
        unit: "m/s",
        answer: "13.6 m/s",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "v=Rωf=0.4(34)=13.6 m/s",
        ],
        solution: "v=Rωf=0.4(34)=13.6 m/s",
      },
    ],
  },
  {
    id: "p072",
    lecture: 18,
    prompt:
      "A uniform 5 kg rod of length 2.4 m rotates about an axis through one end, perpendicular to the rod. A net torque of 18 N·m acts about that axis. The rod starts from rest. Use I = (1/3)ML².",
    figure: {
      file: "p072.svg",
      label: "Forces and Torques · setup",
      collapsed: false,
    },
    parts: [
      {
        question: "Calculate moment of inertia. (4 pts)",
        value: 9.6,
        unit: "kg·m²",
        answer: "9.6 kg·m²",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "I=(1/3)(5)(2.4²)=9.60",
        ],
        solution: "I=(1/3)(5)(2.4²)=9.60",
      },
      {
        question: "Find angular acceleration. (3 pts)",
        value: 1.875,
        unit: "rad/s²",
        answer: "1.875 rad/s²",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "α=18/9.6=1.875",
        ],
        solution: "α=18/9.6=1.875",
      },
      {
        question: "Angular velocity after 4 seconds. (3 pts)",
        value: 7.5,
        unit: "rad/s",
        answer: "7.5 rad/s",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "ω=1.875(4)=7.5",
        ],
        solution: "ω=1.875(4)=7.5",
      },
      {
        question: "Rotational kinetic energy after 4 sec. (4 pts)",
        value: 270,
        unit: "J",
        answer: "270 J",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "½(9.6)(7.5²)=270",
        ],
        solution: "½(9.6)(7.5²)=270",
      },
    ],
  },
  {
    id: "p073",
    lecture: 18,
    prompt:
      "A uniform solid sphere of mass 3 kg and radius 0.20 m rolls without slipping from rest down a ramp, descending a vertical height of 2.5 m. Ignore energy losses. Use I = (2/5)MR².",
    figure: {
      file: "p073.svg",
      label: "Rolling without slipping",
      collapsed: false,
    },
    parts: [
      {
        question: "Initial gravitational potential energy. (3 pts)",
        value: 73.5,
        unit: "J",
        answer: "73.5 J",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "mgh=3(9.8)(2.5)=73.5",
        ],
        solution: "mgh=3(9.8)(2.5)=73.5",
      },
      {
        question: "Write complete conservation-of-energy equation. (4 pts)",
        value: null,
        unit: "",
        answer: "mgh = ½mv² + ½Iω² = (7/10)mv²",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "I=⅖mR² and ω=v/R",
        ],
        solution: "I=⅖mR² and ω=v/R ½mv²+½(⅖mR²)(v²/R²)=(7/10)mv²",
      },
      {
        question: "Linear speed at bottom. (5 pts)",
        value: 5.916,
        unit: "m/s",
        answer: "5.92 m/s",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "(7/10)mv²=mgh",
        ],
        solution: "(7/10)mv²=mgh v²=10gh/7=35 v=√35=5.92",
      },
      {
        question: "Angular velocity at bottom. (4 pts)",
        value: 29.58,
        unit: "rad/s",
        answer: "29.58 rad/s",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "ω=v/R=√35/.20=29.58",
        ],
        solution: "ω=v/R=√35/.20=29.58",
      },
    ],
  },
  {
    id: "p074",
    lecture: 18,
    prompt:
      "A 3.0 kg cart sits on a frictionless horizontal table connected by light string over a massive pulley to 5.0 kg hanging mass. Pulley I=0.20 kg·m² and radius 0.25 m, string does not slip, negligible axle friction, g=9.8.",
    figure: {
      file: "p074.svg",
      label: "Forces and Torques · setup",
      collapsed: false,
    },
    parts: [
      {
        question: "Newton equations for each mass and torque for pulley.",
        value: null,
        unit: "",
        answer: "T1=3a; 49−T2=5a; T2−T1=(0.20/0.25²)a",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "Newton second law for each mass",
        ],
        solution: "Newton second law for each mass Στ=Iα",
      },
      {
        question: "Acceleration of both masses.",
        value: 4.375,
        unit: "m/s²",
        answer: "4.375 m/s²",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "a=49/(3+5+0.2/.25²)=49/11.2=4.375",
        ],
        solution: "a=49/(3+5+0.2/.25²)=49/11.2=4.375",
      },
      {
        question: "T1 cart side.",
        value: 13.125,
        unit: "N",
        answer: "13.125 N",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "T1=3(4.375)=13.125",
        ],
        solution: "T1=3(4.375)=13.125",
      },
      {
        question: "T2 hanging side.",
        value: 27.125,
        unit: "N",
        answer: "27.125 N",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "T2=49−5(4.375)=27.125",
        ],
        solution: "T2=49−5(4.375)=27.125",
      },
      {
        question: "Acceleration massless pulley.",
        value: 6.125,
        unit: "m/s²",
        answer: "6.125 m/s²",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "a=49/8=6.125",
        ],
        solution: "a=49/8=6.125",
      },
      {
        question: "Pulley angular acceleration.",
        value: 17.5,
        unit: "rad/s²",
        answer: "17.5 rad/s²",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "α=a/R=4.375/.25=17.5",
        ],
        solution: "α=a/R=4.375/.25=17.5",
      },
    ],
  },
  {
    id: "p075",
    lecture: 18,
    prompt: "A solid cylinder rolls down an incline without slipping.",
    figure: {
      file: "p075.svg",
      label: "Rolling without slipping",
      collapsed: false,
    },
    parts: [
      {
        question: "Static or kinetic friction?",
        value: null,
        unit: "",
        answer: "Static friction",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "No slip at instantaneous contact means static friction",
        ],
        solution: "No slip at instantaneous contact means static friction",
      },
      {
        question: "Does friction act up or down incline?",
        value: null,
        unit: "",
        answer: "Up incline",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "Static friction supplies torque to increase spin downhill",
        ],
        solution: "Static friction supplies torque to increase spin downhill",
      },
    ],
  },
  {
    id: "p076",
    lecture: 18,
    prompt:
      "A solid cylinder rolls down a 30° frictional incline without slipping. m=6 kg, R=0.20m, I=½mR², g=9.8.",
    figure: {
      file: "p076.svg",
      label: "Rolling without slipping",
      collapsed: false,
    },
    parts: [
      {
        question: "Write Newton equation along incline.",
        value: null,
        unit: "",
        answer: "mg sinθ − fs = ma",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "Down incline positive",
        ],
        solution: "Down incline positive",
      },
      {
        question: "Torque equation about center.",
        value: null,
        unit: "",
        answer: "fs R=Iα; α=a/R",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "Only friction provides torque about center",
        ],
        solution: "Only friction provides torque about center",
      },
      {
        question: "Linear acceleration.",
        value: 3.2666667,
        unit: "m/s²",
        answer: "3.27 m/s²",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "I=½(6)(.2²)=.12",
        ],
        solution: "I=½(6)(.2²)=.12 fs=Ia/R²=3a 29.4−3a=6a a=29.4/9=3.2667",
      },
      {
        question: "Static friction force.",
        value: 9.8,
        unit: "N",
        answer: "9.8 N",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "fs=3a=9.8 N",
        ],
        solution: "fs=3a=9.8 N",
      },
      {
        question: "Angular acceleration.",
        value: 16.3333,
        unit: "rad/s²",
        answer: "16.3333 rad/s²",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "α=a/.20=16.33",
        ],
        solution: "α=a/.20=16.33",
      },
    ],
  },
  {
    id: "p077",
    lecture: 18,
    prompt:
      "A uniform solid cylinder m=4kg and R=0.25m rolls without slipping down a 25° incline, I=½mR², g=9.8.",
    figure: {
      file: "p077.svg",
      label: "Rolling without slipping",
      collapsed: false,
    },
    parts: [
      {
        question: "Moment of inertia.",
        value: 0.125,
        unit: "kg·m²",
        answer: "0.125 kg·m²",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "½(4)(.25²)=.125",
        ],
        solution: "½(4)(.25²)=.125",
      },
      {
        question: "Newton law parallel slope.",
        value: null,
        unit: "",
        answer: "16.5666−fs=4a",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "mg sin25°=4(9.8)(sin25°)≈16.5666 N",
        ],
        solution: "mg sin25°=4(9.8)(sin25°)≈16.5666 N",
      },
      {
        question: "Torque equation.",
        value: null,
        unit: "",
        answer: "fs=2a",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "fs=Ia/R²=.125a/.0625=2a",
        ],
        solution: "fs=Ia/R²=.125a/.0625=2a",
      },
      {
        question: "Linear acceleration.",
        value: 2.7611,
        unit: "m/s²",
        answer: "2.76 m/s²",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "16.5666−2a=4a",
        ],
        solution: "16.5666−2a=4a a=16.5666/6=2.7611",
      },
      {
        question: "Static friction.",
        value: 5.5222,
        unit: "N",
        answer: "5.52 N uphill",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "fs=2a=5.5222",
        ],
        solution: "fs=2a=5.5222",
      },
      {
        question: "Angular acceleration.",
        value: 11.0444,
        unit: "rad/s²",
        answer: "11.04 rad/s²",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "α=a/.25=11.0444",
        ],
        solution: "α=a/.25=11.0444",
      },
    ],
  },
  {
    id: "p078",
    lecture: 18,
    prompt:
      "A solid cylinder rolls down a 35° incline without slipping. m=8kg, R=.40m, I=½mR², g=9.8.",
    figure: {
      file: "p078.svg",
      label: "Rolling without slipping",
      collapsed: false,
    },
    parts: [
      {
        question: "Moment of inertia.",
        value: 0.64,
        unit: "kg·m²",
        answer: "0.64 kg·m²",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "I=½8(.4²)=.64",
        ],
        solution: "I=½8(.4²)=.64",
      },
      {
        question: "Newton equation.",
        value: null,
        unit: "",
        answer: "44.97−fs=8a",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "8(9.8)sin35°≈44.97",
        ],
        solution: "8(9.8)sin35°≈44.97",
      },
      {
        question: "Torque/friction relation.",
        value: null,
        unit: "",
        answer: "fs=4a",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "fs=.64a/.16=4a",
        ],
        solution: "fs=.64a/.16=4a",
      },
      {
        question: "Linear acceleration.",
        value: 3.74736,
        unit: "m/s²",
        answer: "3.75 m/s²",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "44.9683=12a",
        ],
        solution: "44.9683=12a a≈3.747",
      },
      {
        question: "Static friction force and direction.",
        value: 14.9894,
        unit: "N",
        answer: "15.0 N uphill",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "fs=4a≈14.99",
        ],
        solution: "fs=4a≈14.99",
      },
      {
        question: "Angular acceleration.",
        value: 9.3684,
        unit: "rad/s²",
        answer: "9.37 rad/s²",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "α=a/.4≈9.368",
        ],
        solution: "α=a/.4≈9.368",
      },
    ],
  },
  {
    id: "p079",
    lecture: 18,
    prompt:
      "Uniform rod mass 3.0 kg length 1.5 m pivoted at one end, released from rest 40° above horizontal, frictionless; g=9.8. Find CM height drop, I, angular velocity at horizontal, tip speed, and conservation law.",
    figure: {
      file: "p079.svg",
      label: "Forces and Torques · setup",
      collapsed: false,
    },
    parts: [
      {
        question: "Vertical distance center of mass drops.",
        value: 0.48209,
        unit: "m",
        answer: "0.482 m",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "Δh=(1.5/2)sin40°=.48209",
        ],
        solution: "Δh=(1.5/2)sin40°=.48209",
      },
      {
        question: "Moment of inertia about pivot.",
        value: 2.25,
        unit: "kg·m²",
        answer: "2.25 kg·m²",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "I=⅓(3)(1.5²)=2.25",
        ],
        solution: "I=⅓(3)(1.5²)=2.25",
      },
      {
        question: "Angular velocity at horizontal.",
        value: 3.549,
        unit: "rad/s",
        answer: "3.55 rad/s",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "(3)(9.8)(.48209)=.5(2.25)ω²",
        ],
        solution: "(3)(9.8)(.48209)=.5(2.25)ω² ω≈3.549",
      },
      {
        question: "Tip speed at horizontal.",
        value: 5.324,
        unit: "m/s",
        answer: "5.32 m/s",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "v=(1.5)ω≈5.324",
        ],
        solution: "v=(1.5)ω≈5.324",
      },
      {
        question: "Law and numeric equation.",
        value: null,
        unit: "",
        answer: "Conservation of mechanical energy: 3(9.8)(0.482)=½(2.25)ω²",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "PE lost = rotational KE gained",
        ],
        solution: "PE lost = rotational KE gained",
      },
    ],
  },
  {
    id: "p080",
    lecture: 18,
    prompt:
      "A 5.0kg solid cylinder radius 0.20m rolls from rest down 30° incline without slipping with ample static friction. Identify equations for acceleration and friction, no numeric solve.",
    figure: {
      file: "p080.svg",
      label: "Rolling without slipping",
      collapsed: false,
    },
    parts: [
      {
        question: "Select governing equations.",
        value: null,
        unit: "",
        answer: "mg sinθ−fs=ma; fsR=Iα; α=a/R",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "I=½mR²",
        ],
        solution: "I=½mR²",
      },
      {
        question: "Combine to solve acceleration and friction.",
        value: null,
        unit: "",
        answer: "a=mg sinθ/(m+I/R²); fs=Ia/R²",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "Substitute fs from torque into linear equation",
        ],
        solution: "Substitute fs from torque into linear equation",
      },
    ],
  },
  {
    id: "p081",
    lecture: 18,
    prompt:
      "A 2.0kg block hangs from a string wrapped around a pulley of radius .25m and inertia .50 kg·m²; released from rest, no axle friction or string slip. Find acceleration, tension, and pulley angular acceleration.",
    figure: {
      file: "p081.svg",
      label: "Forces and Torques · setup",
      collapsed: false,
    },
    parts: [
      {
        question: "Acceleration.",
        value: 1.96,
        unit: "m/s²",
        answer: "1.96 m/s²",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "mg−T=ma, T=Ia/R²",
        ],
        solution: "mg−T=ma, T=Ia/R² a=mg/(m+I/R²)=19.6/(2+8)=1.96",
      },
      {
        question: "String tension.",
        value: 15.68,
        unit: "N",
        answer: "15.68 N",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "T=m(g−a)=2(9.8−1.96)=15.68",
        ],
        solution: "T=m(g−a)=2(9.8−1.96)=15.68",
      },
      {
        question: "Pulley angular acceleration.",
        value: 7.84,
        unit: "rad/s²",
        answer: "7.84 rad/s²",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "α=a/R=1.96/.25=7.84",
        ],
        solution: "α=a/R=1.96/.25=7.84",
      },
    ],
  },
  {
    id: "p082",
    lecture: 18,
    prompt:
      "A uniform 3.0 kg rod length 2.0m is hinged at one end, released at 45° above horizontal from rest; find inertia, center of mass drop, energy equation, omega at horizontal and tip speed.",
    figure: {
      file: "p082.svg",
      label: "Forces and Torques · setup",
      collapsed: false,
    },
    parts: [
      {
        question: "Moment of inertia about hinge.",
        value: 4,
        unit: "kg·m²",
        answer: "4 kg·m²",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "⅓(3)(2²)=4",
        ],
        solution: "⅓(3)(2²)=4",
      },
      {
        question: "Vertical CM drop.",
        value: 0.7071068,
        unit: "m",
        answer: "0.707 m",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "(2/2)sin45°=.7071",
        ],
        solution: "(2/2)sin45°=.7071",
      },
      {
        question: "Conservation of energy equation.",
        value: null,
        unit: "",
        answer: "3(9.8)(0.7071)=½(4)ω²",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "mgΔh=½Iω²",
        ],
        solution: "mgΔh=½Iω²",
      },
      {
        question: "Angular speed at horizontal.",
        value: 3.224,
        unit: "rad/s",
        answer: "3.22 rad/s",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "3(9.8)(.7071)=20.79 J",
        ],
        solution: "3(9.8)(.7071)=20.79 J ω²=20.79/2=10.394 ω≈3.224",
      },
      {
        question: "Linear tip speed.",
        value: 6.449,
        unit: "m/s",
        answer: "6.45 m/s",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "v=2ω≈6.449",
        ],
        solution: "v=2ω≈6.449",
      },
    ],
  },
  {
    id: "p083",
    lecture: 18,
    prompt:
      "Uniform solid disk mass 5.0kg radius .30m starts at rest. Constant tangential force 12N at rim for 4s about frictionless axle, I=½mR².",
    figure: {
      file: "p083.svg",
      label: "Circular motion · schematic",
      collapsed: false,
    },
    parts: [
      {
        question: "Moment of inertia.",
        value: 0.225,
        unit: "kg·m²",
        answer: "0.225 kg·m²",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "½5(.3²)=.225",
        ],
        solution: "½5(.3²)=.225",
      },
      {
        question: "Applied torque.",
        value: 3.6,
        unit: "N·m",
        answer: "3.6 N·m",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "τ=FR=12(.3)=3.6",
        ],
        solution: "τ=FR=12(.3)=3.6",
      },
      {
        question: "Angular acceleration.",
        value: 16,
        unit: "rad/s²",
        answer: "16 rad/s²",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "α=3.6/.225=16",
        ],
        solution: "α=3.6/.225=16",
      },
      {
        question: "Final angular velocity.",
        value: 64,
        unit: "rad/s",
        answer: "64 rad/s",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "ω=16(4)=64",
        ],
        solution: "ω=16(4)=64",
      },
    ],
  },
  {
    id: "p084",
    lecture: 19,
    prompt:
      "A horizontal platform with moment of inertia 8 kg·m² spins at 6 rad/s counterclockwise. A 2 kg object is dropped vertically onto the platform 1.5 m from its axis and sticks. The object initially has zero angular momentum about the axis. External torque during the collision is negligible.",
    figure: {
      file: "p084.svg",
      label: "Circular motion · schematic",
      collapsed: false,
    },
    parts: [
      {
        question: "Initial angular momentum. (3 pts)",
        value: 48,
        unit: "kg·m²/s",
        answer: "48 kg·m²/s",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "Li=8(6)=48",
        ],
        solution: "Li=8(6)=48",
      },
      {
        question: "Final total moment of inertia. (4 pts)",
        value: 12.5,
        unit: "kg·m²",
        answer: "12.5 kg·m²",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "I=8+2(1.5²)=12.5",
        ],
        solution: "I=8+2(1.5²)=12.5",
      },
      {
        question: "Final angular velocity. (4 pts)",
        value: 3.84,
        unit: "rad/s",
        answer: "3.84 rad/s",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "Ifωf=48",
        ],
        solution: "Ifωf=48 ωf=48/12.5=3.84",
      },
      {
        question:
          "Initial and final rotational kinetic energies; is KE conserved? (5 pts)",
        value: null,
        unit: "",
        answer:
          "144 J initially; 92.16 J finally; no, 51.84 J lost from kinetic energy",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "Ki=½8(6²)=144 J",
        ],
        solution:
          "Ki=½8(6²)=144 J Kf=½12.5(3.84²)=92.16 J inelastic collision, ΔK=-51.84 J",
      },
    ],
  },
  {
    id: "p085",
    lecture: 19,
    prompt:
      "A figure skater spins with arms extended, then pulls arms inward decreasing inertia; no external torque. Identify principle and calculation setup.",
    figure: {
      file: "p085.svg",
      label: "Top view · mass distribution",
      collapsed: false,
    },
    parts: [
      {
        question: "Principle and formula to find new angular speed.",
        value: null,
        unit: "",
        answer: "Conservation of angular momentum, I1ω1=I2ω2",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "L=Iω",
        ],
        solution: "L=Iω Solve ω2=I1ω1/I2",
      },
    ],
  },
  {
    id: "p086",
    lecture: 19,
    prompt:
      "Student on rotating platform inertia 4.0 kg m² spinning 3.0 rad/s; arms inward reduce total inertia to 2.5 kg m²; negligible external torque.",
    figure: {
      file: "p086.svg",
      label: "Top view · mass distribution",
      collapsed: false,
    },
    parts: [
      {
        question: "Final angular velocity.",
        value: 4.8,
        unit: "rad/s",
        answer: "4.8 rad/s",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "4(3)=2.5ωf",
        ],
        solution: "4(3)=2.5ωf ωf=4.8",
      },
      {
        question: "Initial rotational KE.",
        value: 18,
        unit: "J",
        answer: "18 J",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "½4(3²)=18",
        ],
        solution: "½4(3²)=18",
      },
      {
        question: "Final rotational KE.",
        value: 28.8,
        unit: "J",
        answer: "28.8 J",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "½2.5(4.8²)=28.8",
        ],
        solution: "½2.5(4.8²)=28.8",
      },
      {
        question: "Why kinetic energy changes despite L conservation?",
        value: null,
        unit: "",
        answer:
          "Student does internal work pulling arms inward; external torque remains negligible.",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "Increased KE = internal work; angular momentum conserved",
        ],
        solution: "Increased KE = internal work; angular momentum conserved",
      },
    ],
  },
  {
    id: "p087",
    lecture: 19,
    prompt:
      "A student sits on a freely rotating stool while holding two weights. Initially, the student’s total moment of inertia is 6 kg·m², and angular velocity is 3 rad/s. The student pulls weights inward, reducing total moment of inertia to 2.5 kg·m². Assume no external torque.",
    figure: {
      file: "p087.svg",
      label: "Top view · mass distribution",
      collapsed: false,
    },
    parts: [
      {
        question: "Calculate initial angular momentum.",
        value: 18,
        unit: "kg·m²/s",
        answer: "18 kg·m²/s",
        hints: ["Use Iω"],
        solution: "L_i=6(3)=18",
      },
      {
        question: "Calculate final angular velocity.",
        value: 7.2,
        unit: "rad/s",
        answer: "7.2 rad/s",
        hints: ["No external torque"],
        solution: "I_iω_i=I_fω_f ω_f=18/2.5=7.2",
      },
      {
        question: "Calculate initial and final rotational kinetic energy.",
        value: null,
        unit: "J",
        answer: "[27, 64.8] J",
        hints: ["Square angular speeds"],
        solution: "K_i=½(6)(3²)=27 K_f=½(2.5)(7.2²)=64.8",
      },
      {
        question:
          "Is rotational kinetic energy conserved? If not, where does additional energy come from?",
        value: null,
        unit: "",
        answer: "No; work done pulling weights inward",
        hints: ["Compare energies"],
        solution:
          "K_f−K_i=37.8 J Internal work by student increases rotational kinetic energy; L conserved",
      },
    ],
  },
  {
    id: "p088",
    lecture: 20,
    prompt:
      "A uniform horizontal 5 m beam weighing 150 N is hinged at its left end. A cable attached at the right end pulls upward and leftward at 35° above the beam. A 200 N load hangs 4 m from the hinge. The beam is stationary.",
    figure: {
      file: "p088.svg",
      label: "Stability · setup",
      collapsed: false,
    },
    parts: [
      {
        question: "Write torque equilibrium equation about hinge. (5 pts)",
        value: null,
        unit: "",
        answer: "5T sin35° − 150(2.5) − 200(4) = 0",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "Hinge reaction torques are zero; beam acts at midpoint",
        ],
        solution: "Hinge reaction torques are zero; beam acts at midpoint",
      },
      {
        question: "Cable tension. (5 pts)",
        value: 409.71,
        unit: "N",
        answer: "409.71 N",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "T=(375+800)/(5 sin35°)=409.71",
        ],
        solution: "T=(375+800)/(5 sin35°)=409.71",
      },
      {
        question: "Horizontal hinge force with direction. (4 pts)",
        value: 335.61,
        unit: "N",
        answer: "335.61 N",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "Hx=T cos35°≈335.61 N right",
        ],
        solution: "Hx=T cos35°≈335.61 N right",
      },
      {
        question: "Vertical hinge force with direction. (4 pts)",
        value: 115,
        unit: "N",
        answer: "115 N",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "Hy=350−Tsin35°=115 N up",
        ],
        solution: "Hy=350−Tsin35°=115 N up",
      },
    ],
  },
  {
    id: "p089",
    lecture: 20,
    prompt:
      "A uniform rectangular cabinet has mass 50 kg, height 2.0 m, and width 0.80 m. A horizontal force is applied to the right at a height of 1.5 m. The floor prevents sliding.",
    figure: {
      file: "p089.svg",
      label: "Stability · setup",
      collapsed: false,
    },
    parts: [
      {
        question: "Identify pivot at tipping threshold. (2 pts)",
        value: null,
        unit: "",
        answer: "Bottom-right corner",
        hints: [],
        solution:
          "As the opposite side lifts, the remaining contact edge is the axis about which the object starts to rotate.",
      },
      {
        question: "Gravitational torque and direction. (3 pts)",
        value: 196,
        unit: "N·m",
        answer: "196 N·m",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "W=50(9.8)=490 N",
        ],
        solution: "W=50(9.8)=490 N τg=490(.8/2)=196 N m CCW",
      },
      {
        question: "Minimum tipping force. (3 pts)",
        value: 130.667,
        unit: "N",
        answer: "130.67 N",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "F(1.5)=196",
        ],
        solution: "F(1.5)=196 F=130.67 N",
      },
    ],
  },
  {
    id: "p090",
    lecture: 20,
    prompt:
      "A uniform horizontal beam length 4.0m mass 10kg is hinged at wall; 20kg hanging load at outer end; cable makes 30° above horizontal, pulls up and toward wall at outer end; g=9.8. Find cable tension and hinge force components/magnitude.",
    figure: {
      file: "p090.svg",
      label: "Stability · setup",
      collapsed: false,
    },
    parts: [
      {
        question: "Weight of beam and load.",
        value: null,
        unit: "",
        answer: "Beam 98 N; load 196 N; total 294 N",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "10(9.8)=98; 20(9.8)=196",
        ],
        solution: "10(9.8)=98; 20(9.8)=196",
      },
      {
        question: "Torque equilibrium about hinge.",
        value: null,
        unit: "",
        answer: "4T sin30° − 98(2) − 196(4)=0",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "Take CCW positive; hinge torque zero",
        ],
        solution: "Take CCW positive; hinge torque zero",
      },
      {
        question: "Tension.",
        value: 490,
        unit: "N",
        answer: "490 N",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "4T(.5)=196+784=980",
        ],
        solution: "4T(.5)=196+784=980 T=490",
      },
      {
        question: "Horizontal force equilibrium.",
        value: null,
        unit: "",
        answer: "Hx−T cos30°=0",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "Cable pulls left, hinge force right",
        ],
        solution: "Cable pulls left, hinge force right",
      },
      {
        question: "Horizontal hinge force and direction.",
        value: 424.352,
        unit: "N",
        answer: "424.35 N right",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "Hx=490 cos30°=424.35",
        ],
        solution: "Hx=490 cos30°=424.35",
      },
      {
        question: "Vertical force equilibrium.",
        value: null,
        unit: "",
        answer: "Hy+T sin30°−98−196=0",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "Hy+245−294=0",
        ],
        solution: "Hy+245−294=0",
      },
      {
        question: "Vertical hinge force and direction.",
        value: 49,
        unit: "N",
        answer: "49 N",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "Hy=294−245=49",
        ],
        solution: "Hy=294−245=49",
      },
      {
        question: "Total hinge force magnitude.",
        value: 427.17,
        unit: "N",
        answer: "427.17 N",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "sqrt(424.352²+49²)=427.17",
        ],
        solution: "sqrt(424.352²+49²)=427.17",
      },
    ],
  },
  {
    id: "p091",
    lecture: 20,
    prompt:
      "Uniform 60 kg rectangular crate 1.50m tall and .80m wide is pushed horizontally at its top; ample static friction prevents sliding. Find tipping threshold force and effect of doubled height.",
    figure: {
      file: "p091.svg",
      label: "Stability · setup",
      collapsed: false,
    },
    parts: [
      {
        question: "Pivot point at onset.",
        value: null,
        unit: "",
        answer: "Bottom corner on pushed side",
        hints: [],
        solution:
          "As the opposite side lifts, the remaining contact edge is the axis about which the object starts to rotate.",
      },
      {
        question: "Crate weight.",
        value: 588,
        unit: "N",
        answer: "588 N",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "60(9.8)=588",
        ],
        solution: "60(9.8)=588",
      },
      {
        question: "Weight perpendicular moment arm.",
        value: 0.4,
        unit: "m",
        answer: "0.4 m",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "width/2=.8/2=.4",
        ],
        solution: "width/2=.8/2=.4",
      },
      {
        question: "Torque equilibrium.",
        value: null,
        unit: "",
        answer: "F(1.50)=588(0.40)",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "Applied torque and weight torque balance",
        ],
        solution: "Applied torque and weight torque balance",
      },
      {
        question: "Minimum force.",
        value: 156.8,
        unit: "N",
        answer: "156.8 N",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "F=588(.4)/1.5=156.8",
        ],
        solution: "F=588(.4)/1.5=156.8",
      },
      {
        question: "Effect doubling height.",
        value: null,
        unit: "",
        answer: "Required force halves to 78.4 N; easier to tip",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "F=588(.4)/3=78.4",
        ],
        solution: "F=588(.4)/3=78.4",
      },
    ],
  },
  {
    id: "p092",
    lecture: 20,
    prompt:
      "Uniform 60kg rectangular crate base width .80m, height 1.50m; horizontal push at top, sufficient friction prevents sliding.",
    figure: {
      file: "p092.svg",
      label: "Stability · setup",
      collapsed: false,
    },
    parts: [
      {
        question: "Pivot for tipping.",
        value: null,
        unit: "",
        answer: "Bottom corner in direction of push",
        hints: [],
        solution:
          "As the opposite side lifts, the remaining contact edge is the axis about which the object starts to rotate.",
      },
      {
        question: "Minimum applied force.",
        value: 156.8,
        unit: "N",
        answer: "156.8 N",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "Fh=mg(w/2)",
        ],
        solution: "Fh=mg(w/2) F=156.8",
      },
      {
        question: "Effect doubling height.",
        value: null,
        unit: "",
        answer: "Easier; force halves",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "F∝1/h",
        ],
        solution: "F∝1/h",
      },
    ],
  },
  {
    id: "p093",
    lecture: 21,
    prompt:
      "A 0.80 kg block attached to a horizontal spring of constant k = 125 N/m oscillates without friction with amplitude 0.16 m.",
    figure: {
      file: "p093.svg",
      label: "Displacement vs. time · starting at +A",
      collapsed: true,
    },
    parts: [
      {
        question: "Angular frequency. (3 pts)",
        value: 12.5,
        unit: "rad/s",
        answer: "12.5 rad/s",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "√(125/.80)=12.5",
        ],
        solution: "√(125/.80)=12.5",
      },
      {
        question: "Period. (3 pts)",
        value: 0.50265,
        unit: "s",
        answer: "0.503 s",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "2π/12.5=0.503",
        ],
        solution: "2π/12.5=0.503",
      },
      {
        question: "Maximum speed. (2 pts)",
        value: 2,
        unit: "m/s",
        answer: "2 m/s",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "Aω=.16(12.5)=2",
        ],
        solution: "Aω=.16(12.5)=2",
      },
      {
        question: "Maximum acceleration. (2 pts)",
        value: 25,
        unit: "m/s²",
        answer: "25 m/s²",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "Aω²=.16(12.5²)=25",
        ],
        solution: "Aω²=.16(12.5²)=25",
      },
    ],
  },
  {
    id: "p094",
    lecture: 21,
    prompt:
      "Part I: A spring has constant k = 200 N/m and oscillation amplitude 0.15 m. Part II: A separate simple pendulum of length 1.0 m oscillates at small angles.",
    figure: {
      file: "p094.svg",
      label: "Simple Harmonic Motion · setup",
      collapsed: false,
    },
    parts: [
      {
        question: "Spring total mechanical energy. (2 pts)",
        value: 2.25,
        unit: "J",
        answer: "2.25 J",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "½200(.15²)=2.25",
        ],
        solution: "½200(.15²)=2.25",
      },
      {
        question: "Spring PE at x=0.09 m. (2 pts)",
        value: 0.81,
        unit: "J",
        answer: "0.81 J",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "½200(.09²)=.81",
        ],
        solution: "½200(.09²)=.81",
      },
      {
        question: "Kinetic energy at same displacement. (2 pts)",
        value: 1.44,
        unit: "J",
        answer: "1.44 J",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "2.25-.81=1.44",
        ],
        solution: "2.25-.81=1.44",
      },
      {
        question: "Pendulum period. (2 pts)",
        value: 2.007,
        unit: "s",
        answer: "2.01 s",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "2π√(1/9.8)=2.007",
        ],
        solution: "2π√(1/9.8)=2.007",
      },
    ],
  },
  {
    id: "p095",
    lecture: 21,
    prompt:
      "2.0kg block on horizontal spring, spring constant 200N/m, amplitude .15m, no friction.",
    figure: {
      file: "p095.svg",
      label: "Displacement vs. time · starting at +A",
      collapsed: true,
    },
    parts: [
      {
        question: "Angular frequency.",
        value: 10,
        unit: "rad/s",
        answer: "10 rad/s",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "√(200/2)=10",
        ],
        solution: "√(200/2)=10",
      },
      {
        question: "Period.",
        value: 0.6283185,
        unit: "s",
        answer: "0.628 s",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "T=2π/10",
        ],
        solution: "T=2π/10",
      },
      {
        question: "Maximum speed.",
        value: 1.5,
        unit: "m/s",
        answer: "1.5 m/s",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "vmax=.15(10)=1.5",
        ],
        solution: "vmax=.15(10)=1.5",
      },
      {
        question: "Total energy.",
        value: 2.25,
        unit: "J",
        answer: "2.25 J",
        hints: [
          "Identify the relevant physical law and required known quantities before substituting values.",
          "½2e2(.15²)=2.25",
        ],
        solution: "½2e2(.15²)=2.25",
      },
    ],
  },
  {
    id: "p096",
    lecture: 21,
    prompt:
      "A 2 kg block is attached to a horizontal spring with spring constant 200 N/m on a frictionless surface. The block is pulled 0.15 m from equilibrium and released from rest.",
    figure: {
      file: "p096.svg",
      label: "Displacement vs. time · starting at +A",
      collapsed: true,
    },
    parts: [
      {
        question: "Calculate angular frequency.",
        value: 10,
        unit: "rad/s",
        answer: "10 rad/s",
        hints: ["Use k/m"],
        solution: "ω=√(200/2)=10",
      },
      {
        question: "Calculate period of oscillation.",
        value: 0.6283185307179586,
        unit: "s",
        answer: "0.628319 s",
        hints: ["Use angular frequency"],
        solution: "T=2π/10=.628319",
      },
      {
        question: "Calculate maximum velocity.",
        value: 1.5,
        unit: "m/s",
        answer: "1.5 m/s",
        hints: ["At equilibrium"],
        solution: "v_max=ωA=10(.15)=1.5",
      },
      {
        question: "Calculate maximum acceleration.",
        value: 15,
        unit: "m/s²",
        answer: "15 m/s²",
        hints: ["At endpoints"],
        solution: "a_max=ω²A=100(.15)=15",
      },
      {
        question: "Calculate speed when block is 0.09 m from equilibrium.",
        value: 1.2,
        unit: "m/s",
        answer: "1.2 m/s",
        hints: ["Use energy balance", "Must be ≤1.5 m/s"],
        solution: "½kA²=½mv²+½kx² 2.25=v²+.81 v²=1.44 v=1.2",
      },
    ],
  },
];
