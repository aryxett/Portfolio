export const personalInfo = {
  name: "Aryan Patil",
  title: "Student",
  subtitle: "Computer Science Student @ Sandip University",
  bio: "AI-driven full-stack developer passionate about building intelligent products that combine behavioral insights, real-time data, and meaningful user experiences.",
  github: "https://github.com/aryxett",
  linkedin: "https://www.linkedin.com/in/aryan-patil-626a8828b/",
  email: "patilaryan532@gmail.com",
  location: "Nashik, Maharashtra, India",
  cgpa: "9.00",
  leetcode: "200+",
  resumeUrl: "https://drive.google.com/file/d/1fVdUdEBGBuCbwpl8ccYj-lSiYohntv7l/view?usp=drive_link",
};

export const skills = {
  languages: [
    { name: "C", level: 80 },
    { name: "Dart", level: 88 },
    { name: "JavaScript", level: 85 },
    { name: "Python", level: 82 },
    { name: "SQL", level: 78 },
  ],
  web: [
    { name: "HTML/CSS", level: 90 },
    { name: "Flutter", level: 88 },
    { name: "FastAPI", level: 80 },
    { name: "Tailwind CSS", level: 85 },
    { name: "Bootstrap", level: 78 },
    { name: "JSON Handling", level: 82 },
  ],
  databases: [
    { name: "PostgreSQL", level: 80 },
    { name: "MySQL", level: 78 },
  ],
  tools: [
    { name: "Git & GitHub", level: 88 },
    { name: "Antigravity", level: 80 },
    { name: "Postman", level: 85 },
    { name: "Render", level: 75 },
  ],
  fundamentals: [
    { name: "DSA", level: 80 },
    { name: "OOP", level: 85 },
    { name: "OS", level: 75 },
    { name: "DBMS", level: 82 },
  ],
  specialization: [
    { name: "AI-Powered Applications", level: 85 },
    { name: "Mental Wellness Technology", level: 82 },
    { name: "Full-Stack Mobile Dev", level: 88 },
    { name: "Real-Time Data Processing", level: 80 },
  ],
};

export const projects = [
  {
    id: 1,
    title: "Cognify AI",
    tagline: "Cognitive Digital Twin for Mental Wellness",
    description:
      "An intelligent mental wellness application that analyzes user behavior such as sleep, screen time, and mood to detect stress patterns and provide personalized insights. It combines AI-driven analytics with a therapy assistant to help users understand and improve their mental health.",
    tech: ["Flutter", "FastAPI", "PostgreSQL", "OpenAI", "REST APIs", "Fitbit API"],
    features: [
      "Daily Mood Tracking System for behavioral data collection",
      "AI-based Pattern Detection Engine for stress triggers",
      "Behavioral Correlation Analysis (sleep, screen time, activity vs mood)",
      "Cognitive Stress Simulator for future stress prediction",
      "AI Therapy Assistant with contextual mood-aware responses",
    ],
    github: "https://github.com/aryxett/cognify-ai",
    live: "https://cognify-ai-jgmj.onrender.com",
    color: "green",
    architecture: {
      frontend: "Flutter Mobile App",
      backend: "FastAPI + REST API",
      auth: "JWT Authentication",
      database: "PostgreSQL",
      deploy: "Render + Flutter",
    },
  },
  {
    id: 2,
    title: "VitaForge AI",
    tagline: "Resume Optimization Platform",
    description:
      "An intelligent, AI-powered resume analysis tool that calculates ATS scores, identifies skill gaps, generates career roadmaps, and creates personalized interview questions.",
    tech: ["Python", "CSS", "HTML", "JavaScript"],
    features: [
      "Visual Dashboard with real-time progress bars for Resume Score, Job Match, and Skill Gap",
      "Career Roadmap with personalized learning timeline based on missing skills",
      "AI Interview Prep with tailored Technical, Project-Based, and Behavioral questions",
      "JD Matching with detailed analysis of resume against any job description",
      "30+ Job Roles with specialized analysis and custom role support",
    ],
    github: "https://github.com/aryxett/VitaForge-AI",
    live: "",
    color: "cyan",
    architecture: {
      frontend: "HTML + CSS + JavaScript",
      backend: "Python",
      database: "Local Storage",
      ai: "AI-Powered Analysis",
      deploy: "Web App",
    },
  },
];

export const education = [
  {
    degree: "B.Tech Computer Science & Engineering",
    institution: "Sandip University",
    period: "2023 – 2026",
    score: "CGPA: 9.00",
    type: "university",
    location: "Nashik, Maharashtra",
  },
  {
    degree: "Diploma in Information Technology",
    institution: "K.K. Wagh Polytechnic",
    period: "2020 – 2023",
    score: "75%",
    type: "school",
    location: "Nashik, Maharashtra",
  },
  {
    degree: "Secondary (X) – SSC",
    institution: "Cygnet Public School",
    period: "2020",
    score: "83%",
    type: "school",
    location: "Pune, Maharashtra",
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
    title: "Python Internship",
    issuer: "YBI Foundation",
    description: "Completed Python programming internship with hands-on project development (2024)",
    color: "green",
  },
  {
    title: "Google Cloud Skills Labs",
    issuer: "Google Cloud",
    description: "Completed 50+ hands-on skills labs on Google Cloud platform (2025)",
    color: "cyan",
  },
  {
    title: "Gen AI Academy 2.0",
    issuer: "Google",
    description: "Generative AI training program covering LLMs, prompt engineering, and AI applications (2026)",
    color: "violet",
  },
];

export const navLinks = [
  { label: "Home", href: "hero" },
  { label: "Projects", href: "projects" },
  { label: "Skills", href: "skills" },
  { label: "Education", href: "education" },
  { label: "Contact", href: "contact" },
];