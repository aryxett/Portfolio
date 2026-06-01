export const personalInfo = {
  name: "Aryan Patil",
  title: "Student",
  subtitle: "Computer Science Student @ Sandip University",
  bio: "AI-driven full-stack developer passionate about building intelligent products that combine behavioral insights, real-time data, and meaningful user experiences.",
  github: "https://github.com/aryxett",
  linkedin: "https://www.linkedin.com/in/aryan-patil-626a8828b/",
  email: "patilaryan532@gmail.com",
  location: "Nashik, Maharashtra, India",
  cgpa: "8.36",
  leetcode: "200+",
  resumeUrl: "/aryan-resume.pdf",
};

export const skills = {
  languages: [
    { name: "C++", level: 82 },
    { name: "Python", level: 85 },
    { name: "Java", level: 78 },
    { name: "JavaScript", level: 88 },
    { name: "TypeScript", level: 80 },
    { name: "SQL", level: 78 },
  ],
  frontend: [
    { name: "React.js", level: 88 },
    { name: "Next.js", level: 85 },
    { name: "Flutter", level: 87 },
    { name: "Tailwind CSS", level: 88 },
    { name: "Framer Motion", level: 78 },
  ],
  backend: [
    { name: "FastAPI", level: 85 },
    { name: "Node.js", level: 82 },
    { name: "Express.js", level: 80 },
    { name: "REST APIs", level: 88 },
    { name: "JWT", level: 80 },
    { name: "Firebase", level: 75 },
  ],
  aiml: [
    { name: "OpenAI API", level: 85 },
    { name: "Azure OpenAI", level: 80 },
    { name: "Scikit-learn", level: 78 },
    { name: "Pandas / NumPy", level: 80 },
    { name: "Gemini AI", level: 75 },
  ],
  devops: [
    { name: "Docker", level: 78 },
    { name: "Git & GitHub", level: 90 },
    { name: "GCP", level: 80 },
    { name: "AWS", level: 75 },
    { name: "PostgreSQL", level: 82 },
    { name: "MongoDB", level: 80 },
  ],
  fundamentals: [
    { name: "DSA", level: 82 },
    { name: "OOP", level: 88 },
    { name: "OS", level: 75 },
    { name: "DBMS", level: 82 },
  ],
};

