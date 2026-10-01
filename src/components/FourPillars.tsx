import React from 'react';
import { FOUR_PILLARS } from '../data/brandData';
import { JeevantaEmblem } from './JeevantaLogo';
import { Sparkles, Shield, HeartPulse, Compass, CheckCircle2 } from 'lucide-react';

export const FourPillars: React.FC = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-[#04120A] via-[#06190F] to-[#030D07] relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#0E3E26]/20 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#082618] border border-[#D4AF37]/30 text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37] mb-3 font-cinzel">
            CORE FOUNDATIONS
          </div>
          <h2 className="font-cinzel text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F9F1D8] uppercase tracking-tight">
            Why <span className="gold-gradient-text">Jeevanta?</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300">
            Four foundational pillars architecting the next era of Indian functional wellness.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {FOUR_PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className="rounded-2xl bg-gradient-to-b from-[#092618]/90 via-[#061B11] to-[#04120A] border border-[#D4AF37]/25 hover:border-[#D4AF37]/60 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 shadow-xl group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-2xl font-extrabold text-[#D4AF37] group-hover:text-white transition-colors">
                    {pillar.number}
                  </span>
                  <div className="w-8 h-8 rounded-lg bg-[#04140B] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37]">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                </div>

                <h3 className="font-cinzel text-xl font-bold text-[#F9F1D8] tracking-wide">
                  {pillar.title}
                </h3>
                <div className="text-xs font-semibold text-[#E5C07B] mt-1 font-cinzel">
                  {pillar.subtitle}
                </div>

                <p className="mt-4 text-xs text-slate-300 leading-relaxed">
                  {pillar.detail}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 text-[10px] text-slate-500 uppercase tracking-widest font-mono">
                Pillar {pillar.number} · Jeevanta Standard
              </div>
            </div>
          ))}
        </div>

        {/* Closing Brand Synthesis Anchor Box */}
        <div className="rounded-3xl bg-gradient-to-r from-[#0B2C1C] via-[#092417] to-[#05170D] border-2 border-[#D4AF37]/50 p-8 sm:p-12 text-center max-w-4xl mx-auto shadow-[0_15px_40px_rgba(212,175,55,0.25)] relative overflow-hidden">
          <div className="relative z-10 flex flex-col items-center">
            <JeevantaEmblem size={72} className="mb-4" />

            <div className="font-cinzel text-xs font-bold tracking-[0.3em] uppercase text-[#D4AF37] mb-2">
              THE JEEVANTA PROMISE
            </div>

            <h3 className="font-cinzel text-2xl sm:text-3xl font-extrabold text-[#FFF8E7] leading-snug">
              One brand. Multiple moments. Multiple formats.{' '}
              <span className="block mt-1 gold-gradient-text">
                One purpose: Rejuvenating Lives.
              </span>
            </h3>

            <p className="text-xs sm:text-sm text-slate-300 mt-3 max-w-xl mx-auto leading-relaxed">
              Everyday wellness for a demanding world. Supporting your nervous-system balance, hydration, and clear-headed momentum across every step of your day.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
