import React, { useState } from 'react';
import { JeevantaEmblem } from './JeevantaLogo';
import { X, Check, ArrowRight, Download, Presentation, ShieldCheck, TrendingUp, Sparkles } from 'lucide-react';

interface InvestorDeckProps {
  isOpen: boolean;
  onClose: () => void;
}

export const InvestorDeckMode: React.FC<InvestorDeckProps> = ({ isOpen, onClose }) => {
  const [slide, setSlide] = useState<number>(0);

  if (!isOpen) return null;

  const slides = [
    {
      title: '01. Executive Thesis',
      heading: 'Everyday Wellness for a Demanding World',
      content: (
        <div className="space-y-4 text-xs sm:text-sm text-slate-200">
          <p>
            Modern urban lifestyles have created an acute physiological tension: <strong className="text-[#D4AF37]">Overstimulation without genuine recovery</strong>. Urban consumers rely on high-stimulant energy drinks that cause jitters and crashes.
          </p>
          <div className="p-4 rounded-xl bg-[#04140B] border border-[#D4AF37]/30 text-xs">
            <span className="text-[#D4AF37] font-bold block mb-1 font-cinzel">CORE PARADIGM SHIFT:</span>
            Traditional Energy: <span className="text-rose-400">Stimulation → Spike → Crash</span><br />
            Jeevanta RESET: <span className="text-emerald-400 font-semibold">Demand → Reset → Recharge → Move On</span>
          </div>
          <p className="text-slate-400">
            Jeevanta Labs is not a gym-bro supplement or a disease treatment. It is an aspirational, science-backed functional rejuvenation brand for both men and women.
          </p>
        </div>
      ),
    },
    {
      title: '02. Target Personas',
      heading: 'Three High-Yield Consumer Segments',
      content: (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3.5 rounded-xl bg-[#04140B] border border-white/10 space-y-1">
            <div className="text-[#D4AF37] font-bold font-cinzel">The Student (18–25)</div>
            <div className="text-slate-400">“Brain overloaded, still need to perform.”</div>
            <div className="text-slate-200 text-[11px] pt-1 border-t border-white/5">Exam prep, placements & interviews. Recommended: RELOAD stick-pack.</div>
          </div>
          <div className="p-3.5 rounded-xl bg-[#04140B] border border-white/10 space-y-1">
            <div className="text-[#D4AF37] font-bold font-cinzel">The Professional (23–40)</div>
            <div className="text-slate-400">“Work is over, mind hasn’t switched off.”</div>
            <div className="text-slate-200 text-[11px] pt-1 border-t border-white/5">Boardroom pressure & heavy traffic commutes. Recommended: SIPZIP RTD.</div>
          </div>
          <div className="p-3.5 rounded-xl bg-[#04140B] border border-white/10 space-y-1">
            <div className="text-[#D4AF37] font-bold font-cinzel">The Always-On (20–38)</div>
            <div className="text-slate-400">“Need a reset, not another energy crash.”</div>
            <div className="text-slate-200 text-[11px] pt-1 border-t border-white/5">Screen fatigue & multi-device overload. Recommended: RELOAD Pouch.</div>
          </div>
        </div>
      ),
    },
    {
      title: '03. Product Portfolio',
      heading: 'SIPZIP (RTD) & RELOAD (Powder)',
      content: (
        <div className="space-y-3 text-xs text-slate-200">
          <div className="p-3 rounded-xl bg-[#04140B] border border-[#D4AF37]/30 flex justify-between items-center">
            <div>
              <strong className="text-[#F9F1D8] font-cinzel">SKU 01: SIPZIP (250ml RTD)</strong>
              <div className="text-slate-400 text-[11px]">“Sip. Reset. Move.” · Grab-and-go convenience for chillers and quick commerce.</div>
            </div>
            <span className="text-[#D4AF37] font-bold font-mono">₹99 MRP Target</span>
          </div>
          <div className="p-3 rounded-xl bg-[#04140B] border border-[#D4AF37]/30 flex justify-between items-center">
            <div>
              <strong className="text-[#F9F1D8] font-cinzel">SKU 02: RELOAD (Powder System)</strong>
              <div className="text-slate-400 text-[11px]">“Mix. Reset. Reload.” · 30-Day Pouch & 7-Stick Travel Packs. High margin profile.</div>
            </div>
            <span className="text-[#D4AF37] font-bold font-mono">₹1,299 MRP Target</span>
          </div>
          <div className="p-3 rounded-xl bg-[#04140B] border border-cyan-800/30 flex justify-between items-center">
            <div>
              <strong className="text-cyan-300 font-cinzel">Future SKU: The Commuter’s Shield</strong>
              <div className="text-slate-400 text-[11px]">Effervescent dry tablet tube · Zero water weight shipping · Ambient stability.</div>
            </div>
            <span className="text-cyan-300 font-bold font-mono">18–24 mo Shelf Target</span>
          </div>
        </div>
      ),
    },
    {
      title: '04. Unit Economics',
      heading: 'Blended Margin Architecture',
      content: (
        <div className="space-y-3 text-xs text-slate-200">
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-3 rounded-xl bg-[#04140B] border border-white/10">
              <div className="text-slate-400 text-[10px]">Gross Margin</div>
              <div className="text-base font-bold text-emerald-400 font-mono">65%–74%</div>
            </div>
            <div className="p-3 rounded-xl bg-[#04140B] border border-white/10">
              <div className="text-slate-400 text-[10px]">Contribution Margin</div>
              <div className="text-base font-bold text-emerald-400 font-mono">28%–38%</div>
            </div>
            <div className="p-3 rounded-xl bg-[#04140B] border border-white/10">
              <div className="text-slate-400 text-[10px]">Break-Even Vol.</div>
              <div className="text-base font-bold text-[#E5C07B] font-mono">~2,500 Units</div>
            </div>
          </div>
          <p className="text-[11px] text-slate-400 leading-relaxed pt-1">
            D2C subscriptions drive lifetime customer value and high margin retention, while modern retail and quick commerce provide hyper-local discovery across metro cities.
          </p>
        </div>
      ),
    },
    {
      title: '05. Strategic Synthesis',
      heading: 'Why Jeevanta Wins',
      content: (
        <div className="space-y-3 text-xs text-slate-200">
          <div className="grid grid-cols-2 gap-2">
            <div className="p-2.5 rounded-lg bg-[#04140B] border border-white/5">
              <strong className="text-[#D4AF37] block font-cinzel">01. Functional:</strong>
              Non-drowsy relaxation & hydration without jittery spikes.
            </div>
            <div className="p-2.5 rounded-lg bg-[#04140B] border border-white/5">
              <strong className="text-[#D4AF37] block font-cinzel">02. Convenient:</strong>
              Ready-to-drink cans + micronized powder sticks.
            </div>
            <div className="p-2.5 rounded-lg bg-[#04140B] border border-white/5">
              <strong className="text-[#D4AF37] block font-cinzel">03. Modern:</strong>
              Universal appeal for both ambitious men and women.
            </div>
            <div className="p-2.5 rounded-lg bg-[#04140B] border border-white/5">
              <strong className="text-[#D4AF37] block font-cinzel">04. Indian Scalability:</strong>
              Formulated for Indian urban routines & price-conscious scale.
            </div>
          </div>
          <div className="p-3 rounded-xl bg-[#072416] border border-[#D4AF37]/40 text-center font-cinzel text-xs font-bold text-[#FFF8E7]">
            One brand. Multiple moments. Multiple formats. One purpose: Rejuvenating Lives.
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in">
      <div className="w-full max-w-2xl rounded-3xl bg-gradient-to-b from-[#092618] via-[#061B11] to-[#030E07] border-2 border-[#D4AF37]/50 shadow-[0_20px_60px_rgba(0,0,0,0.9)] overflow-hidden">
        {/* Top Header */}
        <div className="flex items-center justify-between p-5 sm:p-6 border-b border-[#D4AF37]/25">
          <div className="flex items-center gap-3">
            <JeevantaEmblem size={38} />
            <div>
              <div className="text-[10px] font-mono text-[#D4AF37] uppercase tracking-widest">
                INVESTOR & MBA EXECUTIVE DECK
              </div>
              <h3 className="font-cinzel text-base sm:text-lg font-bold text-[#F9F1D8]">
                Jeevanta Labs Pitch Synthesis
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Slide Body */}
        <div className="p-6 sm:p-8 min-h-[300px] flex flex-col justify-between">
          <div>
            <div className="text-[11px] font-mono text-[#D4AF37] uppercase font-bold tracking-wider mb-1">
              {slides[slide].title}
            </div>
            <h4 className="font-cinzel text-xl sm:text-2xl font-extrabold text-white mb-4">
              {slides[slide].heading}
            </h4>
            {slides[slide].content}
          </div>

          {/* Slide Navigation Footnotes */}
          <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setSlide(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    slide === i ? 'bg-[#D4AF37] w-6' : 'bg-slate-700 hover:bg-slate-500'
                  }`}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              {slide > 0 && (
                <button
                  onClick={() => setSlide(slide - 1)}
                  className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-semibold text-slate-300"
                >
                  Previous
                </button>
              )}
              {slide < slides.length - 1 ? (
                <button
                  onClick={() => setSlide(slide + 1)}
                  className="px-4 py-1.5 rounded-lg gold-gradient-bg text-[#05150C] text-xs font-bold uppercase tracking-wider flex items-center gap-1"
                >
                  <span>Next</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  onClick={onClose}
                  className="px-4 py-1.5 rounded-lg gold-gradient-bg text-[#05150C] text-xs font-bold uppercase tracking-wider"
                >
                  Explore Brand
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
