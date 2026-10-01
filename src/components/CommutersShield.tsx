import React from 'react';
import { COMMUTER_SHIELD_DATA } from '../data/brandData';
import { JeevantaEmblem } from './JeevantaLogo';
import { ShieldCheck, Truck, Droplets, ThermometerSnowflake, Archive, Sparkles, Check, Clock } from 'lucide-react';

export const CommutersShield: React.FC = () => {
  return (
    <section className="py-24 bg-[#04120A] relative border-b border-[#D4AF37]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#082618] border border-[#D4AF37]/30 text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37] mb-3 font-cinzel">
            FUTURE PRODUCT INNOVATION
          </div>
          <h2 className="font-cinzel text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F9F1D8] uppercase tracking-tight">
            The Commuter’s <span className="gold-gradient-text">Shield</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300">
            A compact effervescent wellness tablet engineered for hyper-mobile consumers navigating dense urban transitions.
          </p>

          <div className="mt-4 inline-block px-3 py-1 rounded-md bg-cyan-950/40 border border-cyan-800/40 text-[11px] font-mono text-cyan-300 uppercase tracking-widest">
            CONCEPTUAL SUPPLY-CHAIN MODEL
          </div>
        </div>

        {/* Feature Grid: Left Packaging Tube Visualizer, Right Supply Chain Rationale */}
        <div className="rounded-3xl bg-gradient-to-br from-[#092618]/90 via-[#061A10] to-[#030E07] border border-[#D4AF37]/35 p-6 sm:p-10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column: Effervescent Tube Mockup in SVG */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 rounded-2xl bg-[#030C06] border border-[#D4AF37]/25 relative group">
              <div className="absolute w-44 h-44 bg-[#D4AF37]/15 rounded-full blur-2xl" />

              <svg width="200" height="340" viewBox="0 0 200 340" fill="none" xmlns="http://www.w3.org/2000/svg" className="relative z-10 drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)]">
                <defs>
                  <linearGradient id="tubeAlum" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#0B2B1B" />
                    <stop offset="35%" stopColor="#145233" />
                    <stop offset="50%" stopColor="#1B6D45" />
                    <stop offset="70%" stopColor="#145233" />
                    <stop offset="100%" stopColor="#072013" />
                  </linearGradient>
                  <linearGradient id="tubeGold" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#E5C07B" />
                    <stop offset="50%" stopColor="#D4AF37" />
                    <stop offset="100%" stopColor="#8A670E" />
                  </linearGradient>
                  <linearGradient id="desiccantCap" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#94A3B8" />
                    <stop offset="50%" stopColor="#F1F5F9" />
                    <stop offset="100%" stopColor="#64748B" />
                  </linearGradient>
                </defs>

                {/* Desiccant Spiral Cap */}
                <rect x="75" y="25" width="50" height="20" rx="3" fill="url(#desiccantCap)" stroke="#334155" strokeWidth="1" />
                <line x1="80" y1="35" x2="120" y2="35" stroke="#475569" strokeWidth="1" strokeDasharray="2 2" />
                <text x="100" y="38" textAnchor="middle" fill="#0F172A" fontSize="4.5" fontWeight="bold">
                  DESICCANT SEAL
                </text>

                {/* Slim Aluminum Tube Cylinder */}
                <rect x="65" y="45" width="70" height="260" rx="6" fill="url(#tubeAlum)" stroke="url(#tubeGold)" strokeWidth="1.5" />

                {/* Metallic shine */}
                <path d="M 80 50 L 84 295" stroke="#FFF" strokeWidth="3" opacity="0.2" strokeLinecap="round" />

                {/* Top Gold Ring */}
                <rect x="65" y="60" width="70" height="10" fill="url(#tubeGold)" />
                <text x="100" y="68" textAnchor="middle" fill="#04120A" fontSize="5" fontWeight="bold" letterSpacing="1.5">
                  JEEVANTA LABS
                </text>

                {/* Exact Brand Emblem on Tube */}
                <foreignObject x="76" y="80" width="48" height="48">
                  <JeevantaEmblem size={48} />
                </foreignObject>

                {/* Text */}
                <text x="100" y="135" textAnchor="middle" fill="#FFF8E7" fontSize="12" fontWeight="800" letterSpacing="1.5" className="font-cinzel">
                  COMMUTER’S
                </text>
                <text x="100" y="148" textAnchor="middle" fill="#D4AF37" fontSize="11" fontWeight="800" letterSpacing="2" className="font-cinzel">
                  SHIELD
                </text>

                <text x="100" y="165" textAnchor="middle" fill="#CBD5E1" fontSize="5.5" fontStyle="italic">
                  Drop · Fizz · Reset
                </text>

                {/* Effervescent tablet graphic */}
                <circle cx="100" cy="195" r="14" fill="#05180E" stroke="#D4AF37" strokeWidth="1" strokeDasharray="2 2" />
                <circle cx="100" cy="195" r="10" fill="url(#tubeGold)" opacity="0.8" />
                <text x="100" y="198" textAnchor="middle" fill="#04120A" fontSize="5" fontWeight="bold">
                  EFFERVESCENT
                </text>

                {/* Spec */}
                <rect x="75" y="225" width="50" height="18" rx="3" fill="#030C07" stroke="#D4AF37" strokeWidth="0.6" />
                <text x="100" y="234" textAnchor="middle" fill="#E5C07B" fontSize="5" fontWeight="bold">
                  20 TABLETS
                </text>
                <text x="100" y="240" textAnchor="middle" fill="#94A3B8" fontSize="4.5">
                  Dry Ambient Stable
                </text>

                {/* Bottom Base */}
                <rect x="65" y="288" width="70" height="8" fill="url(#tubeGold)" />
                <text x="100" y="294" textAnchor="middle" fill="#04120A" fontSize="4.5" fontWeight="bold" letterSpacing="1">
                  REJUVENATING LIVES
                </text>
              </svg>

              <div className="mt-4 text-center">
                <div className="text-xs font-bold text-[#E5C07B] uppercase tracking-wider font-cinzel">
                  Moisture-Resistant Aluminum Tube
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5">
                  Integrated Spring Desiccant-Cap Technology
                </div>
              </div>
            </div>

            {/* Right Column: Supply Chain Narrative & Drivers */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#04140B] border border-[#D4AF37]/30 text-xs font-semibold text-[#E5C07B] mb-2 font-cinzel">
                  <span>PACKAGING CONCEPT</span>
                  <span>·</span>
                  <span className="text-white">DRY FORMAT ADVANTAGE</span>
                </div>
                <h3 className="font-cinzel text-2xl sm:text-3xl font-extrabold text-[#F9F1D8]">
                  Why This Format is Economically Compelling
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mt-2">
                  Shipping liquid beverages across India incurs severe freight fuel costs, breakages, and cold-chain constraints. 
                  An effervescent tablet format solves the distribution bottleneck by letting the consumer supply their own fresh water.
                </p>
              </div>

              {/* 6 Core Advantages Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {COMMUTER_SHIELD_DATA.whyInteresting.map((item, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-[#061D12] border border-white/5 space-y-1">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#E5C07B] font-cinzel">
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{item.title}</span>
                    </div>
                    <p className="text-[11px] text-slate-300 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>

              {/* Exact Shelf Life Notice Required by Prompt */}
              <div className="p-4 rounded-xl bg-[#04140B] border-l-4 border-[#D4AF37] border-y border-r border-[#D4AF37]/25">
                <div className="flex items-center gap-2 text-xs font-bold text-[#D4AF37] uppercase tracking-wider font-cinzel">
                  <Clock className="w-4 h-4" />
                  <span>Shelf-Life Target</span>
                </div>
                <p className="text-xs text-slate-200 mt-1 font-medium">
                  {COMMUTER_SHIELD_DATA.shelfLife}
                </p>
                <div className="text-[10px] text-slate-400 mt-0.5">
                  Does not promise an unverified shelf stability until real-time climatic chamber tests (Zone IVB) are completed.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
