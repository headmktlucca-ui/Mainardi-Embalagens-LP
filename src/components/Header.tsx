import React, { useState, useEffect } from 'react';
import { MessageSquare, Menu, X, Sparkles, ChevronRight, Instagram } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';
import { MainardiLogo } from './MainardiLogo';

interface HeaderProps {
  onOpenConfigurator: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenConfigurator }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    COMPANY_INFO.whatsappMessage
  )}`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-gray-200/80 shadow-sm py-3'
          : 'bg-white/80 backdrop-blur-md border-b border-gray-100 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 sm:gap-6">
          {/* Logo Mainardi */}
          <a href="#" className="flex items-center gap-3 shrink-0 group">
            <MainardiLogo size="md" variant="light" />
          </a>

          {/* Centered Navigation Links */}
          <nav className="hidden md:flex items-center justify-center gap-5 lg:gap-6 xl:gap-8 text-sm font-semibold text-gray-700 flex-1 px-4">
            <a
              href="#acabamentos"
              className="hover:text-[#E52E35] transition-colors whitespace-nowrap"
            >
              Modelos de Embalagens
            </a>
            <a
              href="#solucoes"
              className="hover:text-[#E52E35] transition-colors whitespace-nowrap"
            >
              Soluções Especiais
            </a>
            <a
              href="#cases"
              className="hover:text-[#E52E35] transition-colors text-[#E52E35] font-bold whitespace-nowrap"
            >
              Cases de Sucesso
            </a>
            <a
              href="#processo"
              className="hover:text-[#E52E35] transition-colors whitespace-nowrap"
            >
              Produção
            </a>
            <a
              href="#faq"
              className="hover:text-[#E52E35] transition-colors whitespace-nowrap"
            >
              FAQ
            </a>
          </nav>

          {/* Right Action Group: Instagram + Fale Conosco */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <a
              href="https://www.instagram.com/mainardiembalagens/"
              target="_blank"
              rel="noopener noreferrer"
              title="Siga a Mainardi no Instagram"
              aria-label="Instagram @mainardiembalagens"
              className="p-2.5 rounded-lg border border-gray-200 text-pink-600 bg-pink-50/50 hover:bg-gradient-to-tr hover:from-amber-500 hover:via-rose-500 hover:to-purple-600 hover:text-white hover:border-transparent transition-all shadow-2xs flex items-center justify-center hover:scale-105 active:scale-95"
            >
              <Instagram className="w-4.5 h-4.5" />
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs px-4 py-2.5 rounded-lg transition-all shadow-xs hover:shadow-md flex items-center gap-2 hover:scale-105 active:scale-95 whitespace-nowrap"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Fale Conosco</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 p-2 rounded-lg text-white"
              aria-label="WhatsApp"
            >
              <MessageSquare className="w-5 h-5" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-gray-700 hover:text-black"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-200 px-4 pt-4 pb-6 mt-2 space-y-4 shadow-lg">
          <a
            href="#acabamentos"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-gray-800 hover:text-[#E52E35] text-base font-medium py-1"
          >
            Acabamentos Nobres
          </a>
          <a
            href="#solucoes"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-gray-800 hover:text-[#E52E35] text-base font-medium py-1"
          >
            Soluções Especiais
          </a>
          <a
            href="#cases"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-[#E52E35] text-base font-bold py-1"
          >
            Cases de Sucesso
          </a>
          <a
            href="#processo"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-gray-800 hover:text-[#E52E35] text-base font-medium py-1"
          >
            Produção
          </a>
          <a
            href="#faq"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-gray-800 hover:text-[#E52E35] text-base font-medium py-1"
          >
            FAQ
          </a>

          <div className="pt-2 space-y-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConfigurator();
              }}
              className="w-full text-center py-2.5 rounded-lg border border-[#E52E35] text-[#E52E35] bg-[#E52E35]/5 font-semibold text-sm"
            >
              Simular Projeto de Caixa
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-emerald-600 text-white font-semibold text-sm py-2.5 rounded-lg flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              Falar com Consultor WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
