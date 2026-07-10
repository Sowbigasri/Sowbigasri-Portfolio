'use client';

import { motion } from 'framer-motion';
import { Github, Star, GitFork, Code } from 'lucide-react';

const repositories = [
  {
    name: 'AI-Powered Chat',
    description: 'Real-time chat application with AI-powered responses',
    stars: 2500,
    forks: 320,
    language: 'TypeScript',
    url: '#',
    topics: ['AI', 'Chat', 'Real-time'],
  },
  {
    name: 'React Component Library',
    description: 'Reusable premium component library with Storybook',
    stars: 1800,
    forks: 250,
    language: 'React',
    url: '#',
    topics: ['React', 'Components', 'UI'],
  },
  {
    name: 'Performance Dashboard',
    description: 'Real-time performance monitoring and analytics dashboard',
    stars: 1200,
    forks: 180,
    language: 'Next.js',
    url: '#',
    topics: ['Dashboard', 'Analytics', 'Monitoring'],
  },
  {
    name: 'API Gateway Middleware',
    description: 'Robust API gateway with rate limiting and caching',
    stars: 950,
    forks: 120,
    language: 'Node.js',
    url: '#',
    topics: ['API', 'Backend', 'DevOps'],
  },
  {
    name: 'ML Pipeline Framework',
    description: 'End-to-end machine learning pipeline execution framework',
    stars: 1100,
    forks: 200,
    language: 'Python',
    url: '#',
    topics: ['ML', 'Python', 'AI'],
  },
  {
    name: 'Data Visualization Suite',
    description: 'Interactive data visualization components for React',
    stars: 850,
    forks: 110,
    language: 'React',
    url: '#',
    topics: ['Visualization', 'D3', 'Data'],
  },
];

const stats = [
  { label: 'Public Repos', value: '45+', trend: '+5' },
  { label: 'Total Stars', value: '8.2K', trend: '+1.2K' },
  { label: 'Contributions', value: '2500+', trend: '+300' },
  { label: 'Followers', value: '3.5K', trend: '+500' },
];

export function GitHub() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="relative section z-10">
      <div className="section-container">
        {/* Section Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="heading-2 text-gradient mb-4">GitHub Activity</h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Open source contributions and popular projects showcasing my development expertise.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20 max-w-4xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="glass-sm p-6 rounded-xl text-center hover:bg-white/15 transition-all"
              whileHover={{ y: -5, scale: 1.05 }}
            >
              <p className="text-xs text-text-tertiary mb-2">{stat.label}</p>
              <p className="text-2xl font-bold text-neon-blue mb-1">{stat.value}</p>
              <p className="text-xs text-neon-pink font-semibold">{stat.trend} this year</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Pinned Repositories */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <motion.h3
            className="heading-3 text-gradient mb-8"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            Pinned Repositories
          </motion.h3>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {repositories.map((repo, idx) => (
              <motion.a
                key={idx}
                href={repo.url}
                variants={itemVariants}
                className="group card-glass-hover p-6"
                whileHover={{ y: -8 }}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Code className="w-5 h-5 text-neon-blue" />
                    <h4 className="font-semibold group-hover:text-gradient transition-all">
                      {repo.name}
                    </h4>
                  </div>
                  <span className="text-xs px-2 py-1 rounded-full glass-sm text-neon-purple border border-neon-purple/30">
                    {repo.language}
                  </span>
                </div>

                {/* Description */}
                <p className="text-sm text-text-secondary mb-4 leading-relaxed">
                  {repo.description}
                </p>

                {/* Topics */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {repo.topics.map((topic, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-xs px-2 py-1 rounded-full bg-white/5 text-text-tertiary"
                    >
                      {topic}
                    </span>
                  ))}
                </div>

                {/* Stats */}
                <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                  <motion.div
                    className="flex items-center gap-1.5 text-sm text-text-secondary hover:text-neon-yellow transition-colors"
                    whileHover={{ x: 2 }}
                  >
                    <Star className="w-4 h-4" />
                    {repo.stars}
                  </motion.div>
                  <motion.div
                    className="flex items-center gap-1.5 text-sm text-text-secondary hover:text-neon-blue transition-colors"
                    whileHover={{ x: 2 }}
                  >
                    <GitFork className="w-4 h-4" />
                    {repo.forks}
                  </motion.div>
                </div>
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* GitHub Button */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <motion.a
            href="#"
            className="btn-gradient flex items-center gap-2 group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Github className="w-5 h-5" />
            View All Projects on GitHub
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
