'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { FiFilter, FiSearch, FiGrid, FiList } from 'react-icons/fi';
import { mockProjects, TECHNOLOGIES, PROJECT_CATEGORIES } from '@/lib/projects';
import { Technology, ProjectCategory } from '@/types';
import ProjectCard from './ProjectCard';

const ProjectsPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTechnologies, setSelectedTechnologies] = useState<Technology[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory | 'all'>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filteredProjects = useMemo(() => {
    return mockProjects.filter(project => {
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesSearch =
          project.title.toLowerCase().includes(query) ||
          project.description.toLowerCase().includes(query) ||
          project.technologies.some(tech => tech.toLowerCase().includes(query));
        if (!matchesSearch) return false;
      }

      // Technology filter
      if (selectedTechnologies.length > 0) {
        const hasMatchingTech = selectedTechnologies.some(tech =>
          project.technologies.includes(tech)
        );
        if (!hasMatchingTech) return false;
      }

      // Category filter
      if (selectedCategory !== 'all' && project.category !== selectedCategory) {
        return false;
      }

      return true;
    });
  }, [searchQuery, selectedTechnologies, selectedCategory]);

  const handleTechnologyToggle = (technology: Technology) => {
    setSelectedTechnologies(prev =>
      prev.includes(technology)
        ? prev.filter(t => t !== technology)
        : [...prev, technology]
    );
  };

  return (
    <div className="section-padding">
      <div className="container-padding">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="heading-xl mb-4">My Projects</h1>
          <p className="body-lg text-foreground-muted max-w-2xl mx-auto">
            A showcase of my work spanning web applications, APIs, and full-stack solutions.
            Each project represents a unique challenge and learning opportunity.
          </p>
        </motion.div>

        {/* Filters and Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-8"
        >
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
            {/* Search Bar */}
            <div className="flex items-center space-x-4 mb-6">
              <div className="flex-1 relative">
                <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Search projects..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="input pl-10"
                />
              </div>
              <button
                onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
                className="p-3 rounded-lg border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                {viewMode === 'grid' ? <FiList size={20} /> : <FiGrid size={20} />}
              </button>
            </div>

            {/* Filter Tags */}
            <div className="space-y-4">
              <div>
                <h3 className="body-sm font-medium mb-3 flex items-center">
                  <FiFilter className="mr-2" size={16} />
                  Filter by Technology
                </h3>
                <div className="flex flex-wrap gap-2">
                  {TECHNOLOGIES.map((tech) => (
                    <button
                      key={tech}
                      onClick={() => handleTechnologyToggle(tech)}
                      className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                        selectedTechnologies.includes(tech)
                          ? 'bg-primary-600 text-white'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                      }`}
                    >
                      {tech}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="body-sm font-medium mb-3">Filter by Category</h3>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setSelectedCategory('all')}
                    className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                      selectedCategory === 'all'
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                    }`}
                  >
                    All Categories
                  </button>
                  {PROJECT_CATEGORIES.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                        selectedCategory === category
                          ? 'bg-primary-600 text-white'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Active Filters & Results Count */}
            <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-100 dark:border-gray-700">
              <div className="flex items-center space-x-2">
                {selectedTechnologies.length > 0 && (
                  <span className="body-sm text-foreground-muted">
                    {selectedTechnologies.length} technologie{selectedTechnologies.length > 1 ? 's' : ''} selected
                  </span>
                )}
                {selectedCategory !== 'all' && (
                  <span className="body-sm text-foreground-muted">
                    Category: {selectedCategory}
                  </span>
                )}
                {searchQuery && (
                  <span className="body-sm text-foreground-muted">
                    Search: "{searchQuery}"
                  </span>
                )}
              </div>
              <span className="body-sm text-foreground-muted">
                {filteredProjects.length} project{filteredProjects.length !== 1 ? 's' : ''} found
              </span>
            </div>
          </div>
        </motion.div>

        {/* Projects Grid/List */}
        {filteredProjects.length > 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={
              viewMode === 'grid'
                ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'
                : 'space-y-8'
            }
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <ProjectCard project={project} variant={viewMode === 'list' ? 'compact' : 'default'} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16"
          >
            <FiSearch size={48} className="text-gray-400 mx-auto mb-4" />
            <h3 className="heading-md mb-2">No projects found</h3>
            <p className="body-base text-foreground-muted">
              Try adjusting your search criteria or filters.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ProjectsPage;
