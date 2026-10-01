import React, { useState } from 'react';
import { PERSONAS, Persona } from '../data/brandData';
import { GraduationCap, Briefcase, Sparkles, Clock, CheckCircle, AlertCircle, Package } from 'lucide-react';

export const PersonasSection: React.FC = () => {
  const [selectedPersonaId, setSelectedPersonaId] = useState<string>('student');

  const activePersona: Persona = PERSONAS.find((p) => p.id === selectedPersonaId) || PERSONAS[0];

  const getPersonaIcon = (id: string) => {
    switch (id) {
      case 'student':
        return <GraduationCap className="w-4 h-4" />;
      case 'professional':
        return <Briefcase className="w-4 h-4" />;
      case 'always-on':
        return <Sparkles className="w-4 h-4" />;
      default:
        return <Briefcase className="w-4 h-4" />;
    }
  };

  return (
    <section id="personas" className="py-20 bg-gradient-to-b from-[#04120A] via-[#05170D] to-[#04120A] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#092617] border border-[#D4AF37]/30 text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37] mb-3 font-cinzel">
            CONSUMER TENSION MAPPING
          </div>
          <h2 className="font-cinzel text-3xl sm:text-4xl font-extrabold text-[#F9F1D8] uppercase tracking-tight">
            Designed for Real Routines, <br />
            <span className="gold-gradient-text">Not Gym Bro Stereotypes.</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300">
            Jeevanta appeals equally to ambitious men and women facing relentless modern schedules. 
            We design functional rejuvenation around authentic daily frictions.
          </p>
        </div>

        {/* Persona Selector Tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10">
          {PERSONAS.map((persona) => {
            const isSelected = persona.id === selectedPersonaId;
            return (
              <button
                key={persona.id}
                onClick={() => setSelectedPersonaId(persona.id)}
                className={`flex items-center gap-2.5 px-4 sm:px-6 py-3 rounded-xl font-cinzel text-xs sm:text-sm font-bold tracking-wider uppercase transition-all duration-300 border ${
                  isSelected
                    ? 'gold-gradient-bg text-[#05150C] border-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.4)] scale-[1.02]'
                    : 'bg-[#092215]/80 text-slate-300 border-[#D4AF37]/20 hover:border-[#D4AF37]/50 hover:bg-[#0E3321]'
                }`}
              >
                {getPersonaIcon(persona.id)}
                <span>{persona.name}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded ${
                  isSelected ? 'bg-[#05150C]/20 text-[#05150C]' : 'bg-black/30 text-[#D4AF37]'
                }`}>
                  {persona.age}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Persona Deep Dive Card */}
        <div className="rounded-2xl bg-gradient-to-br from-[#092618]/90 via-[#061B11]/90 to-[#04120A] border border-[#D4AF37]/35 p-6 sm:p-8 lg:p-10 shadow-2xl">
          {/* Top Headline & Persona Quote */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-8 border-b border-white/10 items-center">
            <div className="lg:col-span-7 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                <span>Target Persona</span>
                <span>·</span>
                <span className="text-white">{activePersona.role}</span>
                <span>·</span>
                <span className="text-slate-400">Age: {activePersona.age}</span>
              </div>
              <h3 className="font-cinzel text-2xl sm:text-3xl font-extrabold text-[#F9F1D8]">
                {activePersona.name}
              </h3>
              <p className="text-sm text-slate-300">
                {activePersona.tagline}
              </p>
            </div>

            {/* Quote Block */}
            <div className="lg:col-span-5 p-5 rounded-xl bg-[#04140B] border-l-4 border-[#D4AF37] border-y border-r border-[#D4AF37]/20 shadow-md">
              <div className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-1">
                Authentic Consumer Tension
              </div>
              <blockquote className="font-cinzel text-base sm:text-lg italic font-bold text-[#FFF8E7] leading-snug">
                “{activePersona.quote}”
              </blockquote>
            </div>
          </div>

          {/* Core Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8">
            {/* Left Column: Situations & Pain Point */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37] font-cinzel mb-3">
                  Typical Demand Scenarios
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activePersona.situations.map((situation, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-lg bg-[#05180E] border border-white/5 flex items-start gap-2.5 text-xs text-slate-300"
                    >
                      <CheckCircle className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                      <span>{situation}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* The Root Problem */}
              <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-800/30 flex items-start gap-3">
                <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-amber-300">
                    The Behavioral Tension
                  </div>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                    {activePersona.painPoint}
                  </p>
                </div>
              </div>

              {/* Recommended Product SKU Match */}
              <div className="p-4 rounded-xl bg-[#072013] border border-[#D4AF37]/40 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg gold-gradient-bg flex items-center justify-center text-[#05150C]">
                    <Package className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase font-bold tracking-wider text-[#D4AF37]">
                      Recommended SKU
                    </div>
                    <div className="font-cinzel text-base font-bold text-white">
                      Jeevanta {activePersona.recommendedSku}
                    </div>
                  </div>
                </div>
                <div className="text-right max-w-xs text-xs text-slate-300 hidden sm:block">
                  {activePersona.whyItFits}
                </div>
              </div>
            </div>

            {/* Right Column: Routine Timeline */}
            <div className="lg:col-span-6 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37] font-cinzel mb-3">
                Daily Routine & Reset Integration
              </h4>

              <div className="space-y-3 relative before:absolute before:left-3.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-white/10">
                {activePersona.dailyRoutine.map((item, idx) => {
                  const isReset = item.state === 'reset';
                  const isOverload = item.state === 'overloaded';
                  return (
                    <div key={idx} className="relative flex items-center gap-4 pl-8 group">
                      <div
                        className={`absolute left-2 w-3.5 h-3.5 rounded-full border-2 -translate-x-1/2 transition-colors ${
                          isReset
                            ? 'bg-[#D4AF37] border-white shadow-[0_0_8px_#D4AF37]'
                            : isOverload
                            ? 'bg-rose-500 border-rose-900'
                            : 'bg-emerald-700 border-[#04120A]'
                        }`}
                      />
                      <div
                        className={`w-full p-3 rounded-xl border transition-colors ${
                          isReset
                            ? 'bg-[#104027]/90 border-[#D4AF37]/60 text-white shadow-sm'
                            : 'bg-[#05160D]/80 border-white/5 text-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="font-mono text-[11px] font-bold text-[#E5C07B] flex items-center gap-1">
                            <Clock className="w-3 h-3 text-[#D4AF37]" />
                            {item.time}
                          </span>
                          <span
                            className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded ${
                              isReset
                                ? 'bg-[#D4AF37] text-[#05150C]'
                                : isOverload
                                ? 'bg-rose-950 text-rose-300'
                                : 'bg-black/30 text-slate-400'
                            }`}
                          >
                            {item.state}
                          </span>
                        </div>
                        <div className="text-xs font-medium">
                          {item.activity}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
