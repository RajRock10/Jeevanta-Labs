import React, { useState, useEffect } from 'react';
import { JeevantaLogo, JeevantaEmblem } from './JeevantaLogo';
import { TRANSITION_JOURNEY, BRAND_ARCHITECTURE } from '../data/brandData';
import { ArrowRight, Play, Pause, RotateCcw, Sparkles, Activity, ShieldCheck, Zap } from 'lucide-react';

export const Hero: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(2); // Start on RESET
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % TRANSITION_JOURNEY.length);
    }, 4200);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const currentJourney = TRANSITION_JOURNEY[activeStep];

  return (
    <section id="top" className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-[#0E3E26]/40 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-[#D4AF37]/10 rounded-full blur-[100px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-[350px] h-[350px] bg-[#144A2F]/30 rounded-full blur-[90px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Brand Masterhead */}
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          {/* Subtle Masterbrand Label */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0B2A1B] border border-[#D4AF37]/30 text-xs text-[#E5C07B] mb-6 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse" />
            <span className="font-semibold tracking-[0.2em] uppercase font-cinzel">MASTER BRAND</span>
            <span className="text-slate-500">·</span>
            <span className="tracking-wide">JEEVANTA LABS</span>
          </div>

          {/* Majestic Hero Crest */}
          <div className="mb-6 relative">
            <div className="absolute -inset-6 bg-radial from-[#D4AF37]/30 via-[#144A2F]/15 to-transparent rounded-full blur-2xl animate-pulse" />
            <JeevantaEmblem size={120} className="relative mx-auto drop-shadow-[0_12px_35px_rgba(212,175,55,0.45)]" />
          </div>

          {/* Master Tagline & Platform */}
          <div className="text-xs sm:text-sm font-bold tracking-[0.35em] uppercase text-[#D4AF37] mb-3 font-cinzel">
            {BRAND_ARCHITECTURE.tagline}
          </div>

          {/* Primary Campaign Title */}
          <h1 className="font-cinzel text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#F9F1D8] uppercase leading-[1.15] mb-5">
            Reset Your Mind.{' '}
            <span className="block mt-1 gold-gradient-text">
              Recharge Your Day.
            </span>
          </h1>

          {/* Brand Proposition & Core Tension */}
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed mb-6">
            <strong className="text-white font-medium">{BRAND_ARCHITECTURE.brandProposition}</strong>{' '}
            A next-generation Indian functional wellness brand engineered to support mental reset, 
            rapid hydration, and everyday equilibrium without the synthetic crashes of traditional energy drinks.
          </p>

          {/* Secondary Brand Communication Strip */}
          <div className="flex items-center justify-center gap-3 sm:gap-6 py-2.5 px-6 rounded-xl bg-[#092215]/80 border border-[#D4AF37]/25 text-xs sm:text-sm font-semibold tracking-wider text-[#E5C07B] mb-10 shadow-lg">
            <span className="text-slate-400">DEMAND</span>
            <span className="text-[#D4AF37]">→</span>
            <span className="text-[#FFF8E7] px-2 py-0.5 rounded bg-[#144A2F] border border-[#D4AF37]/40 shadow-inner">
              RESET
            </span>
            <span className="text-[#D4AF37]">→</span>
            <span className="text-[#E5C07B]">RECHARGE</span>
            <span className="text-[#D4AF37]">→</span>
            <span className="text-emerald-400">MOVE ON</span>
          </div>

          {/* Hero CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
            <a
              href="#products"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#05150C] gold-gradient-bg rounded-xl shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:shadow-[0_0_30px_rgba(212,175,55,0.6)] hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <span>Explore Reset SKUs</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#reset-journey"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-xs sm:text-sm font-semibold text-[#E5C07B] hover:text-white rounded-xl bg-[#0B291A]/70 hover:bg-[#0E3823] border border-[#D4AF37]/30 transition-all"
            >
              <Activity className="w-4 h-4 text-[#D4AF37]" />
              <span>Interactive Reset Journey</span>
            </a>

            <a
              href="#economics"
              className="inline-flex items-center gap-2 px-5 py-3.5 text-xs sm:text-sm font-medium text-slate-300 hover:text-[#E5C07B] rounded-xl hover:bg-white/5 border border-slate-700/50 transition-colors"
            >
              <span>MBA Simulator</span>
            </a>
          </div>
        </div>

        {/* =========================================================================
            THE ANIMATED JOURNEY: OVERLOADED → RESET → RECHARGED
            DEMANDING DAY ↓ MENTAL LOAD ↓ RESET ↓ RECHARGE ↓ MOVE ON
        ========================================================================= */}
        <div id="reset-journey" className="mt-4 rounded-2xl bg-gradient-to-b from-[#092215]/90 via-[#06190F]/90 to-[#04110A] border border-[#D4AF37]/30 p-6 sm:p-8 lg:p-10 shadow-[0_10px_40px_rgba(0,0,0,0.6)] relative overflow-hidden">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div>
              <div className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#D4AF37] font-cinzel">
                THE TRANSITION ARCHITECTURE
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#F9F1D8] mt-1 font-cinzel">
                Overloaded <span className="text-[#D4AF37]">→</span> Reset <span className="text-[#D4AF37]">→</span> Recharged
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                Experience the cognitive and physiological transition delivered by the Jeevanta RESET platform.
              </p>
            </div>

            {/* Stepper controls */}
            <div className="flex items-center gap-2 self-start md:self-auto">
              <button
                onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-medium text-slate-300 hover:text-white border border-white/10 transition-colors"
                title={isAutoPlaying ? 'Pause Journey' : 'Auto Play Journey'}
              >
                {isAutoPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Auto Play</span>
                  </>
                )}
              </button>
              <button
                onClick={() => setActiveStep(0)}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 transition-colors"
                title="Restart Journey"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Stepper Nodes Navigation */}
          <div className="grid grid-cols-5 gap-2 sm:gap-3 my-6">
            {TRANSITION_JOURNEY.map((item, idx) => {
              const isActive = activeStep === idx;
              const isPast = activeStep > idx;
              return (
                <button
                  key={item.label}
                  onClick={() => {
                    setActiveStep(idx);
                    setIsAutoPlaying(false);
                  }}
                  className={`relative p-2.5 sm:p-3 rounded-xl text-left transition-all duration-300 border ${
                    isActive
                      ? 'bg-[#103D26] border-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.3)] scale-[1.02]'
                      : isPast
                      ? 'bg-[#0B2618]/60 border-emerald-800/40 text-slate-400'
                      : 'bg-white/5 border-white/5 text-slate-500 hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span
                      className={`text-[10px] font-bold ${
                        isActive ? 'text-[#F3E5AB]' : isPast ? 'text-emerald-400' : 'text-slate-500'
                      }`}
                    >
                      0{item.step}
                    </span>
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-ping" />
                    )}
                  </div>
                  <div
                    className={`font-cinzel text-[11px] sm:text-xs font-bold leading-tight line-clamp-1 ${
                      isActive ? 'text-[#FFF8E7]' : isPast ? 'text-slate-300' : 'text-slate-400'
                    }`}
                  >
                    {item.label}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Journey Stage Display */}
          <div className="relative rounded-xl p-6 sm:p-8 bg-gradient-to-r from-[#071D12] via-[#0B2C1C] to-[#061B10] border border-[#D4AF37]/30 shadow-inner">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              {/* Left stage indicator & explanation */}
              <div className="lg:col-span-8 space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#04140B] border border-[#D4AF37]/30 text-xs font-semibold text-[#E5C07B]">
                  <span className="text-slate-400">STAGE {currentJourney.step} OF 5</span>
                  <span className="text-slate-600">|</span>
                  <span className="text-emerald-400">{currentJourney.state}</span>
                </div>

                <h3 className="font-cinzel text-2xl sm:text-3xl font-extrabold text-[#F9F1D8]">
                  {currentJourney.label}
                </h3>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                  {currentJourney.subtext}
                </p>

                {/* Contextual physiological / functional commentary */}
                <div className="pt-2 flex flex-wrap gap-2 text-xs">
                  {activeStep === 0 && (
                    <span className="text-amber-300 bg-amber-950/40 px-3 py-1 rounded-md border border-amber-800/40">
                      High sympathetic tone · Executive function fatigue · Multi-channel sensory distraction
                    </span>
                  )}
                  {activeStep === 1 && (
                    <span className="text-rose-300 bg-rose-950/40 px-3 py-1 rounded-md border border-rose-800/40">
                      Cortisol elevation · Neck & shoulder tension · High caffeine reliance risk
                    </span>
                  )}
                  {activeStep === 2 && (
                    <span className="text-[#F3E5AB] bg-[#144A2F]/80 px-3 py-1 rounded-md border border-[#D4AF37]/50">
                      Jeevanta RESET active: L-Theanine alpha-wave induction · Magnesium chelate muscle ease
                    </span>
                  )}
                  {activeStep === 3 && (
                    <span className="text-emerald-300 bg-emerald-950/60 px-3 py-1 rounded-md border border-emerald-700/50">
                      Electrolytes restore cellular hydration · B-complex coenzymes support steady ATP renewal
                    </span>
                  )}
                  {activeStep === 4 && (
                    <span className="text-cyan-300 bg-cyan-950/50 px-3 py-1 rounded-md border border-cyan-800/40">
                      Clear cognitive bandwidth restored · Zero tachycardia or jittery crash · Ready for the next engagement
                    </span>
                  )}
                </div>
              </div>

              {/* Right Visual State Indicator */}
              <div className="lg:col-span-4 flex flex-col items-center justify-center p-5 rounded-xl bg-[#04130B]/90 border border-[#D4AF37]/20 text-center">
                <div className="relative mb-3">
                  <div className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-700 ${
                    activeStep >= 2 ? 'bg-[#104328] border-2 border-[#D4AF37] shadow-[0_0_25px_rgba(212,175,55,0.4)]' : 'bg-slate-800/80 border border-slate-700'
                  }`}>
                    {activeStep === 0 && <span className="text-2xl">⚡</span>}
                    {activeStep === 1 && <span className="text-2xl">🤯</span>}
                    {activeStep === 2 && <JeevantaEmblem size={44} />}
                    {activeStep === 3 && <Zap className="w-8 h-8 text-[#D4AF37]" />}
                    {activeStep === 4 && <ShieldCheck className="w-8 h-8 text-emerald-400" />}
                  </div>
                </div>
                <div className="text-xs font-cinzel font-bold text-[#E5C07B] uppercase tracking-wider">
                  Target Outcome
                </div>
                <div className="text-xs text-slate-300 mt-1">
                  {activeStep < 2 ? 'High Strain / Attention Fragmentation' : activeStep === 2 ? 'Sensory Recalibration Initiated' : 'Sustained Equilibrium & Recharged Clarity'}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Pillar Badges strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
          <div className="p-3.5 rounded-xl bg-[#081F13]/60 border border-[#D4AF37]/20 text-center">
            <div className="text-xs text-[#D4AF37] font-semibold tracking-wider uppercase font-cinzel">Core Promise</div>
            <div className="text-xs font-bold text-slate-100 mt-0.5">Non-Drowsy Reset</div>
          </div>
          <div className="p-3.5 rounded-xl bg-[#081F13]/60 border border-[#D4AF37]/20 text-center">
            <div className="text-xs text-[#D4AF37] font-semibold tracking-wider uppercase font-cinzel">Philosophy</div>
            <div className="text-xs font-bold text-slate-100 mt-0.5">Hydration + Botanicals</div>
          </div>
          <div className="p-3.5 rounded-xl bg-[#081F13]/60 border border-[#D4AF37]/20 text-center">
            <div className="text-xs text-[#D4AF37] font-semibold tracking-wider uppercase font-cinzel">Audience</div>
            <div className="text-xs font-bold text-slate-100 mt-0.5">Students & Professionals</div>
          </div>
          <div className="p-3.5 rounded-xl bg-[#081F13]/60 border border-[#D4AF37]/20 text-center">
            <div className="text-xs text-[#D4AF37] font-semibold tracking-wider uppercase font-cinzel">Formulation</div>
            <div className="text-xs font-bold text-slate-100 mt-0.5">Pilot Stage Concept</div>
          </div>
        </div>
      </div>
    </section>
  );
};
