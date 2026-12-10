import React, { useState } from 'react';
import { Cat } from 'lucide-react';

interface SmartMediaProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
}

export const SmartMedia: React.FC<SmartMediaProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = '',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#B02E58] to-[#CC3E6B] text-white p-6 text-center ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <Cat className="w-10 h-10 text-[#FFFDFD] opacity-85" strokeWidth={1.6} />
        <span className="text-sm font-medium max-w-[22ch] opacity-90">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
