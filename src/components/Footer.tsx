import React from 'react';
import { JeevantaLogo, JeevantaEmblem } from './JeevantaLogo';
import { BRAND_ARCHITECTURE } from '../data/brandData';
import { ShieldCheck, Heart, Sparkles, MapPin, Mail, Phone } from 'lucide-react';

export const Footer: React.FC<{ onOpenDeck: () => void }> = ({ onOpenDeck }) => {
  return (
    <footer className="bg-[#020A05] border-t border-[#D4AF37]/25 text-slate-400 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/5">
          {/* Col 1 & 2: Brand Lockup & Purpose */}
          <div className="lg:col-span-2 space-y-4">
            <JeevantaLogo variant="footer" size="md" showTagline={true} />
            <p className="text-xs sm:text-sm text-slate-300 max-w-sm leading-relaxed">
              <strong className="text-white">{BRAND_ARCHITECTURE.brandProposition}</strong>{' '}
              {BRAND_ARCHITECTURE.meaning}
            </p>
            <div className="pt-2 text-xs font-semibold text-[#D4AF37] font-cinzel">
              “{BRAND_ARCHITECTURE.primaryCampaign}”
            </div>
            <div className="text-[11px] text-slate-400 flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Bengaluru · Mumbai · New Delhi (India)</span>
            </div>
          </div>

          {/* Col 3: Product Platform */}
          <div className="space-y-3">
            <div className="text-xs font-bold uppercase tracking-widest text-[#F9F1D8] font-cinzel">
              RESET Platform
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#products" className="hover:text-[#D4AF37] transition-colors">
                  SIPZIP — Ready to Drink
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-[#D4AF37] transition-colors">
                  RELOAD — Micronized Powder
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-[#D4AF37] transition-colors">
                  The Commuter’s Shield (Future)
                </a>
              </li>
              <li>
                <a href="#science" className="hover:text-[#D4AF37] transition-colors">
                  What’s Inside The Reset
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Strategy & Investor */}
          <div className="space-y-3">
            <div className="text-xs font-bold uppercase tracking-widest text-[#F9F1D8] font-cinzel">
              Strategy & MBA
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#economics" className="hover:text-[#D4AF37] transition-colors">
                  Unit Economics Simulator
                </a>
              </li>
              <li>
                <a href="#positioning" className="hover:text-[#D4AF37] transition-colors">
                  2×2 Positioning Map
                </a>
              </li>
              <li>
                <a href="#supply-chain" className="hover:text-[#D4AF37] transition-colors">
                  Operational Value Chain
                </a>
              </li>
              <li>
                <button
                  onClick={onOpenDeck}
                  className="text-[#D4AF37] hover:underline flex items-center gap-1"
                >
                  <span>Investor Presentation Deck</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 5: Target Personas */}
          <div className="space-y-3">
            <div className="text-xs font-bold uppercase tracking-widest text-[#F9F1D8] font-cinzel">
              Target Personas
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#personas" className="hover:text-[#D4AF37] transition-colors">
                  The Student (18–25)
                </a>
              </li>
              <li>
                <a href="#personas" className="hover:text-[#D4AF37] transition-colors">
                  The Professional (23–40)
                </a>
              </li>
              <li>
                <a href="#personas" className="hover:text-[#D4AF37] transition-colors">
                  The Always-On Individual
                </a>
              </li>
              <li>
                <a href="#philosophy" className="hover:text-[#D4AF37] transition-colors">
                  Low Energy vs Mind Reset
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Regulatory & Disclaimer Notice */}
        <div className="py-8 border-b border-white/5 space-y-3 text-[11px] text-slate-400 leading-relaxed">
          <div className="flex items-center gap-2 text-amber-300 font-semibold font-cinzel text-xs">
            <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
            <span>MANDATORY REGULATORY & STATUTORY DISCLAIMER</span>
          </div>
          <p>
            The Jeevanta RESET platform, including SipZip RTD, Reload powder sticks/pouches, and The Commuter’s Shield concepts, are functional wellness food & dietary formulations currently under pilot optimization. 
            Statements have not been evaluated as pharmaceutical drugs or medical treatments. Jeevanta products are not intended to diagnose, treat, cure, or prevent any illness, chronic fatigue syndrome, anxiety disorder, or clinical condition. 
            Formulations support relaxation, normal nervous-system function, cellular hydration, and normal energy metabolism as part of an active lifestyle and balanced diet.
          </p>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="text-slate-400">
            © {new Date().getFullYear()} Jeevanta Labs Pvt. Ltd. All rights reserved. Master Brand: Rejuvenating Lives.
          </div>
          <div className="flex items-center gap-4 text-slate-400 text-xs">
            <span>Privacy Policy</span>
            <span>·</span>
            <span>Terms of Formulation</span>
            <span>·</span>
            <span className="text-[#D4AF37] font-semibold">Crafted for Indian Wellness</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
