'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useState } from 'react';

export function Hero() {
  const [displayedText, setDisplayedText] = useState('');
  const fullText = 'Full-Stack Software Engineer | AI Enthusiast | Problem Solver';

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < fullText.length) {
        setDisplayedText(fullText.slice(0, index + 1));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-28 z-10">
      <div className="section-container section">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Left Column - Text Content */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Greeting */}
            <motion.div
              className="inline-block"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block px-4 py-2 rounded-full glass text-sm text-neon-blue font-semibold">
                👋 Welcome to my portfolio
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <h1 className="heading-1 text-gradient mb-4">
                Your Name
              </h1>
              <p className="text-xl md:text-2xl text-text-secondary font-medium">
                {displayedText}
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="text-neon-blue"
                >
                  |
                </motion.span>
              </p>
            </motion.div>

            {/* Description */}
            <motion.p
              className="text-text-secondary text-lg max-w-lg leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              I specialize in building scalable web applications with modern technologies. Currently focused on AI/ML integration and creating exceptional user experiences.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <motion.button
                className="btn-gradient flex items-center justify-center gap-2 group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Download className="w-5 h-5" />
                Download Resume
              </motion.button>

              <motion.button
                className="btn-glass flex items-center justify-center gap-2 group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View Projects
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>

              <motion.a
                href="#contact"
                className="btn-glass flex items-center justify-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Mail className="w-5 h-5" />
                Contact Me
              </motion.a>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              {[
                { value: '5+', label: 'Years Experience' },
                { value: '50+', label: 'Projects' },
                { value: '100+', label: 'Happy Clients' },
              ].map((stat, idx) => (
                <div key={idx}>
                  <p className="text-2xl font-bold text-neon-blue">{stat.value}</p>
                  <p className="text-sm text-text-tertiary">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column - Profile Image */}
          <motion.div
            className="relative h-96 md:h-full"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {/* Glowing border container */}
            <motion.div
              className="absolute inset-0 rounded-3xl p-1 bg-gradient-to-br from-aurora-blue via-aurora-purple to-aurora-pink"
              animate={{
                boxShadow: [
                  '0 0 20px rgba(14, 165, 233, 0.5)',
                  '0 0 40px rgba(14, 165, 233, 0.8)',
                  '0 0 20px rgba(14, 165, 233, 0.5)',
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              {/* Inner container */}
              <div className="absolute inset-1 rounded-3xl bg-gradient-to-br from-dark-primary via-dark-secondary to-dark-bg flex items-center justify-center">
                {/* Placeholder Image */}
                <div className="w-full h-full rounded-3xl bg-gradient-to-br from-aurora-blue/20 to-aurora-purple/20 flex items-center justify-center">
                  <span className="text-6xl font-bold text-text-tertiary opacity-50">
                    YN
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Floating elements */}
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-24 h-24 rounded-2xl glass border border-white/20"
                animate={{
                  y: [0, -20, 0],
                  rotate: [0, 5, 0],
                }}
                transition={{
                  duration: 4 + i,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                style={{
                  top: `${20 + i * 30}%`,
                  right: `-${20 + i * 15}%`,
                  opacity: 0.5 - i * 0.1,
                }}
              />
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-neon-blue flex items-start justify-center p-2">
          <motion.div
            className="w-1 h-2 rounded-full bg-neon-blue"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}
