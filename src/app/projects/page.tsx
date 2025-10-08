import { Metadata } from 'next';
import ProjectsPage from '@/components/project/ProjectsPage';

export const metadata: Metadata = {
  title: 'Projects | Portfolio',
  description: 'Explore my featured projects showcasing full-stack development skills, from e-commerce platforms to task management dashboards.',
  keywords: ['Projects', 'Portfolio', 'Full-Stack Development', 'React', 'Node.js'],
};

export default function Projects() {
  return <ProjectsPage />;
}
