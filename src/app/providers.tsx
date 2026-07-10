'use client';

import { ReactNode } from 'react';
import { AnimatePresence } from 'framer-motion';
import { SmoothScroll } from '@/components/animations/SmoothScroll';
import { CursorSpotlight } from '@/components/animations/CursorSpotlight';
import { ParticlesBackground } from '@/components/animations/ParticlesBackground';
import { LoadingScreen } from '@/components/animations/LoadingScreen';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <>
      <SmoothScroll>
        <AnimatePresence mode="wait">
          <LoadingScreen />
          <ParticlesBackground />
          <CursorSpotlight />
          {children}
        </AnimatePresence>
      </SmoothScroll>
    </>
  );
}
