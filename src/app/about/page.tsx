import { Metadata } from 'next';
import AboutPage from '@/components/layout/AboutPage';

export const metadata: Metadata = {
  title: 'About | Portfolio',
  description: 'Learn more about my background, skills, and experience as a full-stack developer passionate about creating innovative solutions.',
  keywords: ['About', 'Full-Stack Developer', 'Experience', 'Skills'],
};

export default function About() {
  return <AboutPage />;
}
