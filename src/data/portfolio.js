// Single source of truth for the whole site (components + JADE chatbot read from here).
// Edit this file to change text, links or projects everywhere.

export const profile = {
  name: 'Yogaselvam',
  fullName: 'Yogaselvam R',
  title: 'MEAN Stack Developer',
  tagline: 'I build full-stack web apps with AI built in.',
  email: 'ryogaselvam04@gmail.com',
  phone: '+91 9500405948',
  phoneRaw: '919500405948',
  location: 'Thiruvallur, Tamil Nadu, India',
  summary:
    'I am a MEAN stack developer and BSc Computer Science student. I build full-stack web apps with REST APIs, authentication and databases, and I add AI features such as photo-based skin analysis, fake review detection and voice assistants. I also take freelance work under the name ZCODERS.',
  bioThird:
    'He is a MEAN stack developer and BSc Computer Science student. He builds full-stack web apps with REST APIs, authentication and databases, and adds AI features such as photo-based skin analysis, fake review detection and voice assistants. He also takes freelance work under the name ZCODERS.',
}

export const links = {
  github: 'https://github.com/ryogaselvam04-byte',
  linkedin: 'https://www.linkedin.com/in/r-yogaselvam/',
  portfolio: 'https://yogaselvam-portfolio.vercel.app/',
  email: 'mailto:ryogaselvam04@gmail.com',
  phone: 'tel:+919500405948',
  whatsapp: 'https://wa.me/919500405948',
  resume: './resume.pdf',
}

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'freelance', label: 'Freelance' },
  { id: 'experience', label: 'Experience' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
]

export const tickerWords = [
  'MongoDB', 'Express.js', 'Angular', 'Node.js', 'React', 'Python', 'Flask',
  'Gemini API', 'Ollama', 'REST APIs', 'JavaScript', 'Firebase', 'Supabase',
  'Java', 'GitHub', 'Google Cloud',
]

export const skillGroups = [
  {
    id: 'frontend',
    icon: 'Code2',
    title: 'Frontend',
    blurb: 'Responsive interfaces with real motion, built from scratch rather than from templates.',
    items: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React', 'Angular', 'Tailwind CSS', 'GSAP', 'Framer Motion', 'Three.js'],
  },
  {
    id: 'backend',
    icon: 'Server',
    title: 'Backend and Databases',
    blurb: 'REST APIs, authentication and data models for MEAN, MERN and Flask apps.',
    items: ['Node.js', 'Express.js', 'REST APIs', 'Authentication', 'MongoDB', 'MySQL', 'SQLite', 'Flask', 'Firebase', 'Supabase'],
  },
  {
    id: 'ai',
    icon: 'Brain',
    title: 'AI and Integrations',
    blurb: 'Practical AI inside products: vision, voice, chat and prediction.',
    items: ['Gemini API', 'Ollama (local models)', 'scikit-learn', 'Vosk speech recognition', 'Piper TTS', 'Open-Meteo API', 'Leaflet and OpenStreetMap'],
  },
  {
    id: 'tools',
    icon: 'Wrench',
    title: 'Languages and Tools',
    blurb: 'The everyday toolkit behind every project.',
    items: ['Python', 'Java', 'C', 'Git', 'GitHub', 'VS Code', 'Eclipse', 'Android Studio', 'Google Cloud Platform', 'PyInstaller'],
  },
]

export const projectCategories = ['All', 'AI', 'Full-Stack', 'Desktop', 'Frontend']

