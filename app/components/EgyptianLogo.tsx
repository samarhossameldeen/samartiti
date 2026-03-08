'use client';

// Egyptian Logo using inline SVG for reliability
export default function EgyptianLogo({ size = 80, className = "" }: { size?: number; className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="object-contain"
        style={{ width: size, height: size }}
      >
        {/* Outer ellipse - Lotus shape */}
        <ellipse cx="50" cy="50" rx="38" ry="28" fill="none" stroke="#d4a853" strokeWidth="3" />
        
        {/* Inner circle - Eye of Horus representation */}
        <circle cx="50" cy="50" r="18" fill="#1e3a5f" stroke="#d4a853" strokeWidth="2" />
        
        {/* Iris */}
        <circle cx="50" cy="50" r="10" fill="#d4a853" />
        
        {/* Pupil */}
        <circle cx="50" cy="50" r="5" fill="#1e3a5f" />
        
        {/* Eyebrow/markings */}
        <path d="M30 42 Q50 35 70 42" stroke="#d4a853" strokeWidth="2" fill="none" />
        
        {/* Vertical line at bottom - Ankh symbol stem */}
        <line x1="50" y1="78" x2="50" y2="95" stroke="#d4a853" strokeWidth="3" />
        
        {/* Horizontal bar of ankh at top */}
        <line x1="38" y1="82" x2="62" y2="82" stroke="#d4a853" strokeWidth="3" />
        
        {/* Decorative dots */}
        <circle cx="25" cy="50" r="3" fill="#d4a853" />
        <circle cx="75" cy="50" r="3" fill="#d4a853" />
      </svg>
    </div>
  );
}

