'use client';

import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Heart, Target } from 'lucide-react';

const aboutItems = [
  {
    icon: GraduationCap,
    title: 'Education',
    description: 'Bachelor of Science in Computer Science from University Name. Graduated with honors and specialized in Artificial Intelligence and Software Engineering.',
  },
  {
    icon: Briefcase,
    title: 'Career Goal',
    description: 'To build innovative solutions that leverage AI and modern web technologies to solve real-world problems and create meaningful impact.',
  },
  {
    icon: Target,
    title: 'Interests',
    description: 'Full-stack development, AI/ML integration, cloud architecture, open-source contribution, and mentoring junior developers.',
  },
  {
    icon: Heart,
    title: 'Personal',
    description: 'When not coding, I enjoy contributing to open-source projects, writing technical blogs, and exploring new technologies.',
  },
];

export function About() {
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
    <section id="about" className="relative section z-10">
      <div className="section-container">
        {/* Section Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="heading-2 text-gradient mb-4">About Me</h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Passionate software engineer with a focus on building scalable, performant applications and fostering innovation through code.
          </p>
        </motion.div>

        {/* About Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {aboutItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group card-glass-hover p-8 space-y-4"
              >
                {/* Icon */}
                <motion.div
                  className="w-12 h-12 rounded-lg bg-gradient-to-br from-aurora-blue to-aurora-purple flex items-center justify-center group-hover:shadow-glow-lg transition-all duration-300"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <Icon className="w-6 h-6 text-white" />
                </motion.div>

                {/* Content */}
                <div>
                  <h3 className="heading-3 mb-2">{item.title}</h3>
                  <p className="text-text-secondary leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Accent line */}
                <motion.div
                  className="h-0.5 bg-gradient-to-r from-aurora-blue to-transparent"
                  initial={{ width: 0 }}
                  whileInView={{ width: '100%' }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Timeline */}
        <motion.div
          className="mt-20 max-w-3xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="heading-3 mb-12 text-center">Professional Journey</h3>

          <div className="space-y-8">
            {[
              {
                year: '2024',
                title: 'Senior Software Engineer',
                company: 'Tech Company',
                description: 'Leading full-stack development of AI-powered features',
              },
              {
                year: '2022',
                title: 'Full-Stack Developer',
                company: 'Startup Name',
                description: 'Built scalable web applications and mentored junior developers',
              },
              {
                year: '2020',
                title: 'Junior Developer',
                company: 'One Company',
                description: 'Started career building web applications with React and Node.js',
              },
            ].map((entry, idx) => (
              <motion.div
                key={idx}
                className="relative pl-8"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                {/* Timeline dot */}
                <motion.div
                  className="absolute left-0 top-1 w-4 h-4 rounded-full bg-gradient-to-r from-aurora-blue to-aurora-purple shadow-glow-md"
                  whileHover={{ scale: 1.3 }}
                />

                {/* Timeline line */}
                {idx !== 2 && (
                  <div className="absolute left-1.5 top-6 w-0.5 h-12 bg-gradient-to-b from-aurora-blue to-transparent" />
                )}

                {/* Content */}
                <div className="glass-sm p-6">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="heading-3">{entry.title}</h4>
                    <span className="text-sm text-neon-blue font-semibold">{entry.year}</span>
                  </div>
                  <p className="text-text-tertiary text-sm mb-2">{entry.company}</p>
                  <p className="text-text-secondary">{entry.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
