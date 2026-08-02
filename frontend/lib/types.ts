export interface Media {
  url?: string;
  publicId?: string;
}

export interface SiteSettings {
  _id?: string;
  name: string;
  roles: string[];
  profilePhoto?: Media;
  stats: {
    totalProjects: number;
    certifications: number;
    labsSolved: number;
    tryHackMeRank: string;
    githubRepos: number;
    yearsLearning: number;
    blogPosts: number;
  };
  introduction: string;
  biography: string;
  careerGoal: string;
  mission: string;
  vision: string;
  professionalSummary: string;
  interests: string[];
  languages: string[];
  softSkills: string[];
  officeAddress: string;
  workingHours: string;
  whatsapp: string;
  telegram: string;
  seoTitle: string;
  seoDescription: string;
  ogImage?: Media;
  theme: { mode: 'dark' | 'light' | 'system'; accent: string; secondaryAccent: string };
}

export interface Project {
  _id: string;
  title: string;
  slug: string;
  summary?: string;
  description?: string;
  challenges?: string;
  solutions?: string;
  lessonsLearned?: string;
  coverImage?: Media;
  screenshots?: Media[];
  videoUrl?: string;
  logo?: Media;
  documentation?: Media & { label?: string };
  githubUrl?: string;
  liveUrl?: string;
  figmaUrl?: string;
  techStack: string[];
  category?: string;
  tags: string[];
  featured: boolean;
  status: 'draft' | 'published';
  completionDate?: string;
  order: number;
}

export interface BlogPost {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  content: string;
  coverImage?: Media;
  category?: string;
  tags: string[];
  status: 'draft' | 'published';
  publishedAt?: string;
  readingTimeMinutes: number;
}

export interface Education {
  _id: string;
  institution: string;
  degree?: string;
  major?: string;
  grade?: string;
  startDate?: string;
  endDate?: string;
  achievements?: string;
  activities?: string;
  description?: string;
  skillsLearned: string[];
  logo?: Media;
  certificateImage?: Media;
  order: number;
}

export interface Experience {
  _id: string;
  company: string;
  position: string;
  employmentType?: string;
  responsibilities?: string;
  technologies: string[];
  startDate?: string;
  endDate?: string;
  achievements?: string;
  logo?: Media;
  order: number;
}

export interface Certification {
  _id: string;
  title: string;
  organization?: string;
  date?: string;
  credentialUrl?: string;
  image?: Media;
  pdf?: Media;
  order: number;
}

export interface Skill {
  _id: string;
  name: string;
  category?: string;
  proficiency: number;
  icon?: string;
  order: number;
}

export interface Achievement {
  _id: string;
  title: string;
  description?: string;
  date?: string;
  image?: Media;
  link?: string;
  order: number;
}

export interface SocialLink {
  _id: string;
  platform: string;
  url: string;
  enabled: boolean;
  order: number;
}

export interface Resume {
  _id: string;
  label: string;
  file: Media;
  active: boolean;
  createdAt: string;
}

export interface ContactMessage {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  read: boolean;
  createdAt: string;
}
