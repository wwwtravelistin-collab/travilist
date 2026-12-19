import React from 'react';
import { Instagram, ArrowUpRight, Heart, MapPin } from 'lucide-react';
import { useTravel } from '../../context/TravelContext';

export const InstagramGallery: React.FC = () => {
  const { settings } = useTravel();

  // Curated visual moments reflecting @thetravelist.in travel style
  const moments = [
    {
      image: 'https://images.unsplash.com/photo-1598890777032-bde835ba27c2?auto=format&fit=crop&w=600&q=80',
      caption: 'Stargazing at 14,000 ft beside Chandratal Lake 🌌',
      location: 'Spiti Valley, Himachal'
    },
    {
      image: 'https://images.unsplash.com/photo-1590740608678-b32810e82c5f?auto=format&fit=crop&w=600&q=80',
      caption: 'When river water is so transparent boats float on air 🛶',
      location: 'Dawki, Meghalaya'
    },
    {
      image: 'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=600&q=80',
      caption: 'Chasing changing shades of blue along Pangong Tso 🏔️',
      location: 'Ladakh'
    },
    {
      image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=600&q=80',
      caption: 'Early morning golden tea mist over Munnar hills 🍃',
      location: 'Kerala'
    },
    {
      image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=600&q=80',
      caption: 'Sunsets, open jeep dunes and endless Thar horizons 🐪',
      location: 'Sam Dunes, Jaisalmer'
    },
    {
      image: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=600&q=80',
      caption: 'Cruising through the limestone karsts of Halong Bay ⛵',
      location: 'Vietnam'
    }
  ];

  return (
    <section className="py-20 bg-stone-950 text-stone-100 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-pink-400 mb-2">
              <Instagram className="w-4 h-4" />
              <span>Community Stories</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Moments On The Road
            </h2>
            <p className="text-stone-400 text-sm sm:text-base mt-2 max-w-xl">
              Unfiltered snapshots and traveler stories from our recent road expeditions across India and beyond.
            </p>
          </div>

          <a
            href={settings.instagramUrl || 'https://www.instagram.com/thetravelist.in/'}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 via-pink-600 to-amber-600 hover:opacity-95 text-white font-semibold text-xs sm:text-sm px-5 py-2.5 rounded-full shadow-lg transition-all self-start md:self-end"
          >
            <Instagram className="w-4 h-4" />
            <span>Follow {settings.instagramHandle || '@thetravelist.in'}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {moments.map((item, idx) => (
            <div
              key={idx}
              className="group relative aspect-square rounded-xl overflow-hidden bg-stone-900 border border-stone-800"
            >
              <img
                src={item.image}
                alt={item.caption}
                className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-stone-950/75 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-3 flex flex-col justify-between text-left">
                <div className="flex items-center justify-between text-[11px] text-pink-400">
                  <Instagram className="w-3.5 h-3.5" />
                  <Heart className="w-3.5 h-3.5 fill-pink-500 stroke-none" />
                </div>
                <div>
                  <p className="text-[11px] text-stone-200 line-clamp-2 leading-tight">
                    {item.caption}
                  </p>
                  <p className="text-[10px] text-amber-400 flex items-center gap-1 mt-1 truncate">
                    <MapPin className="w-2.5 h-2.5 shrink-0" />
                    <span className="truncate">{item.location}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
