import React from 'react';
import { MapPin, ArrowRight, Compass, Sparkles } from 'lucide-react';
import { useTravel } from '../context/TravelContext';

interface DestinationsPageProps {
  onSelectDestination: (destName: string) => void;
}

export const DestinationsPage: React.FC<DestinationsPageProps> = ({ onSelectDestination }) => {
  const { destinations, publishedTrips } = useTravel();

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-400">
            <Compass className="w-4 h-4" />
            <span>Curated Terrains</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Explore By Destination
          </h1>
          <p className="text-stone-400 text-sm sm:text-base leading-relaxed">
            From the high-altitude cold deserts of Spiti and Ladakh to misty Northeast rainforests and royal desert dunes.
          </p>
        </div>

        {/* Grid of destinations */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((dest) => {
            const tripCount = publishedTrips.filter(
              (t) =>
                t.destination.toLowerCase().includes(dest.name.toLowerCase()) ||
                (dest.slug && t.slug.includes(dest.slug))
            ).length;

            return (
              <div
                key={dest.id}
                onClick={() => onSelectDestination(dest.name)}
                className="group bg-stone-900 border border-stone-800 rounded-3xl overflow-hidden cursor-pointer shadow-xl hover:border-amber-500/50 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-stone-950">
                  <img
                    src={dest.coverImage}
                    alt={dest.imageAlt || `${dest.name} tour packages`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-90"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/20 to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className="bg-stone-950/80 backdrop-blur-md text-amber-400 font-semibold text-xs px-3 py-1 rounded-full border border-amber-500/30 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{dest.stateOrCountry}</span>
                    </span>
                  </div>
                </div>

                <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-white group-hover:text-amber-400 transition-colors">
                      {dest.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-400 line-clamp-3 mt-2 leading-relaxed">
                      {dest.description}
                    </p>

                    {/* Highlights tags */}
                    {dest.highlights && dest.highlights.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-3">
                        {dest.highlights.map((h, i) => (
                          <span
                            key={i}
                            className="text-[11px] bg-stone-800/80 text-stone-300 px-2.5 py-0.5 rounded-md border border-stone-700/80"
                          >
                            {h}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-stone-800 flex items-center justify-between text-xs font-semibold">
                    <span className="text-stone-300">
                      {tripCount > 0 ? `${tripCount} Curated Expedition${tripCount > 1 ? 's' : ''}` : 'Custom Batches'}
                    </span>
                    <span className="text-amber-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      <span>View Trips</span>
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
