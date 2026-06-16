import { Education, SkillGroup, Project, Certification } from "./types";

export const personalInfo = {
  name: "Vishnu Priya Yalamsetti",
  roles: ["Software Developer", "Web Developer", "AI Enthusiast"],
  tagline: "Building elegant and robust software solutions with digital precision, combining interactive design and artificial intelligence.",
  email: "vishnupriyayalamsetti@gmail.com",
  phone: "+91 98765 43210", // Placeholder but customizable
  location: "Visakhapatnam, Andhra Pradesh, India",
  github: "https://github.com/vishnupriyayalamsetti",
  linkedin: "https://linkedin.com/in/vishnupriya-yalamsetti",
  aboutText: "Aspiring computer science professional and final-year B.Tech student with a focus on web technologies and modern software systems. Dedicated to engineering user-centric solutions by pairing solid OOP principles with dynamic frontend design. Enthusiastic about continuous learning, performance optimization, and solving real-world challenges through clean, reliable code.",
};

export const educationHistory: Education[] = [
  {
    id: "edu-1",
    institution: "Vignan's Institute of Engineering for Women",
    degree: "B.Tech in Computer Science and Engineering",
    score: "CGPA: 8.6 / 10",
    period: "2023 - 2027",
    description: "Specializing in Computer Science & Engineering, active member of coding societies, deeply passionate about software development, algorithms, and AI applications.",
    iconName: "GraduationCap",
  },
  {
    id: "edu-2",
    institution: "Narayana Junior College",
    degree: "Intermediate Education (MPC)",
    score: "Percentage: 97.7%",
    period: "2021 - 2023",
    description: "Completed rigorous pre-university curriculum focusing on Mathematics, Physics, and Chemistry (MPC) with outstanding academic standing.",
    iconName: "BookOpen",
  },
  {
    id: "edu-3",
    institution: "Sri Vivekananda English Medium School",
    degree: "Secondary School Certificate (SSC)",
    score: "GPA: 10.0 / 10 (100%)",
    period: "2020 - 2021",
    description: "Graduated with perfect academic marks, maintaining a strong passion for mathematics, science, and public speaking activities.",
    iconName: "School",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Programming Languages",
    iconName: "Code2",
    skills: [
      { name: "Java", level: 90 },
      { name: "Python", level: 85 },
      { name: "C Language", level: 80 },
    ],
  },
  {
    category: "Web Technologies",
    iconName: "Globe",
    skills: [
      { name: "HTML & CSS", level: 95 },
      { name: "JavaScript", level: 88 },
      { name: "React.js", level: 82 },
    ],
  },
  {
    category: "Databases & Engines",
    iconName: "Database",
    skills: [
      { name: "MySQL", level: 85 },
      { name: "Firebase Starter", level: 75 },
    ],
  },
  {
    category: "Tools & Platforms",
    iconName: "Wrench",
    skills: [
      { name: "Git", level: 88 },
      { name: "GitHub", level: 90 },
      { name: "VS Code", level: 92 },
    ],
  },
  {
    category: "Soft Skills",
    iconName: "Brain",
    skills: [
      { name: "Problem Solving", level: 92 },
      { name: "Communication & Pitching", level: 90 },
      { name: "Team Collaboration", level: 95 },
      { name: "Adaptability & Fast learning", level: 94 },
    ],
  },
];

