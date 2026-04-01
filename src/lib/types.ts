/**
 * Core type definitions for the portfolio maker application
 */

export type Theme = 'minimal' | 'creative' | 'dark' | 'glassmorphism';

export type SkillLevel = 'beginner' | 'intermediate' | 'advanced' | 'expert';

export interface Skill {
  id: string;
  name: string;
  level: SkillLevel;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
  imageUrl?: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  duration: string;
  description: string;
  startDate?: string;
  endDate?: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  year: string;
}

export interface Social {
  platform: 'github' | 'linkedin' | 'twitter' | 'portfolio' | 'email';
  url: string;
}

export interface PortfolioData {
  id?: string;
  slug?: string;
  name: string;
  role: string;
  bio: string;
  photoUrl?: string;
  socials: Social[];
  skills: Skill[];
  projects: Project[];
  experience: Experience[];
  education: Education[];
  theme: Theme;
  views?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface AIGeneratedPortfolio {
  name: string;
  role: string;
  bio: string;
  skills: Array<{ name: string; level: SkillLevel }>;
  projects: Array<{
    title: string;
    description: string;
    tech: string[];
    githubUrl?: string;
    liveUrl?: string;
  }>;
  experience: Array<{
    company: string;
    role: string;
    duration: string;
    description: string;
  }>;
}
