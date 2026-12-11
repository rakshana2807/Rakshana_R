export interface Project {
  id: string;
  number: string;
  title: string;
  fullTitle?: string;
  category: string;
  description: string;
  highlights: string[];
  role: string;
  technologies?: string[];
  liveUrl?: string;
  githubUrl?: string;
  isOngoing?: boolean;
  themeColor: string;
  accentGradient: string;
  accentBorder: string;
}

export interface Certification {
  id: string;
  number: string;
  title: string;
  issuer: string;
  dateOrDuration?: string;
  professor?: string;
  achievements?: string[];
  score?: string;
  assignmentScore?: string;
  proctoredExamScore?: string;
  badge?: string;
  isTopAchievement?: boolean;
  isLatestFeatured?: boolean;
  category: 'Design' | 'AI & Data' | 'Cloud & Web' | 'Competitive' | 'Programming';
  rollNo?: string;
  totalCandidates?: string;
  certificateImage?: string;
  achievementText?: string;
  verificationUrl?: string;
  simulationType?: string;
  status?: string;
  description?: string;
  skills?: string[];
}

export interface SkillCategory {
  id: string;
  name: string;
  tagline: string;
  iconName: string;
  skills: {
    name: string;
    level?: string;
    highlight?: boolean;
  }[];
}

export interface ExperienceItem {
  position: string;
  organization: string;
  duration: string;
  role: string;
  description: string;
  highlights: string[];
  location?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  duration: string;
  location: string;
  description: string;
  highlights?: string[];
}

export interface CourseItem {
  name: string;
  issuer: string;
  duration: string;
}

export interface LanguageItem {
  name: string;
  level: string;
}

