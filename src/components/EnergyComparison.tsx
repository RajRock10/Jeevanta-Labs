import React, { useState } from 'react';
import { Zap, ShieldAlert, Sparkles, CheckCircle2, XCircle, ArrowRight, HeartPulse, RefreshCw } from 'lucide-react';

export const EnergyComparison: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'comparison' | 'paradigm'>('comparison');

  return (
    <section id="philosophy" className="py-20 relative bg-[#04120A] border-t border-b border-[#D4AF37]/20 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-red-900/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-emerald-700/15 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#082214] border border-[#D4AF37]/30 text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37] mb-4 font-cinzel">
            A DIFFERENT CONCEPTUAL SPACE
          </div>
          <h2 className="font-cinzel text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F9F1D8] uppercase tracking-tight">
            The Problem Isn’t Always <br className="hidden sm:inline" />
            <span className="gold-gradient-text">Low Energy.</span>
          </h2>
          <p className="mt-4 text-lg sm:text-xl text-[#E5C07B] font-medium">
            Sometimes, your mind simply needs a reset.
          </p>
          <p className="mt-2 text-sm text-slate-300 max-w-2xl mx-auto">
            Modern lifestyles bombard urban consumers with sensory overstimulation and uninterrupted cognitive demands. 
            Reaching for another high-stimulant caffeine dose often magnifies internal jitters. Jeevanta RESET is built around recalibration, hydration, and equilibrium.
          </p>
        </div>

        {/* Comparison Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          {/* Card 1: Traditional Energy Products */}
          <div className="rounded-2xl bg-gradient-to-b from-[#140A0A] to-[#0A0606] border border-red-900/30 p-6 sm:p-8 flex flex-col justify-between relative shadow-xl">
            <div className="absolute top-4 right-4 text-xs font-bold uppercase tracking-wider text-rose-400 bg-rose-950/60 border border-rose-800/40 px-3 py-1 rounded-full">
              Conventional Model
            </div>

            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-red-950/80 border border-red-800/60 flex items-center justify-center text-rose-400">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-cinzel text-xl font-bold text-slate-200">
                    Traditional Energy Products
                  </h3>
                  <div className="text-xs text-rose-300/80 font-mono mt-0.5">
                    Energy → Stimulation → Possible Crash
                  </div>
                </div>
              </div>

              {/* Flow depiction */}
              <div className="my-5 p-3.5 rounded-xl bg-black/40 border border-red-900/25 flex items-center justify-between text-xs font-medium text-center">
                <div className="text-slate-400">Low Focus</div>
                <span className="text-rose-500">→</span>
                <div className="text-amber-400 font-semibold">High Caffeine Spike</div>
                <span className="text-rose-500">→</span>
                <div className="text-rose-400 font-bold">Afternoon Crash</div>
              </div>

              {/* Behavioral characteristics */}
              <div className="space-y-3 mt-6 text-sm text-slate-300">
                <div className="flex items-start gap-2.5">
                  <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>
                    <strong>Mechanistic intent:</strong> Blunts fatigue perception via high caffeine (100–200mg) and taurine stimulation.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>
                    <strong>Physiological outcome:</strong> May trigger elevated pulse, nervous restlessness, or jitters under high pressure.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>
                    <strong>The rebound cycle:</strong> As artificial stimulant clearance peaks, acute cognitive slump invites further caffeine reliance.
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-red-900/20 text-xs text-slate-400 italic">
              Designed around heavy physical exertion and night drives, rather than everyday boardroom or academic composure.
            </div>
          </div>

          {/* Card 2: Jeevanta RESET */}
          <div className="rounded-2xl bg-gradient-to-b from-[#0B2C1B] via-[#082215] to-[#04120A] border-2 border-[#D4AF37]/50 p-6 sm:p-8 flex flex-col justify-between relative shadow-[0_10px_35px_rgba(212,175,55,0.2)]">
            <div className="absolute top-4 right-4 text-xs font-bold uppercase tracking-wider text-[#05150C] gold-gradient-bg px-3 py-1 rounded-full shadow-sm">
              Jeevanta Approach
            </div>

            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#144A2F] border border-[#D4AF37]/60 flex items-center justify-center text-[#F9F1D8]">
                  <RefreshCw className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div>
                  <h3 className="font-cinzel text-xl font-bold text-[#F9F1D8]">
                    Jeevanta RESET Platform
                  </h3>
                  <div className="text-xs text-[#E5C07B] font-semibold tracking-wide mt-0.5">
                    Demand → Reset → Recharge → Move
                  </div>
                </div>
              </div>

              {/* Flow depiction */}
              <div className="my-5 p-3.5 rounded-xl bg-[#030D07]/70 border border-[#D4AF37]/30 flex items-center justify-between text-xs font-medium text-center">
                <div className="text-slate-300">Demanding Day</div>
                <span className="text-[#D4AF37]">→</span>
                <div className="text-[#FFF8E7] font-semibold px-2 py-0.5 rounded bg-[#104328] border border-[#D4AF37]/40">
                  Mind Reset
                </div>
                <span className="text-[#D4AF37]">→</span>
                <div className="text-emerald-400 font-bold">Clean Recharge</div>
                <span className="text-[#D4AF37]">→</span>
                <div className="text-[#E5C07B]">Move On</div>
              </div>

              {/* Behavioral characteristics */}
              <div className="space-y-3 mt-6 text-sm text-slate-200">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong>Mechanistic intent:</strong> Supports relaxation and normal nervous-system balance through L-Theanine, Magnesium & Ashwagandha.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong>Hydration & Cellular Nutrition:</strong> Electrolyte balance and B-vitamins support normal energy metabolism without spikes.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong>Non-Drowsy Equilibrium:</strong> Enables calm focus during the day and a smooth decompression transition at night.
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-[#D4AF37]/20 text-xs text-[#E5C07B]/90 font-medium">
              Everyday wellness formulated to support cognitive clarity and hydration, without making unverified superiority claims.
            </div>
          </div>
        </div>

        {/* Regulatory Responsible Footnote */}
        <div className="mt-8 p-4 rounded-xl bg-[#06190F]/70 border border-[#D4AF37]/20 text-center max-w-3xl mx-auto">
          <p className="text-xs text-slate-400 leading-relaxed">
            <span className="text-[#D4AF37] font-semibold uppercase tracking-wider font-cinzel mr-1">
              Conceptual Space Distinction:
            </span>
            Jeevanta RESET is not positioned as a medicine, pharmaceutical, or clinical treatment for stress or disease. 
            It represents an everyday functional nutrition supplement designed to support normal nervous-system and metabolic functions.
          </p>
        </div>
      </div>
    </section>
  );
};
