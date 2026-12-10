import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Heart } from 'lucide-react';
import { SmartMedia } from './SmartMedia';
import { WaveDivider } from './WaveDivider';
import { MEDIA_ASSETS } from '../assets/media';

interface ServicesSectionProps {
  onOpenWhatsApp: (presetService?: string) => void;
}

interface ServiceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  mediaSrc: string;
  mediaAlt: string;
  organicRadius: string;
}

const SERVICES: ServiceItem[] = [
  {
    id: 'hospedagem-felina',
    number: '01',
    title: 'Hospedagem para Gatos',
    subtitle: 'Suítes confortáveis e silenciosas',
    description:
      'Hospedagem completa pensada exclusivamente para felinos, com suítes individuais acolhedoras, caminhas macias, água fresca e ambiente calmo longe de latidos.',
    mediaSrc: MEDIA_ASSETS.suiteHospedagem,
    mediaAlt: 'Suíte aconchegante exclusiva para gatos no Cy Cat Hotel',
    organicRadius: 'rounded-[3rem_1.5rem_3.5rem_1.75rem]',
  },
  {
    id: 'gatificacao-recreacao',
    number: '02',
    title: 'Gatificação & Recreação',
    subtitle: 'Circuitos verticais e diversão segura',
    description:
      'Nichos elevados, pontes suspensas, arranhadores de sisal e brinquedos interativos supervisionados para estimular a curiosidade natural do seu gatinho.',
    mediaSrc: MEDIA_ASSETS.playgroundLazer,
    mediaAlt: 'Área gatificada com torres e brinquedos para gatos no Cy Cat Hotel',
    organicRadius: 'rounded-[1.75rem_3.5rem_1.5rem_3rem]',
  },
  {
    id: 'cuidados-vip',
    number: '03',
    title: 'Cuidados Especiais & Acompanhamento',
    subtitle: 'Rotina respeitada e notícias diárias',
    description:
      'Escovação suave, higiene rigorosa das caixas de areia, administração atenta de medicações quando necessário e envio diário de fotos e vídeos pelo WhatsApp.',
    mediaSrc: MEDIA_ASSETS.cuidadoCarinho,
    mediaAlt: 'Gatinho recebendo carinho e cuidados individuais no Cy Cat Hotel',
    organicRadius: 'rounded-[2.75rem_1.5rem_3rem_2.25rem]',
  },
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenWhatsApp }) => {
  return (
    <section
      id="servicos"
      className="relative bg-[#CC3E6B] text-white pt-14 sm:pt-20 pb-28 sm:pb-36 overflow-hidden"
    >
      {/* Subtle rose radial glow accents */}
      <div
        className="absolute top-32 -left-32 w-96 h-96 rounded-full bg-[#F08AA9]/30 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-40 -right-32 w-96 h-96 rounded-full bg-[#431B29]/20 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-16 sm:mb-24 space-y-4"
        >
          <div className="inline-flex items-center justify-center gap-2 text-sm font-semibold tracking-wide text-[#FFFDFD]">
            <span>Nossos Serviços</span>
            <Heart className="w-4 h-4 fill-[#FFFDFD] text-[#FFFDFD]" />
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-white">
            Conforto, carinho e segurança{' '}
            <span className="text-[#431B29]">para o seu gatinho</span>
          </h2>
          <p className="text-base sm:text-lg text-white/95 leading-relaxed">
            No Cy Cat Hotel cada detalhe foi pensado exclusivamente para o bem-estar físico e
            emocional do seu gato.
          </p>
        </motion.div>

        {/* Asymmetric Flowing Service Showcases */}
        <div className="space-y-16 sm:space-y-24">
          {SERVICES.map((service, idx) => {
            const isReversed = idx % 2 === 1;

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
              >
                {/* Media Showcase */}
                <div
                  className={`lg:col-span-7 relative ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div
                    className={`relative overflow-hidden ${service.organicRadius} shadow-2xl bg-[#B02E58] group aspect-[16/11] sm:aspect-[4/3] ring-4 ring-white/30`}
                  >
                    <SmartMedia
                      src={service.mediaSrc}
                      alt={service.mediaAlt}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      containerClassName="w-full h-full"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#431B29]/35 via-transparent to-transparent pointer-events-none"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                {/* Editorial Copy Column */}
                <div
                  className={`lg:col-span-5 space-y-5 ${
                    isReversed ? 'lg:order-1 lg:pr-4' : 'lg:order-2 lg:pl-4'
                  }`}
                >
                  <div className="flex items-center gap-3 text-sm font-semibold tracking-wide text-white/95">
                    <span className="font-display text-lg font-bold tabular-nums text-[#431B29]">
                      {service.number}.
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{service.subtitle}</span>
                  </div>

                  <h3 className="font-display font-bold text-2xl sm:text-3xl lg:text-[2.125rem] leading-tight text-white">
                    {service.title}
                  </h3>

                  <p className="text-base sm:text-lg text-white/95 leading-relaxed max-w-[44ch]">
                    {service.description}
                  </p>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => onOpenWhatsApp(service.title)}
                      className="group inline-flex items-center gap-2.5 text-sm sm:text-base font-bold text-[#431B29] hover:text-white transition-colors duration-150 cursor-pointer py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-lg"
                    >
                      <span>Consultar sobre {service.title}</span>
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#FFFDFD] group-hover:bg-[#431B29] text-[#CC3E6B] group-hover:text-white transition-colors duration-150">
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Organic Wave into Nossa Estrutura */}
      <div className="absolute -bottom-[1px] left-0 right-0 pointer-events-none">
        <WaveDivider fill="#FCEEF2" />
      </div>
    </section>
  );
};
