export const playerPositions = [
  {
    id: "gk",
    name: "Shanraj C",
    role: "GOALKEEPER",
    section: "Personal Introduction",
    coords: [0, 0.2, 38],
    cameraPos: [0, 4, 46],
    cameraLookAt: [0, 1, 38],
    badge: "Origin / Scout Card",
    character: {
      name: "Manuel Neuer",
      class: "Sweeper Keeper",
      avatar: "🧤",
      lore: "The revolutionary sweeper keeper. Armed with elite positioning, reflexes, and absolute command of the area."
    },
    details: {
      title: "The Guardian of the Goal",
      name: "Shanraj C",
      subtitle: "Computer Science Engineer | AI & Full Stack Developer",
      location: "Calicut, Kerala, India",
      about: "A highly motivated Computer Science student and AI Developer. Specializing in crafting intelligent web systems, secure voting portals, and custom machine learning pipelines. Defending the codebase with clean architectures and clean standards.",
      stats: [
        { name: "Code Speed", val: 89 },
        { name: "AI Power", val: 92 },
        { name: "Backend Def", val: 94 },
        { name: "Security", val: 90 },
      ]
    }
  },
  {
    id: "cb1",
    name: "AWH Engineering College",
    role: "LEFT CENTER BACK",
    section: "Education Details",
    coords: [-10, 0.2, 24],
    cameraPos: [-12, 5, 31],
    cameraLookAt: [-10, 0.5, 24],
    badge: "Undergrad Education",
    character: {
      name: "Virgil van Dijk",
      class: "Sentinel",
      avatar: "🛡️",
      lore: "A calm, towering defender. Wielding flawless spatial intelligence, aerial dominance, and surgical tackles."
    },
    details: {
      degree: "B.Tech in Computer Science & Engineering",
      institution: "AWH Engineering College, Calicut",
      period: "2022 - 2026",
      score: "CGPA: 8.91",
      description: "Focusing on core engineering fundamentals, algorithms, database designs, systems engineering, and advanced machine learning courses."
    }
  },
  {
    id: "cb2",
    name: "Rahmania Higher Secondary School",
    role: "RIGHT CENTER BACK",
    section: "Secondary Education",
    coords: [10, 0.2, 24],
    cameraPos: [12, 5, 31],
    cameraLookAt: [10, 0.5, 24],
    badge: "Higher Secondary",
    character: {
      name: "Sergio Ramos",
      class: "Warrior",
      avatar: "⚔️",
      lore: "The legendary, hard-tackling leader. Famous for clutch header goals and high-intensity physical defense."
    },
    details: {
      degree: "Higher Secondary (Class XII)",
      institution: "Rahmania Higher Secondary School",
      period: "2020 - 2022",
      score: "99% Academic Score",
      description: "Specialized in Biology, Physics, and Chemistry (Bio Science Stream) with high honors."
    }
  },
  {
    id: "lb",
    name: "Certifications",
    role: "LEFT BACK",
    section: "Certifications & Training",
    coords: [-22, 0.2, 18],
    cameraPos: [-25, 4, 25],
    cameraLookAt: [-22, 0.5, 18],
    badge: "Floating Trophies",
    character: {
      name: "Roberto Carlos",
      class: "Bullet",
      avatar: "🚀",
      lore: "A powerhouse wing-back. Renowned for blistering pace, physical strength, and logic-defying free kicks."
    },
    details: {
      certs: [
        { name: "AI with Python Training & Certification", issuer: "IIT Bombay Mood Indigo / Corizo" },
        { name: "Android App Development", issuer: "IIT Bombay Mood Indigo / Corizo" },
        { name: "AI Internship Certification", issuer: "Corizo AI Division" },
        { name: "Python Core Certificate", issuer: "TechMaghi" }
      ]
    }
  },
  {
    id: "rb",
    name: "Experience",
    role: "RIGHT BACK",
    section: "Professional Experience",
    coords: [22, 0.2, 18],
    cameraPos: [25, 4, 25],
    cameraLookAt: [22, 0.5, 18],
    badge: "Scout Report",
    character: {
      name: "Trent Alexander-Arnold",
      class: "Architect",
      avatar: "📐",
      lore: "Redefining the full-back role with world-class crossing accuracy, vision, and set-piece masterclass skills."
    },
    details: {
      jobs: [
        {
          title: "AI Intern",
          company: "Corizo",
          period: "Aug 2024 - Oct 2024",
          tasks: ["Worked on image classification pipelines using PyTorch and OpenCV", "Created responsive web dashboards in Flask for hosting models", "Honed model optimization techniques"]
        },
        {
          title: "Python Web Intern",
          company: "TechMaghi",
          period: "Jan 2024 - Mar 2024",
          tasks: ["Contributed to backend API designs using Django REST Framework", "Handled SQLite and MySQL database queries", "Implemented secure JWT authentication routes"]
        }
      ]
    }
  },
  {
    id: "dm",
    name: "Skills Command",
    role: "DEFENSIVE MIDFIELDER",
    section: "Technical Skills Command",
    coords: [0, 0.2, 8],
    cameraPos: [0, 6, 16],
    cameraLookAt: [0, 0.5, 8],
    badge: "Command Center Hub",
    character: {
      name: "N'Golo Kanté",
      class: "Destroyer",
      avatar: "🔋",
      lore: "The tireless engine room. Wielding unparalleled interception metrics, stamina, and clean defensive plays."
    },
    details: {
      categories: [
        { name: "Languages", items: ["Python", "JavaScript", "C", "SQL", "HTML5", "CSS3"] },
        { name: "Frameworks & Tools", items: ["Django", "Flask", "React", "REST APIs", "JWT", "Git & GitHub"] },
        { name: "AI & Data Science", items: ["Machine Learning", "OpenCV", "NumPy", "Pandas", "Matplotlib", "Jupyter"] }
      ]
    }
  },
  {
    id: "lm",
    name: "Backend Node",
    role: "LEFT MIDFIELDER",
    section: "Backend Engineering",
    coords: [-18, 0.2, -6],
    cameraPos: [-22, 5, 1],
    cameraLookAt: [-18, 0.5, -6],
    badge: "Database & API Node",
    character: {
      name: "Ryan Giggs",
      class: "Wizard",
      avatar: "🪄",
      lore: "A legendary wizard of the touchline. Famous for balance, dribbling acceleration, and precision crosses."
    },
    details: {
      focus: "Python Backend Stack",
      stack: ["Django", "Flask", "REST APIs", "JWT Authentication", "SQLite", "MySQL"],
      description: "Wielding robust Python frameworks to create production-ready APIs, secure session validations, optimized query routes, and clean server architectures."
    }
  },
  {
    id: "rm",
    name: "AI & ML Center",
    role: "RIGHT MIDFIELDER",
    section: "AI & Data Science",
    coords: [18, 0.2, -6],
    cameraPos: [22, 5, 1],
    cameraLookAt: [18, 0.5, -6],
    badge: "Holographic Analytics",
    character: {
      name: "David Beckham",
      class: "Specialist",
      avatar: "🎯",
      lore: "Wielder of the most iconic curved crosses and free-kick trajectories in football history."
    },
    details: {
      focus: "Intelligent Systems",
      stack: ["Machine Learning", "NumPy", "Pandas", "OpenCV Image Processing", "Model Training", "Matplotlib"],
      description: "Developing intelligent modules and systems. Extracting deep insights from numerical and visual data matrices using custom ML models and arrays."
    }
  },
  {
    id: "am",
    name: "Votrix ZKP",
    role: "ATTACKING MIDFIELDER",
    section: "Featured Project",
    coords: [0, 0.2, -16],
    cameraPos: [0, 6, -8],
    cameraLookAt: [0, 0.5, -16],
    badge: "Tactical System Play",
    character: {
      name: "Kevin De Bruyne",
      class: "Maestro",
      avatar: "🧠",
      lore: "A tactical maestro with vision that pierces the tightest lines. Armed with world-class passing and key assists."
    },
    details: {
      name: "Votrix ZKP Voting System",
      tech: "Django + React + JWT + Zero Knowledge Proofs",
      summary: "A secure, privacy-preserving digital voting platform. Leverages Zero-Knowledge Proofs to verify mathematical eligibility of voters without disclosing their identities.",
      features: [
        "Cryptographic voter anonymity",
        "Anti-tampering transaction tracking",
        "React state-driven real-time voting counts",
        "Secure DRF (Django REST Framework) API layer"
      ]
    }
  },
  {
    id: "lw",
    name: "GitHub Playroom",
    role: "LEFT WINGER",
    section: "GitHub Projects",
    coords: [-20, 0.2, -28],
    cameraPos: [-24, 4, -22],
    cameraLookAt: [-20, 0.5, -28],
    badge: "Project Repository",
    character: {
      name: "Cristiano Ronaldo",
      class: "Goal Machine",
      avatar: "⚡",
      lore: "A relentless force of nature. Wielding elite athleticism, clinical finishing, and unmatched leap stats."
    },
    details: {
      projects: [
        { name: "Cattle Vision Model", tech: "Flask, OpenCV", desc: "Interactive animal classification portal identifying cattle breeds." },
        { name: "NoC Black Hole simulation", tech: "Python", desc: "Simulated routing and packet drop analysis on Network-on-Chip." },
        { name: "Image Anti-Spoofing Portal", tech: "Django, CV2", desc: "Recognizes fake prints/screen spoofs from live camera inputs." }
      ]
    }
  },
  {
    id: "rw",
    name: "Hall of Fame",
    role: "RIGHT WINGER",
    section: "Achievements",
    coords: [20, 0.2, -28],
    cameraPos: [24, 4, -22],
    cameraLookAt: [20, 0.5, -28],
    badge: "Trophy Case",
    character: {
      name: "Lionel Messi",
      class: "Magician",
      avatar: "🐐",
      lore: "The ultimate magician. Defeating defenders with close-control dribbling, playmaking vision, and legendary goals."
    },
    details: {
      records: [
        "99% score in Higher Secondary Board Exam.",
        "Awarded Outstanding Performance Internship Cert from Corizo.",
        "Winner of AWH Hackathon with Cattle Vision Relic project.",
        "100% project completion awards in Python web engineering."
      ]
    }
  },
  {
    id: "st",
    name: "Contact Striker",
    role: "STRIKER",
    section: "Contact Hub",
    coords: [0, 0.2, -36],
    cameraPos: [0, 5, -30],
    cameraLookAt: [0, 0.5, -36],
    badge: "Transfer Market",
    character: {
      name: "Erling Haaland",
      class: "Finisher",
      avatar: "🤖",
      lore: "The goal-scoring cyborg. Driven by raw power, lightning sprint speed, and clinical finishing reflexes."
    },
    details: {
      action: "Tap the ball to shoot a message!",
      email: "shanrajc95@gmail.com",
      phone: "+91 85909 41884",
      linkedin: "https://linkedin.com",
      github: "https://github.com",
      resume: "#"
    }
  }
];
