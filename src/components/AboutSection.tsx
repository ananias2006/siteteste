import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Heart, Cat } from 'lucide-react';
import { SmartMedia } from './SmartMedia';
import { WaveDivider } from './WaveDivider';
import { MEDIA_ASSETS } from '../assets/media';

interface AboutSectionProps {
  onOpenWhatsApp: (presetService?: string) => void;
}

const HIGHLIGHTS = [
  'Hotel exclusivo somente para gatos: ambiente calmo e sem estresse',
  'Suítes individuais confortáveis, seguras e 100% higienizadas',
  'Espaços gatificados com nichos, pontes e arranhadores para explorar',
  'Alimentação respeitando a rotina, medicações e envio diário de fotos',
];

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenWhatsApp }) => {
  return (
    <section id="conheca" className="relative bg-[#FFF8FA] text-[#431B29] pt-14 sm:pt-20 pb-28 sm:pb-36 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-[#CC3E6B]">
              <span>Sobre o Cy Cat Hotel</span>
              <Heart className="w-4 h-4 fill-[#CC3E6B]/25 text-[#CC3E6B]" />
            </div>

            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] tracking-tight text-[#431B29]">
              Mais que um hotel,{' '}
              <span className="text-[#CC3E6B]">um lar para o seu gato.</span>
            </h2>

            <p className="text-base sm:text-lg text-[#6E4251] leading-relaxed max-w-[60ch]">
              No Cy Cat Hotel, criamos um refúgio tranquilo, acolhedor e pensado exclusivamente para
              o comportamento e bem-estar dos felinos. Aqui seu gatinho recebe cuidado próximo,
              carinho diário e atenção individual para se sentir em casa enquanto você viaja
              tranquilo.
            </p>

            <ul className="space-y-3 pt-2">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[#431B29]/90 text-sm sm:text-base font-medium">
                  <Cat className="w-4 h-4 text-[#CC3E6B] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4">
              <button
                type="button"
                onClick={() => onOpenWhatsApp('Conhecer o Cy Cat Hotel')}
                className="inline-flex items-center gap-3 px-7 py-4 bg-[#CC3E6B] hover:bg-[#B02E58] text-white font-semibold text-sm sm:text-base rounded-full shadow-md transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#431B29]"
              >
                <span>Falar com a Cy</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

          {/* Organic Photo Composition with Cy & Cat */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative"
          >
            <div
              className="absolute -inset-4 sm:-inset-6 bg-[#CC3E6B]/15 rounded-[3rem_5rem_3.5rem_5rem] -rotate-3 pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-6 -right-4 w-44 h-44 bg-[#F08AA9]/30 rounded-full blur-2xl pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative max-w-lg mx-auto">
              <div className="overflow-hidden rounded-[2.25rem_1.5rem_2.5rem_1.5rem] shadow-xl aspect-[4/3] bg-[#FCEEF2] ring-4 ring-[#FFFDFD]">
                <SmartMedia
                  src={MEDIA_ASSETS.cyWithCat}
                  alt="Cy segurando um gatinho acolhido com carinho no Cy Cat Hotel"
                  className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                  containerClassName="w-full h-full"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Organic Wave into Nossos Serviços */}
      <div className="absolute -bottom-[1px] left-0 right-0 pointer-events-none">
        <WaveDivider fill="#CC3E6B" />
      </div>
    </section>
  );
};
