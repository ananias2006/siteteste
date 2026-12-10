import React from 'react';
import { ShieldCheck, Heart, Home, Cat, Camera } from 'lucide-react';
import { motion } from 'motion/react';
import { WaveDivider } from './WaveDivider';

const TRUST_ITEMS = [
  {
    icon: Home,
    title: 'Ambiente Aconchegante',
    description: 'Espaços planejados exclusivamente para o bem-estar do seu gato.',
  },
  {
    icon: ShieldCheck,
    title: 'Segurança 24h',
    description: 'Monitoramento, telas de proteção e cuidado durante todo o dia.',
  },
  {
    icon: Cat,
    title: 'Exclusivo para Gatos',
    description: 'Sem latidos ou agitação: tranquilidade total para os felinos.',
  },
  {
    icon: Heart,
    title: 'Carinho e Atenção',
    description: 'Brincadeiras, escovação e rotina respeitada com muito amor.',
  },
  {
    icon: Camera,
    title: 'Notícias Diárias',
    description: 'Fotos e vídeos todos os dias para você matar a saudade.',
  },
];

export const TrustStrip: React.FC = () => {
  return (
    <section className="relative bg-[#CC3E6B] text-white pt-8 sm:pt-12 pb-16 sm:pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
          {TRUST_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-16 h-16 rounded-full bg-[#FFFDFD] text-[#CC3E6B] shadow-md flex items-center justify-center mb-4 transition-transform duration-200 group-hover:scale-105">
                  <Icon className="w-7 h-7" strokeWidth={1.8} />
                </div>
                <h2 className="font-display font-semibold text-base sm:text-lg text-white mb-1.5">
                  {item.title}
                </h2>
                <p className="text-sm text-white/95 leading-relaxed max-w-[26ch]">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Organic transition into Soft Blush Cream */}
      <div className="absolute -bottom-[1px] left-0 right-0 pointer-events-none">
        <WaveDivider fill="#FFF8FA" />
      </div>
    </section>
  );
};
