'use client';

import { motion } from 'framer-motion';
import { Briefcase, Award, Code2, Users } from 'lucide-react';

const experiences = [
  {
    category: 'Employment',
    icon: Briefcase,
    items: [
      {
        period: 'Jan 2024 - Present',
        title: 'Senior Software Engineer',
        company: 'Tech Company Inc.',
        description: 'Leading development of AI-powered features and mentoring a team of 5 engineers.',
        highlights: ['Full-stack development', 'Team Leadership', 'Architecture Design', 'Technical Mentoring'],
      },
      {
        period: 'Jun 2022 - Dec 2023',
        title: 'Full-Stack Developer',
        company: 'Startup Name',
        description: 'Built scalable web applications from scratch and implemented CI/CD pipelines.',
        highlights: ['Next.js', 'Node.js', 'Docker', 'AWS'],
      },
      {
        period: 'Jan 2020 - May 2022',
        title: 'Junior Developer',
        company: 'One Company',
        description: 'Started career building web applications and learning modern tech stack.',
        highlights: ['React', 'JavaScript', 'REST APIs', 'SQL'],
      },
    ],
  },
  {
    category: 'Hackathons',
    icon: Code2,
    items: [
      {
        period: '2024',
        title: 'AI Hackathon Winner',
        company: 'TechFest 2024',
        description: 'Won first prize for building an AI-powered productivity tool using LLMs.',
        highlights: ['1st Prize', 'AI/ML', '$5000 Prize', 'Mentorship'],
      },
      {
        period: '2023',
        title: 'Web Development Hackathon',
        company: 'DevCon 2023',
        description: 'Built a real-time collaboration tool using WebSockets.',
        highlights: ['3rd Prize', 'Web Development', 'Real-time Features'],
      },
    ],
  },
  {
    category: 'Leadership',
    icon: Users,
    items: [
      {
        period: '2024',
        title: 'Tech Community Organizer',
        company: 'Local Dev Community',
        description: 'Organized monthly meetups and workshops for 200+ developers.',
        highlights: ['30+ Events', 'Community Building', '200+ Members', 'Mentoring'],
      },
      {
        period: '2023',
        title: 'Open Source Contributor Lead',
        company: 'GitHub Open Source',
        description: 'Led contributions to major open-source projects.',
        highlights: ['50+ PRs Merged', 'Code Reviews', 'Documentation'],
      },
    ],
  },
  {
    category: 'Internships',
    icon: Award,
    items: [
      {
        period: '2019',
        title: 'Web Development Intern',
        company: 'Tech Corporation',
        description: 'Built features for internal tools and learned industry best practices.',
        highlights: ['3 Months', 'React', 'Node.js', 'PostgreSQL'],
      },
    ],
  },
];

export function Experience() {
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
    <section id="experience" className="relative section z-10">
      <div className="section-container">
        {/* Section Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="heading-2 text-gradient mb-4">Experience & Journey</h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            A comprehensive overview of my professional experience, hackathons, and leadership roles.
          </p>
        </motion.div>

        {/* Experience Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {experiences.map((category, catIdx) => {
            const Icon = category.icon;
            return (
              <motion.div key={catIdx} variants={itemVariants} className="space-y-6">
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-3 rounded-lg bg-gradient-to-br from-aurora-blue to-aurora-purple">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="heading-3">{category.category}</h3>
                </div>

                {/* Experience Items */}
                <div className="space-y-6">
                  {category.items.map((item, idx) => (
                    <motion.div
                      key={idx}
                      className="group glass-sm p-6 rounded-xl hover:bg-white/15 transition-all duration-300"
                      whileHover={{ y: -4 }}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 }}
                    >
                      {/* Header */}
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="heading-3 group-hover:text-gradient transition-all">
                            {item.title}
                          </h4>
                          <p className="text-text-tertiary text-sm">{item.company}</p>
                        </div>
                        <span className="text-xs text-neon-blue font-semibold whitespace-nowrap ml-4">
                          {item.period}
                        </span>
                      </div>

                      {/* Description */}
                      <p className="text-text-secondary text-sm mb-4">{item.description}</p>

                      {/* Highlights */}
                      <div className="flex flex-wrap gap-2">
                        {item.highlights.map((highlight, hIdx) => (
                          <motion.span
                            key={hIdx}
                            className="text-xs px-2.5 py-1 rounded-full glass-sm border border-neon-blue/30 text-neon-blue"
                            whileHover={{ scale: 1.05 }}
                          >
                            {highlight}
                          </motion.span>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Stats */}
        <motion.div
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          {[
            { value: '5+', label: 'Years Experience' },
            { value: '30+', label: 'Projects' },
            { value: '50+', label: 'Team Members Mentored' },
            { value: '100%', label: 'Client Satisfaction' },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              className="glass-sm p-6 text-center rounded-xl"
              whileHover={{ y: -5 }}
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
