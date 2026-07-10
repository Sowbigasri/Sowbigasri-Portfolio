'use client';

import { useEffect } from 'react';

export function AuroraBackground() {
  useEffect(() => {
    // Aurora animation can be enhanced with more complex effects
  }, []);

  return (
    <>
      {/* Large blur gradient blobs */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-r from-aurora-blue to-transparent rounded-full filter blur-3xl opacity-20 animate-float" />
        <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-aurora-purple to-transparent rounded-full filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-1/4 left-1/2 w-96 h-96 bg-gradient-to-r from-aurora-pink to-transparent rounded-full filter blur-3xl opacity-15 animate-float" style={{ animationDelay: '4s' }} />
      </div>

      {/* Mesh gradient overlay */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-30">
        <div className="absolute inset-0 gradient-mesh" />
      </div>
    </>
  );
}