export const projects = [
  {
    id: 1,
    title: "NeuraCare",
    tagline: "AI Mental Wellness Platform",
    description:
      "A Cognitive Digital Twin that uses RandomForest ML to predict stress and burnout from 7 behavioral signals. Backed by a FastAPI + PostgreSQL REST API with 35+ endpoints deployed via Docker on Render, across a 23-screen Flutter app with bilingual (EN/HI) insights.",
    tech: ["Flutter", "FastAPI", "PostgreSQL", "Scikit-learn", "Azure OpenAI", "Docker"],
    features: [
      "Cognitive Digital Twin using RandomForest ML — predicts stress/burnout from 7 behavioral signals",
      "5-layer AI Suite: Correlation Engine, Pattern Discovery, Mental State Radar, GPT-4o-mini Therapy Chatbot with crisis detection",
      "FastAPI + PostgreSQL REST API with 35+ endpoints deployed via Docker on Render",
      "Real-time mood tracking dashboard with interactive charts (daily, weekly, monthly timelines)",
      "23-screen Flutter app with bilingual (EN/HI) insights and wellness scores",
    ],
    github: "https://github.com/aryxett/cognify-ai",
    live: "https://cognify-ai-jgmj.onrender.com",
    color: "green",
    architecture: [
      { label: "Frontend", value: "Flutter Mobile App" },
      { label: "Backend", value: "FastAPI + REST API" },
      { label: "Auth", value: "JWT Authentication" },
      { label: "Database", value: "PostgreSQL" },
      { label: "Deploy", value: "Render + Flutter" },
    ],
  },
  {
    id: 2,
    title: "CVNova",
    tagline: "AI-Powered Career & Resume Platform",
    description:
      "A full-featured AI career platform that goes beyond ATS scoring — it analyzes resumes against job descriptions, finds live job listings with salary data, generates tailored cover letters, and runs AI-powered mock interviews with real-time feedback.",
    tech: ["Python", "HTML", "CSS", "JavaScript", "OpenAI API"],
    features: [
      "ATS Resume Analyzer — calculates Resume Score, Job Match %, and Skill Gap with visual progress bars",
      "Live Job Board — fetches real job listings with salary ranges, company info, and apply links for 30+ roles",
      "AI Cover Letter Generator — creates personalized, JD-matched cover letters in seconds",
      "AI Mock Interview — role-specific Technical, Behavioral, and Project-Based questions with instant feedback",
      "Career Roadmap — personalized learning timeline with missing skills and resource recommendations",
    ],
    github: "https://github.com/aryxett/VitaForge-AI",
    live: "",
    color: "cyan",
    architecture: [
      { label: "Frontend", value: "HTML + CSS + JavaScript" },
      { label: "Backend", value: "Python (Flask / FastAPI)" },
      { label: "AI", value: "OpenAI API — Resume, Cover Letter, Interview" },
      { label: "Jobs", value: "Live Job Board + Salary Data API" },
      { label: "Deploy", value: "Web App" },
    ],
  },
  {
    id: 3,
    title: "PixelVerse",
    tagline: "AI Gaming Companion",
    description:
      "An AI Decision Engine using GPT-4o-mini to recommend games from a 500,000+ database via RAWG & Steam APIs based on mood, time, and device — with live pricing, discount data, and a Gamer Personality Profiler.",
    tech: ["Next.js", "React 19", "TypeScript", "MongoDB", "OpenAI API", "RAWG API", "Steam API"],
    features: [
      "AI Decision Engine using GPT-4o-mini — recommends games by mood, time & device from 500,000+ titles",
      "Live pricing & discount data fetched directly from Steam Storefront API",
      "Gamer Personality Profiler with AI-driven archetypes and scored metrics",
      "Next.js App Router with serverless APIs, MongoDB, and NextAuth.js (Google & Discord OAuth)",
      "Social wishlist & backlog tracker with cross-platform sync and personalized play-time estimates",
    ],
    github: "https://github.com/aryxett/pixel-verse",
    live: "",
    color: "violet",
    architecture: [
      { label: "Frontend", value: "Next.js 16 + React 19 + TypeScript" },
      { label: "Backend", value: "Next.js Serverless API Routes" },
      { label: "AI", value: "OpenAI GPT-4o-mini / GitHub Models" },
      { label: "Database", value: "MongoDB + games.json fallback" },
      { label: "Deploy", value: "Vercel + NextAuth.js v5" },
    ],
  },
  {
    id: 4,
    title: "ElderCare AI",
    tagline: "Smart Elder Care Companion",
    description:
      "An AI-powered Android app protecting 140M+ Indian seniors from digital fraud, monitoring their health, and keeping families connected — all through a natural Hindi voice interface with GPT-4o, Gemini 2.0 Flash, and a 97%+ accurate on-device SMS scam detector.",
    tech: ["Flutter", "FastAPI", "GPT-4o", "Gemini 2.0 Flash", "Scikit-learn", "Edge TTS", "SQLite"],
    features: [
      "AI Voice Doctor (Veda) — Hindi neural TTS, continuous conversation, emotion-aware health responses",
      "Hybrid SMS Scam Detector — 97%+ accuracy (TF-IDF + Logistic Regression) with on-device < 5ms classification",
      "Dynamic Risk Intelligence — real-time 0-100 risk score with spike detection and hourly decay",
      "Emergency SOS System — one-tap + shake-to-SOS with GPS, offline queue, and voice confirmation",
      "Guardian Dashboard — multi-elder monitoring, real-time alerts, AI weekly synopsis, and remote actions",
    ],
    github: "https://github.com/Prathameshkhairnarr/ElderCareAI",
    live: "",
    color: "amber",
    architecture: [
      { label: "Frontend", value: "Flutter 3.32 (Dart 3.8) — Android" },
      { label: "Backend", value: "FastAPI + Uvicorn (Render)" },
      { label: "AI", value: "GPT-4o + Gemini 2.0 Flash + Scikit-learn ML" },
      { label: "Voice", value: "Microsoft Edge TTS — hi-IN-SwaraNeural" },
      { label: "Database", value: "SQLAlchemy + SQLite" },
    ],
  },
];

