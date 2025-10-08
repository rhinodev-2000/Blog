'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { FiExternalLink, FiGithub, FiCalendar, FiClock } from 'react-icons/fi';
import { ProjectCardProps } from '@/types';

const ProjectCard = ({ project, variant = 'default' }: ProjectCardProps) => {
  const isCompact = variant === 'compact';

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className={`card group cursor-pointer h-full ${isCompact ? 'flex flex-row space-x-6 p-6' : ''}`}
    >
      <Link href={`/projects`} className="block h-full">
        <div className={`h-full ${isCompact ? 'flex-1' : ''}`}>
          {/* Project Image/Thumbnail */}
          <div className={`relative overflow-hidden rounded-lg mb-4 ${isCompact ? 'w-32 h-24 flex-shrink-0' : 'aspect-video'}`}>
            <div className="w-full h-full bg-gradient-to-br from-primary-100 to-secondary-100 flex items-center justify-center">
              <FiGithub size={isCompact ? 24 : 48} className="text-primary-600" />
            </div>
            {project.featured && (
              <div className="absolute top-2 right-2 bg-primary-600 text-white text-xs px-2 py-1 rounded-full font-medium">
                Featured
              </div>
            )}
          </div>

          {/* Project Content */}
          <div className={isCompact ? 'flex-1' : ''}>
            <h3 className={`font-semibold mb-2 group-hover:text-primary-600 transition-colors ${isCompact ? 'text-lg' : 'heading-sm'}`}>
              {project.title}
            </h3>

            <p className={`text-foreground-muted mb-4 line-clamp-2 ${isCompact ? 'text-sm' : 'body-base'}`}>
              {project.description}
            </p>

            {/* Technologies */}
            <div className={`flex flex-wrap gap-2 mb-4 ${isCompact ? 'mb-2' : ''}`}>
              {project.technologies.slice(0, isCompact ? 2 : 3).map((tech) => (
                <span
                  key={tech}
                  className={`px-2 py-1 rounded text-xs font-medium ${
                    isCompact
                      ? 'bg-primary-50 text-primary-600'
                      : 'bg-primary-50 dark:bg-primary-900/20 text-primary-600'
                  }`}
                >
                  {tech}
                </span>
              ))}
              {project.technologies.length > (isCompact ? 2 : 3) && (
                <span className={`px-2 py-1 rounded text-xs font-medium ${isCompact ? 'bg-gray-100 text-gray-600' : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'}`}>
                  +{project.technologies.length - (isCompact ? 2 : 3)} more
                </span>
              )}
            </div>

            {/* Project Meta */}
            <div className={`flex items-center justify-between ${isCompact ? 'text-xs' : 'body-sm'}`}>
              <div className="flex items-center space-x-4 text-foreground-muted">
                <div className="flex items-center space-x-1">
                  <FiClock size={isCompact ? 12 : 16} />
                  <span>{project.duration}</span>
                </div>
                <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                  project.status === 'completed'
                    ? 'bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400'
                    : project.status === 'in-progress'
                    ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400'
                    : 'bg-gray-50 text-gray-600 dark:bg-gray-700 dark:text-gray-300'
                }`}>
                  {project.status.replace('-', ' ')}
                </div>
              </div>

              {/* Action Buttons */}
              <div className={`flex items-center space-x-2 ${isCompact ? 'opacity-0 group-hover:opacity-100' : ''}`}>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-primary-50 dark:hover:bg-primary-900/20 text-gray-600 dark:text-gray-300 hover:text-primary-600 transition-colors"
                  >
                    <FiExternalLink size={isCompact ? 14 : 16} />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-primary-50 dark:hover:bg-primary-900/20 text-gray-600 dark:text-gray-300 hover:text-primary-600 transition-colors"
                  >
                    <FiGithub size={isCompact ? 14 : 16} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProjectCard;
