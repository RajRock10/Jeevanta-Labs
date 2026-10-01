import React, { useState, useEffect } from 'react';
import { JeevantaLogo } from './JeevantaLogo';
import { Sparkles, Menu, X, Sliders, Presentation, ArrowRight } from 'lucide-react';

interface NavbarProps {
  onOpenDeck: () => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenDeck, activeSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Philosophy', href: '#philosophy' },
    { label: 'The Reset', href: '#reset-journey' },
    { label: 'Personas', href: '#personas' },
    { label: 'Products', href: '#products' },
    { label: 'Science', href: '#science' },
    { label: 'Supply Chain', href: '#supply-chain' },
    { label: 'Economics', href: '#economics' },
    { label: 'Positioning', href: '#positioning' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#04110A]/90 backdrop-blur-md border-b border-[#D4AF37]/20 shadow-[0_4px_30px_rgba(0,0,0,0.5)] py-3'
          : 'bg-gradient-to-b from-[#04110A]/80 via-[#04110A]/40 to-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Lockup */}
        <a href="#top" className="flex items-center gap-2 group">
          <JeevantaLogo variant="navbar" size="sm" showTagline={true} />
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`px-3 py-1.5 text-xs font-medium tracking-wide transition-colors duration-200 rounded-md ${
                activeSection === link.href.slice(1)
                  ? 'text-[#F9F1D8] bg-[#D4AF37]/15 border border-[#D4AF37]/30'
                  : 'text-slate-300 hover:text-[#F3E5AB] hover:bg-white/5'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right CTA cluster */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href="#economics"
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#E5C07B] hover:text-[#FFF8E7] transition-colors border border-[#D4AF37]/30 rounded-lg hover:border-[#D4AF37]/60 bg-[#0B2617]/60"
          >
            <Sliders className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Unit Economics</span>
          </a>

          <button
            onClick={onOpenDeck}
            className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold tracking-wider uppercase text-[#05150C] gold-gradient-bg rounded-lg shadow-[0_0_15px_rgba(212,175,55,0.35)] hover:shadow-[0_0_25px_rgba(212,175,55,0.55)] transition-all transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <Presentation className="w-3.5 h-3.5" />
            <span>Executive Deck</span>
          </button>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-slate-300 hover:text-[#E5C07B] transition-colors focus:outline-none"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#05150D]/95 backdrop-blur-xl border-b border-[#D4AF37]/25 px-5 py-6 space-y-4 animate-in slide-in-from-top-2">
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 text-xs font-medium text-slate-200 hover:text-[#E5C07B] hover:bg-white/5 rounded-md transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-4 border-t border-[#D4AF37]/20 flex flex-col gap-2">
            <a
              href="#economics"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 py-2 text-xs font-semibold text-[#E5C07B] border border-[#D4AF37]/30 rounded-lg bg-[#0B2617]"
            >
              <Sliders className="w-4 h-4" />
              MBA Unit Economics Simulator
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDeck();
              }}
              className="flex items-center justify-center gap-2 py-2 text-xs font-bold uppercase tracking-wider text-[#05150C] gold-gradient-bg rounded-lg shadow-md"
            >
              <Presentation className="w-4 h-4" />
              Open Investor Presentation Deck
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
