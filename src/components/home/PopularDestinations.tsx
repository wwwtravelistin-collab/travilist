import React from 'react';
import { MapPin, ArrowRight } from 'lucide-react';
import { useTravel } from '../../context/TravelContext';
import { Destination } from '../../types/travel';

interface PopularDestinationsProps {
  onSelectDestination: (destName: string) => void;
  onExploreAll: () => void;
}

export const PopularDestinations: React.FC<PopularDestinationsProps> = ({
  onSelectDestination,
  onExploreAll
}) => {
  const { destinations, publishedTrips } = useTravel();

  if (destinations.length === 0) return null;

  return (
    <section className="py-20 bg-stone-950 text-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2 block">
              Where Journeys Begin
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Popular Destinations
            </h2>
            <p className="text-stone-400 text-sm sm:text-base mt-2 max-w-xl">
              From the rugged moonscapes of Spiti to the tropical backwaters of Kerala and mystical rainforests of Meghalaya.
            </p>
          </div>

          <button
            onClick={onExploreAll}
            className="inline-flex items-center gap-2 text-sm font-semibold text-amber-400 hover:text-amber-300 transition-colors self-start md:self-end"
          >
            <span>All Destinations ({destinations.length})</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Destination Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.slice(0, 6).map((dest) => {
            const tripCount = publishedTrips.filter(
              (t) => t.destination.toLowerCase().includes(dest.name.toLowerCase()) ||
                     (dest.slug && t.slug.includes(dest.slug))
            ).length;

            return (
              <div
                key={dest.id}
                onClick={() => onSelectDestination(dest.name)}
                className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer shadow-xl border border-stone-800 hover:border-amber-500/50 transition-all duration-300 hover:-translate-y-1"
              >
                {/* Background image */}
                <img
                  src={dest.coverImage}
                  alt={dest.name}
                  className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 brightness-[0.75]"
                  loading="lazy"
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent" />

                {/* Content */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <span className="text-xs font-semibold text-amber-400 tracking-wider uppercase mb-1 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{dest.stateOrCountry}</span>
                  </span>

                  <h3 className="font-serif text-2xl font-bold text-white group-hover:text-amber-300 transition-colors">
                    {dest.name}
                  </h3>

                  <p className="text-xs text-stone-300 line-clamp-2 mt-1.5 opacity-90 leading-relaxed">
                    {dest.description}
                  </p>

                  <div className="mt-4 pt-3 border-t border-stone-800/80 flex items-center justify-between text-xs font-medium">
                    <span className="text-stone-300">
                      {tripCount > 0 ? `${tripCount} Upcoming Itinerar${tripCount === 1 ? 'y' : 'ies'}` : 'Custom Batches'}
                    </span>
                    <span className="text-amber-400 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                      <span>Explore</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
