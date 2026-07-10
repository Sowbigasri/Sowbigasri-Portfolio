'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

export function CursorSpotlight() {
  const spotlightRef = useRef<HTMLDivElement>(null);
  const mousePos = useRef({ x: 0, y: 0 });
  const smoothPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = {
        x: e.clientX,
        y: e.clientY,
      };
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Smooth animation loop
    let animationId: number;
    const animate = () => {
      smoothPos.current.x += (mousePos.current.x - smoothPos.current.x) * 0.1;
      smoothPos.current.y += (mousePos.current.y - smoothPos.current.y) * 0.1;

      if (spotlightRef.current) {
        spotlightRef.current.style.left = smoothPos.current.x + 'px';
        spotlightRef.current.style.top = smoothPos.current.y + 'px';
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div
      ref={spotlightRef}
      className="fixed pointer-events-none z-40"
      style={{
        width: '400px',
        height: '400px',
        marginLeft: '-200px',
        marginTop: '-200px',
        background: 'radial-gradient(circle, rgba(14, 165, 233, 0.2) 0%, transparent 70%)',
        filter: 'blur(40px)',
      }}
    />
  );
}
