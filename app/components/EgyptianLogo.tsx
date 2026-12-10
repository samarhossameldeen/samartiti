'use client';

import React from 'react';

interface EgyptianLogoProps {
  size?: number;
  className?: string;
}

export function EgyptianLogoComponent({ size = 80, className = "" }: EgyptianLogoProps) {
  return (
    <div 
      className={`relative inline-block transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-yellow-500/50 cursor-pointer ${className}`}
      style={{ width: size, height: size }}
    >
      <img
        src="/logo_original_professional.svg"
        alt="Samartety Logo"
        className="w-full h-full object-contain rounded-lg shadow-lg hover:brightness-110 hover:sepia hover:saturate-150"
      />
      {/* Simple glow effect */}
      <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-yellow-400/20 to-orange-400/20 blur-xl -z-10 animate-pulse" />
    </div>
  );
}

export default EgyptianLogoComponent;

