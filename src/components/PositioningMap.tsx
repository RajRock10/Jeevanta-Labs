import React, { useState } from 'react';
import { JeevantaEmblem } from './JeevantaLogo';
import { Target, Info, Sparkles, Compass, AlertCircle } from 'lucide-react';

interface CategoryNode {
  id: string;
  name: string;
  x: number; // 0 (Everyday Wellness) to 100 (Performance)
  y: number; // 0 (Traditional) to 100 (Modern)
  isJeevanta?: boolean;
  desc: string;
  consumerPerception: string;
  formatExample: string;
}

const CATEGORIES: CategoryNode[] = [
  {
    id: 'jeevanta',
    name: 'JEEVANTA RESET',
    x: 35,
    y: 88,
    isJeevanta: true,
    desc: 'Everyday functional rejuvenation; supports mental calm, hydration and non-drowsy clarity for high-pace routines.',
    consumerPerception: 'Modern, aspirational, scientific, non-stimulant daily equilibrium.',
    formatExample: 'SipZip RTD Can & Reload Micronized Powder Stick',
  },
  {
    id: 'energy-drinks',
    name: 'Energy Drinks',
    x: 88,
    y: 85,
    isJeevanta: false,
    desc: 'High-caffeine, taurine, and sugar formulations focused on acute stimulant spikes.',
    consumerPerception: 'Instant physical buzz, high risk of jitteriness or evening crash.',
    formatExample: '250ml canned carbonated energy drinks',
  },
  {
    id: 'sports-supplements',
    name: 'Sports Supplements',
    x: 92,
    y: 50,
    isJeevanta: false,
    desc: 'Hyper-muscular gym bodybuilding powders, BCAAs, creatine, and high-stimulant pre-workouts.',
    consumerPerception: 'Intense gym-bro aesthetic, heavy shaker bottles, athletic performance.',
    formatExample: '1kg-2kg protein tubs, pre-workout canisters',
  },
  {
    id: 'functional-beverages',
    name: 'Functional Beverages',
    x: 48,
    y: 72,
    isJeevanta: false,
    desc: 'Broad hydration waters, generic vitamin-infused drinks, kombuchas and sparkling tonics.',
    consumerPerception: 'Lifestyle hydration, refreshing taste, mild nutritional halo.',
    formatExample: 'Vitamin waters, flavored iced teas, prebiotic tonics',
  },
  {
    id: 'stress-support',
    name: 'Stress-Support Products',
    x: 18,
    y: 55,
    isJeevanta: false,
    desc: 'Nighttime chamomile teas, sleep gummies, and calming aromatherapy blends.',
    consumerPerception: 'Sedative, nighttime use only, slow onset, often associated with feeling sleepy.',
    formatExample: 'Herbal tea bags, melatonin-based sleep gummies',
  },
  {
    id: 'traditional-wellness',
    name: 'Traditional Wellness Drinks',
    x: 15,
    y: 18,
    isJeevanta: false,
    desc: 'Traditional Ayurvedic kadhas, herbal decoctions, amla / giloy juices and turmeric milks.',
    consumerPerception: 'Bitter taste profiles, heritage remedy perception, unstandardized home preparations.',
    formatExample: 'Concentrated herbal tonics, glass syrup bottles',
  },
];

