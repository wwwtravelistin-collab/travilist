import React, { useState } from 'react';
import { useTravel } from '../../context/TravelContext';

export const THE_TRAVELIST_LOGO_URL =
  'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgbH-4bgHiWlRJBTYFKz86v9mO-9ig3idUWLyqNaL1cW6Ur4jpUcDVZ4AfuZSlgyz9AhBOnCjVibU49ii92w9TScjmlUbvsYLoq6WsrROIIEaSZ52vH9NVRiKxWaru1IbNRPy2xKCdOEJxKrjSdgo5UJjEphgRo7PuJdx56Glwh7F4fVR0fyCWlw1fzQtU/s1600/image.png';

export interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  subtitle?: string;
  className?: string;
  imageClassName?: string;
  onClick?: () => void;
}

export const Logo: React.FC<LogoProps> = ({
  size = 'md',
  showText = true,
  subtitle = 'Expeditions & Journeys',
  className = '',
  imageClassName = '',
  onClick
}) => {
  const { settings } = useTravel();
  const [hasError, setHasError] = useState(false);

  const rawUrl = settings?.logoUrl?.trim();
  const logoSrc = (!rawUrl || rawUrl.includes('AfuZlgyz9Ah')) ? THE_TRAVELIST_LOGO_URL : rawUrl;

  // Responsive dimensions for the logo image preserving original aspect ratio
  const sizeMap = {
    sm: {
      img: 'h-8 w-auto max-w-[120px]',
      container: 'h-8 w-8',
      title: 'text-lg',
      subtitle: 'text-[9px]'
    },
    md: {
      img: 'h-10 sm:h-11 w-auto max-w-[150px]',
      container: 'h-10 sm:h-11 w-10 sm:w-11',
      title: 'text-xl sm:text-2xl',
      subtitle: 'text-[10px]'
    },
    lg: {
      img: 'h-12 sm:h-14 w-auto max-w-[180px]',
      container: 'h-12 sm:h-14 w-12 sm:w-14',
      title: 'text-2xl',
      subtitle: 'text-[11px]'
    },
    xl: {
      img: 'h-16 sm:h-20 w-auto max-w-[240px]',
      container: 'h-16 sm:h-20 w-16 sm:w-20',
      title: 'text-3xl font-bold',
      subtitle: 'text-xs'
    }
  };

  const currentSize = sizeMap[size];

  return (
    <div
      onClick={onClick}
      className={`inline-flex items-center gap-3 select-none ${
        onClick ? 'cursor-pointer group' : ''
      } ${className}`}
    >
      {/* Logo Image with clean dark-mode contrast container preserving original proportions */}
      <div
        className={`relative flex items-center justify-center rounded-xl bg-stone-900/90 border border-stone-800/80 p-1.5 shadow-md shadow-black/30 backdrop-blur-sm transition-transform duration-300 ${
          onClick ? 'group-hover:scale-105 group-hover:border-amber-500/40' : ''
        }`}
      >
        {!hasError ? (
          <img
            src={logoSrc}
            alt={settings?.brandName || 'The Travelist Logo'}
            className={`${currentSize.img} object-contain transition-all ${imageClassName}`}
            loading="eager"
            onError={() => {
              // Fallback if image fails to load
              setHasError(true);
            }}
          />
        ) : (
          <div className={`${currentSize.container} flex items-center justify-center bg-gradient-to-br from-amber-500 to-emerald-600 rounded-lg text-stone-950 font-bold font-serif`}>
            TT
          </div>
        )}
      </div>

      {showText && (
        <div className="flex flex-col justify-center">
          <span
            className={`font-serif font-bold tracking-tight text-white transition-colors leading-tight ${currentSize.title} ${
              onClick ? 'group-hover:text-amber-400' : ''
            }`}
          >
            {settings?.brandName || 'The Travelist'}
          </span>
          {subtitle && (
            <span
              className={`tracking-widest uppercase text-stone-400 font-medium ${currentSize.subtitle}`}
            >
              {subtitle}
            </span>
          )}
        </div>
      )}
    </div>
  );
};
