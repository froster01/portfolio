export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  period: string;
}

export interface Skill {
  category: string;
  items: string[];
}

export interface Project {
  name: string;
  type: string;
  description: string;
  tech: string[];
  link?: string;
}
