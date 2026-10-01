import React, { useState } from 'react';
import { INGREDIENTS_DATA, Ingredient } from '../data/brandData';
import { Sparkles, Shield, AlertCircle, CheckCircle2, FlaskConical, Atom, HeartPulse } from 'lucide-react';

export const IngredientsExplorer: React.FC = () => {
  const [selectedIngredientId, setSelectedIngredientId] = useState<string>('l-theanine');

  const activeIngredient = INGREDIENTS_DATA.find((item) => item.id === selectedIngredientId) || INGREDIENTS_DATA[0];

  return (
    <section id="science" className="py-24 bg-[#030E07] relative overflow-hidden border-b border-[#D4AF37]/20">
      {/* Subtle background ambient blur */}
      <div className="absolute top-1/2 left-1/3 w-[500px] h-[500px] bg-[#0E3E26]/20 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#082215] border border-[#D4AF37]/30 text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37] mb-3 font-cinzel">
            PROPOSED FORMULATION MATRIX
          </div>
          <h2 className="font-cinzel text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F9F1D8] uppercase tracking-tight">
            What’s Inside <br className="hidden sm:inline" />
            <span className="gold-gradient-text">The Reset?</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300">
            A synergistic matrix of researched botanical extracts, chelated minerals, and essential cellular micronutrients.
          </p>
        </div>

        {/* Interactive Grid: Left Ingredients List, Right Deep Dive Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: 6 Ingredient Selectors */}
          <div className="lg:col-span-5 space-y-3">
            {INGREDIENTS_DATA.map((ing) => {
              const isSelected = ing.id === selectedIngredientId;
              return (
                <div
                  key={ing.id}
                  onClick={() => setSelectedIngredientId(ing.id)}
                  className={`p-4 rounded-xl cursor-pointer transition-all duration-200 border flex items-center justify-between ${
                    isSelected
                      ? 'bg-[#0E3521] border-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.25)] scale-[1.01]'
                      : 'bg-[#061B10]/80 border-white/5 hover:border-white/20 hover:bg-[#092416]'
                  }`}
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="font-cinzel text-sm sm:text-base font-bold text-white">
                        {ing.name}
                      </span>
                      <span className="text-[10px] uppercase font-bold text-[#E5C07B] bg-black/40 px-2 py-0.5 rounded border border-[#D4AF37]/20">
                        {ing.category}
                      </span>
                    </div>
                    <div className="text-xs text-slate-300 line-clamp-1">
                      {ing.positioning}
                    </div>
                  </div>

                  <div className="shrink-0 ml-3">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-950/80 text-emerald-400 border border-emerald-800/40">
                      {ing.status}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Selected Ingredient Scientific Inspector */}
          <div className="lg:col-span-7 rounded-2xl bg-gradient-to-br from-[#092719] via-[#061D12] to-[#04120A] border border-[#D4AF37]/40 p-6 sm:p-8 shadow-2xl relative">
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#D4AF37]">
                  CONCEPT INGREDIENT PROFILE
                </span>
                <h3 className="font-cinzel text-2xl sm:text-3xl font-extrabold text-[#F9F1D8] mt-0.5">
                  {activeIngredient.name}
                </h3>
                <div className="text-xs font-semibold text-[#E5C07B] mt-0.5">
                  Category: {activeIngredient.category}
                </div>
              </div>
              <div className="w-12 h-12 rounded-xl gold-gradient-bg flex items-center justify-center text-[#05150C] shadow-md">
                <FlaskConical className="w-6 h-6" />
              </div>
            </div>

            {/* Core Brand Positioning */}
            <div className="p-4 rounded-xl bg-[#030D07] border border-[#D4AF37]/30 mb-6">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#D4AF37] font-cinzel mb-1">
                Concept Positioning
              </div>
              <p className="text-sm font-medium text-[#FFF8E7] leading-relaxed">
                “{activeIngredient.positioning}”
              </p>
            </div>

            {/* Scientific Highlights */}
            <div className="space-y-4 mb-6">
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37] font-cinzel">
                Scientific Investigation Rationale
              </h4>
              <div className="space-y-2.5">
                {activeIngredient.scienceHighlights.map((point, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-[#061D12] border border-white/5 text-xs text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Regulatory & Responsible Framing Notice for this active */}
            <div className="p-3.5 rounded-lg bg-emerald-950/20 border border-emerald-700/30 flex items-start gap-2.5 text-xs text-slate-300">
              <Shield className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-emerald-300">Responsible Communication: </strong>
                {activeIngredient.responsibleNote}
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            IMPORTANT MANDATORY FOOTNOTE FROM USER BRIEF
        ========================================================================= */}
        <div className="mt-12 p-5 rounded-2xl bg-[#071F13] border-2 border-[#D4AF37]/40 text-center max-w-4xl mx-auto shadow-lg">
          <div className="flex items-center justify-center gap-2 mb-2 text-amber-300">
            <AlertCircle className="w-4 h-4" />
            <span className="font-cinzel text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
              Important Scientific & Regulatory Footnote
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
            Ingredient composition and dosage are under development and subject to scientific validation, 
            regulatory review, and formulation stability testing. Jeevanta Labs does not present unverified ingredient benefits as guaranteed outcomes.
          </p>
          <div className="mt-2 text-[11px] text-slate-400">
            Compliant with non-medical wellness guidelines: supports relaxation · supports normal nervous-system function · supports hydration · supports normal energy metabolism.
          </div>
        </div>
      </div>
    </section>
  );
};
