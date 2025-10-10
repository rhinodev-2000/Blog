'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { FiArrowRight, FiCode, FiDatabase, FiGlobe, FiStar, FiUsers, FiZap } from 'react-icons/fi';
import { getFeaturedProjects } from '@/lib/projects';

const HomePage = () => {
  const featuredProjects = getFeaturedProjects();

  const stats = [
    { label: 'Projects Completed', value: '15+', icon: FiCode },
    { label: 'Technologies Mastered', value: '12+', icon: FiDatabase },
    { label: 'Years Experience', value: '3+', icon: FiGlobe },
    { label: 'Happy Clients', value: '20+', icon: FiUsers },
  ];

  const skills = [
    'React & Next.js',
    'Node.js & Express',
    'TypeScript',
    'Python & Django',
    'Database Design',
    'Cloud & DevOps',
    'UI/UX Design',
    'API Development'
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="section-padding relative">
        <div className="container-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="heading-xl text-foreground mb-6">
                AI Operations Engineer
                <span className="block bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                  Crafting Digital Solutions
                </span>
              </h1>
          <p className="body-lg text-foreground-muted mb-8 leading-relaxed">
            Passionate about creating innovative web applications, solving complex problems,
            and delivering exceptional user experiences through clean, efficient code.
          </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Link href="/projects" className="btn-primary flex items-center justify-center">
                  View Projects
                  <FiArrowRight className="ml-2" size={20} />
                </Link>
                <Link href="/about" className="btn-outline">
                  Learn More About Me
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Artistic Avatar - Top Right on large screens, centered on mobile */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.3,
              type: "spring",
              stiffness: 120
            }}
            className="flex justify-center my-16 lg:my-0 lg:absolute lg:top-8 lg:right-8 z-10"
          >
            <div className="relative">
              {/* Coder-style Avatar */}
              <div className="relative w-32 h-40 sm:w-40 sm:h-52 lg:w-64 lg:h-80 xl:w-72 xl:h-96">
                {/* Terminal glow */}
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.15, 0.3, 0.15]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute inset-0 rounded-lg bg-gradient-to-r from-green-400/20 via-blue-400/25 to-purple-400/20 blur-lg"
                />

                {/* Code editor border */}
                <div className="absolute inset-0 rounded-lg p-1.5">
                  <div className="w-full h-full rounded-md bg-gradient-to-br from-slate-700 via-slate-600 to-slate-800 relative overflow-hidden shadow-lg">
                    {/* Terminal grid */}
                    <div className="absolute inset-0 opacity-10">
                      <div className="absolute inset-0" style={{
                        backgroundImage: `radial-gradient(circle at 1px 1px, rgba(34, 197, 94, 0.4) 1px, transparent 0)`,
                        backgroundSize: '8px 8px'
                      }}></div>
                    </div>

                    {/* Window controls */}
                    <div className="absolute top-1 left-1.5 flex space-x-1">
                      <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
                      <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full"></div>
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                    </div>

                    {/* Terminal cursor */}
                    <motion.div
                      animate={{ opacity: [0, 1, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="absolute top-2 right-2 w-1 h-2 bg-green-400 rounded-sm"
                    />

                    {/* Inner glow */}
                    <div className="absolute inset-0.5 rounded-md bg-gradient-to-t from-slate-900/60 to-slate-600/20"></div>
                  </div>
                </div>

                {/* Avatar image */}
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  className="absolute inset-1 w-full h-full"
                >
                  <img
                    src="/images/Avt.jpg"
                    alt="Profile Avatar"
                    className="w-full h-full object-cover rounded-md"
                  />

                  {/* Matrix overlay */}
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-green-500/5 to-green-500/10 opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                </motion.div>

                {/* Code elements */}
                <motion.div
                  animate={{
                    rotate: 360,
                    scale: [0.7, 1, 0.7]
                  }}
                  transition={{
                    rotate: { duration: 10, repeat: Infinity, ease: "linear" },
                    scale: { duration: 2.5, repeat: Infinity, ease: "easeInOut" }
                  }}
                  className="absolute -top-1 -right-1 w-3 h-3 bg-slate-700 rounded-sm flex items-center justify-center shadow-md border border-slate-600"
                >
                  <span className="text-green-400 text-xs font-mono">{"</>"}</span>
                </motion.div>

                {/* Binary indicator */}
                <motion.div
                  animate={{
                    y: [0, -2, 0],
                    opacity: [0, 0.8, 0]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute bottom-0.5 left-1 text-green-400 text-xs font-mono"
                >
                  11010
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Skills Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div className="card p-8">
                <div className="space-y-4">
                  <div className="text-center mb-4">
                    <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">Vo Tran Phu</h3>
                    <div className="flex items-center justify-center space-x-3">
                      <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-lg font-semibold text-green-600 dark:text-green-400">AI Operations Engineer</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="body-sm">Frontend Development</span>
                      <span className="body-sm text-primary-600">95%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-primary-600 h-2 rounded-full" style={{ width: '95%' }}></div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="body-sm">Backend Development</span>
                      <span className="body-sm text-primary-600">90%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-primary-600 h-2 rounded-full" style={{ width: '90%' }}></div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="body-sm">DevOps & Deployment</span>
                      <span className="body-sm text-primary-600">85%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-primary-600 h-2 rounded-full" style={{ width: '85%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gray-50 dark:bg-slate-800 section-padding">
        <div className="container-padding">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="flex justify-center mb-4">
                    <div className="p-3 bg-primary-100 dark:bg-primary-900/30 rounded-full">
                      <Icon size={32} className="text-primary-600" />
                    </div>
                  </div>
                  <div className="heading-lg text-primary-600 mb-2">{stat.value}</div>
                  <div className="body-base text-foreground-muted">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Projects Preview */}
      <section className="section-padding">
        <div className="container-padding">
          <div className="text-center mb-12">
            <h2 className="heading-lg mb-4">Featured Projects</h2>
            <p className="body-lg text-foreground-muted max-w-2xl mx-auto">
              Here are some of my recent projects that showcase my skills in full-stack development,
              from e-commerce platforms to collaborative tools.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredProjects.slice(0, 3).map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card group cursor-pointer hover:shadow-lg transition-all duration-300"
              >
                <div className="aspect-video bg-gradient-to-br from-primary-100 to-secondary-100 rounded-lg mb-4 flex items-center justify-center">
                  <FiCode size={48} className="text-primary-600" />
                </div>
                <h3 className="heading-sm mb-2 group-hover:text-primary-600 transition-colors">
                  {project.title}
                </h3>
                <p className="body-sm text-foreground-muted mb-4 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-primary-50 dark:bg-primary-900/20 text-primary-600 rounded text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/projects`}
                  className="body-sm text-primary-600 hover:text-primary-700 font-medium flex items-center"
                >
                  View Project
                  <FiArrowRight className="ml-1" size={16} />
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/projects" className="btn-outline">
              View All Projects
            </Link>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="bg-gray-50 dark:bg-slate-800 section-padding">
        <div className="container-padding">
          <div className="text-center mb-12">
            <h2 className="heading-lg mb-4">Technical Expertise</h2>
            <p className="body-lg text-foreground-muted max-w-2xl mx-auto">
              Proficient across the full technology stack, from modern frontend frameworks
              to scalable backend solutions and cloud infrastructure.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {skills.map((skill, index) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-white dark:bg-slate-700 rounded-lg p-4 text-center hover:shadow-md transition-shadow"
              >
                <span className="body-base text-foreground">{skill}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding">
        <div className="container-padding">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="card text-center p-12"
          >
            <FiZap size={48} className="text-primary-600 mx-auto mb-6" />
            <h2 className="heading-lg mb-4">Let's Build Something Amazing</h2>
            <p className="body-lg text-foreground-muted mb-8 max-w-2xl mx-auto">
              I'm always excited to take on new challenges and collaborate on innovative projects.
              Whether you have a specific idea in mind or need help bringing your vision to life,
              I'd love to hear from you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/projects" className="btn-primary">
                Explore My Work
              </Link>
              <Link href="/about" className="btn-outline">
                Get In Touch
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
