import React, { useState } from 'react';

interface JeevantaLogoProps {
  variant?: 'navbar' | 'hero' | 'badge' | 'footer' | 'minimal' | 'full-lockup';
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  className?: string;
  showTagline?: boolean;
}

export const EXACT_LOGO_PATH = '/assets/jeevanta_logo.jpg';

export const JeevantaEmblem: React.FC<{ size?: number; className?: string; alt?: string }> = ({
  size = 56,
  className = '',
  alt = 'Jeevanta Labs — Rejuvenating Lives Logo',
}) => {
  const [imageLoaded, setImageLoaded] = useState<boolean>(true);

  if (!imageLoaded) {
    // High-fidelity vector SVG fallback identical to the uploaded emblem
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 rounded-full shadow-[0_4px_20px_rgba(212,175,55,0.3)] ${className}`}
        aria-label={alt}
      >
        <defs>
          <linearGradient id="goldBevel" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F7ECC9" />
            <stop offset="30%" stopColor="#D8AD45" />
            <stop offset="70%" stopColor="#BF922A" />
            <stop offset="100%" stopColor="#7F5C14" />
          </linearGradient>
          <radialGradient id="creamField" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#FFFFFC" />
            <stop offset="75%" stopColor="#F9F6ED" />
            <stop offset="100%" stopColor="#ECE5D4" />
          </radialGradient>
        </defs>

        {/* Beveled Gold Outer Rim */}
        <circle cx="100" cy="100" r="97" fill="url(#goldBevel)" />
        <circle cx="100" cy="100" r="92" fill="#0A331E" />
        <circle cx="100" cy="100" r="90" fill="url(#creamField)" />

        {/* Golden Sun Arc above heartbeat */}
        <path d="M 58 75 A 48 48 0 0 1 142 75" stroke="#D8AD45" strokeWidth="2" fill="none" opacity="0.85" />

        {/* Two Muscular Flexed Arms facing each other */}
        {/* Left Bicep Arm */}
        <path
          d="M 38 90 C 35 70, 52 50, 68 55 C 75 58, 80 68, 72 78 C 65 87, 54 90, 48 95 C 44 98, 40 96, 38 90 Z"
          fill="#0B4226"
          stroke="#D8AD45"
          strokeWidth="1.5"
        />
        {/* Right Bicep Arm */}
        <path
          d="M 162 90 C 165 70, 148 50, 132 55 C 125 58, 120 68, 128 78 C 135 87, 146 90, 152 95 C 156 98, 160 96, 162 90 Z"
          fill="#0B4226"
          stroke="#D8AD45"
          strokeWidth="1.5"
        />

        {/* Center Heartbeat / ECG Pulse Line */}
        <path
          d="M 68 85 L 86 85 L 91 76 L 96 95 L 102 65 L 107 100 L 112 80 L 116 85 L 132 85"
          stroke="#D8AD45"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

        {/* JEEVANTA Wordmark */}
        <text x="100" y="132" textAnchor="middle" fill="#0A331E" fontSize="19" fontWeight="800" letterSpacing="1.2" className="font-cinzel">
          JEEVANTA
        </text>

        {/* Embedded Gold Leaf Accent */}
        <path d="M 103 133 Q 112 124 116 128 Q 112 136 103 133 Z" fill="#D8AD45" />

        {/* LABS with flanked gold lines */}
        <line x1="42" y1="145" x2="72" y2="145" stroke="#BF922A" strokeWidth="1.2" />
        <text x="100" y="149" textAnchor="middle" fill="#8C6615" fontSize="10" fontWeight="700" letterSpacing="4.5" className="font-cinzel">
          LABS
        </text>
        <line x1="128" y1="145" x2="158" y2="145" stroke="#BF922A" strokeWidth="1.2" />

        {/* REJUVENATING LIVES */}
        <text x="100" y="165" textAnchor="middle" fill="#082917" fontSize="7" fontWeight="700" letterSpacing="2.8">
          REJUVENATING LIVES
        </text>
      </svg>
    );
  }

  return (
    <div
      style={{ width: size, height: size }}
      className={`relative shrink-0 rounded-full overflow-hidden p-0.5 bg-gradient-to-br from-[#F5E7BE] via-[#D4AF37] to-[#8A6A14] shadow-[0_4px_22px_rgba(212,175,55,0.35)] ${className}`}
    >
      <img
        src={EXACT_LOGO_PATH}
        alt={alt}
        onError={() => setImageLoaded(false)}
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover rounded-full bg-[#FAF7EE]"
        loading="eager"
      />
    </div>
  );
};

export const JeevantaLogo: React.FC<JeevantaLogoProps> = ({
  variant = 'navbar',
  size = 'md',
  className = '',
  showTagline = true,
}) => {
  const emblemSizes = {
    sm: 40,
    md: 52,
    lg: 76,
    xl: 110,
    '2xl': 150,
  };

  const currentSize = emblemSizes[size];

  if (variant === 'badge') {
    return <JeevantaEmblem size={currentSize} className={className} />;
  }

  if (variant === 'hero') {
    return (
      <div className={`flex flex-col items-center text-center ${className}`}>
        <div className="relative mb-6 group cursor-pointer">
          {/* Ambient golden aura behind the circular emblem */}
          <div className="absolute -inset-4 bg-gradient-to-r from-[#D4AF37]/35 via-[#104328]/30 to-[#D4AF37]/35 rounded-full blur-2xl group-hover:scale-110 transition-transform duration-700" />
          <JeevantaEmblem
            size={currentSize}
            className="relative transition-transform duration-500 group-hover:scale-105 drop-shadow-[0_10px_35px_rgba(212,175,55,0.45)]"
          />
        </div>
        <div className="space-y-1.5">
          <div className="font-cinzel text-xs sm:text-sm font-bold tracking-[0.35em] uppercase text-[#D4AF37]">
            MASTER BRAND
          </div>
          <h1 className="font-cinzel text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-[0.15em] text-[#F9F1D8] uppercase">
            JEEVANTA <span className="text-[#D4AF37]">LABS</span>
          </h1>
          {showTagline && (
            <p className="text-xs sm:text-sm font-semibold tracking-[0.35em] uppercase text-[#E5C07B] font-cinzel">
              Rejuvenating Lives
            </p>
          )}
        </div>
      </div>
    );
  }

  if (variant === 'footer') {
    return (
      <div className={`flex items-center gap-4 ${className}`}>
        <JeevantaEmblem size={52} />
        <div>
          <div className="font-cinzel font-bold text-xl tracking-[0.16em] text-[#F9F1D8] leading-none">
            JEEVANTA <span className="text-[#D4AF37]">LABS</span>
          </div>
          {showTagline && (
            <div className="text-[10px] tracking-[0.28em] uppercase text-[#D4AF37] font-semibold mt-1.5 font-cinzel">
              Rejuvenating Lives
            </div>
          )}
        </div>
      </div>
    );
  }

  // Default navbar lockup
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      <JeevantaEmblem size={currentSize} />
      <div className="flex flex-col">
        <span className="font-cinzel font-bold text-lg sm:text-xl tracking-[0.14em] text-[#F9F1D8] leading-tight">
          JEEVANTA <span className="text-[#D4AF37]">LABS</span>
        </span>
        {showTagline && (
          <span className="text-[9px] sm:text-[10px] font-semibold tracking-[0.28em] uppercase text-[#D4AF37] leading-none mt-1 font-cinzel">
            Rejuvenating Lives
          </span>
        )}
      </div>
    </div>
  );
};
