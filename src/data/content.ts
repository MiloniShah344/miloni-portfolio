// All site content lives here. Edit this file to update the portfolio.

export type Project = {
  name: string;
  tagline: string;
  features: string[];
  tech: string[];
  /** Leave undefined until the link exists; a placeholder is shown instead. */
  github?: string;
  // demo?: string;
  badge?: string;
};

export const profile = {
  name: "Miloni Shah",
  title: "Associate Software Engineer",
  location: "Ahmedabad, Gujarat, India",
  email: "mmshah0304@gmail.com",
  phone: "+91 9913001803",
  linkedin: "https://www.linkedin.com/in/miloni-shah-63014324b",
  github: "https://github.com/MiloniShah344",
  resumeFile: "/Miloni_Shah_Resume.pdf",
  // Set after deploying, e.g. "https://miloni-shah.vercel.app" (enables sitemap + canonical URL).
  siteUrl: "" as string,
  headline: "Backend-focused engineer building reliable, well-structured web applications.",
  summary:
    "Associate Software Engineer with professional experience in backend development and full-stack web applications. Experienced in NestJS, TypeORM, PostgreSQL, Node.js, MongoDB and REST API development. Skilled in database modelling, multi-tenant architecture, role-based access control and enterprise application development. Interested in building reliable software solutions and continuously improving technical skills.",
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const primaryStrengths = ["NestJS", "TypeORM", "PostgreSQL", "Auth0"];

export const skills: { category: string; items: string[] }[] = [
  { category: "Backend", items: ["NestJS", "Node.js", "Express.js", "TypeScript", "REST APIs", "TypeORM"] },
  { category: "Database", items: ["PostgreSQL", "MongoDB", "SQL", "Supabase"] },
  { category: "Authentication", items: ["Auth0", "Universal Login", "RBAC", "Database Connections", "Email Workflows"] },
  { category: "Frontend", items: ["React.js", "Next.js (Basic)", "JavaScript", "HTML5", "CSS3", "Bootstrap", "Material UI"] },
  { category: "Tools", items: ["Git", "GitHub", "Postman", "Jira", "VS Code", "Swagger"] },
  { category: "Deployment", items: ["Vercel", "Render", "Railway"] },
];

export const experience = [
  {
    role: "Associate Software Engineer",
    company: "MediaNV",
    location: "Ahmedabad",
    period: "March 2025 – Present",
    points: [
      "Developed and maintained backend APIs using NestJS, TypeORM and PostgreSQL.",
      "Contributed to multi-tenant architecture and RBAC implementation.",
      "Built and enhanced a support ticket management system.",
      "Created Functional Specification Documents (FSDs), API contracts and technical documentation.",
      "Implemented and integrated Auth0 authentication, including Universal Login, RBAC, Actions, Triggers, database connections and email workflows.",
      "Collaborated with Product, Frontend, QA and Engineering teams using Jira and Agile methodologies.",
    ],
  },
];

export const projects: Project[] = [
  {
    name: "LifeOS",
    tagline: "Personal Productivity & Habit Tracking Platform",
    features: [
      "Task management, habit tracking, mood monitoring and personal analytics.",
      "Authentication, streak tracking, gamification and productivity dashboards.",
    ],
    tech: ["Next.js", "NestJS", "PostgreSQL", "TypeORM", "Supabase"],
    github: "https://github.com/MiloniShah344/LifeOS",
  },
  {
    name: "Momentum",
    tagline: "Fitness & Workout Tracking Application",
    features: [
      "Workout logging, activity monitoring, streaks and fitness goals.",
      "Authentication, workout management and achievement systems.",
    ],
    tech: ["Next.js", "NestJS", "PostgreSQL", "TypeORM", "Supabase"],
    github: "https://github.com/MiloniShah344/Momentum",
  },
  {
    name: "ReadFlow+",
    tagline: "Reading Habit & Progress Tracking Platform",
    features: [
      "Book management, reading progress, streaks and achievements.",
      "Secure authentication and personalised dashboards.",
    ],
    tech: ["Next.js", "NestJS", "PostgreSQL", "TypeORM", "Supabase"],
    github: "https://github.com/MiloniShah344/Readflow-Plus",
  },
  {
    name: "FilmCocoon",
    tagline: "Director Portfolio & Business Website",
    // badge: "Live client project",
    features: [
      "Developed and deployed a responsive portfolio website for a film director.",
      "Integrated contact and email functionality.",
      "Worked directly with the client to understand requirements.",
    ],
    tech: ["MERN Stack"],
    github: "https://github.com/MiloniShah344/Filmcocoon",
  },
  {
    name: "Connecting Goodness",
    tagline: "Community Service Platform",
    features: [
      "Full-stack platform connecting NGOs, volunteers and donors.",
      "Secure authentication, volunteer tracking and donation management.",
      "Automatic PDF receipt generation.",
      "Responsive interface using Material UI.",
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/MiloniShah344/Community-Service-Platform",
  },
];

export const education = [
  {
    degree: "Bachelor of Technology (B.Tech)",
    field: "Computer Science Engineering",
    school: "Indus University",
    period: "2021–2025",
    score: "CGPA: 9.85",
  },
  {
    degree: "Higher Secondary Education (HSC)",
    field: "",
    school: "Prakash Higher Secondary School",
    period: "2020–2021",
    score: "Percentage: 82.6%",
  },
];

export const certifications = ["MERN Stack", "Postman API Fundamentals", "Python Programming", "AWS Cloud Computing"];