export const education = [
  {
    degree: "B.Tech Computer Science & Engineering",
    institution: "Sandip University",
    period: "2023 – 2026",
    score: "CGPA: 8.36",
    type: "university",
    location: "Nashik, Maharashtra",
  },
  {
    degree: "Diploma in Information Technology",
    institution: "K.K. Wagh Polytechnic",
    period: "2020 – 2023",
    score: "Grade: B",
    type: "school",
    location: "Nashik, Maharashtra",
  },
];

export const experience = [
  {
    role: "Python Developer Intern",
    company: "YBI Foundation",
    period: "Jul 2024 – Aug 2024",
    location: "Remote, India",
    color: "green",
    points: [
      "Developed Python applications using OOP and modular design, improving system efficiency by 30% and reducing runtime errors by 35%.",
      "Built and integrated RESTful APIs with robust error handling, achieving a 99% success rate; automated workflows reducing manual processing by 40%.",
    ],
  },
  {
    role: "Web Developer Intern",
    company: "Sumago Infotech Pvt Ltd",
    period: "Jul 2022 – Aug 2022",
    location: "Remote, India",
    color: "cyan",
    points: [
      "Built full-stack web apps using HTML, CSS, JavaScript, and PHP; optimized assets reducing page load time by 25% and improving user engagement by 30%.",
      "Integrated MySQL-driven dynamic content with the backend team, improving data retrieval speed by 20% and enhancing app scalability.",
    ],
  },
];

export const achievements = [
  {
    title: "Google DevFest Nashik 2025",
    description: "Attended Google DevFest Nashik — a community-led developer conference by Google.",
    icon: "rocket",
    color: "cyan",
  },
  {
    title: "AI Internship — Codec Technologies",
    description: "Completed Artificial Intelligence Internship at Codec Technologies (2026).",
    icon: "code",
    color: "green",
  },
  {
    title: "Gen AI MasterMind Seminar",
    description: "Attended Outskill's Gen AI MasterMind Seminar (2025).",
    icon: "star",
    color: "violet",
  },
  {
    title: "Google Gen AI Academy 2.0",
    description: "Selected for Google's Generative AI Academy 2.0 program (2026).",
    icon: "trophy",
    color: "amber",
  },
];

export const certifications = [
  {
    title: "Hack2Skill Networking Track",
    issuer: "Google Cloud Platform",
    description: "Completed the Hack2Skill Networking Track on Google Cloud Platform (Jan 2026)",
    color: "cyan",
  },
  {
    title: "AI Internship",
    issuer: "Codec Technologies",
    description: "Completed Artificial Intelligence Internship at Codec Technologies (Jan 2026)",
    color: "green",
  },
  {
    title: "Solutions Architect Simulation",
    issuer: "Amazon Web Services",
    description: "Completed AWS Solutions Architect job simulation covering cloud architecture design (Nov 2025)",
    color: "amber",
  },
  {
    title: "50+ Google Cloud Skill Badges",
    issuer: "Google Cloud Platform",
    description: "Earned 50+ hands-on skill badges across Google Cloud Platform services (Jul 2025)",
    color: "violet",
  },
  {
    title: "Introduction to Artificial Intelligence",
    issuer: "Simplilearn",
    description: "Completed AI fundamentals course covering ML, deep learning, and AI applications (Jul 2025)",
    color: "green",
  },
  {
    title: "Generative AI MasterMinds",
    issuer: "OUTSKILL",
    description: "Attended Generative AI MasterMinds seminar on LLMs, prompt engineering, and GenAI tools (Nov 2024)",
    color: "cyan",
  },
];

export const navLinks = [
  { label: "Home", href: "hero" },
  { label: "Projects", href: "projects" },
  { label: "Skills", href: "skills" },
  { label: "Education", href: "education" },
  { label: "Contact", href: "contact" },
];