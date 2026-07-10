'use client';

import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function LoadingScreen() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isFirstVisit = useRef(true);

  useEffect(() => {
    if (!isFirstVisit.current) return;
    isFirstVisit.current = false;

    // Prevent scroll during loading
    document.body.style.overflow = 'hidden';

    const timer = setTimeout(() => {
      document.body.style.overflow = 'auto';
    }, 2500);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = 'auto';
    };
  }, []);

  return (
    <AnimatePresence>
      <motion.div
        ref={containerRef}
        initial={{ opacity: 1 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8, delay: 2 }}
        className="fixed inset-0 bg-dark-bg z-50 flex items-center justify-center pointer-events-none"
      >
        <motion.div
          className="relative w-32 h-32"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 1.5, opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Outer rotating ring */}
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-transparent border-t-aurora-blue border-r-aurora-purple"
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          />

          {/* Middle rotating ring */}
          <motion.div
            className="absolute inset-2 rounded-full border-2 border-transparent border-b-neon-purple border-l-neon-cyan"
            animate={{ rotate: -360 }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          />

          {/* Inner glow */}
          <motion.div
            className="absolute inset-4 rounded-full bg-gradient-to-r from-aurora-blue to-aurora-purple"
            animate={{
              boxShadow: [
                '0 0 20px rgba(14, 165, 233, 0.5)',
                '0 0 40px rgba(14, 165, 233, 0.8)',
                '0 0 20px rgba(14, 165, 233, 0.5)',
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />

          {/* Floating particles */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-neon-blue"
              initial={{ 
                x: Math.cos((i * Math.PI) / 3) * 50,
                y: Math.sin((i * Math.PI) / 3) * 50,
              }}
              animate={{
                x: Math.cos((i * Math.PI) / 3) * 70,
                y: Math.sin((i * Math.PI) / 3) * 70,
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </motion.div>

        {/* Initials or text */}
        <motion.div
          className="absolute text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
        >
          <motion.p
            className="text-xl font-bold bg-gradient-to-r from-aurora-blue to-aurora-purple bg-clip-text text-transparent"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Loading...
          </motion.p>
        </motion.div>

        {/* Progress bar */}
        <motion.div
          className="absolute bottom-1/3 h-1 bg-gradient-to-r from-aurora-blue via-aurora-purple to-aurora-pink rounded-full"
          initial={{ width: 0 }}
          animate={{ width: '200px' }}
          transition={{ duration: 2 }}
        />
      </motion.div>
    </AnimatePresence>
  );
}
