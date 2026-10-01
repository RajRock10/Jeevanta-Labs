import React, { useState } from 'react';
import { DISTRIBUTION_CHANNELS } from '../data/brandData';
import { JeevantaEmblem } from './JeevantaLogo';
import { Globe, ShoppingBag, Store, GraduationCap, Building2, Dumbbell, ArrowUpRight, CheckCircle2 } from 'lucide-react';

export const DistributionEcosystem: React.FC = () => {
  const [selectedChannelId, setSelectedChannelId] = useState<string>('d2c');

  const getChannelIcon = (id: string) => {
    switch (id) {
      case 'd2c':
        return <Globe className="w-5 h-5 text-[#D4AF37]" />;
      case 'marketplaces':
        return <ShoppingBag className="w-5 h-5 text-[#D4AF37]" />;
      case 'modern-retail':
        return <Store className="w-5 h-5 text-[#D4AF37]" />;
      case 'campus':
        return <GraduationCap className="w-5 h-5 text-[#D4AF37]" />;
      case 'corporate':
        return <Building2 className="w-5 h-5 text-[#D4AF37]" />;
      case 'gyms':
        return <Dumbbell className="w-5 h-5 text-[#D4AF37]" />;
      default:
        return <Globe className="w-5 h-5 text-[#D4AF37]" />;
    }
  };

  const activeChannel = DISTRIBUTION_CHANNELS.find((c) => c.id === selectedChannelId) || DISTRIBUTION_CHANNELS[0];

  return (
    <section className="py-24 bg-gradient-to-b from-[#030E07] via-[#05170D] to-[#04120A] relative border-b border-[#D4AF37]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#082618] border border-[#D4AF37]/30 text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37] mb-3 font-cinzel">
            GO-TO-MARKET EXPANSION
          </div>
          <h2 className="font-cinzel text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F9F1D8] uppercase tracking-tight">
            How Jeevanta <span className="gold-gradient-text">Can Scale</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300">
            An interconnected omnichannel distribution flywheel spanning digital commerce, impulse retail, campus presence, and corporate wellness partnerships.
          </p>
        </div>

        {/* Animated Interconnected Distribution Ecosystem */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
          {/* Left Column: Visual Core Emblem with Orbiting Channels */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center p-8 rounded-3xl bg-[#030C06] border border-[#D4AF37]/30 relative overflow-hidden min-h-[420px]">
            {/* Ambient pulse */}
            <div className="absolute w-64 h-64 bg-[#D4AF37]/10 rounded-full blur-3xl animate-pulse" />

            {/* Orbiting Concentric Circles */}
            <div className="absolute inset-8 border border-[#D4AF37]/15 rounded-full pointer-events-none" />
            <div className="absolute inset-16 border border-[#D4AF37]/25 rounded-full pointer-events-none" />

            {/* Central Master Brand Hub */}
            <div className="relative z-10 flex flex-col items-center text-center p-4 rounded-full bg-[#082416] border-2 border-[#D4AF37] shadow-[0_0_30px_rgba(212,175,55,0.35)]">
              <JeevantaEmblem size={68} />
              <div className="mt-2 text-[10px] font-bold text-[#F9F1D8] uppercase tracking-widest font-cinzel">
                JEEVANTA HUB
              </div>
            </div>

            {/* 6 Interactive Satellite Channel Buttons placed in orbit */}
            <div className="grid grid-cols-3 gap-3 mt-8 z-10 w-full">
              {DISTRIBUTION_CHANNELS.map((channel) => {
                const isSelected = channel.id === selectedChannelId;
                return (
                  <button
                    key={channel.id}
                    onClick={() => setSelectedChannelId(channel.id)}
                    className={`p-2.5 rounded-xl border text-center transition-all ${
                      isSelected
                        ? 'gold-gradient-bg text-[#05150C] font-bold border-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.4)] scale-105'
                        : 'bg-[#061B10] text-slate-300 border-white/10 hover:border-[#D4AF37]/50'
                    }`}
                  >
                    <div className="flex justify-center mb-1">
                      {getChannelIcon(channel.id)}
                    </div>
                    <div className="text-[11px] font-cinzel font-bold truncate">
                      {channel.name.split(' ')[0]}
                    </div>
                    <div className="text-[9px] opacity-80">
                      {channel.share} mix
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Selected Channel Playbook Deep Dive */}
          <div className="lg:col-span-6 rounded-2xl bg-gradient-to-br from-[#092618] via-[#061A10] to-[#030E07] border border-[#D4AF37]/40 p-6 sm:p-8 shadow-xl">
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-5">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-[#04140B] border border-[#D4AF37]/40 flex items-center justify-center">
                  {getChannelIcon(activeChannel.id)}
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase text-[#D4AF37]">
                    Target Channel Strategy
                  </span>
                  <h3 className="font-cinzel text-xl sm:text-2xl font-extrabold text-[#F9F1D8]">
                    {activeChannel.name}
                  </h3>
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-extrabold text-emerald-400 font-cinzel">
                  {activeChannel.share}
                </div>
                <div className="text-[10px] text-slate-400 uppercase tracking-wider">
                  Target Portfolio Mix
                </div>
              </div>
            </div>

            {/* Strategic Rationale */}
            <div className="p-4 rounded-xl bg-[#030D07] border border-[#D4AF37]/25 mb-6">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#D4AF37] font-cinzel mb-1">
                Strategic Function
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
                {activeChannel.strategy}
              </p>
            </div>

            {/* Core Distribution Touchpoints */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37] font-cinzel mb-3">
                Deployment Elements
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activeChannel.elements.map((elem, idx) => (
                  <div key={idx} className="p-3 rounded-lg bg-[#061D12] border border-white/5 flex items-center gap-2.5 text-xs text-slate-200">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{elem}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-slate-400">
              <span>Channel Integration: <strong className="text-white">Active Rollout Model</strong></span>
              <span className="text-[#E5C07B] font-mono text-[11px]">Synergistic Flywheel</span>
            </div>
          </div>
        </div>

        {/* 6 Cards Horizontal Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {DISTRIBUTION_CHANNELS.map((ch) => (
            <div
              key={ch.id}
              onClick={() => setSelectedChannelId(ch.id)}
              className="p-3.5 rounded-xl bg-[#061A10] border border-white/5 hover:border-[#D4AF37]/40 cursor-pointer transition-all text-center group"
            >
              <div className="text-xs font-bold text-white font-cinzel group-hover:text-[#D4AF37] transition-colors">
                {ch.name.split(' ')[0]}
              </div>
              <div className="text-[10px] text-[#E5C07B] font-mono mt-0.5">
                {ch.share} allocation
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
