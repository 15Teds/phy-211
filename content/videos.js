const videos = [
  {
    lecture: 1,
    channel: "The Organic Chemistry Tutor",
    title: "Distance, Displacement, Average Speed, Average Velocity - Physics",
    youtubeId: "-Py2zI29THg",
  },
  {
    lecture: 1,
    channel: "Khan Academy",
    title: "Position, velocity, and speed",
    youtubeId: "vOipqtdR23s",
  },
  {
    lecture: 1,
    channel: "The Organic Chemistry Tutor",
    title:
      "Converting Units With Conversion Factors - Metric System Review & Dimensional Analysis",
    youtubeId: "eK8gXP3pImU",
  },
  {
    lecture: 2,
    channel: "The Organic Chemistry Tutor",
    title: "Kinematics In One Dimension - Physics",
    youtubeId: "dHjWVlfNraM",
  },
  {
    lecture: 2,
    channel: "Khan Academy",
    title: "Introduction to physics",
    youtubeId: "uIojjqSm0m4",
  },
  {
    lecture: 2,
    channel: "The Organic Chemistry Tutor",
    title: "Free Fall Physics Problems - Acceleration Due To Gravity",
    youtubeId: "BVgemK1Y2wA",
  },
  {
    lecture: 2,
    channel: "Khan Academy",
    title: "Falling objects",
    youtubeId: "wf8SYTb4r-g",
  },
  {
    lecture: 2,
    channel: "The Organic Chemistry Tutor",
    title:
      "Velocity Time Graphs, Acceleration & Position Time Graphs - Physics",
    youtubeId: "nUb7xfkc0Ac",
  },
  {
    lecture: 2,
    channel: "Khan Academy",
    title: "Kinematic quantities: Accumulations of change",
    youtubeId: "ClCSbLcKDyE",
  },
  {
    lecture: 3,
    channel: "The Organic Chemistry Tutor",
    title: "Addition of Vectors By Means of Components - Physics",
    youtubeId: "xS-gdFgZel0",
  },
  {
    lecture: 3,
    channel: "Khan Academy",
    title: "Breaking down vectors into components",
    youtubeId: "6Kw2nIwWYL0",
  },
  {
    lecture: 4,
    channel: "The Organic Chemistry Tutor",
    title: "How To Solve Projectile Motion Problems In Physics",
    youtubeId: "tfItlGfPHyo",
  },
  {
    lecture: 4,
    channel: "Khan Academy",
    title: "Projectile motion",
    youtubeId: "txJP95lBv98",
  },
  {
    lecture: 4,
    channel: "The Organic Chemistry Tutor",
    title: "Relative Velocity - Basic Introduction",
    youtubeId: "_39hCnqbNXM",
  },
  {
    lecture: 4,
    channel: "Khan Academy",
    title: "Reference frames",
    youtubeId: "dAUdeFIOriY",
  },
  {
    lecture: 4,
    channel: "The Organic Chemistry Tutor",
    title: "Two Dimensional Motion Problems - Physics",
    youtubeId: "On5DpeGQ89I",
  },
  {
    lecture: 6,
    channel: "The Organic Chemistry Tutor",
    title:
      "Free Body Diagrams - Tension, Friction, Inclined Planes, & Net Force",
    youtubeId: "52R61aSWHg0",
  },
  {
    lecture: 6,
    channel: "Khan Academy",
    title: "Newton's second law",
    youtubeId: "EwGGh1dC3kQ",
  },
  {
    lecture: 6,
    channel: "The Organic Chemistry Tutor",
    title: "Newton's Second Law of Motion - Force, Mass, & Acceleration",
    youtubeId: "Ee6CHn0MRKE",
  },
  {
    lecture: 6,
    channel: "Khan Academy",
    title: "Intro to forces (part 1)",
    youtubeId: "92Adbb6geHE",
  },
  {
    lecture: 6,
    channel: "The Organic Chemistry Tutor",
    title: "Newton's Third Law of Motion - Action and Reaction Forces",
    youtubeId: "TxhESW6YtOg",
  },
  {
    lecture: 6,
    channel: "The Organic Chemistry Tutor",
    title: "Pulley Physics Problem - Finding Acceleration and Tension Force",
    youtubeId: "N6IhkTjWrd4",
  },
  {
    lecture: 6,
    channel: "Khan Academy",
    title: "Introduction to tension",
    youtubeId: "_UrfHFEBIpU",
  },
  {
    lecture: 6,
    channel: "Khan Academy",
    title: "Forces and free-body diagrams",
    youtubeId: "i447NWNpScM",
  },
  {
    lecture: 7,
    channel: "The Organic Chemistry Tutor",
    title: "Introduction to Inclined Planes",
    youtubeId: "ufgY237M5KQ",
  },
  {
    lecture: 7,
    channel: "Khan Academy",
    title: "Friction on an inclined plane",
    youtubeId: "twl2qkhDFhA",
  },
  {
    lecture: 7,
    channel: "The Organic Chemistry Tutor",
    title:
      "Static & Kinetic Friction, Tension, Normal Force, Inclined Plane & Pulley System Problems - Physics",
    youtubeId: "pL2YfC-22Uc",
  },
  {
    lecture: 7,
    channel: "The Organic Chemistry Tutor",
    title: "Terminal Velocity",
    youtubeId: "DxnDkDwK3JA",
  },
  {
    lecture: 7,
    channel: "Khan Academy",
    title: "Motion as a function of time: Resistive force example (part 1)",
    youtubeId: "d5BNFRylOZE",
  },
  {
    lecture: 7,
    channel: "Khan Academy",
    title: "Inclined plane force components",
    youtubeId: "TC23wD34C7k",
  },
  {
    lecture: 8,
    channel: "The Organic Chemistry Tutor",
    title: "Uniform Circular Motion Formulas and Equations - College Physics",
    youtubeId: "IawY86XveQE",
  },
  {
    lecture: 8,
    channel: "Khan Academy",
    title: "Centripetal force",
    youtubeId: "4bMawIIWi7w",
  },
  {
    lecture: 8,
    channel: "The Organic Chemistry Tutor",
    title:
      "Centripetal Acceleration & Force - Circular Motion, Banked Curves, Static Friction, Physics Problems",
    youtubeId: "_psIWtPBHzA",
  },
  {
    lecture: 8,
    channel: "Khan Academy",
    title: "Introduction to centripetal force",
    youtubeId: "e1l1NMLuUuY",
  },
  {
    lecture: 8,
    channel: "The Organic Chemistry Tutor",
    title: "Physics - What Is a Centripetal Force?",
    youtubeId: "SQX22VVmRPs",
  },
  {
    lecture: 8,
    channel: "PGHS Physics",
    title:
      "Artificial Gravity in a Space Station: Example of Centripetal Motion",
    youtubeId: "2y2L9fq_W5M",
  },
  {
    lecture: 9,
    channel: "The Organic Chemistry Tutor",
    title: "Gravity and the Universal Law of Gravitation - Physics",
    youtubeId: "8CykJ3NgBQs",
  },
  {
    lecture: 9,
    channel: "Khan Academy",
    title: "Gravitational forces and fields",
    youtubeId: "CJV7RZNCN28",
  },
  {
    lecture: 9,
    channel: "The Organic Chemistry Tutor",
    title:
      "Speed of a Satellite in Circular Orbit, Orbital Velocity, Period, Centripetal Force, Physics Problem",
    youtubeId: "QIaAleG0Eb4",
  },
  {
    lecture: 9,
    channel: "Khan Academy",
    title: "Energy of satellite systems",
    youtubeId: "A-YeMNeq55E",
  },
  {
    lecture: 10,
    channel: "The Organic Chemistry Tutor",
    title: "2 Stage Rocket Problem - Kinematics and Projectile Motion",
    youtubeId: "EAQDQbeCTdk",
  },
  {
    lecture: 11,
    channel: "The Organic Chemistry Tutor",
    title:
      "Introduction to Momentum, Force, Newton's Second Law, Conservation of Linear Momentum, Physics",
    youtubeId: "NIVNfI0RN2k",
  },
  {
    lecture: 11,
    channel: "Khan Academy",
    title: "Conservation of linear momentum",
    youtubeId: "zQLxbN8dxJg",
  },
  {
    lecture: 11,
    channel: "The Organic Chemistry Tutor",
    title:
      "Rocket Propulsion Physics & Mass Flow Rate - Newton's 3rd Law of Motion",
    youtubeId: "kvAf-Xouj8s",
  },
  {
    lecture: 11,
    channel: "The Organic Chemistry Tutor",
    title: "Center of Mass Physics Problems - Basic Introduction",
    youtubeId: "2uszSnvzBEU",
  },
  {
    lecture: 11,
    channel: "Khan Academy",
    title: "Center of mass equation",
    youtubeId: "B0Ard8jDiHM",
  },
  {
    lecture: 12,
    channel: "The Organic Chemistry Tutor",
    title: "Introduction to Impulse & Momentum - Physics",
    youtubeId: "hODlmGK7pl8",
  },
  {
    lecture: 12,
    channel: "Khan Academy",
    title: "Linear momentum and impulse",
    youtubeId: "u1SOrLcHtVA",
  },
  {
    lecture: 12,
    channel: "The Organic Chemistry Tutor",
    title: "Impulse and Momentum Conservation - Inelastic & Elastic Collisions",
    youtubeId: "FfaEbqmvKQA",
  },
  {
    lecture: 12,
    channel: "Khan Academy",
    title: "Elastic and inelastic collisions",
    youtubeId: "8OB8eIPgEkQ",
  },
  {
    lecture: 13,
    channel: "The Organic Chemistry Tutor",
    title: "Work, Energy, and Power - Basic Introduction",
    youtubeId: "_MR1Dp8-F8w",
  },
  {
    lecture: 13,
    channel: "Khan Academy",
    title: "Work and power",
    youtubeId: "v2_qI9S6oIQ",
  },
  {
    lecture: 13,
    channel: "The Organic Chemistry Tutor",
    title: "Kinetic Energy and Potential Energy",
    youtubeId: "DyaVgHGssos",
  },
  {
    lecture: 14,
    channel: "The Organic Chemistry Tutor",
    title:
      "Conservative & Nonconservative Forces, Kinetic & Potential Energy, Mechanical Energy Conservation",
    youtubeId: "N7DAqKuSCsk",
  },
  {
    lecture: 14,
    channel: "Khan Academy",
    title: "Conservation of energy (part 1)",
    youtubeId: "GdDrYgXzBew",
  },
  {
    lecture: 14,
    channel: "The Organic Chemistry Tutor",
    title:
      "Kinetic Energy, Gravitational & Elastic Potential Energy, Work, Power, Physics - Basic Introduction",
    youtubeId: "x-Is8oOr7yg",
  },
  {
    lecture: 14,
    channel: "Khan Academy",
    title: "Potential energy stored in a spring",
    youtubeId: "eVl5zs6Lqy0",
  },
  {
    lecture: 15,
    channel: "The Organic Chemistry Tutor",
    title:
      "Inelastic Collision Physics Problems In One Dimension - Conservation of Momentum",
    youtubeId: "C1XuwHLacao",
  },
  {
    lecture: 15,
    channel: "Khan Academy",
    title: "Elastic and Inelastic collision in 2D",
    youtubeId: "RYvECbsdl5A",
  },
  {
    lecture: 15,
    channel: "Khan Academy",
    title: "Conservation of energy",
    youtubeId: "TLUZnCvuGBk",
  },
  {
    lecture: 17,
    channel: "The Organic Chemistry Tutor",
    title:
      "Rotational Motion Physics, Basic Introduction, Angular Velocity & Tangential Acceleration",
    youtubeId: "WQ9AH2S8B6Y",
  },
  {
    lecture: 17,
    channel: "Khan Academy",
    title: "Rotational kinematic formulas",
    youtubeId: "TBlDBaUGqNc",
  },
  {
    lecture: 17,
    channel: "The Organic Chemistry Tutor",
    title:
      "Angular Acceleration Physics Problems, Radial Acceleration, Linear Velocity",
    youtubeId: "a99sO7pogXA",
  },
  {
    lecture: 18,
    channel: "The Organic Chemistry Tutor",
    title:
      "Torque, Moment of Inertia, Rotational Kinetic Energy, Pulley, Incline, Angular Acceleration, Physics",
    youtubeId: "SPSvosj6Snc",
  },
  {
    lecture: 18,
    channel: "Khan Academy",
    title: "More on moment of inertia",
    youtubeId: "lwO0V5FitAo",
  },
  {
    lecture: 18,
    channel: "Khan Academy",
    title: "Rolling without slipping problems",
    youtubeId: "5eX5WnPDnvs",
  },
  {
    lecture: 18,
    channel: "Khan Academy",
    title: "Rotational kinetic energy of rigid systems",
    youtubeId: "pY1rwEsdCRo",
  },
  {
    lecture: 19,
    channel: "The Organic Chemistry Tutor",
    title:
      "Angular Momentum - Basic Introduction, Torque, Inertia, Conservation of Angular Momentum",
    youtubeId: "WzjIMuf-yuo",
  },
  {
    lecture: 19,
    channel: "Khan Academy",
    title: "Conservation of angular momentum",
    youtubeId: "-7trrETEE7k",
  },
  {
    lecture: 20,
    channel: "The Organic Chemistry Tutor",
    title:
      "Static Equilibrium - Tension, Torque, Lever, Beam, & Ladder Problem - Physics",
    youtubeId: "qGvFAl5CK_c",
  },
  {
    lecture: 20,
    channel: "Khan Academy",
    title: "Torque",
    youtubeId: "TQQXpFhACSU",
  },
  {
    lecture: 21,
    channel: "The Organic Chemistry Tutor",
    title:
      "Simple Harmonic Motion, Mass Spring System - Amplitude, Frequency, Velocity - Physics Problems",
    youtubeId: "iubb3eFBQ9U",
  },
  {
    lecture: 21,
    channel: "Khan Academy",
    title: "SHM of spring-mass oscillators",
    youtubeId: "eRZSzGKDfwU",
  },
  {
    lecture: 21,
    channel: "The Organic Chemistry Tutor",
    title: "The Simple Pendulum",
    youtubeId: "1Q15fgz-lUk",
  },
  {
    lecture: 21,
    channel: "Khan Academy",
    title: "SHM of simple pendulums",
    youtubeId: "Dv5R543h3XM",
  },
  {
    lecture: 23,
    channel: "The Organic Chemistry Tutor",
    title: "Physics Final Exam review",
    youtubeId: "eKahSUrS8qs",
  },
];
