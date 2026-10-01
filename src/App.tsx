/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { EnergyComparison } from './components/EnergyComparison';
import { PersonasSection } from './components/PersonasSection';
import { WhenToReset } from './components/WhenToReset';
import { ProductShowcase } from './components/ProductShowcase';
import { ProductRoadmap } from './components/ProductRoadmap';
import { IngredientsExplorer } from './components/IngredientsExplorer';
import { CommutersShield } from './components/CommutersShield';
import { SupplyChainMatrix } from './components/SupplyChainMatrix';
import { DistributionEcosystem } from './components/DistributionEcosystem';
import { UnitEconomicsSimulator } from './components/UnitEconomicsSimulator';
import { PositioningMap } from './components/PositioningMap';
import { FourPillars } from './components/FourPillars';
import { InvestorDeckMode } from './components/InvestorDeckMode';
import { Footer } from './components/Footer';

export default function App() {
  const [deckOpen, setDeckOpen] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>('top');

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        'top',
        'philosophy',
        'reset-journey',
        'personas',
        'products',
        'science',
        'supply-chain',
        'economics',
        'positioning',
      ];

      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#04120A] text-slate-100 flex flex-col font-sans selection:bg-[#D4AF37]/30 selection:text-[#F3E5AB]">
      {/* Top Navbar */}
      <Navbar onOpenDeck={() => setDeckOpen(true)} activeSection={activeSection} />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* Hero Section & Overloaded → Reset → Recharged Transition */}
        <Hero />

        {/* The Problem Isn't Always Low Energy (Energy vs Reset Comparison) */}
        <EnergyComparison />

        {/* Consumer Personas (Student, Professional, Always-On Individual) */}
        <PersonasSection />

        {/* When Do You Need A Reset? (6 Interactive Occasion Cards) */}
        <WhenToReset />

        {/* Product SKUs (SipZip RTD & Reload Powder System) */}
        <ProductShowcase />

        {/* One Brand. Multiple Ways to Reset (Format Roadmap) */}
        <ProductRoadmap />

        {/* What's Inside The Reset? (Scientific Ingredient Matrix & Disclaimers) */}
        <IngredientsExplorer />

        {/* Future Product Concept: The Commuter's Shield (Effervescent dry format) */}
        <CommutersShield />

        {/* Operational Infographic & Format Comparison Table */}
        <SupplyChainMatrix />

        {/* How Jeevanta Can Scale (Omnichannel Distribution Flywheel) */}
        <DistributionEcosystem />

        {/* MBA Unit Economics Simulator & Configurable Pricing Framework */}
        <UnitEconomicsSimulator />

        {/* 2×2 Strategic Positioning Map (Everyday Wellness vs Performance / Traditional vs Modern) */}
        <PositioningMap />

        {/* Why Jeevanta? Four Core Pillars & Brand Synthesis */}
        <FourPillars />
      </main>

      {/* Full Regulatory & Architectural Footer */}
      <Footer onOpenDeck={() => setDeckOpen(true)} />

      {/* Investor & MBA Pitch Deck Modal */}
      <InvestorDeckMode isOpen={deckOpen} onClose={() => setDeckOpen(false)} />
    </div>
  );
}
