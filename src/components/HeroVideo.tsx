import React from 'react';
import { WaveDivider } from './WaveDivider';
import { MEDIA_ASSETS } from '../assets/media';

export const HeroVideo: React.FC = () => {
  return (
    <section
      id="inicio"
      aria-label="Apresentação em vídeo do Cy Cat Hotel"
      className="relative w-full aspect-video lg:h-[min(100svh,58vw)] min-h-[260px] bg-gradient-to-b from-[#FFF8FA] via-[#FCEEF2] to-[#CC3E6B] overflow-hidden flex items-center justify-center"
    >
      <video
        src={MEDIA_ASSETS.heroVideo}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="w-full h-full object-cover object-center block"
      />

      {/* Seamless organic bottom transition into the rose trust band */}
      <div className="absolute -bottom-[1px] left-0 right-0 z-10 pointer-events-none">
        <WaveDivider fill="#CC3E6B" accentLayer accentColor="#F29BB5" />
      </div>
    </section>
  );
};
