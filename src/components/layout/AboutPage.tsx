'use client';

import { motion } from 'framer-motion';
import { FiCode, FiDatabase, FiGlobe, FiUsers, FiAward, FiDownload, FiMail } from 'react-icons/fi';
import Link from 'next/link';
import { useEffect, useState } from 'react';

// Technology Carousel Component
const TechnologyCarousel = ({ technologies, techIcons, index }: { technologies: string[], techIcons: any, index: number }) => {

  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-800/30 dark:to-slate-700/30 rounded-lg p-3 border border-slate-200 dark:border-slate-600">
      <div className="flex flex-wrap gap-2 items-center">
        {technologies.map((tech, techIndex) => {
          const techData = techIcons[tech as keyof typeof techIcons] || { icon: '🔧', color: 'text-gray-500' };

          // Timing so pieces fly in sequence from right -> left, then pause and repeat
          const stepSeconds = 0.3;
          const holdSeconds = 1.2;
          const totalDuration = technologies.length * stepSeconds + holdSeconds;

          return (
            <motion.div
              key={tech}
              initial={{ x: 160, opacity: 0, scale: 0.95 }}
              animate={{ x: [160, 0, 0], opacity: [0, 1, 1] }}
              transition={{
                duration: totalDuration,
                times: [0, (techIndex * stepSeconds) / totalDuration, 1],
                ease: "easeOut",
                repeat: Infinity
              }}
            >
              <div className={`flex items-center bg-slate-50 dark:bg-slate-800/40 px-1.5 py-0.5 shadow-sm border rounded-sm ${techData.accent}` }>
                <span className={`text-[10px] font-bold ${techData.iconColor}`}>{techData.icon}</span>
                <span className="ml-1 font-medium text-[10px] text-slate-700 dark:text-slate-300 whitespace-nowrap">{tech}</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

const AboutPage = () => {
  const skills = [
    {
      category: 'Frontend Development',
      icon: FiCode,
      technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
      level: 95
    },
    {
      category: 'Backend Development',
      icon: FiDatabase,
      technologies: ['Node.js', 'Express', 'Python', 'Django', 'FastAPI'],
      level: 90
    },
    {
      category: 'Database & Cloud',
      icon: FiGlobe,
      technologies: ['MongoDB', 'PostgreSQL', 'AWS', 'Vercel', 'Docker'],
      level: 85
    },
    {
      category: 'AI Workflow Automation (n8n & Agents)',
      icon: FiGlobe,
      technologies: ['n8n', 'Agentic', 'Webhooks', 'Integrations', 'LLM Tools'],
      level: 86
    },
    {
      category: 'Tools & Others',
      icon: FiUsers,
      technologies: ['Git', 'Figma', 'VS Code', 'Postman', 'Jira'],
      level: 88
    }
  ];

  const achievements = [
    {
      icon: FiAward,
      title: 'Full-Stack Certification',
      description: 'Certified in modern web development practices',
      year: '2024'
    },
    {
      icon: FiCode,
      title: 'Open Source Contributor',
      description: 'Active contributor to React and Node.js communities',
      year: '2023'
    },
    {
      icon: FiUsers,
      title: 'Team Leadership',
      description: 'Led development teams on multiple successful projects',
      year: '2023'
    }
  ];

  const experiences = [
    {
      role: 'Senior Full-Stack Developer',
      company: 'Tech Solutions Inc.',
      period: '2023 - Present',
      description: 'Leading development of enterprise web applications, mentoring junior developers, and architecting scalable solutions.',
      technologies: ['React', 'Node.js', 'AWS', 'TypeScript']
    },
    {
      role: 'Full-Stack Developer',
      company: 'Digital Innovations Ltd.',
      period: '2021 - 2023',
      description: 'Developed and maintained multiple client projects, implemented CI/CD pipelines, and optimized application performance.',
      technologies: ['React', 'Python', 'Django', 'PostgreSQL']
    },
    {
      role: 'Frontend Developer',
      company: 'StartupXYZ',
      period: '2020 - 2021',
      description: 'Built responsive web applications, collaborated with design team, and implemented modern frontend best practices.',
      technologies: ['React', 'JavaScript', 'CSS', 'Figma']
    }
  ];

  return (
    <div className="section-padding">
      <div className="container-padding">
        {/* Artistic Avatar Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -180 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{
            duration: 1.2,
            type: "spring",
            stiffness: 100,
            damping: 15
          }}
          className="flex justify-center mb-20"
        >
          <div className="relative">
            {/* Coder-style Avatar Container - Square Design */}
            <div className="relative w-72 h-96 mx-auto">

              {/* Terminal-style Glow Ring */}
              <motion.div
                animate={{
                  scale: [1, 1.08, 1],
                  opacity: [0.2, 0.5, 0.2]
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute inset-0 rounded-2xl bg-gradient-to-r from-green-400/15 via-blue-400/20 to-purple-400/15 blur-2xl"
              />

              {/* Code Editor Border */}
              <div className="absolute inset-0 rounded-2xl p-3">
                <div className="w-full h-full rounded-xl bg-gradient-to-br from-slate-700 via-slate-600 to-slate-800 relative overflow-hidden shadow-2xl">
                  {/* Code editor grid pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0" style={{
                      backgroundImage: `radial-gradient(circle at 1px 1px, rgba(59, 130, 246, 0.3) 1px, transparent 0)`,
                      backgroundSize: '20px 20px'
                    }}></div>
                  </div>

                  {/* Terminal cursor blink */}
                  <motion.div
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="absolute top-4 right-4 w-2 h-5 bg-green-400 rounded-sm"
                  />

                  {/* Window controls (like VS Code) */}
                  <div className="absolute top-3 left-4 flex space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>

                  {/* Inner border glow */}
                  <div className="absolute inset-2 rounded-lg bg-gradient-to-t from-slate-900/50 to-slate-600/30"></div>
                </div>
              </div>

              {/* Avatar Image Container */}
              <div className="absolute inset-4 rounded-lg overflow-hidden bg-slate-800 shadow-inner">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full relative"
                >
                  <img
                    src="/images/Avt.jpg"
                    alt="Profile Avatar"
                    className="w-full h-full object-cover"
                  />

                  {/* Matrix-style overlay */}
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-green-500/5 to-green-500/10 opacity-0 hover:opacity-100 transition-opacity duration-500"></div>

                  {/* Binary code overlay - render after mount to avoid SSR hydration mismatch */}
                  {(() => {
                    const [showBinary, setShowBinary] = (globalThis as any).__abtBinState || [undefined, undefined];
                    // Local hook scope for client-only rendering
                    // eslint-disable-next-line react-hooks/rules-of-hooks
                    const [mounted, setMounted] = useState<boolean>(showBinary ?? false);
                    // eslint-disable-next-line react-hooks/rules-of-hooks
                    useEffect(() => { setMounted(true); }, []);
                    return mounted ? (
                      <div className="absolute inset-0 opacity-5 hover:opacity-15 transition-opacity duration-300 font-mono text-xs text-green-400 overflow-hidden">
                        <div className="animate-pulse">
                          {Array.from({length: 25}, (_, i) => (
                            <div key={i} className="whitespace-nowrap">
                              {Math.random().toString(2).substr(2, 20).replace(/0/g, '░').replace(/1/g, '▓')}
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : null;
                  })()}
                </motion.div>
              </div>

              {/* Coding Elements - Adjusted for rectangular shape */}
              <motion.div
                animate={{
                  rotate: [0, 360],
                  scale: [1, 1.1, 1]
                }}
                transition={{
                  rotate: { duration: 12, repeat: Infinity, ease: "linear" },
                  scale: { duration: 2.5, repeat: Infinity, ease: "easeInOut" }
                }}
                className="absolute -top-6 -right-6 w-12 h-12 bg-slate-700 rounded-xl flex items-center justify-center shadow-xl border border-slate-600"
              >
                <span className="text-green-400 text-xl font-mono">&lt;/&gt;</span>
              </motion.div>

              <motion.div
                animate={{
                  y: [0, -8, 0],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute -bottom-8 -left-6 w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center shadow-xl border border-slate-600"
              >
                <span className="text-blue-400 text-lg font-mono">{"{}"}</span>
              </motion.div>

              <motion.div
                animate={{
                  x: [0, 8, 0],
                  scale: [0.9, 1.1, 0.9]
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute top-8 -left-8 w-8 h-8 bg-slate-700 rounded-full flex items-center justify-center shadow-lg border border-slate-600"
              >
                <span className="text-purple-400 text-sm font-mono">;</span>
              </motion.div>

              {/* Code snippets floating - positioned to not overlap content */}
              <motion.div
                animate={{
                  x: [0, 12, -8, 0],
                  y: [0, -10, 6, 0],
                  opacity: [0, 0.8, 0.4, 0]
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute top-6 right-6 px-3 py-2 bg-slate-900/90 rounded-lg border border-slate-600 backdrop-blur-sm"
              >
                <div className="text-green-400 text-xs font-mono">console.log()</div>
              </motion.div>

              {/* Git branch indicator - moved to not overlap */}
              <motion.div
                animate={{
                  x: [0, -10, 10, 0],
                  y: [0, 6, -4, 0],
                  opacity: [0, 0.9, 1, 0]
                }}
                transition={{
                  duration: 9,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute bottom-6 left-6 px-2 py-1 bg-slate-800/90 rounded-full border border-slate-600 backdrop-blur-sm"
              >
                <div className="text-orange-400 text-xs font-mono flex items-center">
                  <span className="w-2 h-2 bg-orange-400 rounded-full mr-1"></span>
                  main
                </div>
              </motion.div>

              {/* Additional coding elements */}
              <motion.div
                animate={{
                  rotate: [0, -180, -360],
                  scale: [0.8, 1.1, 0.8]
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute top-1/2 -right-4 w-6 h-6 bg-slate-700 rounded-md flex items-center justify-center shadow-lg border border-slate-600"
              >
                <span className="text-cyan-400 text-xs font-mono">+</span>
              </motion.div>

              {/* Terminal window icon */}
              <motion.div
                animate={{
                  scale: [1, 1.15, 1],
                  rotate: [0, 2, -2, 0]
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute bottom-4 right-4 w-5 h-5 bg-slate-800 rounded-sm flex items-center justify-center shadow-lg border border-slate-600"
              >
                <span className="text-gray-400 text-xs">⌘</span>
              </motion.div>
            </div>

            {/* Compact Name & Title Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                delay: 1,
                duration: 0.8,
                type: "spring",
                stiffness: 200
              }}
              className="absolute -bottom-4 left-1/2 transform -translate-x-1/2"
            >
              <div className="relative">
                {/* Subtle glow effect */}
                <motion.div
                  animate={{
                    scale: [1, 1.05, 1],
                    opacity: [0.2, 0.4, 0.2]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute inset-0 bg-gradient-to-r from-green-400 via-blue-400 to-purple-400 rounded-xl blur-md"
                />

                {/* Ultra-compact transparent badge container */}
                <div className="relative bg-black/20 backdrop-blur-md text-white px-4 py-2 rounded-lg shadow-lg border border-white/20">
                  {/* Name Section - Ultra compact */}
                  <div className="text-center mb-0.5">
                    <motion.h2
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.2, duration: 0.6 }}
                      className="text-base font-bold text-white tracking-wide drop-shadow-lg"
                    >
                      Vo Tran Phu
                    </motion.h2>
                  </div>

                  {/* Title Section - Ultra compact */}
                  <div className="flex items-center justify-center space-x-1.5">
                    <motion.div
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="w-1.5 h-1.5 bg-green-400 rounded-full"
                    />
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1.4, duration: 0.6 }}
                      className="text-xs font-mono font-semibold text-green-400 tracking-wide drop-shadow-lg"
                    >
                      AI Operations Engineer
                    </motion.span>
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                      className="text-green-400 text-xs drop-shadow-lg"
                    >
                      ▶
                    </motion.div>
                  </div>

                  {/* Minimal decorative elements */}
                  <motion.div
                    animate={{
                      rotate: [0, 360],
                      scale: [0.8, 1, 0.8]
                    }}
                    transition={{
                      rotate: { duration: 8, repeat: Infinity, ease: "linear" },
                      scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                    }}
                    className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-green-400 rounded-full opacity-50"
                  />
                  
                  <motion.div
                    animate={{
                      y: [0, -1, 0],
                      opacity: [0.3, 0.6, 0.3]
                    }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="absolute -bottom-0.5 -left-0.5 w-1.5 h-1.5 bg-blue-400 rounded-full opacity-50"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mb-16"
        >
          <h1 className="heading-xl mb-6">About Me</h1>
          <p className="body-lg text-foreground-muted max-w-4xl mx-auto leading-relaxed">
            Passionate AI Operations Engineer with 3+ years of experience creating innovative web solutions
            and deploying intelligent systems. I love turning complex problems into simple, beautiful,
            and intuitive solutions that leverage the power of artificial intelligence.
            <span className="block mt-4 text-green-400 font-mono tracking-wide">
              ▶ Building intelligent digital experiences that make a difference
            </span>
          </p>
        </motion.div>

        {/* Personal Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h2 className="heading-lg mb-6 font-mono">~/dev/journey</h2>
            <div className="space-y-4 body-base text-foreground-muted">
              <p>
                <span className="text-green-400 font-mono">$ cat</span> My programming journey began during college when I built my first website for a local business.
                What started as curiosity quickly became a passion for creating digital experiences that make a difference.
              </p>
              <p>
                <span className="text-blue-400 font-mono">$ git log --oneline</span> Over the years, I've had the privilege of working with startups and established companies,
                helping them build scalable web applications and robust backend systems. I believe in writing
                clean, maintainable code and creating user-centric designs.
              </p>
              <p>
                <span className="text-purple-400 font-mono">$ npm run dev</span> When I'm not coding, you'll find me exploring new technologies, contributing to open source projects,
                or sharing knowledge with the developer community through blog posts and mentoring.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="card p-8"
          >
            <h3 className="heading-md mb-6">Quick Facts</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                <span className="body-base">3+ years of professional experience</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                <span className="body-base">15+ projects completed</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                <span className="body-base">Open source contributor</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                <span className="body-base">Remote work enthusiast</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Technical Skills Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-16"
        >
          <h2 className="heading-lg text-center mb-12">Technical Skills</h2>
          
          {/* Skills Categories Grid with Individual Animations */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {skills.map((skill, index) => {
              const Icon = skill.icon;
              
              // Technology icons mapping with techy accents (border/text) and neutral bg
              const techIcons = {
                'React': { icon: '⚛️', iconColor: 'text-cyan-400', accent: 'border-cyan-400/70' },
                'Next.js': { icon: '▲', iconColor: 'text-slate-300 dark:text-white', accent: 'border-slate-400/70' },
                'TypeScript': { icon: 'TS', iconColor: 'text-blue-500', accent: 'border-blue-400/70' },
                'Tailwind CSS': { icon: 'TW', iconColor: 'text-cyan-500', accent: 'border-cyan-400/70' },
                'Framer Motion': { icon: 'FM', iconColor: 'text-fuchsia-400', accent: 'border-fuchsia-400/70' },
                'Node.js': { icon: '🟢', iconColor: 'text-emerald-400', accent: 'border-emerald-400/70' },
                'Express': { icon: 'EX', iconColor: 'text-gray-500 dark:text-gray-300', accent: 'border-gray-400/70' },
                'Python': { icon: 'PY', iconColor: 'text-yellow-400', accent: 'border-yellow-400/70' },
                'Django': { icon: 'DJ', iconColor: 'text-emerald-500', accent: 'border-emerald-400/70' },
                'FastAPI': { icon: 'FA', iconColor: 'text-emerald-400', accent: 'border-emerald-400/70' },
                'MongoDB': { icon: 'M', iconColor: 'text-green-500', accent: 'border-green-400/70' },
                'PostgreSQL': { icon: 'PG', iconColor: 'text-sky-500', accent: 'border-sky-400/70' },
                'AWS': { icon: 'AWS', iconColor: 'text-orange-400', accent: 'border-orange-400/70' },
                'Vercel': { icon: '▲', iconColor: 'text-slate-900 dark:text-white', accent: 'border-slate-400/70' },
                'Docker': { icon: '🐳', iconColor: 'text-sky-400', accent: 'border-sky-400/70' },
                'Git': { icon: 'G', iconColor: 'text-orange-500', accent: 'border-orange-400/70' },
                'Figma': { icon: 'F', iconColor: 'text-pink-500', accent: 'border-pink-400/70' },
                'VS Code': { icon: 'VS', iconColor: 'text-blue-500', accent: 'border-blue-400/70' },
                'Postman': { icon: 'P', iconColor: 'text-orange-400', accent: 'border-orange-400/70' },
                'Jira': { icon: 'J', iconColor: 'text-sky-500', accent: 'border-sky-400/70' },
                // n8n & Agents
                'n8n': { icon: 'n8', iconColor: 'text-rose-400', accent: 'border-rose-400/70' },
                'Agentic': { icon: 'AG', iconColor: 'text-violet-400', accent: 'border-violet-400/70' },
                'Webhooks': { icon: 'WH', iconColor: 'text-teal-400', accent: 'border-teal-400/70' },
                'Integrations': { icon: 'INT', iconColor: 'text-indigo-400', accent: 'border-indigo-400/70' },
                'LLM Tools': { icon: 'LLM', iconColor: 'text-purple-400', accent: 'border-purple-400/70' }
              };

              return (
                <motion.div
                  key={skill.category}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="card p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-200/50 dark:border-gray-700/50"
                >
                  <div className="flex items-center mb-4">
                    <Icon size={24} className="text-primary-600 mr-3" />
                    <h3 className="heading-sm">{skill.category}</h3>
                  </div>

                  <div className="mb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="body-sm">Proficiency</span>
                      <span className="body-sm text-blue-600">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 1.5, delay: 0.5 + index * 0.1, ease: "easeOut" }}
                        className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full shadow-sm"
                      >
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.5, delay: 1.5 + index * 0.1 }}
                          className="w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent"
                        />
                      </motion.div>
                    </div>
                  </div>

                  {/* Interactive Technology Carousel for each category */}
                  <TechnologyCarousel 
                    technologies={skill.technologies}
                    techIcons={techIcons}
                    index={index}
                  />
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Experience Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-16"
        >
          <h2 className="heading-lg text-center mb-12">Professional Experience</h2>
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card p-6"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="heading-sm mb-1">{exp.role}</h3>
                    <p className="body-base text-primary-600 font-medium">{exp.company}</p>
                  </div>
                  <span className="body-sm text-foreground-muted mt-2 md:mt-0">{exp.period}</span>
                </div>

                <p className="body-base text-foreground-muted mb-4">{exp.description}</p>

                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mb-16"
        >
          <h2 className="heading-lg text-center mb-12">Achievements & Recognition</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="card p-6 text-center"
                >
                  <Icon size={32} className="text-primary-600 mx-auto mb-4" />
                  <h3 className="heading-sm mb-2">{achievement.title}</h3>
                  <p className="body-sm text-foreground-muted mb-2">{achievement.description}</p>
                  <span className="body-sm text-primary-600 font-medium">{achievement.year}</span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center"
        >
          <div className="card p-12">
            <h2 className="heading-lg mb-4">Let's Work Together</h2>
            <p className="body-lg text-foreground-muted mb-8 max-w-2xl mx-auto">
              I'm always excited to take on new challenges and collaborate on innovative projects.
              Whether you have a specific project in mind or just want to chat about technology,
              I'd love to hear from you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/projects" className="btn-primary">
                View My Work
              </Link>
              <button
                type="button"
                onClick={() => {
                  const url = `https://mail.google.com/mail/?view=cm&fs=1&to=votranphu45@gmail.com&su=${encodeURIComponent("Hello Phu - Let's connect")}&body=${encodeURIComponent("Hi Phu,\n\nI'd love to chat about...")}`;
                  const w = 720; const h = 560;
                  const y = Math.max(0, (window.outerHeight - h) / 2);
                  const x = Math.max(0, (window.outerWidth - w) / 2);
                  window.open(url, 'gmailCompose', `width=${w},height=${h},left=${x},top=${y},scrollbars=yes,resizable=yes,noopener,noreferrer`);
                }}
                className="btn-outline flex items-center justify-center"
                title="Open Gmail compose (prefilled)"
                aria-label="Get in touch via email"
              >
                <FiMail className="mr-2" size={20} />
                Get In Touch
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AboutPage;
