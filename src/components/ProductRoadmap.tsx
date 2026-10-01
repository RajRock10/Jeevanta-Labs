import React from 'react';
import { ArrowDown, CheckCircle2, Sparkles, Droplets, Layers, CircleDot, Compass } from 'lucide-react';

export const ProductRoadmap: React.FC = () => {
  const roadmapSteps = [
    {
      phase: 'LAUNCH SKU 01',
      title: 'SIPZIP',
      format: 'READY-TO-DRINK',
      tagline: 'Ready when you are.',
      flow: 'Drink → Reset → Move',
      desc: 'Immediate consumption in urban chillers, corporate pantries & quick commerce.',
      status: 'Pilot Optimization',
      statusColor: 'text-amber-400 bg-amber-950/60 border-amber-800/40',
      icon: <Droplets className="w-5 h-5 text-[#D4AF37]" />,
    },
    {
      phase: 'LAUNCH SKU 02',
      title: 'RELOAD',
      format: 'POWDER SYSTEM',
      tagline: 'Mix it your way.',
      flow: 'Mix → Recharge → Move',
      desc: 'Customizable hydration sticks & 30-day pouches for campus, home & travel.',
      status: 'Formulation Trials',
      statusColor: 'text-amber-400 bg-amber-950/60 border-amber-800/40',
      icon: <Layers className="w-5 h-5 text-[#D4AF37]" />,
    },
    {
      phase: 'HORIZON 2',
      title: 'EFFERVESCENT',
      format: 'COMPACT TABLETS',
      tagline: 'The Commuter’s Shield.',
      flow: 'Drop → Fizz → Reset',
      desc: 'Zero water weight, ambient stable, desiccant tube format for nationwide scale.',
      status: 'Conceptual Model',
      statusColor: 'text-cyan-400 bg-cyan-950/60 border-cyan-800/40',
      icon: <CircleDot className="w-5 h-5 text-cyan-400" />,
    },
    {
      phase: 'HORIZON 3',
      title: 'FUTURE WELLNESS FORMATS',
      format: 'FUNCTIONAL ECOSYSTEM',
      tagline: 'Life. Vitality. Rejuvenation.',
      flow: 'Integrate → Thrive → Scale',
      desc: 'Functional gummies, micro-drops, and concentrated botanical elixirs.',
      status: 'Research Pipeline',
      statusColor: 'text-slate-400 bg-slate-900 border-slate-700',
      icon: <Compass className="w-5 h-5 text-slate-300" />,
    },
  ];

  return (
    <section className="py-20 bg-[#04120A] border-b border-[#D4AF37]/15 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#082416] border border-[#D4AF37]/30 text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37] mb-3 font-cinzel">
            FORMAT DIVERSITY
          </div>
          <h2 className="font-cinzel text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F9F1D8] uppercase tracking-tight">
            One Brand. <br className="hidden sm:inline" />
            <span className="gold-gradient-text">Multiple Ways to Reset.</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300">
            Wellness must conform to the consumer’s routine, not the other way around. 
            From the instantaneous grab-and-go can to high-density effervescent tubes.
          </p>
        </div>

        {/* Two Core Flagship Contrast Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* SIPZIP Card */}
          <div className="rounded-2xl p-7 bg-gradient-to-br from-[#0B2C1C] to-[#05170D] border border-[#D4AF37]/30 flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#E5C07B] bg-[#030E07] px-3 py-1 rounded-full border border-[#D4AF37]/30">
                  Ready-To-Drink
                </span>
                <Droplets className="w-6 h-6 text-[#D4AF37]" />
              </div>
              <h3 className="font-cinzel text-2xl sm:text-3xl font-extrabold text-[#F9F1D8]">
                SIPZIP
              </h3>
              <p className="font-cinzel text-base font-semibold text-[#D4AF37] mt-1">
                Ready when you are.
              </p>
              <div className="my-5 p-3 rounded-xl bg-[#04130A] border border-[#D4AF37]/25 text-center">
                <span className="text-xs sm:text-sm font-bold text-slate-200 tracking-wider">
                  Drink <span className="text-[#D4AF37]">→</span> Reset <span className="text-[#D4AF37]">→</span> Move
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Zero friction, immediate chilled sensory revitalization. For corporate boardrooms, quick commuting transition, and grab-and-go convenience.
              </p>
            </div>
          </div>

          {/* RELOAD Card */}
          <div className="rounded-2xl p-7 bg-gradient-to-br from-[#0B2C1C] to-[#05170D] border border-[#D4AF37]/30 flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#E5C07B] bg-[#030E07] px-3 py-1 rounded-full border border-[#D4AF37]/30">
                  Powder System
                </span>
                <Layers className="w-6 h-6 text-[#D4AF37]" />
              </div>
              <h3 className="font-cinzel text-2xl sm:text-3xl font-extrabold text-[#F9F1D8]">
                RELOAD
              </h3>
              <p className="font-cinzel text-base font-semibold text-[#D4AF37] mt-1">
                Mix it your way.
              </p>
              <div className="my-5 p-3 rounded-xl bg-[#04130A] border border-[#D4AF37]/25 text-center">
                <span className="text-xs sm:text-sm font-bold text-slate-200 tracking-wider">
                  Mix <span className="text-[#D4AF37]">→</span> Recharge <span className="text-[#D4AF37]">→</span> Move
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Customizable hydration, ultra-light travel portability, and economical price per serving for daily student and professional consistency.
              </p>
            </div>
          </div>
        </div>

        {/* Visual Roadmap Hierarchy: SIPZIP → RELOAD → EFFERVESCENT → FUTURE FORMATS */}
        <div className="rounded-2xl bg-[#061A10]/90 border border-[#D4AF37]/30 p-6 sm:p-10 shadow-2xl">
          <div className="text-center mb-8">
            <div className="text-xs font-bold uppercase tracking-[0.25em] text-[#D4AF37] font-cinzel">
              PORTFOLIO EVOLUTION ROADMAP
            </div>
            <h3 className="font-cinzel text-xl sm:text-2xl font-bold text-white mt-1">
              Phased Format Rollout Sequence
            </h3>
          </div>

          {/* Stepper Grid with downward / forward arrows */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
            {roadmapSteps.map((step, idx) => (
              <div key={idx} className="relative group">
                <div className="h-full rounded-xl bg-[#04130A] border border-[#D4AF37]/25 p-5 flex flex-col justify-between transition-all duration-300 group-hover:border-[#D4AF37] group-hover:bg-[#071F13]">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[10px] font-mono font-bold text-[#E5C07B]">
                        {step.phase}
                      </span>
                      {step.icon}
                    </div>

                    <h4 className="font-cinzel text-lg font-bold text-[#F9F1D8]">
                      {step.title}
                    </h4>
                    <div className="text-[11px] font-bold text-[#D4AF37] uppercase tracking-wider mb-2">
                      {step.format}
                    </div>

                    <div className="text-xs italic text-slate-300 mb-2">
                      “{step.tagline}”
                    </div>

                    <div className="py-1 px-2 rounded bg-black/40 text-[10px] font-mono text-emerald-400 mb-3 border border-white/5">
                      {step.flow}
                    </div>

                    <p className="text-xs text-slate-400 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/5">
                    <span className={`text-[10px] font-bold uppercase px-2.5 py-1 rounded-md border ${step.statusColor}`}>
                      {step.status}
                    </span>
                  </div>
                </div>

                {/* Arrow indicator for next step (desktop) */}
                {idx < 3 && (
                  <div className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-6 h-6 rounded-full bg-[#D4AF37] text-[#05150C] items-center justify-center font-bold text-xs shadow-md">
                    →
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
