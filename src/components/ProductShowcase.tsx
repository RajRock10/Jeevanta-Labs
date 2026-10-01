import React, { useState } from 'react';
import { PRODUCT_SKUS, ProductSKU } from '../data/brandData';
import { JeevantaEmblem, JeevantaLogo } from './JeevantaLogo';
import { Check, ShieldCheck, Droplets, Sparkles, Package, Layers, Info, ArrowRight } from 'lucide-react';

export const ProductShowcase: React.FC = () => {
  const [activeSkuId, setActiveSkuId] = useState<string>('sipzip');
  const [reloadFormat, setReloadFormat] = useState<number>(0); // 0: Sachet, 1: Pouch, 2: Travel Pack

  const sipzipSku = PRODUCT_SKUS[0];
  const reloadSku = PRODUCT_SKUS[1];

  return (
    <section id="products" className="py-24 bg-gradient-to-b from-[#04120A] via-[#06190F] to-[#04120A] relative border-b border-[#D4AF37]/20">
      {/* Background radial glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#0E3E26]/25 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#092617] border border-[#D4AF37]/30 text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37] mb-3 font-cinzel">
            PRODUCT PLATFORM ARCHITECTURE
          </div>
          <h2 className="font-cinzel text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F9F1D8] uppercase tracking-tight">
            The Jeevanta <span className="gold-gradient-text">RESET</span> SKUs
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300">
            Engineered across two distinct format architectures: immediate RTD refreshment and modular customizable hydration powder.
          </p>

          {/* Pilot Formulation Banner */}
          <div className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-950/40 border border-amber-700/40 text-xs text-amber-200 text-left">
            <Info className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              <strong>Concept Stage Formulation:</strong> Ingredients, ratios, and packaging specs are currently under pilot development and subject to laboratory validation & FSSAI regulatory compliance.
            </span>
          </div>
        </div>

        {/* SKU Selector Tabs */}
        <div className="flex justify-center gap-4 mb-12">
          <button
            onClick={() => setActiveSkuId('sipzip')}
            className={`flex items-center gap-3 px-6 py-3.5 rounded-xl font-cinzel text-sm font-bold tracking-wider uppercase transition-all duration-300 border ${
              activeSkuId === 'sipzip'
                ? 'gold-gradient-bg text-[#05150C] border-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.4)] scale-105'
                : 'bg-[#082214] text-slate-300 border-[#D4AF37]/20 hover:bg-[#0D3320]'
            }`}
          >
            <Droplets className="w-4 h-4" />
            <span>SKU 01: SIPZIP (RTD)</span>
          </button>

          <button
            onClick={() => setActiveSkuId('reload')}
            className={`flex items-center gap-3 px-6 py-3.5 rounded-xl font-cinzel text-sm font-bold tracking-wider uppercase transition-all duration-300 border ${
              activeSkuId === 'reload'
                ? 'gold-gradient-bg text-[#05150C] border-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.4)] scale-105'
                : 'bg-[#082214] text-slate-300 border-[#D4AF37]/20 hover:bg-[#0D3320]'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>SKU 02: RELOAD (POWDER)</span>
          </button>
        </div>

        {/* =========================================================================
            ACTIVE SKU: SIPZIP
        ========================================================================= */}
        {activeSkuId === 'sipzip' && (
          <div className="rounded-3xl bg-gradient-to-br from-[#092719] via-[#061C12] to-[#04120A] border border-[#D4AF37]/40 p-6 sm:p-10 shadow-[0_15px_50px_rgba(0,0,0,0.6)] animate-in fade-in duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Column: Visual Mockup for SIPZIP RTD */}
              <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 sm:p-8 rounded-2xl bg-[#030D07]/80 border border-[#D4AF37]/25 relative overflow-hidden group">
                {/* Ambient glow behind can */}
                <div className="absolute w-48 h-48 bg-[#D4AF37]/15 rounded-full blur-3xl -z-0" />
                <div className="absolute inset-0 bg-radial from-transparent via-[#061C12]/40 to-[#030D07] pointer-events-none" />

                {/* Sleek RTD Can SVG Mockup */}
                <div className="relative z-10 transition-transform duration-500 group-hover:scale-105 drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)]">
                  <svg width="220" height="380" viewBox="0 0 220 380" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      {/* Can body metallic gradient */}
                      <linearGradient id="canBody" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#0B301D" />
                        <stop offset="25%" stopColor="#145233" />
                        <stop offset="50%" stopColor="#1E6E45" />
                        <stop offset="75%" stopColor="#145233" />
                        <stop offset="100%" stopColor="#082215" />
                      </linearGradient>

                      {/* Brushed gold band gradient */}
                      <linearGradient id="canGold" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#8F6E13" />
                        <stop offset="30%" stopColor="#E5C07B" />
                        <stop offset="50%" stopColor="#F9F1D8" />
                        <stop offset="70%" stopColor="#D4AF37" />
                        <stop offset="100%" stopColor="#7A5D0E" />
                      </linearGradient>

                      {/* Silver top lid */}
                      <linearGradient id="canRim" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#94A3B8" />
                        <stop offset="50%" stopColor="#E2E8F0" />
                        <stop offset="100%" stopColor="#64748B" />
                      </linearGradient>
                    </defs>

                    {/* Can Top Rim & Tab Area */}
                    <ellipse cx="110" cy="30" rx="60" ry="12" fill="url(#canRim)" stroke="#475569" strokeWidth="1" />
                    <ellipse cx="110" cy="28" rx="50" ry="8" fill="#CBD5E1" />
                    {/* Ring pull tab */}
                    <rect x="100" y="24" width="20" height="8" rx="2" fill="#64748B" />

                    {/* Can Body Main Cylinder */}
                    <path
                      d="M 50 30 Q 50 42 46 60 L 46 330 Q 46 355 70 360 L 150 360 Q 174 355 174 330 L 174 60 Q 170 42 170 30 Z"
                      fill="url(#canBody)"
                      stroke="url(#canGold)"
                      strokeWidth="1.5"
                    />

                    {/* Specular highlight stripe */}
                    <path d="M 68 50 L 74 340" stroke="#FFF" strokeWidth="6" opacity="0.15" strokeLinecap="round" />
                    <path d="M 80 50 L 83 340" stroke="#FFF" strokeWidth="1.5" opacity="0.1" strokeLinecap="round" />

                    {/* Upper Gold Accent Band */}
                    <path d="M 46 80 L 174 80 L 174 95 L 46 95 Z" fill="url(#canGold)" />
                    <text x="110" y="91" textAnchor="middle" fill="#04120A" fontSize="7" fontWeight="bold" letterSpacing="2.5" className="font-cinzel">
                      JEEVANTA LABS
                    </text>

                    {/* Central Exact Brand Emblem on Can */}
                    <foreignObject x="80" y="115" width="60" height="60">
                      <JeevantaEmblem size={60} className="shadow-lg" />
                    </foreignObject>

                    {/* Product Name SIPZIP */}
                    <text x="110" y="200" textAnchor="middle" fill="#F9F1D8" fontSize="24" fontWeight="800" letterSpacing="4" className="font-cinzel">
                      SIPZIP
                    </text>

                    {/* Platform Tag */}
                    <text x="110" y="218" textAnchor="middle" fill="url(#canGold)" fontSize="9" fontWeight="700" letterSpacing="3">
                      RESET PLATFORM
                    </text>

                    {/* Secondary tagline */}
                    <text x="110" y="235" textAnchor="middle" fill="#CBD5E1" fontSize="7.5" fontStyle="italic" letterSpacing="1">
                      Sip. Reset. Move.
                    </text>

                    {/* Hydration droplet subtle icons */}
                    <circle cx="110" cy="255" r="3" fill="#D4AF37" opacity="0.8" />
                    <circle cx="100" cy="255" r="1.5" fill="#38BDF8" opacity="0.6" />
                    <circle cx="120" cy="255" r="1.5" fill="#38BDF8" opacity="0.6" />

                    {/* Key Functional Notes on Can */}
                    <text x="110" y="280" textAnchor="middle" fill="#E2E8F0" fontSize="6.5" letterSpacing="1.2">
                      L-THEANINE · MAGNESIUM · ELECTROLYTES
                    </text>
                    <text x="110" y="293" textAnchor="middle" fill="#94A3B8" fontSize="6" letterSpacing="1">
                      NON-DROWSY RELAXATION · 250 ML
                    </text>

                    {/* Lower Gold Base Band */}
                    <path d="M 47 315 L 173 315 L 173 324 L 47 324 Z" fill="url(#canGold)" />
                    <text x="110" y="322" textAnchor="middle" fill="#04120A" fontSize="6" fontWeight="bold" letterSpacing="2">
                      REJUVENATING LIVES
                    </text>

                    {/* Bottom Can curve */}
                    <path d="M 46 330 C 46 360 174 360 174 330" fill="url(#canRim)" opacity="0.4" />
                  </svg>
                </div>

                <div className="mt-4 text-center">
                  <div className="text-[11px] font-bold text-[#E5C07B] uppercase tracking-wider font-cinzel">
                    RTD SLEEK CAN FORMAT · 250 ML
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5">
                    Metallic Emerald + Brushed Gold Anodized Finish
                  </div>
                </div>
              </div>

              {/* Right Column: SKU Narrative & Specs */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#04140B] border border-[#D4AF37]/30 text-xs font-semibold text-[#E5C07B] mb-2 font-cinzel">
                    <span>SKU 01</span>
                    <span>·</span>
                    <span className="text-white">READY-TO-DRINK BEVERAGE</span>
                  </div>
                  <h3 className="font-cinzel text-3xl sm:text-4xl font-extrabold text-[#F9F1D8]">
                    SIPZIP
                  </h3>
                  <div className="font-cinzel text-lg text-[#D4AF37] font-semibold mt-1">
                    “{sipzipSku.tagline}” <span className="text-slate-400 font-normal text-sm font-sans">or “{sipzipSku.secondaryTagline}”</span>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed mt-3">
                    {sipzipSku.description}
                  </p>
                </div>

                {/* Experience Traits */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37] font-cinzel mb-3">
                    Product Experience
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {sipzipSku.experienceTraits.map((trait, idx) => (
                      <div key={idx} className="p-3 rounded-xl bg-[#061D12] border border-white/5 flex items-center gap-2.5 text-xs text-slate-200">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{trait}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Target Consumption Moments */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37] font-cinzel mb-2">
                    Ideal Occasions
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {sipzipSku.idealOccasions.map((occ, idx) => (
                      <span key={idx} className="text-xs text-[#E5C07B] bg-[#05180E] px-3 py-1.5 rounded-lg border border-[#D4AF37]/25">
                        {occ}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footnote on formulation flexibility */}
                <div className="p-3.5 rounded-xl bg-[#04120A] border border-[#D4AF37]/20 text-xs text-slate-400">
                  <strong className="text-slate-300 font-medium">Formulation Status: </strong>
                  {sipzipSku.statusNote}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            ACTIVE SKU: RELOAD (POWDER SYSTEM WITH 3 PACKAGING VARIATIONS)
        ========================================================================= */}
        {activeSkuId === 'reload' && (
          <div className="rounded-3xl bg-gradient-to-br from-[#092719] via-[#061C12] to-[#04120A] border border-[#D4AF37]/40 p-6 sm:p-10 shadow-[0_15px_50px_rgba(0,0,0,0.6)] animate-in fade-in duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Column: Visual Mockup for RELOAD Packaging */}
              <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 sm:p-8 rounded-2xl bg-[#030D07]/80 border border-[#D4AF37]/25 relative overflow-hidden group">
                <div className="absolute w-48 h-48 bg-[#D4AF37]/15 rounded-full blur-3xl -z-0" />

                {/* Packaging variation switcher buttons */}
                <div className="w-full flex justify-center gap-1.5 p-1 bg-[#04150C] rounded-lg border border-[#D4AF37]/30 mb-6 z-10">
                  {reloadSku.packagingVariations?.map((variant, i) => (
                    <button
                      key={variant.name}
                      onClick={() => setReloadFormat(i)}
                      className={`px-3 py-1 text-[11px] font-semibold rounded-md transition-all ${
                        reloadFormat === i
                          ? 'gold-gradient-bg text-[#05150C] font-bold shadow'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {variant.name.split(' ')[0]}
                    </button>
                  ))}
                </div>

                {/* Dynamic SVG Mockup based on reloadFormat */}
                <div className="relative z-10 drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)]">
                  {/* Variation 0: Single-Use Stick Pack Sachet */}
                  {reloadFormat === 0 && (
                    <svg width="220" height="340" viewBox="0 0 220 340" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <defs>
                        <linearGradient id="stickBg" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#0B2B1B" />
                          <stop offset="50%" stopColor="#144A2F" />
                          <stop offset="100%" stopColor="#061B10" />
                        </linearGradient>
                        <linearGradient id="goldSachet" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#E5C07B" />
                          <stop offset="50%" stopColor="#D4AF37" />
                          <stop offset="100%" stopColor="#9A7818" />
                        </linearGradient>
                      </defs>

                      {/* Stick Pack Foil Body */}
                      <rect x="65" y="30" width="90" height="280" rx="8" fill="url(#stickBg)" stroke="url(#goldSachet)" strokeWidth="2" />

                      {/* Tear Notch */}
                      <polygon points="63,60 70,64 63,68" fill="#D4AF37" />
                      <line x1="68" y1="64" x2="80" y2="64" stroke="#D4AF37" strokeWidth="1" strokeDasharray="2 2" />

                      {/* Header gold foil seal */}
                      <rect x="65" y="30" width="90" height="15" fill="url(#goldSachet)" rx="4" />
                      {/* Bottom seal */}
                      <rect x="65" y="295" width="90" height="15" fill="url(#goldSachet)" rx="4" />

                      {/* Exact Brand Emblem on Stick Pack */}
                      <foreignObject x="85" y="65" width="50" height="50">
                        <JeevantaEmblem size={50} />
                      </foreignObject>

                      {/* Typography */}
                      <text x="110" y="125" textAnchor="middle" fill="url(#goldSachet)" fontSize="6" fontWeight="bold" letterSpacing="2">
                        JEEVANTA LABS
                      </text>
                      <text x="110" y="150" textAnchor="middle" fill="#FFF8E7" fontSize="16" fontWeight="800" letterSpacing="3" className="font-cinzel">
                        RELOAD
                      </text>
                      <text x="110" y="165" textAnchor="middle" fill="#D4AF37" fontSize="7" fontWeight="600" letterSpacing="1.5">
                        RESET PLATFORM
                      </text>
                      <text x="110" y="180" textAnchor="middle" fill="#CBD5E1" fontSize="6.5" fontStyle="italic">
                        Mix. Reset. Reload.
                      </text>

                      {/* Serving & powder note */}
                      <rect x="80" y="200" width="60" height="22" rx="4" fill="#04120A" stroke="#D4AF37" strokeWidth="0.8" />
                      <text x="110" y="210" textAnchor="middle" fill="#E5C07B" fontSize="6" fontWeight="bold">
                        SINGLE-USE STICK
                      </text>
                      <text x="110" y="218" textAnchor="middle" fill="#94A3B8" fontSize="5.5">
                        8g · Dissolves in 250ml
                      </text>

                      <text x="110" y="255" textAnchor="middle" fill="#CBD5E1" fontSize="6" letterSpacing="0.8">
                        MICRONIZED BOTANICALS
                      </text>
                      <text x="110" y="267" textAnchor="middle" fill="#94A3B8" fontSize="5.5">
                        L-THEANINE + MG + ELEC
                      </text>
                    </svg>
                  )}

                  {/* Variation 1: Multi-Serving Resealable Pouch */}
                  {reloadFormat === 1 && (
                    <svg width="240" height="340" viewBox="0 0 240 340" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <defs>
                        <linearGradient id="pouchBg" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#0B2D1C" />
                          <stop offset="60%" stopColor="#12482E" />
                          <stop offset="100%" stopColor="#061A10" />
                        </linearGradient>
                        <linearGradient id="pouchGold" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#F9F1D8" />
                          <stop offset="50%" stopColor="#D4AF37" />
                          <stop offset="100%" stopColor="#8A6A12" />
                        </linearGradient>
                      </defs>

                      {/* Stand-up Pouch shape */}
                      <path
                        d="M 45 40 L 195 40 L 210 270 Q 215 305 180 315 L 60 315 Q 25 305 30 270 Z"
                        fill="url(#pouchBg)"
                        stroke="url(#pouchGold)"
                        strokeWidth="2"
                      />

                      {/* Resealable zipper line */}
                      <line x1="48" y1="65" x2="192" y2="65" stroke="#D4AF37" strokeWidth="1" strokeDasharray="3 3" />
                      <text x="120" y="60" textAnchor="middle" fill="#E5C07B" fontSize="6" fontWeight="bold">
                        RESEALABLE FRESH-LOCK ZIPPER
                      </text>

                      {/* Exact Brand Emblem on Stand-up Pouch */}
                      <foreignObject x="90" y="80" width="60" height="60">
                        <JeevantaEmblem size={60} />
                      </foreignObject>

                      {/* Typography */}
                      <text x="120" y="160" textAnchor="middle" fill="url(#pouchGold)" fontSize="7" fontWeight="bold" letterSpacing="2.5">
                        JEEVANTA LABS
                      </text>
                      <text x="120" y="185" textAnchor="middle" fill="#F9F1D8" fontSize="22" fontWeight="800" letterSpacing="4" className="font-cinzel">
                        RELOAD
                      </text>
                      <text x="120" y="202" textAnchor="middle" fill="#D4AF37" fontSize="9" fontWeight="700" letterSpacing="2">
                        MONTHLY RESET POUCH
                      </text>

                      {/* Pouch specifications */}
                      <rect x="75" y="225" width="90" height="35" rx="6" fill="#04120A" stroke="#D4AF37" strokeWidth="1" />
                      <text x="120" y="240" textAnchor="middle" fill="#FFF8E7" fontSize="8" fontWeight="bold">
                        30 SERVINGS · 240g
                      </text>
                      <text x="120" y="252" textAnchor="middle" fill="#94A3B8" fontSize="6.5">
                        INCLUDES MEASURING SCOOP
                      </text>

                      <text x="120" y="290" textAnchor="middle" fill="#CBD5E1" fontSize="7" letterSpacing="1">
                        HOME & WORKSTATION CORE SUPPLY
                      </text>
                    </svg>
                  )}

                  {/* Variation 2: Travel Pack Slipcase Box */}
                  {reloadFormat === 2 && (
                    <svg width="220" height="340" viewBox="0 0 220 340" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <defs>
                        <linearGradient id="boxBg" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#0F3823" />
                          <stop offset="100%" stopColor="#05160E" />
                        </linearGradient>
                      </defs>

                      {/* Box slipcase geometry */}
                      <rect x="40" y="50" width="140" height="240" rx="8" fill="url(#boxBg)" stroke="#D4AF37" strokeWidth="2" />
                      {/* Inner drawer tray sticking out */}
                      <rect x="45" y="35" width="130" height="20" rx="4" fill="#041109" stroke="#E5C07B" strokeWidth="1" />
                      <text x="110" y="48" textAnchor="middle" fill="#D4AF37" fontSize="6.5" fontWeight="bold">
                        SLIDE TO OPEN · 7 STICKS
                      </text>

                      {/* Exact Brand Emblem on Box */}
                      <foreignObject x="82" y="86" width="56" height="56">
                        <JeevantaEmblem size={56} />
                      </foreignObject>

                      <text x="110" y="165" textAnchor="middle" fill="#E5C07B" fontSize="6.5" fontWeight="bold" letterSpacing="2">
                        JEEVANTA LABS
                      </text>
                      <text x="110" y="190" textAnchor="middle" fill="#FFF8E7" fontSize="18" fontWeight="800" letterSpacing="3" className="font-cinzel">
                        RELOAD
                      </text>
                      <text x="110" y="208" textAnchor="middle" fill="#D4AF37" fontSize="8" fontWeight="bold" letterSpacing="1.5">
                        TRAVEL PACK · 7 DAYS
                      </text>

                      <rect x="60" y="228" width="100" height="28" rx="4" fill="#030C07" stroke="#D4AF37" strokeWidth="0.8" />
                      <text x="110" y="242" textAnchor="middle" fill="#F3E5AB" fontSize="7" fontWeight="bold">
                        AIRPORT & COMMUTE READY
                      </text>
                      <text x="110" y="252" textAnchor="middle" fill="#94A3B8" fontSize="6">
                        7 x 8g Individually Wrapped
                      </text>
                    </svg>
                  )}
                </div>

                {/* Subtitle about variation */}
                <div className="mt-4 text-center">
                  <div className="text-[11px] font-bold text-[#E5C07B] uppercase tracking-wider font-cinzel">
                    {reloadSku.packagingVariations?.[reloadFormat].name}
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5">
                    {reloadSku.packagingVariations?.[reloadFormat].spec} · {reloadSku.packagingVariations?.[reloadFormat].servings}
                  </div>
                </div>
              </div>

              {/* Right Column: RELOAD Narrative & Packaging Switcher details */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#04140B] border border-[#D4AF37]/30 text-xs font-semibold text-[#E5C07B] mb-2 font-cinzel">
                    <span>SKU 02</span>
                    <span>·</span>
                    <span className="text-white">POWDER FUNCTIONAL SYSTEM</span>
                  </div>
                  <h3 className="font-cinzel text-3xl sm:text-4xl font-extrabold text-[#F9F1D8]">
                    RELOAD
                  </h3>
                  <div className="font-cinzel text-lg text-[#D4AF37] font-semibold mt-1">
                    “{reloadSku.tagline}” <span className="text-slate-400 font-normal text-sm font-sans">or “{reloadSku.secondaryTagline}”</span>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed mt-3">
                    {reloadSku.description}
                  </p>
                </div>

                {/* Packaging Variations Interactive Selector */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37] font-cinzel mb-3">
                    Packaging Architecture (Select to inspect)
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {reloadSku.packagingVariations?.map((variant, idx) => (
                      <div
                        key={idx}
                        onClick={() => setReloadFormat(idx)}
                        className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                          reloadFormat === idx
                            ? 'bg-[#104028] border-[#D4AF37] shadow-md scale-[1.02]'
                            : 'bg-[#061D12] border-white/5 hover:border-white/20'
                        }`}
                      >
                        <div className="text-xs font-bold text-white font-cinzel">
                          {variant.name}
                        </div>
                        <div className="text-[11px] text-[#E5C07B] mt-0.5 font-medium">
                          {variant.servings}
                        </div>
                        <div className="text-[10px] text-slate-300 mt-1 line-clamp-2">
                          {variant.idealFor}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Experience Traits */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37] font-cinzel mb-3">
                    Why Powder Matters
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {reloadSku.experienceTraits.map((trait, idx) => (
                      <div key={idx} className="p-3 rounded-xl bg-[#061D12] border border-white/5 flex items-center gap-2.5 text-xs text-slate-200">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{trait}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footnote on formulation flexibility */}
                <div className="p-3.5 rounded-xl bg-[#04120A] border border-[#D4AF37]/20 text-xs text-slate-400">
                  <strong className="text-slate-300 font-medium">Modular Formulation Status: </strong>
                  {reloadSku.statusNote}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
