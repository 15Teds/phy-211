const exam2 = [
  {
    id: "p030",
    lecture: 6,
    prompt:
      "A 12 kg box is being pulled horizontally across a floor by a 50 N force. Friction pushes back with 14 N. Draw/identify all the forces acting on the box, find the net horizontal force, and find the acceleration of the box.",
    figure: {
      file: "p030.svg",
      label: "Forces and Motion · setup",
      collapsed: false,
    },
    parts: [
      {
        question: "Draw/identify all forces acting on the box.",
        value: null,
        unit: "",
        answer: "50 N applied right; 14 N friction left; N up; mg down.",
        hints: [],
        solution: "There is no vertical acceleration, so N=mg.",
      },
      {
        question: "Find the net horizontal force.",
        value: 36,
        unit: "N",
        answer: "36 N right",
        hints: [],
        solution: "F_net,x=50-14=36 N.",
      },
      {
        question: "Find the acceleration.",
        value: 3.0,
        unit: "m/s²",
        answer: "3.0 m/s² right",
        hints: [],
        solution: "a=F_net/m=36/12=3.0 m/s².",
      },
    ],
  },
  {
    id: "p031",
    lecture: 6,
    prompt:
      "A 20 kg crate is sitting on a horizontal floor. A person pulls upward and to the right on it with a 100 N force at 30° above horizontal. Ignore friction. Find the horizontal and vertical components of the 100 N force, the normal force from the floor, and the crate's horizontal acceleration. Draw the FBD first.",
    figure: {
      file: "p031.svg",
      label: "Forces and Motion · setup",
      collapsed: false,
    },
    parts: [
      {
        question:
          "Find the horizontal and vertical components of the 100 N force.",
        value: null,
        unit: "N",
        answer: "F_x=86.6 N right; F_y=50.0 N up",
        hints: [],
        solution: "F_x=100cos30°≈86.60 N. F_y=100sin30°=50.0 N.",
      },
      {
        question: "Find the normal force.",
        value: 146.0,
        unit: "N",
        answer: "146 N",
        hints: [],
        solution: "No vertical acceleration: N+50-196=0. N=146 N.",
      },
      {
        question: "Find the horizontal acceleration.",
        value: 4.33013,
        unit: "m/s²",
        answer: "4.33 m/s² right",
        hints: [],
        solution: "F_net,x=86.60 N. a_x=86.60/20≈4.33 m/s².",
      },
    ],
  },
  {
    id: "p032",
    lecture: 6,
    prompt:
      "A 75 kg person stands on a scale in an elevator. The elevator is moving upward, but it is slowing down at 2.0 m/s². What direction is the person's acceleration? Draw/identify the forces on them. What does the scale read?",
    figure: {
      file: "p032.svg",
      label: "Forces and Motion · setup",
      collapsed: false,
    },
    parts: [
      {
        question: "What direction is the acceleration?",
        value: null,
        unit: "",
        answer: "Downward; the upward-moving elevator is slowing down.",
        hints: [],
        solution:
          "When velocity is upward and speed decreases, acceleration points downward.",
      },
      {
        question: "Identify the forces.",
        value: null,
        unit: "",
        answer: "Only N upward and mg downward.",
        hints: [],
        solution:
          "Do not add a separate applied force; the scale's contact force is the normal force.",
      },
      {
        question: "What does the scale read?",
        value: 585.0,
        unit: "N",
        answer:
          "585 N (equivalent to about 59.7 kg on a scale calibrated in kg)",
        hints: [],
        solution:
          "Choose down as positive: mg-N=ma. mg=75(9.8)=735 N; ma=75(2)=150 N. N=735-150=585 N. If a consumer scale displays kg-equivalent, 585/9.8≈59.7 kg.",
      },
    ],
  },
  {
    id: "p033",
    lecture: 6,
    prompt:
      "A 50 kg object is pulled by two forces: F1=60 N at 30° above the +x-axis and F2=40 N at 45° below the +x-axis. Find total F_x, total F_y, magnitude of the net force, direction of the net force, and magnitude of the acceleration.",
    figure: {
      file: "p033.svg",
      label: "Forces and Motion · setup",
      collapsed: false,
    },
    parts: [
      {
        question: "Total F_x?",
        value: 80.2458,
        unit: "N",
        answer: "≈80.25 N",
        hints: [],
        solution: "F_x=60cos30°+40cos45°≈51.9615+28.2843=80.2458 N.",
      },
      {
        question: "Total F_y?",
        value: 1.71573,
        unit: "N",
        answer: "≈1.72 N",
        hints: [],
        solution: "F_y=60sin30°-40sin45°=30.0000-28.2843=1.7157 N.",
      },
      {
        question: "Net force magnitude?",
        value: 80.2641,
        unit: "N",
        answer: "≈80.27 N",
        hints: [],
        solution: "F_net=sqrt((80.2458)²+(1.7157)²)≈80.2641 N.",
      },
      {
        question: "Net force direction?",
        value: 1.22485,
        unit: "degrees",
        answer: "≈1.23° above +x",
        hints: [],
        solution: "θ=atan2(1.7157,80.2458)≈1.22485° above +x.",
      },
      {
        question: "Acceleration magnitude?",
        value: 1.60528,
        unit: "m/s²",
        answer: "≈1.61 m/s²",
        hints: [],
        solution:
          "F1x=60cos30°; F1y=60sin30°. F2x=40cos45°; F2y=-40sin45°. Sum to F_x≈80.2458 N and F_y≈1.7157 N. F=sqrt(F_x²+F_y²)≈80.264 N; θ=atan2(F_y,F_x)≈1.225°. a=F/m≈1.605 m/s².",
      },
    ],
  },
  {
    id: "p034",
    lecture: 6,
    prompt:
      "A 10 kg block rests on a horizontal table with coefficient of kinetic friction 0.2. It is connected by a massless rope over a frictionless pulley to a hanging 6 kg block. The system is released from rest and begins moving.",
    figure: {
      file: "p034.svg",
      label: "Forces and Motion · setup",
      collapsed: false,
    },
    parts: [
      {
        question: "Calculate kinetic friction acting on the table block.",
        value: 19.62,
        unit: "N",
        answer: "19.62 N",
        hints: ["Use mass touching table"],
        solution: "f_k=0.2(10)(9.81)=19.6200",
      },
      {
        question: "Write Newton’s second law for each block.",
        value: null,
        unit: "",
        answer: "T−f_k=m_1a; m_2g−T=m_2a",
        hints: ["Draw separate free-body diagrams"],
        solution:
          "Table: positive toward pulley, T−f_k=m_1a Hanging: down positive, m_2g−T=m_2a",
      },
      {
        question: "Calculate acceleration of system.",
        value: 2.4524999999999997,
        unit: "m/s²",
        answer: "2.4525 m/s²",
        hints: ["Tension cancels internally", "Divide by total mass"],
        solution:
          "Add equations: m_2g−f_k=(m_1+m_2)a a=(58.8600−19.6200)/16=2.4525",
      },
      {
        question: "Calculate tension in rope.",
        value: 44.145,
        unit: "N",
        answer: "44.145 N",
        hints: ["Isolate one block"],
        solution: "m_2g−T=m_2a T=6(9.81−2.4525)=44.1450",
      },
      {
        question: "Starting from rest, how fast after 2 seconds?",
        value: 4.904999999999999,
        unit: "m/s",
        answer: "4.905 m/s",
        hints: ["Use v=v_i+at"],
        solution: "v=0+(2.4525)(2)=4.9050",
      },
    ],
  },
  {
    id: "p035",
    lecture: 6,
    prompt:
      "A 12 kg block rests on a horizontal table with coefficient of kinetic friction 0.25. It is connected by a massless rope over a frictionless pulley to a hanging 8 kg block. The system is released from rest and begins moving.",
    figure: {
      file: "p035.svg",
      label: "Forces and Motion · setup",
      collapsed: false,
    },
    parts: [
      {
        question: "Calculate kinetic friction acting on the table block.",
        value: 29.400000000000002,
        unit: "N",
        answer: "29.4 N",
        hints: ["Use mass touching table"],
        solution: "f_k=0.25(12)(9.8)=29.4000",
      },
      {
        question: "Calculate acceleration of system.",
        value: 2.45,
        unit: "m/s²",
        answer: "2.45 m/s²",
        hints: ["Tension cancels internally", "Divide by total mass"],
        solution:
          "Add equations: m_2g−f_k=(m_1+m_2)a a=(78.4000−29.4000)/20=2.4500",
      },
      {
        question: "Calculate tension in rope.",
        value: 58.800000000000004,
        unit: "N",
        answer: "58.8 N",
        hints: ["Isolate one block"],
        solution: "m_2g−T=m_2a T=8(9.8−2.4500)=58.8000",
      },
    ],
  },
  {
    id: "p036",
    lecture: 7,
    prompt:
      "A 25 kg box is sliding down a 35° incline. The coefficient of kinetic friction between the box and ramp is mu_k=0.20. Find the normal force, kinetic friction force, net force along the incline, and acceleration. Also give the direction of each force in the FBD.",
    figure: {
      file: "p036.svg",
      label: "Inclined plane",
      collapsed: false,
    },
    parts: [
      {
        question: "Find the normal force.",
        value: 200.692,
        unit: "N",
        answer: "≈200.7 N",
        hints: [],
        solution: "N=mg cos35°=25(9.8)cos35°≈200.69 N.",
      },
      {
        question: "Find kinetic friction.",
        value: 40.1385,
        unit: "N",
        answer: "≈40.1 N",
        hints: [],
        solution: "F_k=0.20(200.692)≈40.14 N.",
      },
      {
        question: "Find net force along incline.",
        value: 100.388,
        unit: "N",
        answer: "≈100.4 N down slope",
        hints: [],
        solution:
          "Gravity parallel=mg sin35°≈140.526 N down slope. F_net=140.526-40.138≈100.388 N down slope.",
      },
      {
        question: "Find acceleration.",
        value: 4.01551,
        unit: "m/s²",
        answer: "≈4.02 m/s² down slope",
        hints: [],
        solution: "a=F_net/m=100.388/25≈4.016 m/s².",
      },
    ],
  },
  {
    id: "p037",
    lecture: 7,
    prompt:
      "A box slides down an incline with coefficient of kinetic friction mu_k=0.40. At some particular incline angle, the box slides at constant speed. Find the angle of the incline.",
    figure: {
      file: "p037.svg",
      label: "Inclined plane",
      collapsed: false,
    },
    parts: [
      {
        question: "Find the incline angle.",
        value: 21.8014,
        unit: "degrees",
        answer: "≈21.8°",
        hints: [
          "Start from what constant speed says about acceleration and net force.",
        ],
        solution:
          "Constant speed => a=0 => net force along slope is zero. mg sinθ=mu_k mg cosθ. tanθ=mu_k=0.40. θ=arctan(0.40)≈21.8°.",
      },
    ],
  },
  {
    id: "p038",
    lecture: 7,
    prompt:
      "A 30 kg box is pushed up a 25° incline with a force of 180 N parallel to the incline. The coefficient of kinetic friction is mu_k=0.15. The box is moving up the incline. Find the normal force, friction force, net force along the incline, and acceleration. Be careful with friction direction.",
    figure: {
      file: "p038.svg",
      label: "Inclined plane",
      collapsed: false,
    },
    parts: [
      {
        question: "Normal force?",
        value: 266.454,
        unit: "N",
        answer: "≈266.5 N",
        hints: [],
        solution: "N=mg cos25°≈266.45 N.",
      },
      {
        question: "Friction force?",
        value: 39.9682,
        unit: "N",
        answer: "≈40.0 N down slope",
        hints: [],
        solution:
          "F_k=mu_kN=0.15(266.454)≈39.97 N. Friction is down slope because the box slides up.",
      },
      {
        question: "Net force along incline?",
        value: 15.7821,
        unit: "N",
        answer: "≈15.8 N up slope",
        hints: [],
        solution:
          "mg sin25°≈124.25 N down slope. F_net=180-124.25-39.97≈15.78 N up slope.",
      },
      {
        question: "Acceleration?",
        value: 0.526069,
        unit: "m/s²",
        answer: "≈0.53 m/s² up slope",
        hints: [],
        solution: "a=15.782/30≈0.526 m/s².",
      },
    ],
  },
  {
    id: "p039",
    lecture: 7,
    prompt:
      "A 12 kg block rests on a frictionless 30° incline. It is connected by a massless rope over a frictionless pulley to a hanging block of unknown mass m_B. The entire system is at rest. Find the tension in the rope and the mass m_B of the hanging block. Draw a separate FBD for each block.",
    figure: {
      file: "p039.svg",
      label: "Inclined plane",
      collapsed: false,
    },
    parts: [
      {
        question: "Find tension.",
        value: 58.8,
        unit: "N",
        answer: "58.8 N",
        hints: [],
        solution: "For A at rest: T=m_Ag sin30°=12(9.8)(0.5)=58.8 N.",
      },
      {
        question: "Find m_B.",
        value: 6.0,
        unit: "kg",
        answer: "6.0 kg",
        hints: [],
        solution: "For B at rest: T=m_Bg. m_B=58.8/9.8=6.0 kg.",
      },
    ],
  },
  {
    id: "p040",
    lecture: 7,
    prompt:
      "A skydiver has mass m=80 kg, parachute area A=30 m², drag coefficient C=1.4, and air density rho=1.2 kg/m³. Find the terminal velocity using mg=(1/2)C rho A v².",
    figure: {
      file: "p040.svg",
      label: "Friction and Other Forces · setup",
      collapsed: false,
    },
    parts: [
      {
        question: "Find terminal velocity.",
        value: 5.57773,
        unit: "m/s",
        answer: "≈5.58 m/s",
        hints: [],
        solution:
          "At terminal velocity: 80(9.8)=0.5(1.4)(1.2)(30)v². 784=25.2v². v²=784/25.2≈31.111. v≈5.58 m/s.",
      },
    ],
  },
  {
    id: "p041",
    lecture: 7,
    prompt:
      "A 1200 kg car locks its wheels and skids 75 m on a level road before coming to rest. The coefficient of kinetic friction between the tires and road is mu_k=0.65. Find the car's speed immediately before the wheels locked. Connect forces to acceleration to kinematics.",
    figure: {
      file: "p041.svg",
      label: "Velocity vs. time",
      collapsed: true,
    },
    parts: [
      {
        question: "Find initial speed before skid.",
        value: 30.9112,
        unit: "m/s",
        answer: "≈30.9 m/s",
        hints: [],
        solution:
          "On level road N=mg, so F_k=mu_kmg. a=-F_k/m=-mu_kg=-0.65(9.8)=-6.37 m/s². Using no-time equation: 0=v_i²+2(-6.37)(75), so v_i≈30.91 m/s. Alternate valid route: combine 0=v_i-6.37t with 75=v_it-0.5(6.37)t²; solving gives t≈4.853 s and v_i≈30.91 m/s.",
      },
    ],
  },
  {
    id: "p042",
    lecture: 7,
    prompt:
      "A 15 kg block is initially at rest on a 30° inclined plane. The coefficient of static friction is 0.40, and the coefficient of kinetic friction is 0.25.",
    figure: {
      file: "p042.svg",
      label: "Inclined plane",
      collapsed: false,
    },
    parts: [
      {
        question: "Calculate the normal force.",
        value: 127.43563816688017,
        unit: "N",
        answer: "127.436 N",
        hints: ["Perpendicular gravity component"],
        solution: "N=15(9.81)cos30°=127.44",
      },
      {
        question: "Calculate maximum static friction.",
        value: 50.97425526675206,
        unit: "N",
        answer: "50.9743 N",
        hints: ["Multiply normal force by static coefficient"],
        solution: "f_s,max=.4(127.44)=50.97",
      },
      {
        question: "Determine whether the block begins sliding.",
        value: null,
        unit: "",
        answer: "Yes, downhill",
        hints: ["Compare driving force to static limit"],
        solution: "F_down=15(9.81)sin30°=73.575>50.97 It slides downhill",
      },
      {
        question: "Calculate its acceleration if it slides.",
        value: 2.781072697218664,
        unit: "m/s²",
        answer: "2.78107 m/s²",
        hints: ["Switch to kinetic friction"],
        solution: "f_k=.25(127.44)=31.86 a=(73.575−31.86)/15=2.781",
      },
      {
        question: "How fast is it moving after traveling 8 m down incline?",
        value: 6.670619398189244,
        unit: "m/s",
        answer: "6.67062 m/s",
        hints: ["Use kinematics with correct acceleration"],
        solution: "v²=0+2a(8) v=6.67",
      },
    ],
  },
  {
    id: "p043",
    lecture: 7,
    prompt:
      "A 20 kg block rests on a 40° incline. Static coefficient 0.60; kinetic coefficient 0.35.",
    figure: {
      file: "p043.svg",
      label: "Inclined plane",
      collapsed: false,
    },
    parts: [
      {
        question: "Will the block begin sliding?",
        value: null,
        unit: "",
        answer: "Yes, downhill",
        hints: ["Compare forces"],
        solution: "N=20(9.8)cos40°≈150.14 f_s,max≈90.09 mg sin40°≈125.99>90.09",
      },
      {
        question: "What is its acceleration?",
        value: 3.6717861350299903,
        unit: "m/s²",
        answer: "3.67179 m/s²",
        hints: ["Use kinetic friction"],
        solution: "a=g(sin40°−.35cos40°)≈3.67",
      },
      {
        question: "How far will it travel after 3 seconds?",
        value: 16.523037607634954,
        unit: "m",
        answer: "16.523 m",
        hints: ["Starts from rest"],
        solution: "d=½a(3²)≈16.53",
      },
    ],
  },
  {
    id: "p044",
    lecture: 7,
    prompt:
      "A 10 kg block rests on a 30° incline and is connected by a massless rope over a frictionless pulley to a hanging 8 kg block. Coefficients of friction are μ_s=0.2, μ_k=0.15.",
    figure: {
      file: "p044.svg",
      label: "Inclined plane",
      collapsed: false,
    },
    parts: [
      {
        question: "Calculate normal force on incline block.",
        value: 84.870489570875,
        unit: "N",
        answer: "84.8705 N",
        hints: ["Perpendicular component"],
        solution: "N=10(9.8)cos30°=84.870490",
      },
      {
        question: "Determine whether system moves and in which direction.",
        value: null,
        unit: "",
        answer: "Yes, inclined block up the incline",
        hints: ["Compare absolute driving force with static limit"],
        solution:
          "Gravity difference (up incline positive)=8(9.8)−10(9.8)sin30°=29.400000 f_s,max=0.2(84.870490)=16.974098 abs(drive)>f_s,max, so motion begins",
      },
      {
        question: "Calculate acceleration of system if it moves.",
        value: 0.9260792535760424,
        unit: "m/s²",
        answer: "0.926079 m/s² positive is up incline / hanging downward",
        hints: ["Use kinetic friction opposing actual motion"],
        solution:
          "f_k=0.15(84.870490)=12.730573 a=(drive−sign(drive)f_k)/(10+8)=(29.400000−(1)(12.730573))/18=0.926079",
      },
      {
        question: "Calculate tension in rope.",
        value: 70.99136597139167,
        unit: "N",
        answer: "70.9914 N",
        hints: ["Use signed acceleration"],
        solution:
          "Hanging downward positive: m_2g−T=m_2a T=8(9.8−(0.926079))=70.991366",
      },
      {
        question: "Starting from rest, calculate speed after 3 seconds.",
        value: 2.778237760728127,
        unit: "m/s",
        answer: "2.77824 m/s",
        hints: ["Use acceleration magnitude for speed"],
        solution: "v= a t=0.926079(3)=2.778238",
      },
    ],
  },
  {
    id: "p045",
    lecture: 7,
    prompt:
      "A 12 kg block rests on a 35° incline and is connected by a massless rope over a frictionless pulley to a hanging 5 kg block. Coefficients of friction are μ_s=0.15, μ_k=0.1. Use positive up the incline.",
    figure: {
      file: "p045.svg",
      label: "Inclined plane",
      collapsed: false,
    },
    parts: [
      {
        question: "Calculate normal force on incline block.",
        value: 96.33228040838544,
        unit: "N",
        answer: "96.3323 N",
        hints: ["Perpendicular component"],
        solution: "N=12(9.8)cos35°=96.332280",
      },
      {
        question: "Determine whether system moves and in which direction.",
        value: null,
        unit: "",
        answer: "Yes, inclined block down the incline",
        hints: ["Compare absolute driving force with static limit"],
        solution:
          "Gravity difference (up incline positive)=5(9.8)−12(9.8)sin35°=-18.452589 f_s,max=0.15(96.332280)=14.449842 abs(drive)>f_s,max, so motion begins",
      },
      {
        question: "Calculate acceleration of system if it moves.",
        value: -0.5187859337673222,
        unit: "m/s²",
        answer: "-0.518786 m/s² positive is up incline / hanging downward",
        hints: ["Use kinetic friction opposing actual motion"],
        solution:
          "f_k=0.1(96.332280)=9.633228 a=(drive−sign(drive)f_k)/(12+5)=(-18.452589−(-1)(9.633228))/17=-0.518786",
      },
      {
        question: "Calculate tension in rope.",
        value: 51.593929668836616,
        unit: "N",
        answer: "51.5939 N",
        hints: ["Use signed acceleration"],
        solution:
          "Hanging downward positive: m_2g−T=m_2a T=5(9.8−(-0.518786))=51.593930",
      },
    ],
  },
  {
    id: "p046",
    lecture: 8,
    prompt:
      "A frictionless track has radius 200 m and is banked at 20°. Find the speed the track is designed for.",
    figure: {
      file: "p046.svg",
      label: "Banked turn · cross section",
      collapsed: false,
    },
    parts: [
      {
        question: "Find design speed.",
        value: 26.7092,
        unit: "m/s",
        answer: "≈26.7 m/s",
        hints: [
          "The normal force is tilted; its horizontal component is inward.",
        ],
        solution:
          "Vertical: N cosθ=mg. Inward: N sinθ=mv²/r. Divide: tanθ=v²/(rg). v=sqrt(rg tanθ)=sqrt(200·9.8·tan20°)≈26.7 m/s.",
      },
    ],
  },
  {
    id: "p047",
    lecture: 8,
    prompt:
      "A car drives around a frictionless banked curve of radius 150 m. The road is banked at 25°. Find the speed the curve is designed for. Then, for that same banked curve, if the car goes faster than the designed speed, state whether friction points up or down the bank and explain why.",
    figure: {
      file: "p047.svg",
      label: "Banked turn · cross section",
      collapsed: false,
    },
    parts: [
      {
        question: "Find design speed.",
        value: 26.1815,
        unit: "m/s",
        answer: "≈26.18 m/s",
        hints: [],
        solution: "v=sqrt(rg tanθ)=sqrt(150·9.8·tan25°)≈26.18 m/s.",
      },
      {
        question:
          "If the car goes faster than design speed, which way does friction point and why?",
        value: null,
        unit: "",
        answer:
          "Down the bank; higher speed requires more inward force, and down-bank friction contributes an inward component.",
        hints: [],
        solution:
          "Required inward force mv²/r increases with v². The car tends to slide up the bank when too fast. Friction opposes that tendency, so it points down the bank.",
      },
    ],
  },
  {
    id: "p048",
    lecture: 8,
    prompt:
      "A person stands inside a rotating space station with radius r=400 m. The station is designed so the person feels an apparent weight equal to half their Earth weight. Find the required speed of the floor.",
    figure: {
      file: "p048.svg",
      label: "Circular motion · schematic",
      collapsed: false,
    },
    parts: [
      {
        question: "Find required speed.",
        value: 44.2719,
        unit: "m/s",
        answer: "≈44.27 m/s",
        hints: [],
        solution:
          "Set N=0.5mg and N=mv²/r. 0.5mg=mv²/r; cancel m. v=sqrt(0.5gr)=sqrt(0.5·9.8·400)≈44.27 m/s.",
      },
    ],
  },
  {
    id: "p049",
    lecture: 8,
    prompt:
      "A 25 kg child sits 2.0 m from the center of a merry-go-round. The coefficient of static friction is mu_s=0.35. Find the maximum speed the child can have without sliding. At maximum speed, static friction is at its maximum value.",
    figure: {
      file: "p049.svg",
      label: "Circular motion · schematic",
      collapsed: false,
    },
    parts: [
      {
        question: "Find maximum speed.",
        value: 2.61916,
        unit: "m/s",
        answer: "≈2.62 m/s",
        hints: [],
        solution:
          "At threshold, mu_smg=mv²/r. Cancel m: v=sqrt(mu_sgr)=sqrt(0.35·9.8·2.0)≈2.62 m/s.",
      },
    ],
  },
  {
    id: "p050",
    lecture: 8,
    prompt:
      "A 40 kg child sits 1.8 m from the center of a merry-go-round. The coefficient of static friction is mu_s=0.30. Find the maximum speed before the child starts to slide and the minimum rotation period at that speed.",
    figure: {
      file: "p050.svg",
      label: "Circular motion · schematic",
      collapsed: false,
    },
    parts: [
      {
        question: "Maximum speed?",
        value: 2.30043,
        unit: "m/s",
        answer: "≈2.30 m/s",
        hints: [],
        solution: "mu_smg=mv²/r => v=sqrt(mu_sgr)=sqrt(0.30·9.8·1.8)≈2.30 m/s.",
      },
      {
        question: "Minimum period?",
        value: 4.91635,
        unit: "s",
        answer: "≈4.92 s",
        hints: [],
        solution: "T=2πr/v=2π(1.8)/2.30043≈4.92 s.",
      },
    ],
  },
  {
    id: "p051",
    lecture: 8,
    prompt:
      "A car travels around a frictionless banked curve with radius r=250 m and bank angle theta=18°. Find the design speed of the curve.",
    figure: {
      file: "p051.svg",
      label: "Banked turn · cross section",
      collapsed: false,
    },
    parts: [
      {
        question: "Find design speed.",
        value: 28.2144,
        unit: "m/s",
        answer: "≈28.21 m/s",
        hints: [],
        solution: "v=sqrt(rg tanθ)=sqrt(250·9.8·tan18°)≈28.21 m/s.",
      },
    ],
  },
  {
    id: "p052",
    lecture: 8,
    prompt:
      "A 60 kg rider is inside a rotating circular ride of radius 4.0 m. At the bottom of the circle, the rider is moving at 8.0 m/s. Find the normal force from the seat on the rider at the bottom. At the bottom, the center of the circle is upward; forces are N upward and mg downward.",
    figure: {
      file: "p052.svg",
      label: "Vertical circle · side view",
      collapsed: false,
    },
    parts: [
      {
        question: "Find the normal force.",
        value: 1548.0,
        unit: "N",
        answer: "1548 N upward",
        hints: [
          "960 N is the net inward requirement, not automatically the normal force.",
        ],
        solution:
          "Required net inward force: mv²/r=60(8²)/4=960 N upward. At bottom, N-mg=mv²/r. mg=60(9.8)=588 N. N-588=960, so N=1548 N.",
      },
    ],
  },
  {
    id: "p053",
    lecture: 8,
    prompt:
      "A 2 kg ball attached to a 1.5 m rope travels in a vertical circle. Its instantaneous speed is 6 m/s at both the top and bottom.",
    figure: {
      file: "p053.svg",
      label: "Vertical circle · side view",
      collapsed: false,
    },
    parts: [
      {
        question: "Calculate centripetal acceleration.",
        value: 24,
        unit: "m/s²",
        answer: "24 m/s²",
        hints: ["Use v²/r"],
        solution: "a_c=36/1.5=24",
      },
      {
        question: "Calculate tension at bottom.",
        value: 67.6,
        unit: "N",
        answer: "67.6 N",
        hints: ["Inward is up"],
        solution: "T−mg=48 T=48+19.6=67.6",
      },
      {
        question: "Calculate tension at top.",
        value: 28.4,
        unit: "N",
        answer: "28.4 N",
        hints: ["Inward is down"],
        solution: "T+mg=48 T=48−19.6=28.4",
      },
      {
        question: "What is minimum speed at top for rope to remain taut?",
        value: 3.8340579025361627,
        unit: "m/s",
        answer: "3.83406 m/s",
        hints: ["Set T=0"],
        solution: "At threshold T=0 mg=mv²/r v=√(gr)=3.834",
      },
    ],
  },
  {
    id: "p054",
    lecture: 8,
    prompt:
      "A 1,200 kg car travels around a frictionless banked curve with a radius of 80 m and banking angle of 25°.",
    figure: {
      file: "p054.svg",
      label: "Banked turn · cross section",
      collapsed: false,
    },
    parts: [
      {
        question: "Calculate ideal speed.",
        value: 19.13003528799785,
        unit: "m/s",
        answer: "19.13 m/s",
        hints: ["Resolve N into components"],
        solution:
          "N cosθ=mg; N sinθ=mv²/r divide: tanθ=v²/(rg) v=√(80(9.81)tan25°)=19.1300",
      },
      {
        question: "Calculate normal force.",
        value: 12988.964862026452,
        unit: "N",
        answer: "12989 N",
        hints: ["Vertical acceleration zero"],
        solution: "N=mg/cosθ=12988.9649",
      },
      {
        question: "Calculate centripetal acceleration.",
        value: 4.574478126500536,
        unit: "m/s²",
        answer: "4.57448 m/s²",
        hints: ["Use ideal speed"],
        solution: "a_c=v²/r=4.5745",
      },
      {
        question:
          "If car travels faster than ideal speed, will it tend to slide up or down bank?",
        value: null,
        unit: "",
        answer: "up the bank",
        hints: ["Compare speeds"],
        solution:
          "Above ideal speed tends outward/up; below ideal speed tends inward/down",
      },
    ],
  },
  {
    id: "p055",
    lecture: 8,
    prompt:
      "A 1,500 kg car travels around a frictionless banked curve with a radius of 60 m and banking angle of 35°.",
    figure: {
      file: "p055.svg",
      label: "Banked turn · cross section",
      collapsed: false,
    },
    parts: [
      {
        question: "Calculate ideal speed.",
        value: 20.290934736165045,
        unit: "m/s",
        answer: "20.2909 m/s",
        hints: ["Resolve N into components"],
        solution:
          "N cosθ=mg; N sinθ=mv²/r divide: tanθ=v²/(rg) v=√(60(9.8)tan35°)=20.2909",
      },
      {
        question: "Calculate normal force.",
        value: 17945.386454793406,
        unit: "N",
        answer: "17945.4 N",
        hints: ["Vertical acceleration zero"],
        solution: "N=mg/cosθ=17945.3865",
      },
      {
        question: "Calculate centripetal acceleration.",
        value: 6.862033874455154,
        unit: "m/s²",
        answer: "6.86203 m/s²",
        hints: ["Use ideal speed"],
        solution: "a_c=v²/r=6.8620",
      },
      {
        question:
          "If car travels at 15 m/s, will it tend to slide up or down bank?",
        value: null,
        unit: "",
        answer: "down the bank",
        hints: ["Compare speeds"],
        solution:
          "Above ideal speed tends outward/up; below ideal speed tends inward/down",
      },
    ],
  },
  {
    id: "p056",
    lecture: 9,
    prompt:
      "A satellite orbits Earth at an altitude of 2,000 km above Earth's surface. Use R_E=6.4×10⁶ m, M_E=6.0×10²⁴ kg, and G=6.7×10⁻¹¹ N·m²/kg². Find the orbital radius r, orbital speed v, and orbital period T in hours.",
    figure: {
      file: "p056.svg",
      label: "Distance from the center · schematic",
      collapsed: false,
    },
    parts: [
      {
        question: "Orbital radius?",
        value: 8400000.0,
        unit: "m",
        answer: "8.4×10^6 m",
        hints: [],
        solution: "2000 km=2.0×10^6 m. r=R_E+h=6.4×10^6+2.0×10^6=8.4×10^6 m.",
      },
      {
        question: "Orbital speed?",
        value: 6917.89,
        unit: "m/s",
        answer: "≈6918 m/s",
        hints: [],
        solution: "v=sqrt(GM/r)≈6917.89 m/s.",
      },
      {
        question: "Orbital period in hours?",
        value: 2.11926,
        unit: "hours",
        answer: "≈2.12 h",
        hints: [],
        solution: "T=2πr/v≈7629.32 s. T=7629.32/3600≈2.119 h.",
      },
    ],
  },
  {
    id: "p057",
    lecture: 9,
    prompt:
      "A small moon orbits an asteroid in a circular orbit with orbital radius r=5.0×10⁵ m and orbital period T=12.0 hours. Find the mass of the asteroid. Use G=6.7×10⁻¹¹ N·m²/kg². Hint in the original tutoring: first use period to find orbital speed, then connect gravity to centripetal force.",
    figure: {
      file: "p057.svg",
      label: "Distance from the center · schematic",
      collapsed: false,
    },
    parts: [
      {
        question: "Find asteroid mass.",
        value: 3.94664e19,
        unit: "kg",
        answer: "≈3.95 × 10¹⁹ kg",
        hints: [
          "Use T to find v first.",
          "Then set gravity equal to the required inward force.",
        ],
        solution:
          "Convert T=12 h=43200 s. v=2πr/T=2π(5.0×10^5)/43200≈72.72 m/s. Set GMm/r²=mv²/r; cancel m. M=v²r/G≈3.95×10^19 kg.",
      },
    ],
  },
  {
    id: "p058",
    lecture: 9,
    prompt:
      "A satellite orbits Earth at an altitude of 1,600 km. Use R_E=6.4×10⁶ m, M_E=6.0×10²⁴ kg, and G=6.7×10⁻¹¹. Find orbital radius, orbital speed, and orbital period in hours.",
    figure: {
      file: "p058.svg",
      label: "Distance from the center · schematic",
      collapsed: false,
    },
    parts: [
      {
        question: "Orbital radius?",
        value: 8000000.0,
        unit: "m",
        answer: "8.0×10^6 m",
        hints: [],
        solution: "1600 km=1.6×10^6 m; r=6.4×10^6+1.6×10^6=8.0×10^6 m.",
      },
      {
        question: "Orbital speed?",
        value: 7088.72,
        unit: "m/s",
        answer: "≈7.09×10³ m/s",
        hints: [],
        solution: "v=sqrt(GM/r)≈7088.72 m/s.",
      },
      {
        question: "Orbital period?",
        value: 1.9697,
        unit: "hours",
        answer: "≈1.97 h",
        hints: [],
        solution: "T=2πr/v≈7090.91 s. 7090.91/3600≈1.97 h.",
      },
    ],
  },
  {
    id: "p059",
    lecture: 9,
    prompt:
      "A planet has mass M=3.0×10²⁴ kg and radius R=4.0×10⁶ m. A 70 kg astronaut stands on its surface. Find the gravitational acceleration g on the planet and the astronaut's weight. Use F_g=GMm/r² and F_g=mg with G=6.7×10⁻¹¹.",
    figure: {
      file: "p059.svg",
      label: "Distance from the center · schematic",
      collapsed: false,
    },
    parts: [
      {
        question: "Find gravitational acceleration.",
        value: 12.5625,
        unit: "m/s²",
        answer: "≈12.6 m/s²",
        hints: [],
        solution: "F_g=GMm/R²≈879.375 N. g=F_g/m=879.375/70=12.5625 m/s².",
      },
      {
        question: "Find astronaut's weight.",
        value: 879.375,
        unit: "N",
        answer: "≈879 N",
        hints: [],
        solution:
          "Weight is the gravitational force: W=mg=70(12.5625)=879.375 N.",
      },
    ],
  },
  {
    id: "p060",
    lecture: 9,
    prompt:
      "A 500 kg satellite orbits Earth at an altitude of 400 km above its surface in a circular orbit. Use R = 6,370 km and GM = 3.9846 × 10¹⁴ m³/s².",
    figure: {
      file: "p060.svg",
      label: "Distance from the center · schematic",
      collapsed: false,
    },
    parts: [
      {
        question: "Calculate gravitational force.",
        value: 4346.635277278985,
        unit: "N",
        answer: "4346.64 N",
        hints: ["Include altitude"],
        solution: "r=6.37e6+400000=6.77e6 F=GMm/r²",
      },
      {
        question: "Calculate orbital velocity.",
        value: 7671.599680272521,
        unit: "m/s",
        answer: "7671.6 m/s",
        hints: ["Use center-to-center radius"],
        solution: "v=√(GM/r)",
      },
      {
        question: "Calculate orbital period in minutes.",
        value: 92.41263513568948,
        unit: "min",
        answer: "92.4126 min",
        hints: ["Circumference divided by speed"],
        solution: "T=2πr/v seconds divide by 60",
      },
      {
        question: "Calculate escape velocity at that altitude.",
        value: 10849.2803129385,
        unit: "m/s",
        answer: "10849.3 m/s",
        hints: ["Compare orbit and escape equations"],
        solution: "v_e=√(2GM/r)=√2v",
      },
    ],
  },
];
