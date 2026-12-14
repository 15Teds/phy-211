const exam1 = [
  {
    id: "p001",
    lecture: 1,
    prompt:
      "A runner completes one 400 m lap in 80 s and returns to the starting point.",
    figure: {
      file: "p001.svg",
      label: "Equations of Motion · setup",
      collapsed: false,
    },
    parts: [
      {
        question: "Find the average speed.",
        value: 5,
        unit: "m/s",
        answer: "5 m/s",
        hints: ["Use the entire path length."],
        solution:
          "400 m ÷ 80 s = 5 m/s. Average velocity is zero because displacement is zero.",
      },
    ],
  },
  {
    id: "p002",
    lecture: 1,
    prompt: "A car travels at a steady 108 km/h.",
    parts: [
      {
        question: "Convert this speed to SI units.",
        value: 30,
        unit: "m/s",
        answer: "30 m/s",
        hints: ["Each hour contains 3600 seconds."],
        solution: "108 × 1000 / 3600 = 30 m/s.",
      },
    ],
  },
  {
    id: "p008",
    lecture: 2,
    prompt:
      "A car is traveling at 6.0 m/s. It accelerates uniformly at 3.0 m/s² for 4.0 s. (A) What is its final velocity? (B) How far does it travel during those 4 seconds?",
    figure: {
      file: "p008.svg",
      label: "Velocity vs. time",
      collapsed: true,
    },
    parts: [
      {
        question: "What is the final velocity?",
        value: 18.0,
        unit: "m/s",
        answer: "18 m/s",
        hints: ["Use v=v0+at."],
        solution: "v=6+(3)(4)=18 m/s.",
      },
      {
        question: "How far does the car travel?",
        value: 48.0,
        unit: "m",
        answer: "48 m",
        hints: ["Use Δx=v0t+(1/2)at²."],
        solution: "Δx=(6)(4)+(1/2)(3)(4²)=48 m.",
      },
    ],
  },
  {
    id: "p009",
    lecture: 2,
    prompt:
      "A cyclist is moving at 20 m/s and brakes with constant acceleration -4.0 m/s² until coming to rest. Find (1) stopping time and (2) stopping distance.",
    figure: {
      file: "p009.svg",
      label: "Velocity vs. time",
      collapsed: true,
    },
    parts: [
      {
        question: "How long to stop?",
        value: 5.0,
        unit: "s",
        answer: "5.0 s",
        hints: ["Set final velocity to zero."],
        solution: "0=20-4t, so t=5 s.",
      },
      {
        question: "How far while stopping?",
        value: 50.0,
        unit: "m",
        answer: "50 m",
        hints: [
          "Either displacement equation or average-velocity equation works.",
        ],
        solution: "Δx=(20)(5)+(1/2)(-4)(5²)=50 m.",
      },
    ],
  },
  {
    id: "p010",
    lecture: 2,
    prompt:
      "A car starts from rest and accelerates at 2.5 m/s² for 8.0 s. Then it travels at that final speed for another 6.0 s. Find the total distance traveled.",
    figure: {
      file: "p010.svg",
      label: "Velocity vs. time",
      collapsed: true,
    },
    parts: [
      {
        question: "What is total distance?",
        value: 200.0,
        unit: "m",
        answer: "200 m",
        hints: [
          "Break into Part 1 and Part 2.",
          "Find transition speed before stage 2.",
        ],
        solution:
          "Stage 1: Δx1=0.5(2.5)(8²)=80 m. Transition speed=2.5(8)=20 m/s. Stage 2: Δx2=20(6)=120 m. Total=200 m.",
      },
    ],
  },
  {
    id: "p011",
    lecture: 2,
    prompt:
      "A train starts from rest and accelerates at 3.0 m/s² for 4.0 s. It then continues at constant speed for 10 s. What is the total distance traveled?",
    figure: {
      file: "p011.svg",
      label: "Velocity vs. time",
      collapsed: true,
    },
    parts: [
      {
        question: "What is total distance?",
        value: 144.0,
        unit: "m",
        answer: "144 m",
        hints: ["Solve each phase separately."],
        solution:
          "Stage 1=24 m. Transition speed=12 m/s. Stage 2=120 m. Total=144 m.",
      },
    ],
  },
  {
    id: "p012",
    lecture: 2,
    prompt:
      "A motorcycle starts from rest and accelerates at 4.0 m/s² for 6.0 s. Then it brakes at -6.0 m/s² until stopping. Find total distance.",
    figure: {
      file: "p012.svg",
      label: "Velocity vs. time",
      collapsed: true,
    },
    parts: [
      {
        question: "What is total distance?",
        value: 120.0,
        unit: "m",
        answer: "120 m",
        hints: ["For stage 2, use v_f²=v_i²+2aΔx because time is unknown."],
        solution:
          "Stage 1 distance=72 m; transition speed=24 m/s. Braking: 0=24²+2(-6)Δx2 → Δx2=48 m. Total=120 m.",
      },
    ],
  },
  {
    id: "p013",
    lecture: 2,
    prompt:
      "A runner is 20 m ahead of a cyclist. The runner moves at constant 3.0 m/s. The cyclist starts from rest and accelerates at 2.0 m/s². How long until catch-up, and what is cyclist speed then?",
    figure: {
      file: "p013.svg",
      label: "Position vs. time",
      collapsed: true,
    },
    parts: [
      {
        question: "How long until catch-up?",
        value: 6.216990566,
        unit: "s",
        answer: "6.22 s",
        hints: ["Set positions equal."],
        solution:
          "x_c=t²; x_r=20+3t. t²-3t-20=0. Roots 6.21699 and -3.21699; use positive.",
      },
      {
        question: "Cyclist speed at catch?",
        value: 12.4339811321,
        unit: "m/s",
        answer: "12.43 m/s",
        hints: ["Use v=v0+at."],
        solution: "v=2(6.21699)=12.43398 m/s.",
      },
    ],
  },
  {
    id: "p014",
    lecture: 2,
    prompt:
      "A car starts from rest and accelerates at 3.5 m/s² for 6.0 s, then brakes at 4.0 m/s² until it stops. Find total distance.",
    figure: {
      file: "p014.svg",
      label: "Velocity vs. time",
      collapsed: true,
    },
    parts: [
      {
        question: "Total distance?",
        value: 118.125,
        unit: "m",
        answer: "118.125 m",
        hints: [],
        solution:
          "Stage 1: v=21, x1=63 m. Stage 2: x2=21²/(2×4)=55.125 m. Total=118.125 m.",
      },
    ],
  },
  {
    id: "p015",
    lecture: 2,
    prompt:
      "A jogger is 18 m ahead of a cyclist and moves at constant 2.0 m/s. The cyclist starts from rest and accelerates at 1.2 m/s². Find catch time and cyclist speed.",
    figure: {
      file: "p015.svg",
      label: "Position vs. time",
      collapsed: true,
    },
    parts: [
      {
        question: "Catch time?",
        value: 7.3918546791,
        unit: "s",
        answer: "7.39 s",
        hints: [],
        solution: "0.6t²=18+2t; positive root=7.39185 s.",
      },
      {
        question: "Cyclist speed?",
        value: 8.8702256149,
        unit: "m/s",
        answer: "8.87 m/s",
        hints: [],
        solution: "v=1.2(7.39185)=8.87023 m/s.",
      },
    ],
  },
  {
    id: "p016",
    lecture: 2,
    prompt:
      "A car is traveling at 12 m/s. It accelerates at 3.0 m/s² for 5.0 s, then brakes at 6.0 m/s² until it stops. Find total distance from the start of acceleration until stop.",
    figure: {
      file: "p016.svg",
      label: "Velocity vs. time",
      collapsed: true,
    },
    parts: [
      {
        question: "Total distance?",
        value: 158.25,
        unit: "m",
        answer: "158.25 m",
        hints: [],
        solution:
          "v1=12+3(5)=27 m/s. x1=12(5)+0.5(3)(25)=97.5 m. x2=27²/(2×6)=60.75 m. Total=158.25 m.",
      },
    ],
  },
  {
    id: "p017",
    lecture: 2,
    prompt:
      "A car traveling at 25 m/s sees an obstacle 100 m ahead. The driver’s reaction time is 0.80 seconds, during which the car maintains its original velocity. The driver then applies the brakes, producing a constant acceleration of −4.5 m/s².",
    figure: {
      file: "p017.svg",
      label: "Velocity vs. time",
      collapsed: true,
    },
    parts: [
      {
        question: "How far does the car travel during the reaction time?",
        value: 20,
        unit: "m",
        answer: "20 m",
        hints: ["Constant speed; use d=vt"],
        solution: "d=25(0.8)=20",
      },
      {
        question:
          "How long does it take the car to stop after the brakes are applied?",
        value: 5.55556,
        unit: "s",
        answer: "5.55556 s",
        hints: ["Set final velocity to zero"],
        solution: "0=25−4.5t t=25/4.5=5.56",
      },
      {
        question:
          "What is the total stopping distance, including reaction time?",
        value: 89.44444,
        unit: "m",
        answer: "89.44444 m",
        hints: ["Split the two intervals"],
        solution: "0=25²−9d_b d_b=625/9=69.4444 d_total=20+69.4444=89.4444",
      },
      {
        question:
          "Does the car hit the obstacle? If not, how much distance remains?",
        value: 10.55556,
        unit: "m",
        answer: "10.55556 m",
        hints: ["Compare total distance with 100 m"],
        solution: "100−89.4444=10.5556; no collision",
      },
    ],
  },
  {
    id: "p003",
    lecture: 3,
    prompt: "Walk 6 m east and 8 m north.",
    figure: {
      file: "p003.svg",
      label: "Vectors · setup",
      collapsed: false,
    },
    parts: [
      {
        question: "Find the magnitude of your displacement.",
        value: 10,
        unit: "m",
        answer: "10 m",
        hints: ["Draw a right triangle."],
        solution: "√(6² + 8²) = 10 m. The path length is 14 m.",
      },
    ],
  },
  {
    id: "p004",
    lecture: 3,
    prompt: "A force of 80 N points 60° above the positive horizontal.",
    figure: {
      file: "p004.svg",
      label: "Vectors · setup",
      collapsed: false,
    },
    parts: [
      {
        question: "Find the horizontal component.",
        value: 40,
        unit: "N",
        answer: "40 N",
        hints: ["Which component lies adjacent to the angle?"],
        solution: "Fₓ = 80 cos 60° = 40 N.",
      },
    ],
  },
  {
    id: "p018",
    lecture: 4,
    prompt:
      "A ball rolls horizontally off a 20 m cliff at 8.0 m/s. Set up x/y motion, find time to ground, and horizontal distance.",
    figure: {
      file: "p018.svg",
      label: "Flight path · no air resistance",
      collapsed: false,
    },
    parts: [
      {
        question: "Identify v0x, ax, v0y, ay.",
        value: null,
        unit: "",
        answer: "v0x=8.0 m/s, ax=0, v0y=0, ay=-9.8 m/s²",
        hints: ["Split axes."],
        solution: "Horizontal release gives v0y=0; ax=0; ay=-9.8.",
      },
      {
        question: "Time to ground?",
        value: 2.0203050891,
        unit: "s",
        answer: "2.02 s",
        hints: ["Use y first."],
        solution: "-20=-4.9t² → t²=4.08163 → t=2.0203 s.",
      },
      {
        question: "Horizontal distance?",
        value: 16.1624407128,
        unit: "m",
        answer: "16.16 m",
        hints: ["Use same time horizontally."],
        solution: "x=8(2.020305)=16.1624 m.",
      },
    ],
  },
  {
    id: "p019",
    lecture: 4,
    prompt:
      "A ball is kicked at 20 m/s at 35° above horizontal and lands at the same height. Find v0x, v0y, total flight time, and range.",
    figure: {
      file: "p019.svg",
      label: "Flight path · no air resistance",
      collapsed: false,
    },
    parts: [
      {
        question: "v0x?",
        value: 16.3830408858,
        unit: "m/s",
        answer: "16.38 m/s",
        hints: ["Use cosine for x."],
        solution: "20cos35°=16.3830.",
      },
      {
        question: "v0y?",
        value: 11.471528727,
        unit: "m/s",
        answer: "11.47 m/s",
        hints: ["Use sine for y."],
        solution: "20sin35°=11.4715.",
      },
      {
        question: "Total flight time?",
        value: 2.3411283116,
        unit: "s",
        answer: "2.34 s",
        hints: ["For same-height landing, Δy=0."],
        solution: "0=t(11.4715-4.9t); nonzero root=2.34113 s.",
      },
      {
        question: "Range?",
        value: 38.3548008484,
        unit: "m",
        answer: "38.35 m",
        hints: ["Use v0x, not full speed."],
        solution: "x=16.3830(2.34113)=38.3548 m.",
      },
    ],
  },
  {
    id: "p020",
    lecture: 4,
    prompt:
      "A package rolls horizontally off a 45 m high platform at 14 m/s. How far from the base does it land?",
    figure: {
      file: "p020.svg",
      label: "Flight path · no air resistance",
      collapsed: false,
    },
    parts: [
      {
        question: "How far from the base?",
        value: 42.4264068712,
        unit: "m",
        answer: "42.43 m",
        hints: [],
        solution: "t=sqrt(2×45/9.8)=3.03046 s. x=14(3.03046)=42.4264 m.",
      },
    ],
  },
  {
    id: "p021",
    lecture: 4,
    prompt:
      "A ball is kicked at 22 m/s at 40° above horizontal and lands at the same height. Find total time in air and horizontal distance.",
    figure: {
      file: "p021.svg",
      label: "Flight path · no air resistance",
      collapsed: false,
    },
    parts: [
      {
        question: "Total time?",
        value: 2.8859851863,
        unit: "s",
        answer: "2.89 s",
        hints: [],
        solution: "v0y=22sin40°=14.1413 m/s. t=2v0y/g=2.88599 s.",
      },
      {
        question: "Horizontal distance?",
        value: 48.6374441284,
        unit: "m",
        answer: "48.64 m",
        hints: [],
        solution: "v0x=22cos40°=16.8530 m/s. x=v0x t=48.6374 m.",
      },
    ],
  },
  {
    id: "p022",
    lecture: 4,
    prompt:
      "A ball is launched from the top of a 30 m building at 18 m/s and 35° above horizontal. Find (a) time to ground, (b) horizontal distance, (c) vertical velocity immediately before impact.",
    figure: {
      file: "p022.svg",
      label: "Flight path · no air resistance",
      collapsed: false,
    },
    parts: [
      {
        question: "Time to ground?",
        value: 3.7428064478,
        unit: "s",
        answer: "3.74 s",
        hints: ["Use Δy=-30 m; this is not a same-height problem."],
        solution:
          "v0y=18sin35°=10.3244 m/s. -30=10.3244t-4.9t². Positive root=3.74281 s.",
      },
      {
        question: "Horizontal distance?",
        value: 55.1866959552,
        unit: "m",
        answer: "55.19 m",
        hints: [],
        solution: "v0x=18cos35°=14.7447 m/s. x=14.7447(3.74281)=55.1867 m.",
      },
      {
        question: "Vertical velocity before impact?",
        value: -26.3551273338,
        unit: "m/s",
        answer: "-26.36 m/s",
        hints: [],
        solution: "v_y=10.3244-9.8(3.74281)=-26.3551 m/s.",
      },
    ],
  },
  {
    id: "p023",
    lecture: 4,
    prompt:
      "A rescue helicopter flies horizontally at 32 m/s at height 75 m. A package is released. A truck below travels in the same direction at constant 12 m/s and starts 40 m ahead of the point directly below the helicopter. Will the package land ahead of, behind, or directly on the truck? If it misses, by how much?",
    figure: {
      file: "p023.svg",
      label: "Flight path · no air resistance",
      collapsed: true,
    },
    parts: [
      {
        question: "Where relative to the truck does the package land?",
        value: null,
        unit: "",
        answer: "Ahead of the truck",
        hints: [],
        solution:
          "t=sqrt(150/9.8)=3.91230 s. Package x=125.194 m; truck x=86.948 m; package is ahead.",
      },
      {
        question: "By how much?",
        value: 38.2460796436,
        unit: "m",
        answer: "38.25 m ahead",
        hints: [],
        solution: "125.194-86.948=38.246 m.",
      },
    ],
  },
  {
    id: "p024",
    lecture: 4,
    prompt:
      "A ball is launched from ground at 28 m/s at 42° above horizontal. A wall is 55 m away and 12 m tall. Does the ball clear the wall? If so, by how much? If not, how far below the top does it hit?",
    figure: {
      file: "p024.svg",
      label: "Flight path · no air resistance",
      collapsed: true,
    },
    parts: [
      {
        question: "Does the ball clear the wall, and by how much vertically?",
        value: 3.2881567174,
        unit: "m",
        answer: "Yes; 3.29 m",
        hints: [
          "Start with x because wall location is known.",
          "x=55 m is a checkpoint, not end of flight.",
        ],
        solution:
          "v0x=28cos42°=20.8081; v0y=28sin42°=18.7357. Find checkpoint time from x: t=55/20.8081=2.64321 s. y=18.7357(2.64321)-4.9(2.64321²)=15.2882 m. Clearance=15.2882-12=3.2882 m.",
      },
    ],
  },
  {
    id: "p025",
    lecture: 4,
    prompt:
      "A ball is launched from the top of a 20 m building at 24 m/s, 30° above horizontal. Find (a) time to ground, (b) horizontal distance, (c) magnitude of velocity immediately before impact.",
    figure: {
      file: "p025.svg",
      label: "Flight path · no air resistance",
      collapsed: false,
    },
    parts: [
      {
        question: "Time to ground?",
        value: 3.5869054904,
        unit: "s",
        answer: "3.59 s",
        hints: [],
        solution: "v0y=12 m/s. Solve -20=12t-4.9t²; positive root=3.58691 s.",
      },
      {
        question: "Horizontal distance?",
        value: 74.5524306151,
        unit: "m",
        answer: "74.55 m",
        hints: [],
        solution: "v0x=24cos30°=20.7846 m/s. x=20.7846(3.58691)=74.5524 m.",
      },
      {
        question: "Impact speed magnitude?",
        value: 31.1126983722,
        unit: "m/s",
        answer: "31.11 m/s",
        hints: ["Use both velocity components."],
        solution:
          "v_y=12-9.8(3.58691)=-23.1517 m/s. Speed=sqrt(20.7846²+23.1517²)=31.1127 m/s.",
      },
    ],
  },
  {
    id: "p026",
    lecture: 4,
    prompt:
      "A ball is launched from ground at 26 m/s at 38° above horizontal. Find (a) total time, (b) range, (c) maximum height.",
    figure: {
      file: "p026.svg",
      label: "Flight path · no air resistance",
      collapsed: false,
    },
    parts: [
      {
        question: "Total time?",
        value: 3.2667751752,
        unit: "s",
        answer: "3.27 s",
        hints: [],
        solution: "v0y=26sin38°=16.0072. t=2v0y/g=3.26678 s.",
      },
      {
        question: "Range?",
        value: 66.9306031594,
        unit: "m",
        answer: "66.93 m",
        hints: [],
        solution: "v0x=20.4883 m/s. Range=20.4883(3.26678)=66.9306 m.",
      },
      {
        question: "Maximum height?",
        value: 13.0729795555,
        unit: "m",
        answer: "13.07 m",
        hints: ["Use v_y=0 at the top."],
        solution:
          "At top v_y=0. t_top=16.0072/9.8=1.63339 s. y_max=13.0730 m. Alternate valid method: differentiate y(t), set dy/dt=0.",
      },
    ],
  },
  {
    id: "p027",
    lecture: 4,
    prompt:
      "A ball is launched from the top of a 10.0 m platform at 25.0 m/s and 40° above horizontal. A 12.0 m tall wall is 35.0 m horizontally from the launch point. Find (a) whether it clears the wall and by how much, (b) time to ground, (c) horizontal landing distance, (d) impact speed magnitude.",
    figure: {
      file: "p027.svg",
      label: "Flight path · no air resistance",
      collapsed: true,
    },
    parts: [
      {
        question: "Clear wall and by how much?",
        value: 11.0024241044,
        unit: "m",
        answer: "Yes; 11.00 m",
        hints: ["Distinguish Δy from absolute height."],
        solution:
          "v0x=19.1511; v0y=16.0697. t_wall=35/19.1511=1.82757 s. Δy=13.0024 m, so absolute height=10+13.0024=23.0024 m. Clearance=11.0024 m.",
      },
      {
        question: "Time to ground?",
        value: 3.8145386252,
        unit: "s",
        answer: "3.81 s",
        hints: ["Include y0=10 m."],
        solution: "Solve 0=10+16.0697t-4.9t²; positive root=3.81454 s.",
      },
      {
        question: "Horizontal landing distance?",
        value: 73.0526529227,
        unit: "m",
        answer: "73.05 m",
        hints: [],
        solution: "x=19.1511(3.81454)=73.0527 m.",
      },
      {
        question: "Impact speed magnitude?",
        value: 28.6530975638,
        unit: "m/s",
        answer: "28.65 m/s",
        hints: ["Use both components."],
        solution:
          "v_x=19.1511 m/s. v_y=16.0697-9.8(3.81454)=-21.3128 m/s. speed=sqrt(19.1511²+21.3128²)=28.6531 m/s.",
      },
    ],
  },
  {
    id: "p028",
    lecture: 4,
    prompt:
      "A ball is launched from the top of a 30 m tall building at a speed of 25 m/s, at an angle of 35° above the horizontal. Ignore air resistance.",
    figure: {
      file: "p028.svg",
      label: "Flight path · no air resistance",
      collapsed: false,
    },
    parts: [
      {
        question:
          "Find the initial horizontal and vertical velocity components.",
        value: null,
        unit: "m/s",
        answer: "[20.4788, 14.3394] m/s",
        hints: ["Resolve into horizontal and vertical"],
        solution: "v_x=25 cos35°=20.48 v_y=25 sin35°=14.34",
      },
      {
        question: "Find the maximum height above the ground.",
        value: 40.480056330822045,
        unit: "m",
        answer: "40.4801 m",
        hints: ["Include building height"],
        solution: "At apex v_y=0 h=30+v_0y²/(2g)=40.48",
      },
      {
        question: "How long does it take to hit the ground?",
        value: 4.334484916160616,
        unit: "s",
        answer: "4.33448 s",
        hints: ["Solve vertical quadratic"],
        solution:
          "0=30+14.3394t−4.905t² t=(14.3394+√(14.3394²+4(4.905)(30)))/9.81≈4.335",
      },
      {
        question: "How far horizontally from the building does it land?",
        value: 88.76505450031917,
        unit: "m",
        answer: "88.7651 m",
        hints: ["Use shared time"],
        solution: "x=v_xt≈20.4788(4.335)≈88.77",
      },
      {
        question:
          "What is magnitude and direction of velocity immediately before impact?",
        value: 34.836762191684805,
        unit: "m/s",
        answer: "34.8368 m/s approximately 54° below horizontal",
        hints: ["Combine components; identify quadrant"],
        solution:
          "v_y=14.3394−9.81t≈−28.18 v=√(v_x²+v_y²)≈34.84 atan2(v_y,v_x)≈−54° or 306°",
      },
    ],
  },
  {
    id: "p029",
    lecture: 4,
    prompt:
      "A river is 120 m wide and flows east at 3 m/s. A boat can travel at 5 m/s relative to the water. The boat initially points directly north.",
    figure: {
      file: "p029.svg",
      label: "Motion in 2 Dimensions · setup",
      collapsed: false,
    },
    parts: [
      {
        question:
          "What is the boat’s speed and direction relative to the ground?",
        value: 5.830951894845301,
        unit: "m/s",
        answer: "5.83095 m/s 30.96° east of north",
        hints: ["Draw perpendicular velocity vectors"],
        solution:
          "v_x=3; v_y=5 v=√34=5.831 angle east of north=atan(3/5)=30.96°",
      },
      {
        question: "How long does it take to cross the river?",
        value: 24,
        unit: "s",
        answer: "24 s",
        hints: ["Use northward velocity"],
        solution: "t=120/5=24",
      },
      {
        question: "How far downstream does it land?",
        value: 72,
        unit: "m",
        answer: "72 m east",
        hints: ["Use eastward component"],
        solution: "x=3(24)=72",
      },
      {
        question:
          "At what angle west of north should the boat point to land directly across?",
        value: 36.86989764584402,
        unit: "deg",
        answer: "36.8699 deg west of north",
        hints: ["Cancel the current", "Measure from north not west"],
        solution: "v_x,boat=−3 v_y=√(25−9)=4 θ=atan(3/4)=36.87°",
      },
      {
        question: "How long would crossing take in that scenario?",
        value: 30,
        unit: "s",
        answer: "30 s",
        hints: ["Use remaining northward component"],
        solution: "t=120/4=30",
      },
    ],
  },
];
