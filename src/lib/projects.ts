import { Project } from '@/types';

export const mockProjects: Project[] = [
  {
    id: '1',
    title: 'E-Commerce Platform',
    slug: 'ecommerce-platform',
    description: 'Full-stack e-commerce solution with React, Node.js, and Stripe integration',
    longDescription: 'A comprehensive e-commerce platform built with modern web technologies. Features include user authentication, product catalog, shopping cart, payment processing with Stripe, order management, and admin dashboard. The application uses React for the frontend, Node.js with Express for the backend, and MongoDB for data storage.',
    thumbnail: '/projects/ecommerce/thumbnail.jpg',
    images: [
      '/projects/ecommerce/1.jpg',
      '/projects/ecommerce/2.jpg',
      '/projects/ecommerce/3.jpg',
      '/projects/ecommerce/4.jpg'
    ],
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Stripe', 'Tailwind CSS', 'TypeScript'],
    githubUrl: 'https://github.com/username/ecommerce-platform',
    liveUrl: 'https://ecommerce-demo.vercel.app',
    featured: true,
    complexity: 'Advanced',
    duration: '3 months',
    role: 'Full-Stack Developer',
    challenges: [
      'Implementing secure payment processing',
      'Managing complex state across multiple components',
      'Optimizing database queries for product catalog',
      'Building responsive design for mobile and desktop'
    ],
    learnings: [
      'Advanced React patterns and hooks',
      'Payment integration with Stripe API',
      'Database optimization techniques',
      'State management with Redux Toolkit'
    ],
    status: 'completed',
    category: 'E-commerce',
    startDate: '2024-01-15',
    endDate: '2024-04-15',
    teamSize: 1,
    highlights: [
      'Processed 1000+ transactions',
      '99.9% uptime achieved',
      'Mobile-responsive design',
      'SEO optimized for better visibility'
    ]
  },
  {
    id: '2',
    title: 'Task Management Dashboard',
    slug: 'task-management-dashboard',
    description: 'Collaborative task management tool with real-time updates and team features',
    longDescription: 'A comprehensive task management dashboard designed for teams. Built with Next.js and Socket.io for real-time collaboration. Features include drag-and-drop kanban boards, team management, time tracking, file attachments, and progress analytics.',
    thumbnail: '/projects/taskmanager/thumbnail.jpg',
    images: [
      '/projects/taskmanager/1.jpg',
      '/projects/taskmanager/2.jpg',
      '/projects/taskmanager/3.jpg'
    ],
    technologies: ['Next.js', 'Socket.io', 'PostgreSQL', 'Prisma', 'Tailwind CSS', 'TypeScript'],
    githubUrl: 'https://github.com/username/task-manager',
    liveUrl: 'https://taskmanager-demo.vercel.app',
    featured: true,
    complexity: 'Advanced',
    duration: '2 months',
    role: 'Full-Stack Developer',
    challenges: [
      'Implementing real-time updates with Socket.io',
      'Building drag-and-drop functionality',
      'Managing complex state for team collaboration',
      'Optimizing database queries for performance'
    ],
    learnings: [
      'Real-time web applications with Socket.io',
      'Advanced React DnD patterns',
      'Database design for team collaboration',
      'Performance optimization techniques'
    ],
    status: 'completed',
    category: 'Dashboard',
    startDate: '2024-03-01',
    endDate: '2024-05-01',
    teamSize: 2,
    highlights: [
      'Real-time collaboration',
      'Drag-and-drop interface',
      'Team management features',
      'Progress analytics dashboard'
    ]
  },
  {
    id: '3',
    title: 'Weather App',
    slug: 'weather-app',
    description: 'Beautiful weather application with location-based forecasts and interactive maps',
    longDescription: 'A responsive weather application that provides accurate weather information with beautiful visualizations. Features include current weather conditions, 7-day forecasts, interactive weather maps, location search, and weather alerts.',
    thumbnail: '/projects/weather/thumbnail.jpg',
    images: [
      '/projects/weather/1.jpg',
      '/projects/weather/2.jpg',
      '/projects/weather/3.jpg'
    ],
    technologies: ['React', 'OpenWeather API', 'Mapbox', 'Tailwind CSS', 'JavaScript'],
    githubUrl: 'https://github.com/username/weather-app',
    liveUrl: 'https://weather-demo.vercel.app',
    featured: false,
    complexity: 'Intermediate',
    duration: '1 month',
    role: 'Frontend Developer',
    challenges: [
      'Integrating multiple weather APIs',
      'Building interactive map components',
      'Optimizing for mobile performance',
      'Implementing geolocation features'
    ],
    learnings: [
      'API integration best practices',
      'Map integration with Mapbox',
      'Geolocation API usage',
      'Responsive design patterns'
    ],
    status: 'completed',
    category: 'Web Application',
    startDate: '2024-02-01',
    endDate: '2024-03-01',
    teamSize: 1,
    highlights: [
      'Interactive weather maps',
      'Accurate 7-day forecasts',
      'Location-based weather',
      'Beautiful data visualizations'
    ]
  },
  {
    id: '4',
    title: 'Blog CMS',
    slug: 'blog-cms',
    description: 'Content management system for bloggers with markdown support and SEO optimization',
    longDescription: 'A full-featured content management system designed for bloggers and content creators. Built with Next.js and includes markdown editor, SEO optimization, social media integration, comment system, and analytics dashboard.',
    thumbnail: '/projects/blog/thumbnail.jpg',
    images: [
      '/projects/blog/1.jpg',
      '/projects/blog/2.jpg',
      '/projects/blog/3.jpg',
      '/projects/blog/4.jpg'
    ],
    technologies: ['Next.js', 'Sanity CMS', 'Tailwind CSS', 'TypeScript', 'Vercel'],
    githubUrl: 'https://github.com/username/blog-cms',
    liveUrl: 'https://blog-demo.vercel.app',
    featured: false,
    complexity: 'Intermediate',
    duration: '2 months',
    role: 'Full-Stack Developer',
    challenges: [
      'Building headless CMS integration',
      'Implementing markdown editor',
      'SEO optimization for blog posts',
      'Building comment system'
    ],
    learnings: [
      'Headless CMS architecture',
      'Markdown parsing and rendering',
      'SEO best practices for content',
      'Content management workflows'
    ],
    status: 'completed',
    category: 'Blog',
    startDate: '2023-12-01',
    endDate: '2024-02-01',
    teamSize: 1,
    highlights: [
      'Markdown editor with live preview',
      'SEO-optimized blog posts',
      'Social media integration',
      'Built-in analytics dashboard'
    ]
  },
  {
    id: '5',
    title: 'Portfolio Website',
    slug: 'portfolio-website',
    description: 'Personal portfolio website showcasing projects and skills with modern design',
    longDescription: 'A responsive portfolio website built to showcase projects, skills, and experience. Features include project filtering, contact form, blog integration, and smooth animations. Currently in development as a demonstration of modern web development practices.',
    thumbnail: '/projects/portfolio/thumbnail.jpg',
    images: [
      '/projects/portfolio/1.jpg',
      '/projects/portfolio/2.jpg'
    ],
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    githubUrl: 'https://github.com/username/portfolio',
    liveUrl: 'https://portfolio-demo.vercel.app',
    featured: true,
    complexity: 'Intermediate',
    duration: 'In Development',
    role: 'Full-Stack Developer',
    challenges: [
      'Creating reusable component system',
      'Implementing smooth animations',
      'Building responsive design system',
      'Optimizing for performance and SEO'
    ],
    learnings: [
      'Modern React development patterns',
      'Animation libraries and techniques',
      'Design system implementation',
      'Performance optimization strategies'
    ],
    status: 'in-progress',
    category: 'Portfolio',
    startDate: '2024-10-01',
    teamSize: 1,
    highlights: [
      'Modern design system',
      'Smooth animations',
      'Fully responsive',
      'SEO optimized'
    ]
  },
  {
    id: '6',
    title: 'Expense Tracker API',
    slug: 'expense-tracker-api',
    description: 'RESTful API for expense tracking with authentication and data visualization',
    longDescription: 'A comprehensive RESTful API for expense tracking and financial management. Built with Node.js, Express, and MongoDB. Features include user authentication, expense categorization, budget tracking, data visualization endpoints, and export functionality.',
    thumbnail: '/projects/api/thumbnail.jpg',
    images: [
      '/projects/api/1.jpg',
      '/projects/api/2.jpg'
    ],
    technologies: ['Node.js', 'Express', 'MongoDB', 'JWT', 'Swagger', 'TypeScript'],
    githubUrl: 'https://github.com/username/expense-tracker-api',
    featured: false,
    complexity: 'Intermediate',
    duration: '1.5 months',
    role: 'Backend Developer',
    challenges: [
      'Designing scalable API architecture',
      'Implementing secure authentication',
      'Building data aggregation endpoints',
      'Creating comprehensive API documentation'
    ],
    learnings: [
      'RESTful API design principles',
      'JWT authentication implementation',
      'Database aggregation pipelines',
      'API documentation with Swagger'
    ],
    status: 'completed',
    category: 'API',
    startDate: '2023-11-01',
    endDate: '2023-12-15',
    teamSize: 1,
    highlights: [
      'Secure JWT authentication',
      'Comprehensive API documentation',
      'Data aggregation and analytics',
      'Export functionality (PDF/CSV)'
    ]
  }
];

// Helper functions for filtering and searching
export const getFeaturedProjects = (): Project[] => {
  return mockProjects.filter(project => project.featured);
};

export const getProjectsByTechnology = (technology: string): Project[] => {
  return mockProjects.filter(project =>
    project.technologies.includes(technology as any)
  );
};

export const getProjectsByCategory = (category: string): Project[] => {
  return mockProjects.filter(project => project.category === category);
};

export const searchProjects = (query: string): Project[] => {
  const lowercaseQuery = query.toLowerCase();
  return mockProjects.filter(project =>
    project.title.toLowerCase().includes(lowercaseQuery) ||
    project.description.toLowerCase().includes(lowercaseQuery) ||
    project.technologies.some(tech =>
      tech.toLowerCase().includes(lowercaseQuery)
    )
  );
};

export const getProjectBySlug = (slug: string): Project | undefined => {
  return mockProjects.find(project => project.slug === slug);
};
