import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle, ArrowRight, ShieldCheck, Users, Sparkles } from 'lucide-react';
import { useTravel } from '../../context/TravelContext';
import { generateGeneralWhatsAppUrl } from '../../lib/whatsapp';

interface HeroBannerProps {
  navigate: (path: string) => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ navigate }) => {
  const { activeBanners, settings } = useTravel();
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (activeBanners.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % activeBanners.length);
    }, 6500);
    return () => clearInterval(interval);
  }, [activeBanners.length]);

  if (activeBanners.length === 0) return null;

  const currentBanner = activeBanners[currentIndex] || activeBanners[0];
  const whatsappUrl = generateGeneralWhatsAppUrl(settings.whatsappNumber, settings.brandName);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % activeBanners.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + activeBanners.length) % activeBanners.length);
  };

  return (
    <section className="relative w-full h-[640px] sm:h-[700px] lg:h-[760px] overflow-hidden bg-stone-950 select-none">
      {/* Background Images */}
      {activeBanners.map((banner, index) => (
        <div
          key={banner.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
          } transition-transform duration-10000`}
        >
          <img
            src={banner.imageUrl}
            alt={banner.title}
            className="w-full h-full object-cover object-center brightness-[0.70] contrast-[1.05]"
            loading={index === 0 ? 'eager' : 'lazy'}
          />
        </div>
      ))}

      {/* Atmospheric Cinematic Gradients */}
      <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-stone-950/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-stone-950/80 via-stone-950/30 to-transparent" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-16 sm:pb-24">
        <div className="max-w-2xl space-y-4 animate-fadeIn">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-semibold backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>The Travelist Experiences • Curated Batches 2026</span>
          </div>

          {/* Heading */}
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.1] drop-shadow-md">
            {currentBanner.title}
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-stone-200 font-normal leading-relaxed line-clamp-3 max-w-xl text-shadow">
            {currentBanner.subtitle}
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-3">
            <button
              onClick={() => {
                if (currentBanner.ctaLink) {
                  navigate(currentBanner.ctaLink);
                } else {
                  navigate('/explore');
                }
              }}
              className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold px-6 py-3.5 rounded-xl shadow-xl shadow-amber-500/25 transition-all hover:scale-105 active:scale-95 text-sm"
            >
              <span>{currentBanner.ctaText || 'Explore Expeditions'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-stone-900/80 hover:bg-stone-800/90 border border-stone-700/80 text-white font-semibold px-5 py-3.5 rounded-xl backdrop-blur-md transition-all hover:scale-105 text-sm"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400 fill-emerald-400/20" />
              <span>Talk to Captain on WhatsApp</span>
            </a>
          </div>

          {/* Trust Highlights Strip */}
          <div className="pt-6 border-t border-stone-800/80 flex flex-wrap items-center gap-6 text-xs text-stone-300 font-medium">
            <div className="flex items-center gap-1.5">
              <Users className="w-4 h-4 text-amber-400" />
              <span>Small Groups (10-14 travelers)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Certified Wilderness Captains</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>100% Curated Itineraries</span>
            </div>
          </div>
        </div>

        {/* Carousel indicators & navigation controls */}
        {activeBanners.length > 1 && (
          <div className="absolute bottom-8 right-6 sm:right-10 flex items-center gap-3 z-20">
            <div className="flex items-center gap-1.5 mr-2">
              {activeBanners.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`h-1.5 rounded-full transition-all ${
                    i === currentIndex ? 'w-8 bg-amber-400' : 'w-2 bg-stone-600 hover:bg-stone-400'
                  }`}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handlePrev}
              className="p-2 rounded-full bg-stone-900/80 border border-stone-700 text-stone-200 hover:text-white hover:bg-stone-800 backdrop-blur-sm transition-all"
              aria-label="Previous Slide"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              className="p-2 rounded-full bg-stone-900/80 border border-stone-700 text-stone-200 hover:text-white hover:bg-stone-800 backdrop-blur-sm transition-all"
              aria-label="Next Slide"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
