import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote, Heart, MessageCircle } from 'lucide-react';
import { WaveDivider } from './WaveDivider';

interface TestimonialsSectionProps {
  onOpenWhatsApp: (presetService?: string) => void;
}

const TESTIMONIAL_SLOTS = [
  {
    id: 'slot-1',
    label: 'Avaliação de Tutor · Hospedagem Felina',
    placeholderQuote:
      'Espaço preparado para publicar o depoimento verdadeiro de um tutor que confiou a hospedagem do seu gatinho ao Cy Cat Hotel.',
    tutorPlaceholder: 'Nome do Tutor',
    petPlaceholder: 'Tutor(a) de [Nome do Gatinho]',
  },
  {
    id: 'slot-2',
    label: 'Avaliação de Tutor · Adaptação & Gatificação',
    placeholderQuote:
      'Espaço reservado para compartilhar a experiência real de famílias que viram seus gatos tranquilos e felizes durante a estadia.',
    tutorPlaceholder: 'Nome do Tutor',
    petPlaceholder: 'Tutor(a) de [Nome do Gatinho]',
  },
  {
    id: 'slot-3',
    label: 'Avaliação de Tutor · Notícias Diárias',
    placeholderQuote:
      'Área pronta para receber novas histórias reais de carinho, atenção e tranquilidade vividas no Cy Cat Hotel.',
    tutorPlaceholder: 'Nome do Tutor',
    petPlaceholder: 'Tutor(a) de [Nome do Gatinho]',
  },
];

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ onOpenWhatsApp }) => {
  return (
    <section
      id="depoimentos"
      className="relative bg-[#CC3E6B] text-white pt-14 sm:pt-20 pb-28 sm:pb-36 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-14 sm:mb-18 space-y-4"
        >
          <div className="inline-flex items-center justify-center gap-2 text-sm font-semibold tracking-wide text-[#FFFDFD]">
            <span>Depoimentos</span>
            <Heart className="w-4 h-4 fill-[#FFFDFD] text-[#FFFDFD]" />
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-white">
            O que nossos clientes <span className="text-[#431B29]">dizem</span>
          </h2>
          <p className="text-sm sm:text-base text-white/95 leading-relaxed">
            Espaços reservados para exibir avaliações reais e verificadas dos tutores atendidos
            pelo Cy Cat Hotel.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {TESTIMONIAL_SLOTS.map((slot, idx) => (
            <motion.article
              key={slot.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between rounded-[2rem] border border-[#F2D5DF] bg-[#FFFDFD] text-[#431B29] p-7 sm:p-8 shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-1" aria-label="Espaço para avaliação de 5 estrelas">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className="w-4 h-4 text-[#F5B324] fill-[#F5B324]"
                        strokeWidth={1.6}
                      />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-[#CC3E6B]/75" strokeWidth={1.6} />
                </div>

                <p className="text-xs font-semibold text-[#CC3E6B] mb-3">{slot.label}</p>
                <p className="text-sm sm:text-base text-[#6E4251] leading-relaxed italic">
                  “{slot.placeholderQuote}”
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-[#F2D5DF] flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full border border-dashed border-[#CC3E6B]/60 bg-[#FFF8FA] flex items-center justify-center text-xs font-semibold text-[#CC3E6B] shrink-0">
                  Cat
                </div>
                <div>
                  <p className="font-display font-semibold text-base text-[#431B29]">
                    {slot.tutorPlaceholder}
                  </p>
                  <p className="text-xs text-[#6E4251]">{slot.petPlaceholder}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => onOpenWhatsApp('Enviar Depoimento')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#431B29] transition-colors cursor-pointer py-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Já é cliente? Envie sua avaliação pelo WhatsApp</span>
          </button>
        </div>
      </div>

      {/* Deep Plum Wave into Contact Section */}
      <div className="absolute -bottom-[1px] left-0 right-0 pointer-events-none">
        <WaveDivider fill="#431B29" accentLayer accentColor="#F29BB5" />
      </div>
    </section>
  );
};
