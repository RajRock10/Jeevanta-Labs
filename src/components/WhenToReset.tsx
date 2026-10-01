import React, { useState } from 'react';
import { WHEN_TO_RESET_CARDS } from '../data/brandData';
import { Sparkles, Compass, Presentation, Coffee, BookOpen, Car, Clock, Target, ArrowRight } from 'lucide-react';

export const WhenToReset: React.FC = () => {
  const [activeCardId, setActiveCardId] = useState<string | null>(null);

  const getOccasionIcon = (id: string) => {
    switch (id) {
      case 'presentation':
        return <Presentation className="w-5 h-5 text-[#D4AF37]" />;
      case 'workday':
        return <Coffee className="w-5 h-5 text-[#D4AF37]" />;
      case 'exam':
        return <BookOpen className="w-5 h-5 text-[#D4AF37]" />;
      case 'commute':
        return <Car className="w-5 h-5 text-[#D4AF37]" />;
      case 'busy-day':
        return <Clock className="w-5 h-5 text-[#D4AF37]" />;
      case 'next-task':
        return <Target className="w-5 h-5 text-[#D4AF37]" />;
      default:
        return <Sparkles className="w-5 h-5 text-[#D4AF37]" />;
    }
  };

  return (
    <section className="py-20 bg-[#030E07] relative overflow-hidden border-b border-[#D4AF37]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#082315] border border-[#D4AF37]/30 text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37] mb-3 font-cinzel">
            CONSUMPTION OCCASIONS
          </div>
          <h2 className="font-cinzel text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F9F1D8] uppercase tracking-tight">
            When Do You Need <br />
            <span className="gold-gradient-text">A Reset?</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300">
            Jeevanta RESET seamlessly inserts itself into modern pivot points — turning acute friction into productive momentum.
          </p>
        </div>

        {/* 6 Cards Grid with Hover Animations */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHEN_TO_RESET_CARDS.map((card) => {
            const isHovered = activeCardId === card.id;
            return (
              <div
                key={card.id}
                onMouseEnter={() => setActiveCardId(card.id)}
                onMouseLeave={() => setActiveCardId(null)}
                className={`group relative rounded-2xl p-6 sm:p-7 transition-all duration-300 cursor-pointer border flex flex-col justify-between ${
                  isHovered
                    ? 'bg-gradient-to-b from-[#0E3622] to-[#071D12] border-[#D4AF37] shadow-[0_10px_30px_rgba(212,175,55,0.25)] -translate-y-1.5'
                    : 'bg-gradient-to-b from-[#071D12]/90 to-[#04120A]/90 border-[#D4AF37]/20 hover:border-[#D4AF37]/50 hover:-translate-y-1'
                }`}
              >
                <div>
                  {/* Top Icon & Tag */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-xl bg-[#030E07] border border-[#D4AF37]/40 flex items-center justify-center shadow-inner group-hover:scale-105 transition-transform">
                      {getOccasionIcon(card.id)}
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#E5C07B] bg-[#0A2617] px-2.5 py-1 rounded-full border border-[#D4AF37]/25">
                      {card.tag}
                    </span>
                  </div>

                  {/* Card Title */}
                  <h3 className="font-cinzel text-lg sm:text-xl font-bold text-[#F9F1D8] group-hover:text-white transition-colors leading-snug">
                    {card.title}
                  </h3>

                  {/* Subtitle verbatim from prompt */}
                  <p className="mt-2 text-sm font-semibold text-[#D4AF37] font-cinzel">
                    {card.subtitle}
                  </p>

                  {/* Detail */}
                  <p className="mt-3 text-xs text-slate-300 leading-relaxed">
                    {card.detail}
                  </p>
                </div>

                {/* Bottom Persona label */}
                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400">
                  <span>Occasion for: <strong className="text-slate-200">{card.persona}</strong></span>
                  <ArrowRight className={`w-3.5 h-3.5 text-[#D4AF37] transition-transform duration-200 ${
                    isHovered ? 'translate-x-1' : ''
                  }`} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Dynamic Contextual Advice box based on hover */}
        <div className="mt-10 p-4 rounded-xl bg-[#082215]/60 border border-[#D4AF37]/20 text-center text-xs text-slate-300">
          <span className="text-[#D4AF37] font-semibold uppercase tracking-wider font-cinzel mr-1.5">
            Micro-Ritual Insight:
          </span>
          A 3-minute sensory break combined with functional amino-acids and electrolytes allows the prefrontal cortex to decompress without inducing lethargy.
        </div>
      </div>
    </section>
  );
};
