'use client';

import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';

const skillCategories = [
  {
    title: 'Frontend',
    skills: [
      { name: 'React', level: 95 },
      { name: 'TypeScript', level: 90 },
      { name: 'Tailwind CSS', level: 92 },
      { name: 'Next.js', level: 88 },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node.js', level: 90 },
      { name: 'Python', level: 85 },
      { name: 'PostgreSQL', level: 88 },
      { name: 'MongoDB', level: 87 },
    ],
  },
  {
    title: 'AI & ML',
    skills: [
      { name: 'Machine Learning', level: 80 },
      { name: 'Deep Learning', level: 75 },
      { name: 'TensorFlow', level: 78 },
      { name: 'Python', level: 85 },
    ],
  },
  {
    title: 'Tools & DevOps',
    skills: [
      { name: 'Git & GitHub', level: 95 },
      { name: 'Docker', level: 82 },
      { name: 'AWS', level: 80 },
      { name: 'CI/CD', level: 85 },
    ],
  },
];

function CircularProgress({ percentage, name }: { percentage: number; name: string }) {
  const circleRef = useRef<SVGCircleElement>(null);
  const circumference = 2 * Math.PI * 45;

  useEffect(() => {
    if (!circleRef.current) return;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;
    circleRef.current.style.strokeDashoffset = String(strokeDashoffset);
  }, [percentage, circumference]);

  return (
    <motion.div
      className="flex flex-col items-center justify-center"
      whileHover={{ scale: 1.05 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <div className="relative w-32 h-32">
        {/* Background circle */}
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="rgba(255, 255, 255, 0.1)"
            strokeWidth="3"
          />
          {/* Animated circle */}
          <motion.circle
            ref={circleRef}
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="url(#gradient)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: 0.2 }}
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0ea5e9" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
          </defs>
        </svg>

        {/* Center text */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.span
            className="text-2xl font-bold text-neon-blue"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1.5 }}
          >
            {percentage}%
          </motion.span>
        </div>
      </div>

      {/* Skill name */}
      <motion.p
        className="text-center text-sm text-text-secondary font-medium mt-4"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
      >
        {name}
      </motion.p>
    </motion.div>
  );
}

export function Skills() {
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
    <section id="skills" className="relative section z-10">
      <div className="section-container">
        {/* Section Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="heading-2 text-gradient mb-4">Skills & Expertise</h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Proficient in modern technologies and frameworks with a focus on scalable, performant solutions.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-6xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="space-y-8"
            >
              {/* Category Title */}
              <motion.h3
                className="heading-3 text-gradient"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                {category.title}
              </motion.h3>

              {/* Skills Grid */}
              <div className="grid grid-cols-2 gap-8">
                {category.skills.map((skill, skillIdx) => (
                  <motion.div
                    key={skillIdx}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: (idx + skillIdx) * 0.05 }}
                  >
                    <CircularProgress percentage={skill.level} name={skill.name} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Soft Skills */}
        <motion.div
          className="mt-20 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="heading-3 text-center mb-8 text-gradient">Soft Skills</h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              'Problem Solving',
              'Team Leadership',
              'Communication',
              'Mentoring',
              'Project Management',
              'Agile/Scrum',
              'Technical Writing',
              'Innovation',
            ].map((skill, idx) => (
              <motion.div
                key={idx}
                className="glass-sm p-4 text-center rounded-xl"
                whileHover={{ scale: 1.05, y: -5 }}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
              >
                <p className="text-sm font-semibold text-neon-blue">{skill}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
