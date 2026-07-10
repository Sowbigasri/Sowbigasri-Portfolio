'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Github, ExternalLink, X } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'AI Content Generator',
    description: 'Intelligent content generation platform using GPT-4 and advanced NLP techniques.',
    longDescription: 'A full-stack web application that leverages OpenAI GPT-4 to generate high-quality content. Features include template customization, batch processing, and real-time content improvement suggestions.',
    image: 'https://via.placeholder.com/400x250?text=AI+Content',
    techs: ['Next.js', 'TypeScript', 'OpenAI API', 'Tailwind CSS', 'PostgreSQL'],
    github: '#',
    live: '#',
    featured: true,
  },
  {
    id: 2,
    title: 'Real-time Collaboration Tool',
    description: 'Collaborative workspace for teams to work on projects in real-time.',
    longDescription: 'A real-time collaboration platform built with WebSockets and operational transformation for seamless multi-user editing experience.',
    image: 'https://via.placeholder.com/400x250?text=Collab+Tool',
    techs: ['React', 'Socket.io', 'Node.js', 'MongoDB', 'WebRTC'],
    github: '#',
    live: '#',
    featured: true,
  },
  {
    id: 3,
    title: 'Analytics Dashboard',
    description: 'Real-time analytics and visualization platform for business metrics.',
    longDescription: 'Enterprise-grade analytics dashboard with real-time data processing, custom visualizations, and predictive insights.',
    image: 'https://via.placeholder.com/400x250?text=Analytics',
    techs: ['React', 'D3.js', 'Python', 'Apache Spark', 'PostgreSQL'],
    github: '#',
    live: '#',
  },
  {
    id: 4,
    title: 'Mobile Fitness App',
    description: 'Cross-platform fitness tracking application with AI-powered insights.',
    longDescription: 'Native mobile and web application for fitness tracking with personalized workout recommendations using machine learning.',
    image: 'https://via.placeholder.com/400x250?text=Fitness',
    techs: ['React Native', 'TypeScript', 'Firebase', 'TensorFlow', 'Redux'],
    github: '#',
    live: '#',
  },
  {
    id: 5,
    title: 'E-commerce Platform',
    description: 'Full-featured e-commerce solution with payment integration.',
    longDescription: 'Complete e-commerce platform with inventory management, payment processing, and order tracking.',
    image: 'https://via.placeholder.com/400x250?text=E-commerce',
    techs: ['Next.js', 'Stripe', 'PostgreSQL', 'Redis', 'AWS'],
    github: '#',
    live: '#',
  },
  {
    id: 6,
    title: 'Learning Management System',
    description: 'Educational platform for online course delivery and student engagement.',
    longDescription: 'Comprehensive LMS platform with interactive lessons, progress tracking, and gamification features.',
    image: 'https://via.placeholder.com/400x250?text=LMS',
    techs: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Socket.io'],
    github: '#',
    live: '#',
  },
];

function ProjectCard({ project, onSelect }: { project: typeof projects[0]; onSelect: () => void }) {
  return (
    <motion.div
      className="group h-full card-glass-hover p-6 cursor-pointer overflow-hidden"
      onClick={onSelect}
      whileHover={{ y: -10 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      {/* Image Container */}
      <div className="relative h-40 rounded-xl overflow-hidden mb-6 bg-gradient-to-br from-aurora-blue/20 to-aurora-purple/20">
        <motion.div
          className="w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: `url(${project.image})`,
          }}
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
        />

        {/* Tech Stack Badges */}
        <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          {project.techs.slice(0, 2).map((tech, idx) => (
            <span
              key={idx}
              className="text-xs px-2 py-1 rounded-full glass-sm backdrop-blur-md"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="space-y-3">
        {project.featured && (
          <span className="inline-block text-xs font-semibold text-neon-pink bg-neon-pink/20 px-3 py-1 rounded-full">
            ⭐ Featured
          </span>
        )}

        <h3 className="heading-3 group-hover:text-gradient transition-all">{project.title}</h3>
        <p className="text-text-secondary text-sm leading-relaxed">{project.description}</p>

        {/* Action buttons */}
        <div className="flex gap-3 pt-4">
          <motion.a
            href={project.github}
            className="flex items-center gap-2 text-sm text-text-tertiary hover:text-neon-blue transition-colors"
            onClick={(e) => e.stopPropagation()}
            whileHover={{ x: 2 }}
          >
            <Github className="w-4 h-4" />
            Code
          </motion.a>
          <motion.a
            href={project.live}
            className="flex items-center gap-2 text-sm text-text-tertiary hover:text-neon-blue transition-colors"
            onClick={(e) => e.stopPropagation()}
            whileHover={{ x: 2 }}
          >
            <ExternalLink className="w-4 h-4" />
            Demo
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
}

function ProjectModal({ project, isOpen, onClose }: { project: typeof projects[0]; isOpen: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-dark-bg/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Modal */}
          <motion.div
            className="relative glass-dark max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-2xl p-8"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <motion.button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 glass hover:bg-white/20 rounded-lg transition-all"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <X className="w-5 h-5" />
            </motion.button>

            {/* Image */}
            <div className="h-80 rounded-xl overflow-hidden mb-6 bg-gradient-to-br from-aurora-blue/20 to-aurora-purple/20">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Content */}
            <h2 className="heading-2 mb-4">{project.title}</h2>
            <p className="text-text-secondary mb-6 leading-relaxed">{project.longDescription}</p>

            {/* Tech Stack */}
            <div className="mb-8">
              <h3 className="font-semibold mb-3">Technologies</h3>
              <div className="flex flex-wrap gap-2">
                {project.techs.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 text-sm rounded-full glass-sm border border-neon-blue/30 text-neon-blue"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex gap-4">
              <motion.a
                href={project.github}
                className="flex-1 btn-gradient flex items-center justify-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Github className="w-5 h-5" />
                View Code
              </motion.a>
              <motion.a
                href={project.live}
                className="flex-1 btn-glass flex items-center justify-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ExternalLink className="w-5 h-5" />
                Live Demo
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  return (
    <section id="projects" className="relative section z-10">
      <div className="section-container">
        {/* Section Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="heading-2 text-gradient mb-4">Featured Projects</h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            A selection of projects showcasing my expertise in full-stack development, AI integration, and scalable architecture.
          </p>
        </motion.div>

        {/* Featured Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={() => setSelectedProject(project)}
            />
          ))}
        </div>

        {/* View All Projects Button */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <motion.button
            className="btn-glass px-8 py-3"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View All Projects on GitHub
          </motion.button>
        </motion.div>
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          isOpen={!!selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