// accent = card glow colour. icon = lucide icon name (resolved in components/projectIcons.js)
export const projects = [
  {
    id: 'jarvis',
    title: 'JARVIS',
    subtitle: 'AI Voice-Based Desktop Personal Assistant',
    category: 'Desktop',
    featured: true,
    icon: 'Mic',
    accent: '#22d3ee',
    short: 'A Windows desktop assistant that wakes on "Hey Jarvis" and works online and offline.',
    description:
      'A voice-controlled Windows desktop assistant with "Hey Jarvis" wake-word activation. It runs in online mode with the Gemini API and in offline mode with a lightweight Ollama model, so it keeps answering without internet. The PySide6 interface has an animated core, a live waveform and a real-time CPU, RAM and battery dashboard.',
    highlights: [
      'Wake word plus offline speech recognition with Vosk and spoken replies with Piper TTS',
      'Secure command registry that asks for confirmation before sensitive actions',
      'SQLite storage and a PyInstaller EXE tuned for 8GB RAM laptops',
    ],
    stack: ['Python', 'PySide6', 'Vosk', 'Piper', 'Gemini API', 'Ollama', 'SQLite'],
  },
  {
    id: 'project-infinity',
    title: 'Project Infinity',
    subtitle: 'AI All-in-One Command Center',
    category: 'AI',
    featured: true,
    icon: 'Infinity',
    accent: '#a78bfa',
    short: 'Chatbot, PDF and image analyzer, code checker, voice and notes in one animated dashboard.',
    description:
      'A multi-section AI command center that combines an AI chatbot, a PDF and image analyzer, a code checker, voice interaction and personal notes. Every section has its own design and transitions, and an activity dashboard tracks actions and chat history for a personalised experience.',
    highlights: [
      'Six modules in one responsive, animation-rich interface',
      'Activity dashboard with chat history and user actions',
      'Gemini API on a Node.js backend',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Gemini API'],
  },
  {
    id: 'ai-skin-care',
    title: 'AI Skin and Body Care',
    subtitle: 'Management System',
    category: 'AI',
    featured: true,
    icon: 'Sparkles',
    accent: '#f472b6',
    short: 'Upload a face photo, get detected skin problems and care guidance.',
    description:
      'A full-stack AI web application that analyses an uploaded face photo to detect skin problems and suggest care guidance. It includes a skincare Q&A feature and an ingredient recommendation module covering glycolic acid, hyaluronic acid, kojic acid and more, with smooth slide transitions and loading effects.',
    highlights: [
      'Photo-based skin analysis with Gemini',
      'Ingredient recommendations and skincare Q&A',
      'Nearby skincare centres on a map',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'Gemini API'],
  },
  {
    id: 'autosphere',
    title: 'AutoSphere',
    subtitle: 'Car Booking, Servicing and Sales System',
    category: 'Full-Stack',
    featured: true,
    icon: 'Car',
    accent: '#fb923c',
    short: 'One platform for booking cars, scheduling service and managing sales.',
    description:
      'An integrated car booking, servicing and sales management system built as a MEAN stack project with an Angular frontend, a login and sign-in flow, real car imagery and animated, multi-section pages.',
    highlights: [
      'Booking, servicing and sales in a single system',
      'Login and sign-in with a MEAN stack backend',
      'Angular frontend with animated sections',
    ],
    stack: ['Angular', 'Node.js', 'Express.js', 'MongoDB'],
  },
  {
    id: 'weatherwise',
    title: 'AI WeatherWise API',
    subtitle: 'Gemini-powered weather backend',
    category: 'AI',
    featured: true,
    icon: 'CloudSun',
    accent: '#38bdf8',
    short: 'A weather API that turns Open-Meteo data into plain-language advice with Gemini.',
    description:
      'A backend API built with Node.js, Express and MongoDB that pulls forecasts from Open-Meteo and uses the Gemini API to explain them in plain language. Built as a final assessment project for AI-augmented backend development.',
    highlights: [
      'REST endpoints on Express with MongoDB storage',
      'Open-Meteo data enriched by Gemini',
    ],
    stack: ['Node.js', 'Express.js', 'MongoDB', 'Open-Meteo', 'Gemini API'],
  },
  {
    id: 'fake-review',
    title: 'Fake Review Detection',
    subtitle: 'Product review authenticity checker',
    category: 'AI',
    featured: true,
    icon: 'ShieldCheck',
    accent: '#4ade80',
    short: 'Paste or scan a product and see whether its reviews look genuine.',
    description:
      'A web app that classifies product reviews as genuine or fake using a scikit-learn model behind a Flask backend with MySQL storage. Version 2 adds QR and barcode scanning, a refreshed interface and an AI chatbot.',
    highlights: [
      'scikit-learn text classification served through Flask',
      'QR and barcode scanning in v2',
      'Built-in AI chatbot',
    ],
    stack: ['Flask', 'scikit-learn', 'MySQL', 'JavaScript'],
  },
  {
    id: 'bookhive',
    title: 'BookHive',
    subtitle: 'Book Management System',
    category: 'Full-Stack',
    featured: false,
    icon: 'BookOpen',
    accent: '#fbbf24',
    short: 'A MERN library system for managing books and members.',
    description: 'A book management system built on the MERN stack for cataloguing and managing a library.',
    highlights: ['MERN stack', 'Documented with introduction and database table design'],
    stack: ['MongoDB', 'Express.js', 'React', 'Node.js'],
  },
  {
    id: 'fittrack',
    title: 'FitTrack AI',
    subtitle: 'AI-FitTrack-API',
    category: 'AI',
    featured: false,
    icon: 'Dumbbell',
    accent: '#f87171',
    short: 'A fitness management system with an AI-driven API.',
    description:
      'A fitness management system and API that tracks fitness data with AI support. Documented through the full ideation, design, development and planning phases.',
    highlights: ['AI-powered fitness API', 'Documented across ideation, design, testing and planning'],
    stack: ['REST API', 'AI', 'JavaScript'],
  },
  {
    id: 'gift-management',
    title: 'Online Gift Management',
    subtitle: 'Customer store and admin dashboard',
    category: 'Full-Stack',
    featured: false,
    icon: 'Gift',
    accent: '#e879f9',
    short: 'A gift store for customers with an admin dashboard behind it.',
    description:
      'A full-stack online gift store with a customer storefront and an admin dashboard for managing products and orders. Payments are simulated for demos.',
    highlights: ['Customer and admin roles', 'React frontend, Express API, MongoDB with Mongoose'],
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB'],
  },
  {
    id: 'plant-care',
    title: 'Plant Care Assistant',
    subtitle: 'Care guidance for houseplants',
    category: 'Full-Stack',
    featured: false,
    icon: 'Leaf',
    accent: '#86efac',
    short: 'A plant care web app with its own backend, imagery and animations.',
    description:
      'A plant care assistant web app with a React frontend and a backend I added so the whole thing works end to end, with plant imagery and gentle animations.',
    highlights: ['React frontend with a custom backend', 'Image-rich, animated interface'],
    stack: ['React', 'Node.js'],
  },
  {
    id: 'disaster-mapping',
    title: 'Disaster Impact Mapping',
    subtitle: 'Map-based impact analysis',
    category: 'Full-Stack',
    featured: false,
    icon: 'MapPinned',
    accent: '#f97316',
    short: 'Maps disaster impact with charts and machine-learning support.',
    description:
      'A disaster impact mapping system planned around React, Tailwind CSS, Leaflet and Chart.js on the frontend, Node.js with Express and a Python FastAPI service on the backend, scikit-learn for the ML layer and MongoDB for storage.',
    highlights: ['Leaflet and OpenStreetMap maps', 'Chart.js dashboards', 'Python ML service with scikit-learn'],
    stack: ['React', 'Tailwind CSS', 'Leaflet', 'Node.js', 'FastAPI', 'scikit-learn', 'MongoDB'],
  },
  {
    id: 'notice-board',
    title: 'Digital Notice Board',
    subtitle: 'Role-based campus notices',
    category: 'Full-Stack',
    featured: false,
    icon: 'Bell',
    accent: '#60a5fa',
    short: 'Notices for students, staff and admins, each with their own chatbot.',
    description:
      'A digital notice board system with student, staff and admin roles. The student bot explains notices, the staff bot adds notices and students, and the admin bot manages staff, students and notices. Login and signup have smooth animations and the slide changes were polished.',
    highlights: ['Role-based chatbot for students, staff and admins', 'Animated login, signup and slides'],
    stack: ['Full-Stack', 'Chatbot', 'Role-based access'],
  },
  {
    id: 'mcq-practice',
    title: 'Programming MCQ Practice',
    subtitle: 'Practice system for programming quizzes',
    category: 'Frontend',
    featured: false,
    icon: 'ListChecks',
    accent: '#c084fc',
    short: 'A practice system for programming multiple-choice questions.',
    description: 'A programming MCQ practice system designed from a premium roadmap, with the abstract, requirements and table design documented.',
    highlights: ['Documented with abstract, system requirements and table design'],
    stack: ['Web App', 'MCQ Engine'],
  },
  {
    id: 'ip-radar',
    title: 'IP Radar Tracker',
    subtitle: 'Cyber-security style IP locator',
    category: 'Frontend',
    featured: false,
    icon: 'Radar',
    accent: '#34d399',
    short: 'Enter an IP address and watch a radar scan track it down.',
    description: 'A cyber-security style web page where you enter an IP address and a radar-scanner interface tracks and locates it. Delivered as a single HTML file.',
    highlights: ['Animated radar scanner UI', 'Single HTML file'],
    stack: ['HTML', 'CSS', 'JavaScript'],
  },
]

export const education = [
  {
    id: 'bsc',
    title: 'BSc Computer Science',
    place: 'University of Madras, Christ Arts and Science College, Kilachery',
    period: '2024 to 2027',
    location: 'Thiruvallur, Tamil Nadu',
    points: [
      'Coursework: Web Development, UI/UX Design, Artificial Intelligence, Database Management',
      'Also: Systems Programming, Internet Technology, Software Methodology, Computer Architecture',
    ],
  },
]

export const experience = [
  {
    id: 'sri-ram',
    title: 'Account Management Intern',
    place: 'Sri Ram Roofing',
    period: 'June 2026 to July 2026',
    location: 'Thiruvallur, Tamil Nadu',
    points: [
      'Maintained financial records, invoices, vouchers and account documents accurately.',
      'Organised files, prepared documents and supported daily office operations with the accounts team.',
      'Built communication, teamwork, time management and problem-solving skills in a real office.',
    ],
  },
]

export const achievements = [
  'Built full-stack web apps with MERN, MEAN and Flask, including REST APIs, authentication and MongoDB or MySQL.',
  'Integrated AI features: photo-based skin analysis, fake review detection and a Gemini-powered weather API.',
  'Designed a voice-based Windows assistant in Python with a wake word and both offline and online modes.',
]

export const freelance = {
  brand: 'ZCODERS',
  tagline: 'Freelance · Build · Grow',
  intro:
    'ZCODERS is my freelance studio. I take small and mid-size web projects from first sketch to a live site, and I stay around afterwards to fix and improve it.',
  introThird:
    "ZCODERS is Yogaselvam's freelance studio. He takes small and mid-size web projects from first sketch to a live site and stays around afterwards to fix and improve them.",
  services: [
    { icon: 'Layers', title: 'Websites and portfolios', text: 'Fast, responsive sites for people, colleges and small businesses.' },
    { icon: 'Server', title: 'Full-stack web apps', text: 'MEAN and MERN apps with login, dashboards, admin panels and databases.' },
    { icon: 'Brain', title: 'AI features', text: 'Chatbots, photo analysis, voice and Gemini-powered tools added to your product.' },
    { icon: 'Rocket', title: 'Launch and support', text: 'Deployment, fixes and small upgrades after the project goes live.' },
  ],
  process: [
    { title: 'Brief', text: 'You tell me what you need and who it is for.' },
    { title: 'Design and plan', text: 'I send a layout and a short plan with a timeline.' },
    { title: 'Build', text: 'You see working progress while it is built.' },
    { title: 'Launch', text: 'Deploy, hand over and keep improving.' },
  ],
}

// group: course | award | quiz. Image file: src/assets/certificates/<id>.webp
export const certificates = [
  {
    "id": "nodejs-mongodb-gold",
    "title": "AI Augmented Backend Development with Node.js and MongoDB (Gold)",
    "issuer": "FutureSkills Prime, Nasscom",
    "date": "Oct 2026",
    "group": "course"
  },
  {
    "id": "mean-intro",
    "title": "Introduction to MEAN Stack",
    "issuer": "Simplilearn SkillUp",
    "date": "Dec 2026",
    "group": "course"
  },
  {
    "id": "mean-web-dev",
    "title": "Web Development with the MEAN Stack",
    "issuer": "MindLuster",
    "date": "Dec 2026",
    "group": "course"
  },
  {
    "id": "rest-node-angular",
    "title": "RESTful API with Node and Angular",
    "issuer": "MindLuster",
    "date": "Dec 2026",
    "group": "course"
  },
  {
    "id": "cybersecurity-ibm",
    "title": "Getting Started with Cybersecurity",
    "issuer": "IBM SkillsBuild",
    "date": "Dec 2026",
    "group": "course"
  },
  {
    "id": "genai-ibm",
    "title": "Generative AI in Action",
    "issuer": "IBM SkillsBuild",
    "date": "Sep 2026",
    "group": "course"
  },
  {
    "id": "gcp-event-driven",
    "title": "Implement Event-Driven Messaging and Automation Workflows (skill badge)",
    "issuer": "Google Cloud",
    "date": "",
    "group": "course"
  },
  {
    "id": "ai-tools-novitech",
    "title": "AI Tools for Every Learner and Job Seeker",
    "issuer": "NoviTech R&D",
    "date": "Nov 2026",
    "group": "course"
  },
  {
    "id": "ai-claude-be10x",
    "title": "AI Tools and Claude Workshop",
    "issuer": "be10x",
    "date": "Nov 2026",
    "group": "course"
  },
  {
    "id": "uiux-novitech",
    "title": "UI/UX Design 30 Day MasterClass",
    "issuer": "NoviTech R&D",
    "date": "Sep 2026",
    "group": "course"
  },
  {
    "id": "ai-intro",
    "title": "Introduction to Artificial Intelligence",
    "issuer": "Simplilearn SkillUp",
    "date": "Jun 2026",
    "group": "course"
  },
  {
    "id": "java-spring",
    "title": "Introduction to Java Spring Framework 101",
    "issuer": "Simplilearn SkillUp",
    "date": "Jun 2026",
    "group": "course"
  },
  {
    "id": "copilot-365",
    "title": "Microsoft 365 Copilot Training for HR Professionals",
    "issuer": "Simplilearn SkillUp",
    "date": "Jun 2026",
    "group": "course"
  },
  {
    "id": "digital-app-stem",
    "title": "Digital Application Fundamentals (STEM)",
    "issuer": "FutureSkills Prime, Nasscom",
    "date": "Aug 2026",
    "group": "course"
  },
  {
    "id": "java-soft-skills",
    "title": "Java and Soft Skills",
    "issuer": "Bhumi, supported by Stellantis",
    "date": "May 2026",
    "group": "course"
  },
  {
    "id": "web-fundamentals",
    "title": "Fundamentals of Web Development",
    "issuer": "Naan Mudhalvan, Edunet",
    "date": "Nov 2025",
    "group": "course"
  },
  {
    "id": "web-designing",
    "title": "Web Designing",
    "issuer": "Christ Arts and Science College",
    "date": "Nov 2025",
    "group": "course"
  },
  {
    "id": "paper-2026",
    "title": "Paper Presentation, First Place",
    "issuer": "Zicomp Association, Christ College",
    "date": "Jul 2026",
    "group": "award"
  },
  {
    "id": "chess-2025",
    "title": "Chess, Second Place",
    "issuer": "Spikes 2K25 Sports Meet",
    "date": "Aug 2025",
    "group": "award"
  },
  {
    "id": "video-2025",
    "title": "Video Documentation, First Place",
    "issuer": "Salvo 2025 Culturals",
    "date": "Aug 2025",
    "group": "award"
  },
  {
    "id": "paper-2025",
    "title": "Paper Presentation",
    "issuer": "Zicomp Association, Christ College",
    "date": "Jul 2025",
    "group": "award"
  },
  {
    "id": "q-chandrayaan",
    "title": "Chandrayaan-3 Mahaquiz",
    "issuer": "MyGov, ISRO",
    "date": "",
    "group": "quiz"
  },
  {
    "id": "q-cyber",
    "title": "Cyber Security Awareness Quiz",
    "issuer": "MyGov, DSCI",
    "date": "",
    "group": "quiz"
  },
  {
    "id": "q-life",
    "title": "Lifestyle for Environment Quiz",
    "issuer": "MyGov, Ministry of Education",
    "date": "",
    "group": "quiz"
  },
  {
    "id": "q-mobility",
    "title": "Zero Pollution Mobility Quiz",
    "issuer": "MyGov, NITI Aayog",
    "date": "",
    "group": "quiz"
  },
  {
    "id": "q-adoption",
    "title": "Adoption Awareness Quiz",
    "issuer": "MyGov, CARA",
    "date": "",
    "group": "quiz"
  },
  {
    "id": "q-cyclones",
    "title": "Quiz on Cyclones",
    "issuer": "MyGov, IMD",
    "date": "",
    "group": "quiz"
  },
  {
    "id": "q-sign",
    "title": "Sign Languages Day Quiz",
    "issuer": "MyGov",
    "date": "2023",
    "group": "quiz"
  },
  {
    "id": "q-swachh",
    "title": "Swachh Bharat Mission Grameen Quiz",
    "issuer": "MyGov",
    "date": "",
    "group": "quiz"
  },
  {
    "id": "q-viksit",
    "title": "Viksit Bharat 2025 Quiz",
    "issuer": "MyGov",
    "date": "",
    "group": "quiz"
  }
]
