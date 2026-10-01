import React, { useState } from 'react';
import { Sliders, Calculator, DollarSign, TrendingUp, PieChart, Info, RotateCcw, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface PricingTier {
  id: string;
  name: string;
  tier: 'ENTRY' | 'CORE' | 'PREMIUM';
  label: string;
  defaultMrp: number;
  defaultCogs: number;
  defaultPackaging: number;
  defaultLogistics: number;
  defaultMarketing: number;
  defaultDistributorMargin: number;
  defaultRetailerMargin: number;
  defaultDiscount: number;
  description: string;
}

const PRICING_TIERS: PricingTier[] = [
  {
    id: 'entry-trial',
    name: 'SipZip Single RTD / Trial 3-Pack',
    tier: 'ENTRY',
    label: 'Trial Pack',
    defaultMrp: 99,
    defaultCogs: 22,
    defaultPackaging: 9,
    defaultLogistics: 8,
    defaultMarketing: 20,
    defaultDistributorMargin: 8,
    defaultRetailerMargin: 18,
    defaultDiscount: 5,
    description: 'Low-friction impulse adoption point across modern trade chillers, quick-commerce dark stores, and college events.',
  },
  {
    id: 'core-monthly',
    name: 'Reload 30-Day Monthly Reset Pouch',
    tier: 'CORE',
    label: 'Monthly Consumption Pack',
    defaultMrp: 1299,
    defaultCogs: 260,
    defaultPackaging: 65,
    defaultLogistics: 85,
    defaultMarketing: 240,
    defaultDistributorMargin: 10,
    defaultRetailerMargin: 20,
    defaultDiscount: 10,
    description: 'High-LTV routine wellness anchor for dedicated students and corporate managers ordering monthly repeats.',
  },
  {
    id: 'premium-bundle',
    name: 'Jeevanta Complete Reset Bundle',
    tier: 'PREMIUM',
    label: 'Subscription / Wellness Bundle',
    defaultMrp: 2799,
    defaultCogs: 520,
    defaultPackaging: 130,
    defaultLogistics: 140,
    defaultMarketing: 450,
    defaultDistributorMargin: 8,
    defaultRetailerMargin: 15,
    defaultDiscount: 15,
    description: 'Includes 1 Reload Pouch + 6-pack SipZip RTD + Commuter’s Shield tube + premium frosted stainless shaker.',
  },
];

export const UnitEconomicsSimulator: React.FC = () => {
  const [selectedTierId, setSelectedTierId] = useState<string>('core-monthly');
  const [channelMode, setChannelMode] = useState<'d2c' | 'retail' | 'quick-commerce'>('d2c');

  // Active Tier values
  const currentTier = PRICING_TIERS.find((t) => t.id === selectedTierId) || PRICING_TIERS[1];

  // Configurable inputs state
  const [mrp, setMrp] = useState<number>(currentTier.defaultMrp);
  const [cogs, setCogs] = useState<number>(currentTier.defaultCogs);
  const [packagingCost, setPackagingCost] = useState<number>(currentTier.defaultPackaging);
  const [logisticsCost, setLogisticsCost] = useState<number>(currentTier.defaultLogistics);
  const [marketingCost, setMarketingCost] = useState<number>(currentTier.defaultMarketing);
  const [distributorMarginPct, setDistributorMarginPct] = useState<number>(currentTier.defaultDistributorMargin);
  const [retailerMarginPct, setRetailerMarginPct] = useState<number>(currentTier.defaultRetailerMargin);
  const [promoDiscountPct, setPromoDiscountPct] = useState<number>(currentTier.defaultDiscount);
  const [fixedOverheadMonthly, setFixedOverheadMonthly] = useState<number>(1000000); // 10 Lakhs fixed monthly overhead

  // Handle tier switch
  const handleSelectTier = (tier: PricingTier) => {
    setSelectedTierId(tier.id);
    setMrp(tier.defaultMrp);
    setCogs(tier.defaultCogs);
    setPackagingCost(tier.defaultPackaging);
    setLogisticsCost(tier.defaultLogistics);
    setMarketingCost(tier.defaultMarketing);
    setDistributorMarginPct(tier.defaultDistributorMargin);
    setRetailerMarginPct(tier.defaultRetailerMargin);
    setPromoDiscountPct(tier.defaultDiscount);
  };

  // Calculations:
  // Channel deductions depending on channel mode:
  // D2C: No distributor or retail margin cut, but higher logistics and marketing, promo discount applies
  // Retail: Distributor cut + Retailer cut + trade promotion
  // Quick-commerce: Platform commission ~22%
  const effectiveDistributorPct = channelMode === 'retail' ? distributorMarginPct : 0;
  const effectiveRetailerPct = channelMode === 'retail' ? retailerMarginPct : channelMode === 'quick-commerce' ? 22 : 0;

  const promoDiscountRupees = (mrp * promoDiscountPct) / 100;
  const distributorRupees = (mrp * effectiveDistributorPct) / 100;
  const retailerRupees = (mrp * effectiveRetailerPct) / 100;

  // Estimated Net Realization (Revenue received by brand per unit)
  const netRealization = Math.max(0, mrp - promoDiscountRupees - distributorRupees - retailerRupees);

  // Total Direct Cost of Goods (Formula + Packaging)
  const totalDirectCost = cogs + packagingCost;

  // Gross Margin (Net Realization - COGS - Packaging)
  const grossMarginRupees = Math.max(0, netRealization - totalDirectCost);
  const grossMarginPct = netRealization > 0 ? (grossMarginRupees / netRealization) * 100 : 0;

  // Operating Fulfillment & CAC
  const operatingCosts = logisticsCost + marketingCost;

  // Contribution Margin (Gross Margin - Logistics - Marketing)
  const contributionMarginRupees = grossMarginRupees - operatingCosts;
  const contributionMarginPct = netRealization > 0 ? (contributionMarginRupees / netRealization) * 100 : 0;

  // Break-even Units to cover fixed overhead
  const breakEvenUnits = contributionMarginRupees > 0 ? Math.ceil(fixedOverheadMonthly / contributionMarginRupees) : 999999;

  // Waterfall percentage of MRP for visual breakdown
  const cogsPctOfMrp = (cogs / mrp) * 100;
  const packPctOfMrp = (packagingCost / mrp) * 100;
  const channelPctOfMrp = ((distributorRupees + retailerRupees + promoDiscountRupees) / mrp) * 100;
  const logPctOfMrp = (logisticsCost / mrp) * 100;
  const mktPctOfMrp = (marketingCost / mrp) * 100;
  const profitPctOfMrp = Math.max(0, (contributionMarginRupees / mrp) * 100);

  return (
    <section id="economics" className="py-24 bg-[#04110A] relative border-b border-[#D4AF37]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#082416] border border-[#D4AF37]/30 text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37] mb-3 font-cinzel">
            MBA FINANCIAL MODELING
          </div>
          <h2 className="font-cinzel text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F9F1D8] uppercase tracking-tight">
            Unit Economics <br className="hidden sm:inline" />
            <span className="gold-gradient-text">Simulator</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300">
            Rather than asserting arbitrary fixed prices, Jeevanta features a real-time configurable unit economics framework built for institutional investors and brand strategists.
          </p>
        </div>

        {/* =========================================================================
            TIER SELECTOR: ENTRY vs CORE vs PREMIUM
        ========================================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          {PRICING_TIERS.map((tier) => {
            const isSelected = tier.id === selectedTierId;
            return (
              <div
                key={tier.id}
                onClick={() => handleSelectTier(tier)}
                className={`p-5 rounded-2xl cursor-pointer transition-all border flex flex-col justify-between ${
                  isSelected
                    ? 'bg-gradient-to-br from-[#104329] to-[#072014] border-[#D4AF37] shadow-[0_0_25px_rgba(212,175,55,0.3)] scale-[1.02]'
                    : 'bg-[#061B10]/80 border-white/10 hover:border-white/20'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#E5C07B] bg-[#030E07] px-2.5 py-0.5 rounded border border-[#D4AF37]/30">
                      {tier.tier}
                    </span>
                    <span className="font-mono text-xs text-[#D4AF37] font-semibold">
                      ₹{tier.defaultMrp} MRP Target
                    </span>
                  </div>
                  <h4 className="font-cinzel text-base font-bold text-white">
                    {tier.label}
                  </h4>
                  <div className="text-xs text-slate-300 font-medium mt-0.5">
                    {tier.name}
                  </div>
                  <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">
                    {tier.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs">
                  <span className="text-slate-400">Model Preset</span>
                  <span className={`font-semibold ${isSelected ? 'text-[#F3E5AB]' : 'text-slate-400'}`}>
                    {isSelected ? 'Active Scenario ✓' : 'Load Tier →'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Channel Mode Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-[#061A0F] border border-[#D4AF37]/25 mb-8">
          <div className="flex items-center gap-2">
            <Calculator className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-xs font-bold text-white uppercase tracking-wider font-cinzel">
              Channel Realization Mode:
            </span>
          </div>

          <div className="flex items-center gap-2 p-1 bg-[#030D07] rounded-lg border border-white/10">
            <button
              onClick={() => setChannelMode('d2c')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${
                channelMode === 'd2c'
                  ? 'gold-gradient-bg text-[#05150C] font-bold shadow'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Direct-to-Consumer (D2C)
            </button>
            <button
              onClick={() => setChannelMode('retail')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${
                channelMode === 'retail'
                  ? 'gold-gradient-bg text-[#05150C] font-bold shadow'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Modern Trade / Pharmacies
            </button>
            <button
              onClick={() => setChannelMode('quick-commerce')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${
                channelMode === 'quick-commerce'
                  ? 'gold-gradient-bg text-[#05150C] font-bold shadow'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Quick Commerce (10-min)
            </button>
          </div>
        </div>

        {/* =========================================================================
            SIMULATOR INTERACTIVE WORKBENCH
        ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive Sliders & Inputs */}
          <div className="lg:col-span-7 rounded-2xl bg-gradient-to-br from-[#082215] to-[#04120A] border border-[#D4AF37]/35 p-6 sm:p-8 space-y-5 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="font-cinzel text-lg font-bold text-[#F9F1D8]">
                Interactive Parameter Inputs
              </h3>
              <button
                onClick={() => handleSelectTier(currentTier)}
                className="flex items-center gap-1 text-[11px] text-[#D4AF37] hover:underline"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset to Tier Defaults</span>
              </button>
            </div>

            {/* Input 1: MRP */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <label className="text-slate-300">Target Maximum Retail Price (MRP)</label>
                <span className="text-[#F3E5AB] font-mono font-bold">₹{mrp}</span>
              </div>
              <input
                type="range"
                min="50"
                max="4000"
                step="10"
                value={mrp}
                onChange={(e) => setMrp(Number(e.target.value))}
                className="w-full accent-[#D4AF37] bg-slate-800 h-2 rounded-lg cursor-pointer"
              />
            </div>

            {/* Input 2: COGS (Raw Ingredients) */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <label className="text-slate-300">Active Ingredients & Bulk Formulation COGS</label>
                <span className="text-amber-300 font-mono font-bold">₹{cogs} ({((cogs / mrp) * 100).toFixed(1)}%)</span>
              </div>
              <input
                type="range"
                min="5"
                max="1000"
                step="5"
                value={cogs}
                onChange={(e) => setCogs(Number(e.target.value))}
                className="w-full accent-[#D4AF37] bg-slate-800 h-2 rounded-lg cursor-pointer"
              />
            </div>

            {/* Input 3: Packaging Cost */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <label className="text-slate-300">Packaging Material & Printing Cost</label>
                <span className="text-amber-300 font-mono font-bold">₹{packagingCost}</span>
              </div>
              <input
                type="range"
                min="2"
                max="300"
                step="2"
                value={packagingCost}
                onChange={(e) => setPackagingCost(Number(e.target.value))}
                className="w-full accent-[#D4AF37] bg-slate-800 h-2 rounded-lg cursor-pointer"
              />
            </div>

            {/* Input 4: Logistics & Warehousing */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <label className="text-slate-300">Logistics, Freight & 3PL Pick-Pack</label>
                <span className="text-slate-200 font-mono font-bold">₹{logisticsCost}</span>
              </div>
              <input
                type="range"
                min="5"
                max="300"
                step="5"
                value={logisticsCost}
                onChange={(e) => setLogisticsCost(Number(e.target.value))}
                className="w-full accent-[#D4AF37] bg-slate-800 h-2 rounded-lg cursor-pointer"
              />
            </div>

            {/* Input 5: Marketing & Acquisition Cost */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <label className="text-slate-300">Marketing & Performance Blended CAC per Unit</label>
                <span className="text-slate-200 font-mono font-bold">₹{marketingCost}</span>
              </div>
              <input
                type="range"
                min="5"
                max="800"
                step="5"
                value={marketingCost}
                onChange={(e) => setMarketingCost(Number(e.target.value))}
                className="w-full accent-[#D4AF37] bg-slate-800 h-2 rounded-lg cursor-pointer"
              />
            </div>

            {/* Channel Margin Sliders (conditional on mode) */}
            {channelMode === 'retail' && (
              <div className="grid grid-cols-2 gap-4 pt-2 border-t border-white/5">
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <label className="text-slate-400">Distributor Margin</label>
                    <span className="text-amber-300 font-mono">{distributorMarginPct}%</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="18"
                    value={distributorMarginPct}
                    onChange={(e) => setDistributorMarginPct(Number(e.target.value))}
                    className="w-full accent-[#D4AF37] bg-slate-800 h-1.5 rounded-lg cursor-pointer"
                  />
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <label className="text-slate-400">Retailer Margin</label>
                    <span className="text-amber-300 font-mono">{retailerMarginPct}%</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="35"
                    value={retailerMarginPct}
                    onChange={(e) => setRetailerMarginPct(Number(e.target.value))}
                    className="w-full accent-[#D4AF37] bg-slate-800 h-1.5 rounded-lg cursor-pointer"
                  />
                </div>
              </div>
            )}

            {/* Promotional discount */}
            <div className="space-y-1 pt-2">
              <div className="flex justify-between text-xs">
                <label className="text-slate-400">Promotional Discount / Introductory Trade Scheme</label>
                <span className="text-slate-300 font-mono">{promoDiscountPct}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="25"
                value={promoDiscountPct}
                onChange={(e) => setPromoDiscountPct(Number(e.target.value))}
                className="w-full accent-[#D4AF37] bg-slate-800 h-1.5 rounded-lg cursor-pointer"
              />
            </div>
          </div>

          {/* Right Column: Real-time MBA KPI Outputs & Waterfall */}
          <div className="lg:col-span-5 space-y-5">
            {/* Top KPI Cards */}
            <div className="grid grid-cols-2 gap-3">
              {/* Output 1: Gross Margin */}
              <div className="p-4 rounded-xl bg-[#082214] border border-[#D4AF37]/40 shadow-md">
                <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400 font-cinzel">
                  Gross Margin
                </div>
                <div className="text-xl sm:text-2xl font-extrabold text-[#F9F1D8] mt-1 font-mono">
                  ₹{grossMarginRupees.toFixed(0)}
                </div>
                <div className="text-xs font-bold text-emerald-400 mt-0.5">
                  {grossMarginPct.toFixed(1)}% of Net Sales
                </div>
              </div>

              {/* Output 2: Contribution Margin */}
              <div className="p-4 rounded-xl bg-[#082214] border border-[#D4AF37]/40 shadow-md">
                <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400 font-cinzel">
                  Contribution Margin
                </div>
                <div className={`text-xl sm:text-2xl font-extrabold mt-1 font-mono ${
                  contributionMarginRupees > 0 ? 'text-emerald-400' : 'text-rose-400'
                }`}>
                  ₹{contributionMarginRupees.toFixed(0)}
                </div>
                <div className="text-xs font-bold text-slate-300 mt-0.5">
                  {contributionMarginPct.toFixed(1)}% Net Margin
                </div>
              </div>

              {/* Output 3: Estimated Net Realization */}
              <div className="p-4 rounded-xl bg-[#05180F] border border-white/10">
                <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400 font-cinzel">
                  Est. Net Realization
                </div>
                <div className="text-lg font-bold text-white mt-1 font-mono">
                  ₹{netRealization.toFixed(0)}
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5">
                  Post-channel trade deductions
                </div>
              </div>

              {/* Output 4: Break-Even Volume */}
              <div className="p-4 rounded-xl bg-[#05180F] border border-white/10">
                <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400 font-cinzel">
                  Monthly Break-Even
                </div>
                <div className="text-lg font-bold text-[#E5C07B] mt-1 font-mono">
                  {breakEvenUnits < 999999 ? breakEvenUnits.toLocaleString('en-IN') : 'N/A'}{' '}
                  <span className="text-xs font-normal text-slate-400">units</span>
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5">
                  Covers ₹10L fixed overhead
                </div>
              </div>
            </div>

            {/* Visual Rupee Waterfall / Stacked Cost Breakdown */}
            <div className="p-5 rounded-2xl bg-[#05160D] border border-[#D4AF37]/30 shadow-md space-y-3">
              <div className="flex items-center justify-between text-xs font-bold font-cinzel text-[#E5C07B]">
                <span>Unit Rupee Allocation Waterfall</span>
                <span>Per Unit Economics</span>
              </div>

              {/* Stacked Colored Bar */}
              <div className="h-5 w-full rounded-lg overflow-hidden flex bg-slate-900 border border-white/10">
                <div style={{ width: `${Math.min(100, Math.max(2, cogsPctOfMrp))}%` }} className="bg-amber-600" title={`COGS: ₹${cogs}`} />
                <div style={{ width: `${Math.min(100, Math.max(2, packPctOfMrp))}%` }} className="bg-amber-400" title={`Packaging: ₹${packagingCost}`} />
                {channelPctOfMrp > 0 && (
                  <div style={{ width: `${Math.min(100, Math.max(2, channelPctOfMrp))}%` }} className="bg-rose-500" title={`Channel: ₹${(distributorRupees + retailerRupees + promoDiscountRupees).toFixed(0)}`} />
                )}
                <div style={{ width: `${Math.min(100, Math.max(2, logPctOfMrp))}%` }} className="bg-blue-500" title={`Logistics: ₹${logisticsCost}`} />
                <div style={{ width: `${Math.min(100, Math.max(2, mktPctOfMrp))}%` }} className="bg-purple-500" title={`Marketing: ₹${marketingCost}`} />
                {profitPctOfMrp > 0 && (
                  <div style={{ width: `${Math.min(100, Math.max(2, profitPctOfMrp))}%` }} className="bg-emerald-400" title={`Retained Margin: ₹${contributionMarginRupees.toFixed(0)}`} />
                )}
              </div>

              {/* Legend */}
              <div className="grid grid-cols-3 gap-2 text-[10px] pt-1 text-slate-300">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-600" />
                  <span>Formula COGS (₹{cogs})</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  <span>Packaging (₹{packagingCost})</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-rose-500" />
                  <span>Channel Cut (₹{(distributorRupees + retailerRupees + promoDiscountRupees).toFixed(0)})</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-blue-500" />
                  <span>Logistics (₹{logisticsCost})</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-purple-500" />
                  <span>Marketing (₹{marketingCost})</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span className="font-bold text-emerald-400">Net Profit (₹{contributionMarginRupees.toFixed(0)})</span>
                </div>
              </div>
            </div>

            {/* MBA Investor Commentary Box */}
            <div className="p-4 rounded-xl bg-[#071F14] border border-[#D4AF37]/25 text-xs text-slate-300 leading-relaxed">
              <span className="text-[#D4AF37] font-bold font-cinzel uppercase tracking-wider block mb-1">
                Strategic Investor Takeaway:
              </span>
              The modular powdered format (Reload) yields superior gross margins (~68%–74%) due to negligible freight water mass, while SipZip RTD acts as the high-velocity consumer acquisition engine in retail chillers.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
