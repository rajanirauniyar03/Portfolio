export type SkillCategory =
  | "Programming Languages"
  | "Web Development"
  | "Databases"
  | "Data Analytics & Visualization"
  | "Business Analysis"
  | "Professional Skills";

export interface SkillGroup {
  category: SkillCategory;
  shortLabel: string;
  description: string;
  items: string[];
}

export interface EducationItem {
  institution: string;
  location?: string;
  degree: string;
  period: string;
  metricLabel: string;
  metricValue: string;
  monogram: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  locationNote: string;
  summary: string;
  highlights: Array<{
    text: string;
    metric?: string;
  }>;
  tags: string[];
}

export interface ProjectItem {
  id: "medibook" | "campus-portal" | "prison-management";
  index: string;
  title: string;
  subtitle: string;
  tag: string;
  summary: string;
  stack: string[];
  roleLabel: string;
  keyCountLabel: string;
  repoUrl: string | null;
  liveUrl: string | null;
  bullets: string[];
  roles: Array<{
    name: string;
    responsibility: string;
    focusAreas: string[];
  }>;
  workflows: string[];
  architectureNote: string;
}

export interface AchievementItem {
  rank: string;
  event: string;
  organizer: string;
  year: string;
  detail: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  score?: string;
  kind: "Program" | "Assessment" | "Research Competition";
}

export const PROFILE = {
  name: "Rajani Rauniyar",
  firstName: "Rajani",
  lastName: "Rauniyar",
  monogram: "RR",
  headline: "Computer Engineering Undergraduate · Gujarat Technological University",
  shortRole: "Web Developer & Data Analytics Enthusiast",
  heroTagline: "Building structured web applications and turning operational data into clear decisions.",
  email: "rajanirauniyar03@gmail.com",
  phone: "+91 7275512197",
  phoneHref: "tel:+917275512197",
  /**
   * Drop your photo into `public/profile.jpg` and set `photoUrl: "/profile.jpg"`.
   * When null, an intentional editorial monogram portrait is displayed.
   */
  photoUrl: "/profile.jpg" as string | null,
  /**
   * Add your verified profile URLs here when ready.
   * Any non-null URL automatically activates external link buttons across the site.
   */
  githubUrl: "https://github.com/rajanirauniyar03" as string | null,
  linkedinUrl: "https://www.linkedin.com/in/rajani-rauniyar-88031b426/" as string | null,
  locationPath: "Balkhu, Nepal → GTU, Gujarat",
  graduationWindow: "2023 – 2027",
  summary:
    "Computer Engineering undergraduate at Gujarat Technological University with an 8.65/10 CGPA and experience in web application development, data analytics, and travel operations. Developed healthcare and campus management applications using JavaScript, React.js, Node.js, MongoDB, and Firebase. Proficient in MS Excel, including Pivot Tables and VLOOKUP, with exposure to Power BI and Zoho Analytics. Experienced in customer communication, travel coordination, booking management, and operational documentation.",
  aboutNarrative: [
    "I am pursuing a Bachelor of Engineering in Computer Engineering at Gujarat Technological University (2023–2027), maintaining an 8.65/10 CGPA after completing Higher Secondary Education in Balkhu, Nepal.",
    "Across academic projects and hackathons, I focus on centralized, role-based web systems that organize real workflows—from healthcare appointment management to campus grievance tracking and administrative portals.",
    "Alongside software engineering, I bring practical grounding in data analytics (MS Excel, Power BI, Zoho Analytics), business analysis, and customer-facing travel operations gained during my internship at Million Miles Expeditions.",
  ],
  snapshotStats: [
    { value: "8.65/10", label: "GTU CGPA" },
    { value: "100+", label: "Travelers Coordinated" },
    { value: "Top 10", label: "HackMol 2024" },
    { value: "3", label: "Role-Based Systems" },
  ],
};

