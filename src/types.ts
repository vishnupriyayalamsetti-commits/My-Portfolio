export interface Education {
  id: string;
  institution: string;
  degree: string;
  score: string;
  period: string;
  description?: string;
  iconName: string;
}

export interface Skill {
  name: string;
  level: number; // percentage or level out of 100
}

export interface SkillGroup {
  category: string;
  skills: Skill[];
  iconName: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string; // Optional live link
  image?: string; // Graphic placeholder description or icon
}

export interface Certification {
  id: string;
  title: string;
  organization: string;
  date: string;
  credentialUrl?: string;
}
