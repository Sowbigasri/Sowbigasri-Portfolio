'use client';

import { motion } from 'framer-motion';
import { Trophy, BookOpen, Code, Star, Zap, Users } from 'lucide-react';

const achievements = [
  {
    category: 'Competitions',
    icon: Trophy,
    color: 'from-neon-pink to-neon-blue',
    items: [
      { title: 'AI Hackathon Winner 2024', description: 'Won first prize for AI productivity tool', date: '2024' },
      { title: 'Dev Challenge Champion', description: 'Won coding competition with 1000+ participants', date: '2023' },
    ],
  },
  {
    category: 'Awards',
    icon: Star,
    color: 'from-aurora-blue to-aurora-purple',
    items: [
      { title: 'Developer of the Year', description: 'Recognition for outstanding contributions', date: '2024' },
      { title: 'Innovation Award', description: 'For creating cutting-edge solutions', date: '2023' },
    ],
  },
  {
    category: 'Research',
    icon: BookOpen,
    color: 'from-aurora-purple to-neon-pink',
    items: [
      { title: 'Published 3 Research Papers', description: 'AI and Machine Learning research', date: '2023-2024' },
      { title: 'Open Source Research', description: 'Contributed to academic projects', date: '2022' },
    ],
  },
  {
    category: 'Open Source',
    icon: Code,
    color: 'from-neon-blue to-aurora-cyan',
    items: [
      { title: '50+ Pull Requests Merged', description: 'Contributed to major open-source projects', date: 'Ongoing' },
      { title: 'Created 5 Popular Libraries', description: 'Used by 10K+ developers', date: '2021-2024' },
    ],
  },
  {
    category: 'Leadership',
    icon: Users,
    color: 'from-aurora-cyan to-neon-blue',
    items: [
      { title: 'Founded Dev Community', description: 'Growing community of 500+ members', date: '2023' },
      { title: 'Mentored 25+ Developers', description: 'Career guidance and technical mentoring', date: 'Ongoing' },
    ],
  },
  {
    category: 'Recognition',
    icon: Zap,
    color: 'from-neon-pink to-aurora-purple',
    items: [
      { title: 'Tech Blog Featured', description: 'Articles read by 50K+ developers', date: '2024' },
      { title: 'Speaker at Tech Conferences', description: 'Keynote at 3+ international conferences', date: '2023-2024' },
    ],
  },
];

export function Achievements() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const categoryVariants = {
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
          <h2 className="heading-2 text-gradient mb-4">Achievements</h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Awards, recognitions, and milestones throughout my professional journey.
          </p>
        </motion.div>

        {/* Achievements Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {achievements.map((category, idx) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={idx}
                variants={categoryVariants}
                className="space-y-4"
              >
                {/* Category Header */}
                <motion.div
                  className={`flex items-center gap-3 p-4 rounded-xl glass-sm border-l-4 border-gradient-to-b from-${category.color.split('-')[1]} to-${category.color.split('-')[2]}`}
                  whileHover={{ x: 4 }}
                >
                  <div className={`p-2 rounded-lg bg-gradient-to-br ${category.color}`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-semibold">{category.category}</h3>
                </motion.div>

                {/* Category Items */}
                <div className="space-y-3">
                  {category.items.map((item, itemIdx) => (
                    <motion.div
                      key={itemIdx}
                      className="glass-sm p-4 rounded-lg hover:bg-white/15 transition-all"
                      whileHover={{ y: -2, x: 4 }}
                      whileTap={{ scale: 0.98 }}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: itemIdx * 0.1 }}
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h4 className="font-semibold text-sm leading-tight group-hover:text-gradient transition-all">
                          {item.title}
                        </h4>
                        <span className="text-xs text-text-tertiary whitespace-nowrap flex-shrink-0">
                          {item.date}
                        </span>
                      </div>
                      <p className="text-xs text-text-secondary leading-relaxed">
                        {item.description}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Highlight Stats */}
        <motion.div
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          {[
            { value: '10+', label: 'Major Awards' },
            { value: '25+', label: 'Developers Mentored' },
            { value: '500+', label: 'Community Members' },
            { value: '50K+', label: 'Blog Readers' },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              className="glass-sm p-6 text-center rounded-xl"
              whileHover={{ scale: 1.05, y: -5 }}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <p className="text-2xl md:text-3xl font-bold text-gradient mb-2">
                {stat.value}
              </p>
              <p className="text-xs md:text-sm text-text-tertiary">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
