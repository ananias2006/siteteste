import React, { useEffect, useState } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { AldeiaLogoEmblem } from './AldeiaLogo';

interface NavbarProps {
  onOpenWhatsApp: (presetService?: string) => void;
}

const NAV_LINKS = [
  { label: 'Sobre Nós', href: '#conheca' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Estrutura', href: '#espaco' },
  { label: 'Galeria', href: '#momentos' },
  { label: 'Contato', href: '#contato' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenWhatsApp }) => {
  const [visible, setVisible] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const threshold = Math.max(window.innerHeight * 0.65, 380);
      const shouldShow = window.scrollY > threshold;
      setVisible(shouldShow);
      if (!shouldShow) {
        setMobileOpen(false);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 -translate-y-full pointer-events-none'
      }`}
      aria-hidden={!visible}
    >
      <div className="bg-[#FFFDFD]/95 backdrop-blur-md border-b border-[#F2D5DF] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#inicio"
            className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CC3E6B] rounded-lg py-1"
            tabIndex={visible ? 0 : -1}
          >
            <AldeiaLogoEmblem size={42} />
            <span className="font-display font-bold text-base sm:text-xl tracking-tight text-[#431B29] whitespace-nowrap shrink-0">
              Cy Cat Hotel
            </span>
          </a>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav
            className="hidden lg:flex items-center gap-7 text-sm font-semibold text-[#431B29]/85"
            aria-label="Navegação principal"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                tabIndex={visible ? 0 : -1}
                className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#CC3E6B] transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-[#CC3E6B] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CC3E6B] rounded"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 Primary CTA */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenWhatsApp()}
              tabIndex={visible ? 0 : -1}
              className="hidden sm:inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-[#CC3E6B] hover:bg-[#B02E58] rounded-full shadow-sm transition-all duration-150 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#431B29]"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Reservar Agora</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              tabIndex={visible ? 0 : -1}
              aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-[#431B29] hover:bg-[#FCEEF2] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CC3E6B]"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileOpen && visible && (
          <div className="lg:hidden bg-[#FFF8FA] border-t border-[#F2D5DF] px-4 py-4">
            <nav className="flex flex-col gap-1" aria-label="Menu móvel">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 text-base font-medium text-[#431B29] hover:text-[#CC3E6B] hover:bg-[#FCEEF2] rounded-xl transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenWhatsApp();
                }}
                className="mt-2 w-full py-3.5 px-5 text-base font-bold text-white bg-[#CC3E6B] hover:bg-[#B02E58] rounded-full transition-colors cursor-pointer"
              >
                Reservar pelo WhatsApp
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};
