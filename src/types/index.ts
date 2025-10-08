// Core Project Types
export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  longDescription: string;
  thumbnail: string;
  images: string[];
  technologies: Technology[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  complexity: ComplexityLevel;
  duration: string;
  role: string;
  challenges: string[];
  learnings: string[];
  status: ProjectStatus;
  category: ProjectCategory;
  startDate: string;
  endDate?: string;
  teamSize?: number;
  highlights?: string[];
}

export type Technology =
  | 'React'
  | 'Next.js'
  | 'TypeScript'
  | 'JavaScript'
  | 'Node.js'
  | 'Express'
  | 'MongoDB'
  | 'PostgreSQL'
  | 'Tailwind CSS'
  | 'Framer Motion'
  | 'Python'
  | 'Django'
  | 'FastAPI'
  | 'Docker'
  | 'AWS'
  | 'Vercel'
  | 'Git'
  | 'Figma'
  | 'Adobe XD';

export type ComplexityLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';

export type ProjectStatus = 'planning' | 'in-progress' | 'completed' | 'on-hold' | 'cancelled';

export type ProjectCategory =
  | 'Web Application'
  | 'Mobile App'
  | 'API'
  | 'E-commerce'
  | 'Dashboard'
  | 'Landing Page'
  | 'Blog'
  | 'Portfolio'
  | 'Tool'
  | 'Game';

// Component Props Types
export interface ProjectCardProps {
  project: Project;
  variant?: 'default' | 'featured' | 'compact';
  className?: string;
}

export interface FilterProps {
  technologies: Technology[];
  selectedTechnologies: Technology[];
  onTechnologyChange: (technologies: Technology[]) => void;
  complexity: ComplexityLevel | 'all';
  onComplexityChange: (complexity: ComplexityLevel | 'all') => void;
  category: ProjectCategory | 'all';
  onCategoryChange: (category: ProjectCategory | 'all') => void;
}

export interface SearchProps {
  query: string;
  onQueryChange: (query: string) => void;
  placeholder?: string;
}

// Layout and Navigation Types
export interface NavigationItem {
  name: string;
  href: string;
  icon?: React.ComponentType<{ size?: number }>;
}

export interface SocialLink {
  name: string;
  href: string;
  icon: React.ComponentType<{ size?: number }>;
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Form Types
export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ProjectFormData {
  title: string;
  description: string;
  technologies: Technology[];
  githubUrl?: string;
  liveUrl?: string;
  complexity: ComplexityLevel;
  category: ProjectCategory;
  status: ProjectStatus;
}

// Theme Types
export type Theme = 'light' | 'dark' | 'system';

// Animation Types
export interface AnimationVariants {
  initial: any;
  animate: any;
  exit?: any;
  transition?: any;
}

// Utility Types
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
export type RequireAtLeastOne<T> = {
  [K in keyof T]-?: Required<Pick<T, K>> & Partial<Pick<T, Exclude<keyof T, K>>>;
}[keyof T];

// Constants
export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Web Application',
  'Mobile App',
  'API',
  'E-commerce',
  'Dashboard',
  'Landing Page',
  'Blog',
  'Portfolio',
  'Tool',
  'Game',
];

export const COMPLEXITY_LEVELS: ComplexityLevel[] = [
  'Beginner',
  'Intermediate',
  'Advanced',
  'Expert',
];

export const PROJECT_STATUSES: ProjectStatus[] = [
  'planning',
  'in-progress',
  'completed',
  'on-hold',
  'cancelled',
];

export const TECHNOLOGIES: Technology[] = [
  'React',
  'Next.js',
  'TypeScript',
  'JavaScript',
  'Node.js',
  'Express',
  'MongoDB',
  'PostgreSQL',
  'Tailwind CSS',
  'Framer Motion',
  'Python',
  'Django',
  'FastAPI',
  'Docker',
  'AWS',
  'Vercel',
  'Git',
  'Figma',
  'Adobe XD',
];