export const PORTFOLIO_DATA = {
  personal: {
    name: "RAKSHANA R.",
    shortName: "Rakshana",
    initials: "RR",
    avatarUrl: "/rakshana.png",
    dob: "28-12-2007",
    gender: "Female",
    titles: [
      "IT - STUDENT",
      "UI/UX DESIGNER",
      "FRONTEND DEVELOPER"
    ],
    headline: "I DESIGN THE VISION.\nI CODE THE EXPERIENCE.",
    supportingSubheadline: "I transform creative ideas into immersive digital experiences.",
    introParagraph:
      "I'm Rakshana R., an Information Technology student at Bannari Amman Institute of Technology passionate about crafting visually stunning, interactive, and user-centered digital products. I combine thoughtful design with modern frontend technologies to create experiences that are not just functional, but memorable.",
    statusBadge: "Available for Internships & Projects",
    location: "Coimbatore, Tamil Nadu, India",
    email: "rakshanarajagopal93@gmail.com",
    phone: "+91 6379290608",
    resumeUrl: "/resume.pdf",
    profiles: {
      linkedin: "https://linkedin.com/in/rakshana-rajagopal",
      github: "https://github.com/rakshana2807",
      leetcode: "https://leetcode.com/u/RAKSHANA_RAJAGOPAL/"
    },
    languages: [
      { name: "Tamil", level: "Native language" },
      { name: "English", level: "Conversational" },
      { name: "German", level: "Beginner-level" }
    ] as LanguageItem[],
    courses: [
      { name: "The Joy of Computing Using Python", issuer: "NPTEL (IIT Madras)", duration: "Jul–Oct 2026 • 96% Elite 🏆" },
      { name: "User Interface Design", issuer: "NPTEL (IIT Roorkee)", duration: "01/2026 – 02/2026 • Elite + Silver" },
      { name: "Git & GitHub – Master Version Control", issuer: "Scholarhat", duration: "Completed" }
    ] as CourseItem[],
    interests: ["Web Development", "UI/UX Design"]
  },

  about: {
    heading: "Designing Experiences. Building Possibilities.",
    paragraphs: [
      "I'm a passionate Information Technology student with a strong interest in UI/UX design and frontend development.",
      "I enjoy transforming ideas into engaging digital experiences through creative interfaces, smooth interactions, and thoughtful user experiences.",
      "With a foundation in design and web development, I focus on building modern, responsive, and visually appealing applications that balance creativity with functionality.",
      "I'm continuously exploring new technologies, experimenting with interactive design, and pushing my creative boundaries to become a better designer and developer.",
      "My goal is to create digital products that combine innovation, usability, and impactful visual design."
    ],
    metrics: [
      { label: "Featured Projects", value: "06", detail: "Interactive & Systems" },
      { label: "Credentials & Badges", value: "10+", detail: "NPTEL Elite (96%) & Silver" },
      { label: "Academic Journey", value: "B.Tech IT", detail: "Bannari Amman Inst." },
      { label: "Design Principle", value: "User-Centered", detail: "Aesthetic + Performance" }
    ]
  },

  skillCategories: [
    {
      id: "uiux",
      name: "UI/UX DESIGN",
      tagline: "Human-centered interfaces, intuitive flows & wireframes",
      iconName: "Palette",
      skills: [
        { name: "User Interface Design", level: "Advanced", highlight: true },
        { name: "User Experience Design", level: "Advanced", highlight: true },
        { name: "Wireframing", level: "Proficient" },
        { name: "Prototyping", level: "Proficient", highlight: true },
        { name: "Visual Design", level: "Advanced" },
        { name: "Responsive Design", level: "Advanced" },
        { name: "Figma", level: "Tool of Choice", highlight: true }
      ]
    },
    {
      id: "frontend",
      name: "FRONTEND DEVELOPMENT",
      tagline: "Modern responsive code, interactive components & frameworks",
      iconName: "Code2",
      skills: [
        { name: "HTML5", level: "Semantic Mastery" },
        { name: "CSS3", level: "Modern Flex/Grid/Motion" },
        { name: "JavaScript", level: "ES6+ Interactive Logic", highlight: true },
        { name: "React", level: "Component Architecture", highlight: true },
        { name: "Responsive Web Development", level: "Mobile-First" },
        { name: "Interactive UI Development", level: "Motion & Depth", highlight: true }
      ]
    },
    {
      id: "programming",
      name: "PROGRAMMING",
      tagline: "Algorithmic thinking, robust logic & problem solving",
      iconName: "Terminal",
      skills: [
        { name: "Python", level: "Applied Scripting & AI", highlight: true },
        { name: "C++", level: "Core Problem Solving" },
        { name: "Data Structures and Algorithms", level: "Analytical Foundation", highlight: true }
      ]
    },
    {
      id: "backend",
      name: "BACKEND FUNDAMENTALS",
      tagline: "Connecting client experiences to structured data layers",
      iconName: "Database",
      skills: [
        { name: "API Integration", level: "RESTful Endpoints", highlight: true },
        { name: "Database Fundamentals", level: "Relational & Document" },
        { name: "Application Data Management", level: "State & Persistence" }
      ]
    },
    {
      id: "creative",
      name: "CREATIVE & TECHNICAL STRENGTHS",
      tagline: "Synthesizing strategic thinking with execution velocity",
      iconName: "Sparkles",
      skills: [
        { name: "Design Thinking", level: "Process Driven", highlight: true },
        { name: "Problem Solving", level: "Analytical" },
        { name: "Interactive Design", level: "Micro-interactions", highlight: true },
        { name: "AI-Assisted Development", level: "Modern Tooling", highlight: true },
        { name: "User-Centered Design", level: "Core Philosophy" }
      ]
    }
  ] as SkillCategory[],

  projects: [
    {
      id: "royalcafe-connect",
      number: "01",
      title: "ROYALCAFE CONNECT",
      fullTitle: "RoyalCafe Connect — Smart Café Management Platform & Wi-Fi Portal",
      category: "Web Development / UI Design",
      description:
        "RoyalCafe Connect is a smart café management platform and Wi-Fi portal experience designed to provide users with a visually appealing and seamless digital interaction. The project focuses on elegant interface design, intuitive navigation, and a refined user experience.",
      highlights: [
        "Smart café management platform",
        "Modern café-inspired UI",
        "User-friendly Wi-Fi portal experience",
        "Responsive interface design",
        "Elegant maroon and gold visual theme"
      ],
      role: "UI/UX Design and Frontend Development",
      liveUrl: "https://royalcafe-connect.vercel.app/",
      themeColor: "#b91c1c",
      accentGradient: "from-amber-600 via-rose-700 to-amber-900",
      accentBorder: "border-amber-500/30"
    },
    {
      id: "workhub",
      number: "02",
      title: "WORKHUB",
      fullTitle: "WorkHub — Collaborative Workspace & Productivity Platform",
      category: "Web Application / Booking System",
      description:
        "WorkHub is a collaborative workspace and productivity platform featuring co-working space booking and desk management. The platform simplifies reservations and desk allocation through an intuitive digital dashboard.",
      highlights: [
        "Collaborative workspace & productivity platform",
        "Workspace booking interface",
        "Desk management system",
        "Desk availability visualization",
        "User-friendly dashboard"
      ],
      role: "UI/UX Design and Web Development",
      themeColor: "#3b82f6",
      accentGradient: "from-blue-600 via-indigo-600 to-cyan-500",
      accentBorder: "border-blue-500/30"
    },
    {
      id: "mixora",
      number: "03",
      title: "MIXORA",
      fullTitle: "MIXORA — Interactive Bubble Tea Customization Platform",
      category: "Interactive Web Experience",
      description:
        "MIXORA is an interactive bubble tea customization platform that allows users to personalize their drinks through a creative and engaging digital experience. The project combines playful visual design with interactive customization functionality.",
      highlights: [
        "Interactive bubble tea customization",
        "Personalized drink selection",
        "AI Taste Matcher concept",
        "Engaging user interface",
        "Responsive web experience"
      ],
      role: "UI/UX Design and Frontend Development",
      liveUrl: "https://mixora-v01-coral.vercel.app/index.html",
      themeColor: "#ec4899",
      accentGradient: "from-pink-500 via-purple-600 to-rose-400",
      accentBorder: "border-pink-500/30"
    },
    {
      id: "mindtwin-ai",
      number: "04",
      title: "MINDTWIN AI",
      fullTitle: "MindTwin AI — AI-Powered Mood & Voice Check-In Assistant",
      category: "Artificial Intelligence / Mental Wellness",
      description:
        "MindTwin AI is an AI-powered mental wellness application designed to provide personalized emotional wellbeing support through a digital twin experience. The application focuses on voice check-ins, mood tracking, and an intelligent companion.",
      highlights: [
        "AI-powered mood & voice check-in assistant",
        "Personalized digital twin experience",
        "AI-powered emotional intelligence",
        "Mood check-ins and wellness tracking",
        "Adaptive wellness recommendations"
      ],
      role: "UI/UX Design and Application Development",
      isOngoing: true,
      themeColor: "#a855f7",
      accentGradient: "from-purple-600 via-indigo-500 to-teal-400",
      accentBorder: "border-purple-500/30"
    },
    {
      id: "vision-hack",
      number: "05",
      title: "VISION HACK",
      fullTitle: "Vision Hack — AI-Powered Real-Time Object Detection",
      category: "AI / Computer Vision",
      description:
        "Vision Hack is an object detection project focused on identifying and detecting objects from visual inputs in real-time using computer vision techniques. The project explores the application of artificial intelligence in visual recognition.",
      highlights: [
        "AI-powered real-time object detection",
        "Visual object recognition",
        "Computer vision pipelines",
        "High-performance detection models"
      ],
      role: "AI / Project Development",
      themeColor: "#06b6d4",
      accentGradient: "from-cyan-500 via-sky-600 to-blue-700",
      accentBorder: "border-cyan-500/30"
    },
    {
      id: "study-mate-ai",
      number: "06",
      title: "STUDY MATE AI",
      fullTitle: "Study Mate AI — Student Productivity & Learning Companion",
      category: "UI/UX Design / AI Education",
      description:
        "Study Mate AI is a UI/UX design concept for an AI-powered student productivity and learning companion. The interface is designed to make studying more organized, interactive, and engaging.",
      highlights: [
        "AI study companion interface",
        "Student-focused dashboard",
        "Study planner UI concept",
        "Modern and intuitive design",
        "AI-powered learning experience concept"
      ],
      role: "UI/UX Designer",
      themeColor: "#10b981",
      accentGradient: "from-emerald-500 via-teal-600 to-cyan-500",
      accentBorder: "border-emerald-500/30"
    }
  ] as Project[],

  certifications: [
    {
      id: "nptel-python",
      number: "01",
      title: "The Joy of Computing Using Python",
      issuer: "NPTEL • Indian Institute of Technology Madras",
      dateOrDuration: "JUL-OCT 2026 (12 week course)",
      professor: "Prof. Andrew Thangaraj & Prof. Vignesh Muthuvijayan",
      achievements: [
        "Elite Certification with 96% Consolidated Score",
        "Online Assignments: 24.91 / 25",
        "Proctored Exam: 70.5 / 75",
        "Top Performer among 29,349 Registered Candidates",
        "Funded by Ministry of Education (MoE), Govt. of India"
      ],
      score: "96% Consolidated (Elite)",
      assignmentScore: "24.91 / 25",
      proctoredExamScore: "70.5 / 75",
      rollNo: "NPTEL26CS136S1272103029",
      totalCandidates: "29,349 Candidates Registered",
      badge: "96% Score 🏆",
      isTopAchievement: true,
      isLatestFeatured: true,
      category: "Programming",
      certificateImage: "/certificates/nptel-python.jpg",
      achievementText: "I'm delighted to share that I have successfully completed the NPTEL course 'The Joy of Computing Using Python' with an outstanding score of 96%."
    },
    {
      id: "nptel-ui",
      number: "02",
      title: "NPTEL — User Interface Design",
      issuer: "Indian Institute of Technology Roorkee",
      dateOrDuration: "Jan-Feb 2026 (4 week course)",
      professor: "Prof. Kaushik Ghosh & Prof. Ranjana Pathania",
      achievements: [
        "Elite Certification with 87% Consolidated Score",
        "Awarded Topper 5% Performer Distinction",
        "Online Assignments: 23.25 / 25",
        "Proctored Exam: 64.13 / 75",
        "Total 628 Certified Candidates",
        "Funded by Ministry of Education (MoE), Govt. of India"
      ],
      score: "87% Consolidated (Elite)",
      assignmentScore: "23.25 / 25",
      proctoredExamScore: "64.13 / 75",
      rollNo: "NPTEL26AR15S653707235",
      totalCandidates: "628 Candidates Certified",
      badge: "Top 5% Topper 🏆",
      isTopAchievement: true,
      category: "Design",
      certificateImage: "/certificates/nptel-ui.jpg"
    },
    {
      id: "thiranex-internship-cert",
      number: "03",
      title: "UI/UX Designing Internship",
      issuer: "Thiranex EduTech LLP",
      dateOrDuration: "04 May 2026 – 03 Jun 2026",
      professor: "Hariharan M, Founder & CEO",
      achievements: [
        "Practical Hands-on UI/UX Design Exposure",
        "User-Centered Design Methodology & Usability",
        "Verified Certificate ID: THX-MAY226-3546",
        "MSME Registration: UDYAM-TN-02-0512885"
      ],
      rollNo: "THX-MAY226-3546",
      badge: "Verified Internship",
      isTopAchievement: true,
      category: "Design",
      certificateImage: "/certificates/thiranex-internship.png"
    },
    {
      id: "cisco-html",
      number: "04",
      title: "HTML Essentials",
      issuer: "Cisco Networking Academy, BIT",
      dateOrDuration: "Completed on 14 Feb 2026",
      professor: "Prabhu P S, Instructor, BIT",
      achievements: [
        "Semantic HTML5 & Web Standards Structure",
        "Cisco Networking Academy Program",
        "JS Institute Open Education & Development Group"
      ],
      badge: "Cisco Certified",
      category: "Cloud & Web",
      certificateImage: "/certificates/cisco-html.jpg"
    },
    {
      id: "ibm-ai-data",
      number: "05",
      title: "IBM Z Day 2025 — AI & Data",
      issuer: "IBM",
      dateOrDuration: "Issued on 03 Dec 2025",
      achievements: [
        "Enterprise AI Architecture & Open Infrastructure",
        "Data Workflows & Cloud System Pipelines",
        "Digital Credential Authenticated on Credly"
      ],
      verificationUrl: "https://www.credly.com/go/VrHCDVoe",
      badge: "Credly Verified",
      category: "AI & Data",
      certificateImage: "/certificates/ibm-ai-data.png"
    },
    {
      id: "google-llm",
      number: "06",
      title: "Introduction to Large Language Models",
      issuer: "Google Cloud",
      achievements: [
        "Large Language Models & GenAI Foundations",
        "Prompt Engineering Foundations & Architecture",
        "Google Cloud Completion Badge Earned"
      ],
      badge: "Google Cloud Badge",
      category: "AI & Data",
      certificateImage: "/certificates/google-llm.png"
    },
    {
      id: "leetcode-navigator",
      number: "07",
      title: "LeetCode — Data Navigator Badge",
      issuer: "LeetCode",
      achievements: [
        "Mastering Data Query & Advanced Manipulation",
        "Navigating Tables & Relational Schema Logic",
        "Algorithmic Data Retrieval & Precision Insights"
      ],
      badge: "Data Navigator 🏆",
      isTopAchievement: true,
      category: "Competitive",
      certificateImage: "/certificates/leetcode-navigator.png"
    },
    {
      id: "nasscom-data",
      number: "08",
      title: "Acquiring Data",
      issuer: "FutureSkills Prime & NASSCOM IT-ITeS SSC",
      dateOrDuration: "Issued on 19 Mar 2026",
      professor: "Dr. Abhilasha Gaur, CEO, IT-ITeS SSC NASSCOM",
      achievements: [
        "Data Ingestion & Sourcing Standards",
        "Competency Standards by IT-ITeS Sector Skills Council",
        "Collaboration with Industry & Ministry of Electronics and IT (MeitY)"
      ],
      badge: "NASSCOM Certified",
      category: "AI & Data",
      certificateImage: "/certificates/nasscom-data.jpg"
    },
    {
      id: "git-github",
      number: "09",
      title: "Git & GitHub Course — Master Version Control",
      issuer: "ScholarHat",
      dateOrDuration: "Issued on 13 Jan 2026",
      professor: "Shailendra Chauhan (Founder & CEO, ScholarHat)",
      achievements: [
        "Branching Strategies & Collaborative Workflows",
        "Version Control Systems & Git CLI Mastery",
        "Verified Certificate ID: 3NWQ130126"
      ],
      rollNo: "3NWQ130126",
      verificationUrl: "https://www.scholarhat.com/certificate/verify",
      badge: "ScholarHat Certified",
      category: "Cloud & Web",
      certificateImage: "/certificates/git-github.png"
    },
    {
      id: "deloitte-data-analytics",
      number: "10",
      title: "Deloitte Australia – Data Analytics Job Simulation",
      issuer: "Forage",
      simulationType: "Virtual Job Simulation",
      dateOrDuration: "December 11, 2026",
      status: "Completed",
      score: "100% (10/10)",
      badge: "Virtual Job Simulation",
      isTopAchievement: true,
      category: "AI & Data",
      description:
        "Successfully completed a virtual job simulation involving practical tasks in Data Analysis and Forensic Technology.",
      achievements: [
        "Analysed manufacturing telemetry data to identify factory downtime and machine breakdown patterns.",
        "Created interactive data visualisations and dashboards using Tableau.",
        "Used Microsoft Excel to classify equality scores and derive business insights.",
        "Explored forensic technology concepts through practical business scenarios."
      ],
      skills: [
        "Data Analysis",
        "Data Visualization",
        "Tableau",
        "Microsoft Excel",
        "Forensic Technology",
        "Business Analysis"
      ],
      certificateImage: "/certificates/deloitte-data-analytics.jpg"
    },
  ] as Certification[],

  keyAchievements: [
    {
      title: "NPTEL The Joy of Computing Using Python — 96% (Elite 🏆)",
      detail: "Conducted by IIT Madras (96% Consolidated Score out of 29,349 registered candidates)"
    },
    {
      title: "NPTEL UI Design Elite + Silver",
      detail: "Conducted by IIT Roorkee (87% Overall, 93% Assignment Score)"
    },
    {
      title: "LeetCode Data Navigator Badge",
      detail: "Recognized for consistent algorithmic competence and data navigation"
    }
  ],

  experience: [
    {
      position: "UI/UX DESIGNING INTERN",
      organization: "Thiranex EduTech LLP",
      duration: "May 2026 – June 2026",
      role: "UI/UX Designer Intern",
      description:
        "Worked as a UI/UX Designing Intern, gaining practical exposure to user interface design and user experience principles.",
      highlights: [
        "Worked on UI/UX design activities",
        "Applied user-centered design principles",
        "Focused on creating visually appealing interfaces",
        "Developed practical design skills",
        "Gained exposure to design workflows",
        "Strengthened visual design and usability knowledge"
      ]
    }
  ] as ExperienceItem[],

  education: [
    {
      degree: "Bachelor of Technology — Information Technology",
      institution: "Bannari Amman Institute of Technology",
      duration: "August 2025 – July 2029",
      location: "Erode, Tamil Nadu, India",
      description:
        "Currently pursuing a B.Tech in Information Technology, building a strong foundation in programming, data structures and algorithms, and problem-solving. Actively developing technical skills through coding practice and hands-on projects.",
      highlights: [
        "Focus on Frontend Engineering & Creative UI/UX Design",
        "Strong foundation in C++, Python, Data Structures & Algorithms",
        "Building production-grade interactive digital products"
      ]
    }
  ] as EducationItem[],

  resume: {
    heading: "Explore My Resume",
    description:
      "Want to know more about my skills, projects, and experience? Download my resume to explore my technical expertise, creative work, certifications, and professional journey.",
    cta: "Download Resume",
    secondaryCta: "Preview Document"
  },

  contact: {
    heading: "Let's Create Something Extraordinary.",
    description:
      "I'm always excited to explore new ideas, collaborate on creative projects, and connect with people who share a passion for technology and design. Have an opportunity or an interesting idea? Let's connect and bring it to life. Let's build something remarkable together!"
  },

  footer: {
    name: "RAKSHANA R.",
    titles: "UI/UX DESIGNER • FRONTEND DEVELOPER",
    motto: "Designed and Developed with Creativity and Code.",
    copyright: "© 2026 Rakshana R. All Rights Reserved."
  }
};