export const EDUCATION: EducationItem[] = [
  {
    institution: "Gujarat Technological University",
    degree: "Bachelor of Engineering in Computer Engineering",
    period: "2023 – 2027",
    metricLabel: "CGPA",
    metricValue: "8.65 / 10",
    monogram: "GTU",
  },
  {
    institution: "Kathmandu Bernhardt Secondary School and College",
    location: "Balkhu, Nepal",
    degree: "Higher Secondary Education (Class XII)",
    period: "2020 – 2022",
    metricLabel: "GPA",
    metricValue: "3.31",
    monogram: "KB",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Programming Languages",
    shortLabel: "Languages",
    description: "Core programming foundations across systems, scripting, web, and statistical computing.",
    items: ["C++", "Python", "JavaScript", "SQL", "C", "Go", "R"],
  },
  {
    category: "Web Development",
    shortLabel: "Web Dev",
    description: "Frontend interfaces, full-stack frameworks, server-side JavaScript, and RESTful APIs.",
    items: [
      "HTML",
      "CSS",
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "REST APIs",
    ],
  },
  {
    category: "Databases",
    shortLabel: "Databases",
    description: "Document and cloud-hosted data stores for authentication and application state.",
    items: ["MongoDB", "Firebase", "Cloud Firestore"],
  },
  {
    category: "Data Analytics & Visualization",
    shortLabel: "Data Analytics",
    description: "Spreadsheet modeling, structured lookup workflows, and BI reporting exposure.",
    items: [
      "MS Excel (Pivot Tables, VLOOKUP, Dashboarding)",
      "Power BI",
      "Zoho Analytics",
    ],
  },
  {
    category: "Business Analysis",
    shortLabel: "Business",
    description: "Structured evaluation connecting technical execution with operational outcomes.",
    items: [
      "Financial Analysis",
      "Risk Assessment",
      "Market Research",
      "Data Interpretation",
      "Business Development",
    ],
  },
  {
    category: "Professional Skills",
    shortLabel: "Professional",
    description: "Cross-functional execution, client communication, and team-oriented problem-solving.",
    items: [
      "Customer Communication",
      "Team Coordination",
      "Leadership",
      "Problem-Solving",
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Travel Operations Intern",
    organization: "Million Miles Expeditions",
    period: "July 2026 – September 2026",
    locationNote: "End-to-End Expedition Operations",
    summary:
      "Supported live itinerary coordination, customer communications, booking administration, and documentation accuracy across multi-traveler expedition schedules.",
    highlights: [
      {
        text: "Coordinated and managed travel itineraries and bookings for 100+ travelers, supporting end-to-end expedition operations.",
        metric: "100+ travelers",
      },
      {
        text: "Resolved 20+ customer inquiries per week regarding travel packages, itinerary details, and booking requirements.",
        metric: "20+ inquiries / wk",
      },
      {
        text: "Streamlined travel documentation and record-keeping, reducing data entry errors by 15.",
        metric: "15 fewer errors",
      },
      {
        text: "Collaborated with operations team members to align customer requirements with travel schedules and facilitate timely execution of travel arrangements.",
      },
    ],
    tags: [
      "Travel Coordination",
      "Booking Management",
      "Customer Communication",
      "Operational Documentation",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "medibook",
    index: "01",
    title: "MediBook",
    subtitle: "Healthcare Appointment & Management Platform",
    tag: "Web Application · Firebase",
    summary:
      "A centralized healthcare appointment platform uniting patients, doctors, and hospital administrators through doctor discovery, role-based authentication, and dedicated dashboards.",
    stack: ["HTML", "CSS", "JavaScript", "Firebase", "Cloud Firestore"],
    roleLabel: "3 User Roles",
    keyCountLabel: "Auth + Firestore",
    repoUrl: null,
    liveUrl: null,
    bullets: [
      "Developed a healthcare appointment platform supporting 3 user roles – patients, doctors, and hospital administrators – through a centralized interface.",
      "Implemented doctor discovery, role-based authentication, and dedicated dashboards to support appointment management across different user roles.",
      "Integrated Firebase Authentication and Cloud Firestore to manage user access and application data.",
    ],
    roles: [
      {
        name: "Patients",
        responsibility: "Discover doctors and manage appointments through a centralized interface.",
        focusAreas: ["Doctor Discovery", "Appointment Requests", "Personal Dashboard"],
      },
      {
        name: "Doctors",
        responsibility: "Access a dedicated role-scoped dashboard to view and handle appointments.",
        focusAreas: ["Role-Based Login", "Schedule View", "Appointment Management"],
      },
      {
        name: "Hospital Administrators",
        responsibility: "Coordinate user access and platform-level appointment operations.",
        focusAreas: ["Admin Dashboard", "Access Oversight", "Data Management"],
      },
    ],
    workflows: [
      "Role-Based Sign-In",
      "Doctor Discovery",
      "Appointment Management",
      "Cloud Firestore Sync",
    ],
    architectureNote:
      "Firebase Authentication enforces access separation while Cloud Firestore stores structured user and appointment records across all three roles.",
  },
  {
    id: "campus-portal",
    index: "02",
    title: "Smart Campus Complaint Portal",
    subtitle: "Grievance Management System",
    tag: "Full-Stack MERN",
    summary:
      "A centralized grievance management platform built for students, administrators, and campus staff with backend REST APIs powering 4 structured complaint workflows.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB"],
    roleLabel: "3 User Groups",
    keyCountLabel: "4 REST Workflows",
    repoUrl: null,
    liveUrl: null,
    bullets: [
      "Built a centralized grievance management platform for 3 user groups – students, administrators, and campus staff – to organize campus complaints.",
      "Developed backend REST APIs supporting 4 complaint workflows: submission, status tracking, administrative review, and resolution.",
      "Created role-based dashboards to enable complaint management, status monitoring, and administrative oversight.",
    ],
    roles: [
      {
        name: "Students",
        responsibility: "Submit campus complaints and track resolution progress in real time.",
        focusAreas: ["Issue Submission", "Status Tracking", "Student Dashboard"],
      },
      {
        name: "Administrators",
        responsibility: "Review incoming grievances, oversee routing, and monitor resolution states.",
        focusAreas: ["Administrative Review", "Oversight Console", "Workflow Control"],
      },
      {
        name: "Campus Staff",
        responsibility: "Act on assigned grievances and update status through resolution.",
        focusAreas: ["Assigned Queue", "Status Updates", "Resolution Logging"],
      },
    ],
    workflows: ["Submission", "Status Tracking", "Administrative Review", "Resolution"],
    architectureNote:
      "React.js frontend connects to Express.js / Node.js REST APIs backed by MongoDB, modeling the full four-stage lifecycle of every campus grievance.",
  },
  {
    id: "prison-management",
    index: "03",
    title: "Smart Prison Management System",
    subtitle: "Group Project",
    tag: "Relational Web App",
    summary:
      "A collaborative centralized prison management system spanning inmate administration, staff management, and visitor requests—extended with 3 additional administrative features.",
    stack: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    roleLabel: "3 Key User Areas",
    keyCountLabel: "+3 Admin Modules",
    repoUrl: null,
    liveUrl: null,
    bullets: [
      "Collaborated on a centralized prison management application covering 3 key user areas: inmate administration, staff management, and visitor requests.",
      "Contributed to role-based access control and modules for inmate records, staff information, and visitor request management.",
      "Worked on 3 additional administrative features: staff scheduling, activity records, and internal communication.",
    ],
    roles: [
      {
        name: "Inmate Administration",
        responsibility: "Centralized record handling with role-based access control.",
        focusAreas: ["Inmate Records", "RBAC Guardrails", "Centralized View"],
      },
      {
        name: "Staff Management",
        responsibility: "Maintain staff profiles, schedules, and operational activity records.",
        focusAreas: ["Staff Information", "Staff Scheduling", "Activity Records"],
      },
      {
        name: "Visitor Requests",
        responsibility: "Structured handling of visitor requests paired with internal communication.",
        focusAreas: ["Visitor Requests", "Internal Communication", "Approval Tracking"],
      },
    ],
    workflows: [
      "Role-Based Access",
      "Staff Scheduling",
      "Activity Records",
      "Internal Communication",
    ],
    architectureNote:
      "PHP server-side logic paired with a MySQL relational database unifies records across inmate, staff, and visitor workflows plus three administrative modules.",
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    rank: "Top 10",
    event: "HackMol 2024",
    organizer: "NIT Jalandhar",
    year: "2024",
    detail: "Ranked among the Top 10 teams at HackMol 2024, NIT Jalandhar.",
  },
  {
    rank: "Top 20",
    event: "HackTU",
    organizer: "Thapar Institute of Engineering & Technology",
    year: "Hackathon",
    detail: "Ranked among the Top 20 teams at HackTU, Thapar Institute of Engineering & Technology.",
  },
  {
    rank: "Top 25",
    event: "Level Supermind Hackathon",
    organizer: "Level Supermind",
    year: "2025",
    detail: "Secured a Top 25 position at the Level Supermind Hackathon 2025.",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "GenAI Career Accelerator Program",
    issuer: "SmartBridge & Nasscom FutureSkills Prime",
    date: "July 2026",
    kind: "Program",
  },
  {
    title: "Robotics Aptitude Assessment",
    issuer: "JP International School, Greater Noida",
    date: "February 2026",
    score: "90% score",
    kind: "Assessment",
  },
  {
    title: "Data Literacy & E-Commerce Analytics",
    issuer: "EMPI Business School",
    date: "February 2026",
    score: "75% score",
    kind: "Assessment",
  },
  {
    title: "AI-Powered Research & Innovation",
    issuer: "National-Level Poster Competition, Gujarat Technological University",
    date: "September 2025",
    kind: "Research Competition",
  },
];

export const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;
