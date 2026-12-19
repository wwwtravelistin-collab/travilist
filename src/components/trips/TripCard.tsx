import React from 'react';
import { Calendar, Clock, MapPin, MessageCircle, ArrowRight, CheckCircle2, AlertTriangle, Users } from 'lucide-react';
import { Trip } from '../../types/travel';
import { useTravel } from '../../context/TravelContext';
import { generateTripWhatsAppUrl } from '../../lib/whatsapp';

interface TripCardProps {
  trip: Trip;
  onSelect: (trip: Trip) => void;
  onQuickInquire?: (trip: Trip) => void;
}

export const TripCard: React.FC<TripCardProps> = ({ trip, onSelect, onQuickInquire }) => {
  const { settings } = useTravel();

  const nextDeparture = trip.departureDates && trip.departureDates.length > 0 ? trip.departureDates[0] : null;

  const whatsappUrl = generateTripWhatsAppUrl(
    settings.whatsappNumber,
    trip.title,
    nextDeparture || undefined,
    trip.pricePerPerson,
    settings.defaultCurrency || '₹'
  );

  const getStatusBadge = () => {
    switch (trip.bookingStatus) {
      case 'limited':
        return (
          <span className="bg-rose-500/90 text-white font-semibold text-[11px] px-2.5 py-1 rounded-full shadow-md flex items-center gap-1 backdrop-blur-sm">
            <AlertTriangle className="w-3 h-3" />
            <span>Few Seats Left</span>
          </span>
        );
      case 'sold_out':
        return (
          <span className="bg-stone-800/95 text-stone-300 font-semibold text-[11px] px-2.5 py-1 rounded-full border border-stone-700">
            Sold Out
          </span>
        );
      case 'completed':
        return (
          <span className="bg-stone-800 text-stone-400 font-semibold text-[11px] px-2.5 py-1 rounded-full">
            Batch Completed
          </span>
        );
      default:
        return (
          <span className="bg-emerald-600/90 text-white font-semibold text-[11px] px-2.5 py-1 rounded-full shadow-md flex items-center gap-1 backdrop-blur-sm">
            <CheckCircle2 className="w-3 h-3" />
            <span>Booking Open</span>
          </span>
        );
    }
  };

  return (
    <div className="group bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl hover:border-stone-700 transition-all duration-300 flex flex-col hover:-translate-y-1">
      {/* Cover Image & Badges */}
      <div className="relative aspect-[16/10] overflow-hidden bg-stone-950">
        <img
          src={trip.coverImage}
          alt={trip.title}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 brightness-95"
          loading="lazy"
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/20 to-transparent opacity-80" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <span className="bg-stone-950/80 backdrop-blur-md text-amber-300 border border-amber-500/30 font-medium text-[11px] px-2.5 py-1 rounded-full">
            {trip.category}
          </span>
          {getStatusBadge()}
        </div>

        {/* Location & Duration pill over image */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-stone-200">
          <div className="flex items-center gap-1 font-medium bg-stone-950/70 backdrop-blur-md px-2.5 py-1 rounded-lg">
            <MapPin className="w-3.5 h-3.5 text-amber-400" />
            <span className="truncate max-w-[130px]">{trip.destination}</span>
          </div>
          <div className="flex items-center gap-1 font-medium bg-stone-950/70 backdrop-blur-md px-2.5 py-1 rounded-lg">
            <Clock className="w-3.5 h-3.5 text-emerald-400" />
            <span>
              {trip.durationDays}D / {trip.durationNights}N
            </span>
          </div>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          {/* Next departure chip */}
          <div className="flex items-center gap-1.5 text-xs text-stone-400 mb-2">
            <Calendar className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            <span>
              {nextDeparture ? (
                <>Next: <strong className="text-stone-200">{nextDeparture}</strong></>
              ) : (
                'Dates To Be Announced'
              )}
            </span>
            {trip.availableSeats !== undefined && trip.availableSeats > 0 && trip.bookingStatus !== 'sold_out' && (
              <span className="ml-auto text-[10px] text-amber-400 font-medium flex items-center gap-1">
                <Users className="w-3 h-3" />
                {trip.availableSeats} seats left
              </span>
            )}
          </div>

          {/* Title */}
          <h3
            onClick={() => onSelect(trip)}
            className="font-serif text-lg sm:text-xl font-bold text-white group-hover:text-amber-400 transition-colors cursor-pointer line-clamp-1"
          >
            {trip.title}
          </h3>

          {/* Short Description */}
          <p className="text-xs sm:text-sm text-stone-400 line-clamp-2 mt-1.5 leading-relaxed">
            {trip.shortDescription}
          </p>
        </div>

        {/* Pricing & CTA Actions */}
        <div className="pt-3 border-t border-stone-800/80 flex flex-col gap-3">
          <div className="flex items-baseline justify-between">
            <div>
              <span className="text-[10px] uppercase tracking-wider text-stone-400 block">Starting from</span>
              <div className="flex items-baseline gap-1">
                <span className="font-serif text-xl sm:text-2xl font-bold text-amber-400">
                  {settings.defaultCurrency || '₹'}{trip.pricePerPerson.toLocaleString('en-IN')}
                </span>
                <span className="text-xs text-stone-400">/ person</span>
              </div>
            </div>

            {/* Quick Inquire button if provided */}
            {onQuickInquire && (
              <button
                onClick={() => onQuickInquire(trip)}
                className="text-xs font-medium text-stone-300 hover:text-white underline underline-offset-4 py-1"
              >
                Inquire Online
              </button>
            )}
          </div>

          {/* Button actions */}
          <div className="grid grid-cols-2 gap-2">
            {/* View Details */}
            <button
              onClick={() => onSelect(trip)}
              className="flex items-center justify-center gap-1.5 bg-stone-800 hover:bg-stone-700/80 text-white font-semibold text-xs py-2.5 px-3 rounded-xl transition-all"
            >
              <span>View Itinerary</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            {/* Ask on WhatsApp */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs py-2.5 px-3 rounded-xl shadow-md shadow-emerald-950/40 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-white" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
