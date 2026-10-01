import React, { useState } from 'react';
import { SUPPLY_CHAIN_STEPS, FORMAT_COMPARISON_MATRIX } from '../data/brandData';
import { Check, ArrowRight, Layers, Droplets, CircleDot, Info, Truck, ShieldCheck, Factory } from 'lucide-react';

export const SupplyChainMatrix: React.FC = () => {
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);

  return (
    <section id="supply-chain" className="py-24 bg-[#030E07] relative border-b border-[#D4AF37]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#082416] border border-[#D4AF37]/30 text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37] mb-3 font-cinzel">
            OPERATIONAL ARCHITECTURE
          </div>
          <h2 className="font-cinzel text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F9F1D8] uppercase tracking-tight">
            From Formulation <br className="hidden sm:inline" />
            <span className="gold-gradient-text">To Consumer</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300">
            A transparent view of quality checkpoints, cleanroom manufacturing, and omnichannel fulfillment.
          </p>
        </div>

        {/* =========================================================================
            INFOGRAPHIC: 9-STEP PIPELINE
        ========================================================================= */}
        <div className="rounded-2xl bg-gradient-to-r from-[#071F14] via-[#05170E] to-[#04120A] border border-[#D4AF37]/30 p-6 sm:p-8 mb-16 shadow-2xl">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37] font-cinzel mb-4">
            9-Stage Value Chain Blueprint
          </div>

          {/* Stepper bar across 9 stages */}
          <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2">
            {SUPPLY_CHAIN_STEPS.map((step, idx) => {
              const isSelected = activeStepIdx === idx;
              return (
                <button
                  key={step.step}
                  onClick={() => setActiveStepIdx(idx)}
                  className={`p-3 rounded-xl text-left transition-all border ${
                    isSelected
                      ? 'bg-[#104328] border-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.3)] scale-105'
                      : 'bg-[#030D07]/60 border-white/5 hover:bg-[#071F13] hover:border-white/20'
                  }`}
                >
                  <div className="text-[10px] font-mono font-bold text-[#D4AF37]">
                    {step.step}
                  </div>
                  <div className="font-cinzel text-[11px] font-bold text-white mt-1 leading-tight line-clamp-1">
                    {step.title}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Highlighted Step Details */}
          <div className="mt-6 p-4 rounded-xl bg-[#030C06] border border-[#D4AF37]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[10px] font-mono text-[#D4AF37] uppercase">Stage {SUPPLY_CHAIN_STEPS[activeStepIdx].step} Deep Dive</span>
              <h4 className="font-cinzel text-lg font-bold text-[#F9F1D8]">
                {SUPPLY_CHAIN_STEPS[activeStepIdx].title}
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                {SUPPLY_CHAIN_STEPS[activeStepIdx].desc}
              </p>
            </div>
            <div className="shrink-0 flex items-center gap-2">
              <span className="text-[11px] text-emerald-400 font-medium bg-emerald-950/60 px-3 py-1 rounded-md border border-emerald-800/40">
                GMP / FSSAI Audited
              </span>
            </div>
          </div>
        </div>

        {/* =========================================================================
            FORMAT COMPARISON MATRIX (TABLE REQUIRED BY PROMPT)
        ========================================================================= */}
        <div className="rounded-2xl bg-[#061B10]/95 border border-[#D4AF37]/35 p-6 sm:p-8 shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-white/10 gap-3">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37] font-cinzel">
                Supply Chain & Unit Feasibility
              </div>
              <h3 className="font-cinzel text-xl sm:text-2xl font-extrabold text-white mt-0.5">
                Format Comparison Matrix
              </h3>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#030E07] border border-[#D4AF37]/30 text-xs font-mono text-[#E5C07B]">
              <Info className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>CONCEPTUAL COMPARISON</span>
            </div>
          </div>

          {/* Responsive Table */}
          <div className="overflow-x-auto mt-6">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#D4AF37]/25 text-[#E5C07B] font-cinzel">
                  <th className="py-3 px-4 font-bold tracking-wider">Factor</th>
                  <th className="py-3 px-4 font-bold tracking-wider">
                    <div className="flex items-center gap-1.5">
                      <Droplets className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>SIPZIP (RTD)</span>
                    </div>
                  </th>
                  <th className="py-3 px-4 font-bold tracking-wider">
                    <div className="flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>RELOAD (Powder)</span>
                    </div>
                  </th>
                  <th className="py-3 px-4 font-bold tracking-wider">
                    <div className="flex items-center gap-1.5">
                      <CircleDot className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Effervescent Tablet</span>
                    </div>
                  </th>
                  <th className="py-3 px-4 font-bold tracking-wider text-slate-400">Strategic Implication</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {FORMAT_COMPARISON_MATRIX.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/5 transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-white font-cinzel">
                      {row.factor}
                    </td>
                    <td className="py-3.5 px-4 text-slate-300 font-medium">
                      <span className={row.sipzip.includes('High') ? 'text-amber-300 font-semibold' : ''}>
                        {row.sipzip}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-300 font-medium">
                      <span className={row.reload.includes('Low') || row.reload.includes('High') ? 'text-emerald-400 font-semibold' : ''}>
                        {row.reload}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-300 font-medium">
                      <span className="text-cyan-300 font-semibold">
                        {row.effervescent}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-slate-400 italic">
                      {row.analysis}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 pt-4 border-t border-white/5 text-[11px] text-slate-400 flex items-center justify-between">
            <span>* Clearly labeled as a conceptual comparison model for strategic investor evaluation.</span>
            <span className="text-[#D4AF37]">Jeevanta Operational Blueprint</span>
          </div>
        </div>
      </div>
    </section>
  );
};