export const PositioningMap: React.FC = () => {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('jeevanta');

  const activeCategory = CATEGORIES.find((c) => c.id === selectedCategoryId) || CATEGORIES[0];

  return (
    <section id="positioning" className="py-24 bg-[#030E07] relative border-b border-[#D4AF37]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#082618] border border-[#D4AF37]/30 text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37] mb-3 font-cinzel">
            STRATEGIC MARKET POSITIONING
          </div>
          <h2 className="font-cinzel text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F9F1D8] uppercase tracking-tight">
            Strategic 2×2 <br className="hidden sm:inline" />
            <span className="gold-gradient-text">Positioning Map</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300">
            Mapping conceptual market spaces across Indian wellness and beverage landscapes.
          </p>
        </div>

        {/* 2x2 Interactive Map Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Interactive 2x2 Coordinate Canvas */}
          <div className="lg:col-span-8 rounded-3xl bg-[#04120A] border-2 border-[#D4AF37]/30 p-6 sm:p-10 relative overflow-hidden shadow-2xl">
            {/* Ambient Background Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#0a2618_1px,transparent_1px),linear-gradient(to_bottom,#0a2618_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />

            {/* Axes Labels */}
            {/* Top Y-Axis Label: Modern */}
            <div className="absolute top-3 left-1/2 -translate-x-1/2 text-xs font-bold uppercase tracking-widest text-[#D4AF37] font-cinzel bg-[#030E07] px-3 py-1 rounded-full border border-[#D4AF37]/30 z-20">
              ▲ Modern & Progressive
            </div>

            {/* Bottom Y-Axis Label: Traditional */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-xs font-bold uppercase tracking-widest text-slate-400 font-cinzel bg-[#030E07] px-3 py-1 rounded-full border border-white/10 z-20">
              ▼ Traditional & Heritage
            </div>

            {/* Left X-Axis Label: Everyday Wellness */}
            <div className="absolute top-1/2 left-3 -translate-y-1/2 text-xs font-bold uppercase tracking-widest text-[#E5C07B] font-cinzel bg-[#030E07] px-3 py-1 rounded-full border border-[#D4AF37]/30 z-20 rotate-[-90deg] origin-center sm:rotate-0">
              ◀ Everyday Wellness
            </div>

            {/* Right X-Axis Label: Performance */}
            <div className="absolute top-1/2 right-3 -translate-y-1/2 text-xs font-bold uppercase tracking-widest text-rose-400 font-cinzel bg-[#030E07] px-3 py-1 rounded-full border border-rose-900/30 z-20 rotate-[90deg] origin-center sm:rotate-0">
              Performance & Stimulants ▶
            </div>

            {/* Center Axes Lines */}
            <div className="absolute left-1/2 top-10 bottom-10 w-0.5 bg-[#D4AF37]/25 -translate-x-1/2 pointer-events-none" />
            <div className="absolute top-1/2 left-10 right-10 h-0.5 bg-[#D4AF37]/25 -translate-y-1/2 pointer-events-none" />

            {/* Map Plotting Area */}
            <div className="relative h-[380px] sm:h-[460px] w-full mt-4 mb-4">
              {CATEGORIES.map((cat) => {
                const isSelected = selectedCategoryId === cat.id;
                // Calculate position percentage:
                // x: 0% to 100% -> CSS left
                // y: 0% (Traditional) to 100% (Modern) -> CSS bottom = y%
                return (
                  <div
                    key={cat.id}
                    onClick={() => setSelectedCategoryId(cat.id)}
                    style={{
                      left: `${cat.x}%`,
                      bottom: `${cat.y}%`,
                    }}
                    className={`absolute -translate-x-1/2 translate-y-1/2 cursor-pointer transition-all duration-300 z-30 group ${
                      cat.isJeevanta ? 'z-40' : ''
                    }`}
                  >
                    {cat.isJeevanta ? (
                      /* Special Prominent Pin for JEEVANTA RESET */
                      <div className="flex flex-col items-center">
                        <div className="relative">
                          <div className="absolute -inset-3 bg-[#D4AF37]/30 rounded-full blur-md animate-pulse" />
                          <div className={`p-1.5 rounded-full border-2 transition-all ${
                            isSelected ? 'bg-[#0E3A24] border-[#F9F1D8] scale-125' : 'bg-[#092719] border-[#D4AF37] scale-110'
                          }`}>
                            <JeevantaEmblem size={34} />
                          </div>
                        </div>
                        <div className="mt-1.5 px-3 py-1 rounded-md gold-gradient-bg text-[#05150C] font-extrabold text-[11px] uppercase tracking-wider font-cinzel shadow-lg whitespace-nowrap">
                          {cat.name}
                        </div>
                      </div>
                    ) : (
                      /* Standard Category Node */
                      <div className="flex flex-col items-center">
                        <div
                          className={`w-5 h-5 rounded-full border-2 transition-all ${
                            isSelected
                              ? 'bg-white border-[#D4AF37] scale-125 shadow-[0_0_10px_white]'
                              : 'bg-slate-800 border-slate-500 hover:border-white'
                          }`}
                        />
                        <div className={`mt-1 text-[10px] sm:text-xs font-semibold px-2 py-0.5 rounded-md whitespace-nowrap transition-colors ${
                          isSelected
                            ? 'bg-[#104328] text-white border border-[#D4AF37]'
                            : 'bg-black/70 text-slate-300 border border-white/5 group-hover:text-white'
                        }`}>
                          {cat.name}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Category Inspector Panel */}
          <div className="lg:col-span-4 rounded-2xl bg-gradient-to-br from-[#092618] via-[#061A10] to-[#030E07] border border-[#D4AF37]/40 p-6 sm:p-7 shadow-xl space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div>
                <span className="text-[10px] font-mono uppercase text-[#D4AF37]">
                  CATEGORY INSPECTION
                </span>
                <h3 className="font-cinzel text-xl font-extrabold text-white mt-0.5">
                  {activeCategory.name}
                </h3>
              </div>
              {activeCategory.isJeevanta && (
                <div className="w-8 h-8 rounded-full gold-gradient-bg flex items-center justify-center text-[#05150C]">
                  <Sparkles className="w-4 h-4" />
                </div>
              )}
            </div>

            {/* Description */}
            <div className="space-y-1">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#D4AF37] font-cinzel">
                Conceptual Profile
              </div>
              <p className="text-xs text-slate-200 leading-relaxed font-medium">
                {activeCategory.desc}
              </p>
            </div>

            {/* Consumer Perception */}
            <div className="space-y-1">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#D4AF37] font-cinzel">
                Consumer Perception
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {activeCategory.consumerPerception}
              </p>
            </div>

            {/* Typical Formats */}
            <div className="space-y-1">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#D4AF37] font-cinzel">
                Representative Formats
              </div>
              <p className="text-xs font-mono text-[#F3E5AB]">
                {activeCategory.formatExample}
              </p>
            </div>

            {/* Mandatory User Brief Disclaimer */}
            <div className="p-3.5 rounded-xl bg-[#04120A] border border-[#D4AF37]/25 text-[11px] text-slate-400 flex items-start gap-2">
              <Info className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-300">Methodological Note: </strong>
                Positioning hypothesis — to be validated through consumer research. Plotted across conceptual categories rather than making unsupported claims about individual brands.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
