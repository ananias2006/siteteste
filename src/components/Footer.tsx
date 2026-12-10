import React from 'react';
import { Phone, MessageCircle, Instagram, Cat } from 'lucide-react';
import { AldeiaLogoEmblem } from './AldeiaLogo';

interface FooterProps {
  onOpenWhatsApp: (presetService?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenWhatsApp }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#CC3E6B] text-white pt-10 pb-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/25">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <AldeiaLogoEmblem size={60} />
              <div>
                <p className="font-display font-bold text-xl text-white leading-tight">
                  Cy Cat Hotel
                </p>
                <p className="text-xs font-semibold text-[#431B29] tracking-wide">
                  Hotel Exclusivo Somente para Gatos
                </p>
              </div>
            </div>
            <p className="text-sm text-white/95 leading-relaxed max-w-[38ch]">
              Conforto, carinho e segurança para o seu gatinho! Suítes acolhedoras, espaços
              gatificados e notícias diárias para você viajar tranquilo.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display font-bold text-sm text-[#431B29] tracking-wide">
              Navegação
            </h3>
            <ul className="space-y-2.5 text-sm text-white/95">
              <li>
                <a href="#inicio" className="hover:text-[#431B29] transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#conheca" className="hover:text-[#431B29] transition-colors">
                  Sobre Nós
                </a>
              </li>
              <li>
                <a href="#servicos" className="hover:text-[#431B29] transition-colors">
                  Nossos Serviços
                </a>
              </li>
              <li>
                <a href="#espaco" className="hover:text-[#431B29] transition-colors">
                  Nossa Estrutura
                </a>
              </li>
              <li>
                <a href="#momentos" className="hover:text-[#431B29] transition-colors">
                  Nossa Galeria
                </a>
              </li>
              <li>
                <a href="#depoimentos" className="hover:text-[#431B29] transition-colors">
                  Depoimentos
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Social Column */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-display font-bold text-sm text-[#431B29] tracking-wide">
              Atendimento & Contato
            </h3>
            <div className="space-y-3 text-sm text-white/95">
              <a
                href="tel:+5511980146039"
                className="flex items-center gap-3 hover:text-[#431B29] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#431B29] shrink-0" />
                <span className="tabular-nums font-semibold">(11) 98014-6039</span>
              </a>

              <button
                type="button"
                onClick={() => onOpenWhatsApp()}
                className="flex items-center gap-3 hover:text-[#431B29] transition-colors cursor-pointer text-left"
              >
                <MessageCircle className="w-4 h-4 text-[#431B29] shrink-0" />
                <span>WhatsApp · Reservas e Visitas</span>
              </button>

              <div className="flex items-center gap-3 text-white/95">
                <Cat className="w-4 h-4 text-[#431B29] shrink-0" />
                <span>Hospedagem exclusiva somente para gatos</span>
              </div>

              <div className="flex items-center gap-3 text-white/95">
                <Instagram className="w-4 h-4 text-[#431B29] shrink-0" />
                <span>Instagram · @cycathotel</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/90">
          <p>© {currentYear} Cy Cat Hotel. Todos os direitos reservados.</p>
          <p>Aqui seu gato se sente em casa!</p>
        </div>
      </div>
    </footer>
  );
};