export const projectsList: Project[] = [
  {
    id: "proj-1",
    title: "Green Plantation Drive to Combat Environmental Pollution",
    description: "An environmental initiative tracking system to reduce urban pollution. Features online volunteer registration and active status logs.",
    longDescription: "Developed to coordinate regional tree planting drives. Enables choosing local soils, registering participants, and displaying planting targets met in real time.",
    technologies: ["HTML", "CSS", "JavaScript", "MySQL", "Tailwind CSS"],
    githubUrl: "https://github.com/vishnupriyayalamsetti/green-plantation-drive",
    image: "plantation",
  },
  {
    id: "proj-2",
    title: "Smart DC Motor Speed Control using Bluetooth",
    description: "An IoT project utilizing pulse-width modulation (PWM) and wireless Bluetooth to control DC motor speed dynamically.",
    longDescription: "Built hardware circuitry with microcontrollers and H-Bridge drivers. Implemented precise motor speed calibration based on wireless mobile signals.",
    technologies: ["Python", "C Language", "Bluetooth", "IoT", "Microcontrollers"],
    githubUrl: "https://github.com/vishnupriyayalamsetti/bluetooth-dc-motor-control",
    image: "dcmotor",
  },
  {
    id: "proj-3",
    title: "Online Blood Donation Management System",
    description: "A centralized digital portal matching regional blood bank demands with verified donors in real time.",
    longDescription: "Designed an interactive dashboard to process emergency blood requests, log donor profiles, and facilitate swift medical notifications.",
    technologies: ["HTML", "CSS", "JavaScript", "MySQL", "Tailwind CSS"],
    githubUrl: "https://github.com/vishnupriyayalamsetti/blood-donation-system",
    image: "blood",
  },
  {
    id: "proj-4",
    title: "Foundations of AI and ML Internship",
    description: "Professional internship under Datavalley India focused on building predictive machine learning models and data classifiers.",
    longDescription: "Engineered data preprocessing pipelines, calculated model accuracy benchmarks, and analyzed artificial intelligence models in Python.",
    technologies: ["Python", "Machine Learning", "AI Foundations", "Data Analysis", "Datavalley"],
    githubUrl: "https://github.com/vishnupriyayalamsetti/ai-ml-internship-datavalley",
    image: "intern-ai",
  },
  {
    id: "proj-5",
    title: "Case Craft: Interactive 3D Phone Case Customizer",
    description: "A comprehensive design canvas allowing users to create, personalize, and preview custom phone cases with real-time mockup generation.",
    longDescription: "Engineered an interactive design studio with high-fidelity canvas controls. Features layered customization, upload capabilities for users' own photos or artwork, custom color themes, text customization, and persistent local storage states for designs in progress.",
    technologies: ["React.js", "Tailwind CSS", "JavaScript", "HTML5 Canvas", "Local Storage"],
    githubUrl: "https://github.com/vishnupriyayalamsetti/case-craft",
    image: "case-craft",
  },
  {
    id: "proj-6",
    title: "Velvet Crown: Premium Fashion Accessories Store",
    description: "An elegant e-commerce and shopping experience for premium clothing accessories, featuring interactive product catalogs and a luxury design aesthetic.",
    longDescription: "Engineered an aesthetic digital storefront showcasing premium luxury accessories. Developed advanced classification filters, an interactive shopping cart engine, high-fidelity responsive catalogs, and a smooth checkout simulator.",
    technologies: ["React.js", "TypeScript", "Tailwind CSS", "Shopping Cart", "Aesthetics & UX"],
    githubUrl: "https://github.com/vishnupriyayalamsetti/velvet-crown",
    image: "velvet-crown",
  },
  {
    id: "proj-7",
    title: "Career Launch: Streamlined Online Job Application Portal",
    description: "A fast, smart companion built to search, customize, and apply for technical jobs online, facilitating clean resume-to-job matching.",
    longDescription: "Created to help candidates discover matching job listings and apply online with ease. Features direct resume uploading support, a customizable progress tracker for active applications, automated form assisting tools, and keyword-fit scoring analytics.",
    technologies: ["React.js", "Python", "Tailwind CSS", "REST APIs", "Job Search Aggregation"],
    githubUrl: "https://github.com/vishnupriyayalamsetti/career-launch",
    image: "career-launch",
  },
];

export const certificationsList: Certification[] = [
  {
    id: "cert-1",
    title: "Java Programming and Software Engineering Fundamentals",
    organization: "Coursera & Duke University",
    date: "August 2025",
    credentialUrl: "https://www.coursera.org/specializations/java-programming",
  },
  {
    id: "cert-2",
    title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    organization: "Oracle",
    date: "September 2025",
    credentialUrl: "https://education.oracle.com/oracle-cloud-infrastructure-2025-certified-ai-foundations-associate/pexam_1Z0-1115-25",
  },
  {
    id: "cert-3",
    title: "Database Management Systems with MySQL Certificate",
    organization: "NPTEL & IISc Bangalore",
    date: "October 2024",
    credentialUrl: "https://nptel.ac.in/noc/courses/noc24/SEM2/noc24-cs120/",
  },
  {
    id: "cert-4",
    title: "NPTEL - Software Engineering Certificate",
    organization: "NPTEL",
    date: "April 2025",
    credentialUrl: "https://nptel.ac.in/courses/106105182",
  },
  {
    id: "cert-5",
    title: "Full Stack Development",
    organization: "Infosys Springboard",
    date: "January 2025",
    credentialUrl: "https://springboard.infosys.com/",
  },
  {
    id: "cert-6",
    title: "Azure AI Fundamentals Course",
    organization: "Microsoft",
    date: "February 2026",
    credentialUrl: "https://learn.microsoft.com/credentials/certifications/azure-ai-fundamentals/",
  },
  {
    id: "cert-7",
    title: "Workshop on Cyber Threat Intelligence",
    organization: "Cyber Security Forum",
    date: "March 2026",
    credentialUrl: "https://www.cybersecurityforum.com/",
  },
  {
    id: "cert-8",
    title: "Workshop on Power BI & Data Analytics",
    organization: "Microsoft Learn / Partner Initiative",
    date: "April 2026",
    credentialUrl: "https://learn.microsoft.com/credentials/certifications/power-bi-data-analyst-associate/",
  },
];
