import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useTravel } from '../../context/TravelContext';
import { TripCard } from '../trips/TripCard';
import { Trip } from '../../types/travel';

interface FeaturedTripsProps {
  onSelectTrip: (trip: Trip) => void;
  onExploreAll: () => void;
  onQuickInquire: (trip: Trip) => void;
}

export const FeaturedTrips: React.FC<FeaturedTripsProps> = ({
  onSelectTrip,
  onExploreAll,
  onQuickInquire
}) => {
  const { featuredTrips, publishedTrips, settings } = useTravel();

  // Use admin-selected suggested trips when configured, otherwise fallback to featured or published trips
  const selectedSuggestedTrips =
    Array.isArray(settings.suggestedTripIds) && settings.suggestedTripIds.length > 0
      ? settings.suggestedTripIds
          .map((id) => publishedTrips.find((t) => t.id === id))
          .filter((t): t is Trip => Boolean(t))
      : [];

  const displayTrips =
    selectedSuggestedTrips.length > 0
      ? selectedSuggestedTrips
      : featuredTrips.length > 0
        ? featuredTrips
        : publishedTrips.slice(0, 3);

  if (displayTrips.length === 0) return null;

  return (
    <section className="py-20 bg-stone-950 text-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2">
              <Sparkles className="w-4 h-4" />
              <span>{settings.suggestionsEyebrow || 'Handpicked & Curated'}</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight">
              {settings.suggestionsTitle || 'Featured Expeditions'}
            </h2>
            <p className="text-stone-400 text-sm sm:text-base mt-2 max-w-xl">
              {settings.suggestionsDescription ||
                'Road trips, high-altitude passes, and pristine rainforest trails crafted by seasoned travel captains.'}
            </p>
          </div>

          <button
            onClick={onExploreAll}
            className="inline-flex items-center gap-2 text-sm font-semibold text-amber-400 hover:text-amber-300 transition-colors group self-start md:self-end"
          >
            <span>Explore All Journeys ({publishedTrips.length})</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Trips Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayTrips.slice(0, 6).map((trip) => (
            <TripCard
              key={trip.id}
              trip={trip}
              onSelect={onSelectTrip}
              onQuickInquire={onQuickInquire}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
