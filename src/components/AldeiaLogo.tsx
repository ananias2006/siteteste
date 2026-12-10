import React from 'react';
import { MEDIA_ASSETS } from '../assets/media';

interface BrandLogoProps {
  size?: number;
  className?: string;
}

export const AldeiaLogoEmblem: React.FC<BrandLogoProps> = ({ size = 44, className = '' }) => {
  return (
    <div
      style={{ width: size, height: size }}
      className={`rounded-full bg-[#FFF8FA] p-1 shadow-sm ring-2 ring-[#CC3E6B]/35 overflow-hidden shrink-0 flex items-center justify-center ${className}`}
    >
      <img
        src={MEDIA_ASSETS.brandLogo}
        alt="Logo Cy Cat Hotel"
        referrerPolicy="no-referrer"
        className="w-full h-full object-contain rounded-full"
      />
    </div>
  );
};
