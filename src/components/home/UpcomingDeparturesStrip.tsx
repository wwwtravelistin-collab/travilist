import React from 'react';
import { Calendar, Clock, MapPin, ArrowRight, MessageCircle } from 'lucide-react';
import { useTravel } from '../../context/TravelContext';
import { Trip } from '../../types/travel';
import { generateTripWhatsAppUrl } from '../../lib/whatsapp';

interface UpcomingDeparturesStripProps {
  onSelectTrip: (trip: Trip) => void;
  onViewCalendar: () => void;
}

export const UpcomingDeparturesStrip: React.FC<UpcomingDeparturesStripProps> = ({
  onSelectTrip,
  onViewCalendar
}) => {
  const { publishedTrips, settings } = useTravel();

  // Extract all valid upcoming departures from active trips
  const departureItems: Array<{
    trip: Trip;
    departureDate: string;
    parsedDate: Date;
  }> = [];

  publishedTrips
    .filter((t) => t.bookingStatus !== 'completed' && t.bookingStatus !== 'cancelled')
    .forEach((trip) => {
      (trip.departureDates || []).forEach((d) => {
        const parsed = new Date(d);
        departureItems.push({
          trip,
          departureDate: d,
          parsedDate: isNaN(parsed.getTime()) ? new Date('2099-01-01') : parsed
        });
      });
    });

  // Sort chronologically
  departureItems.sort((a, b) => a.parsedDate.getTime() - b.parsedDate.getTime());

  const upcomingList = departureItems.slice(0, 4);

  if (upcomingList.length === 0) return null;

  return (
    <section className="py-16 bg-stone-900/60 border-y border-stone-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-1">
              <Calendar className="w-3.5 h-3.5" />
              <span>Upcoming Batches</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              Next Scheduled Departures
            </h2>
          </div>
          <button
            onClick={onViewCalendar}
            className="text-xs sm:text-sm font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1.5 self-start sm:self-center"
          >
            <span>View Full Departures Calendar</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Departure cards strip */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {upcomingList.map((item, idx) => {
            const { trip, departureDate } = item;
            const whatsappUrl = generateTripWhatsAppUrl(
              settings.whatsappNumber,
              trip.title,
              departureDate,
              trip.pricePerPerson,
              settings.defaultCurrency || '₹'
            );

            return (
              <div
                key={`${trip.id}-${departureDate}-${idx}`}
                className="bg-stone-900 border border-stone-800 rounded-xl p-4 flex flex-col justify-between hover:border-amber-500/40 transition-all hover:shadow-lg group"
              >
                <div>
                  {/* Date badge */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="bg-amber-500/10 border border-amber-500/30 text-amber-300 font-bold text-xs px-2.5 py-1 rounded-md">
                      📅 {departureDate}
                    </span>
                    <span className="text-[11px] font-medium text-stone-400">
                      {trip.durationDays}D / {trip.durationNights}N
                    </span>
                  </div>

                  {/* Title & destination */}
                  <h4
                    onClick={() => onSelectTrip(trip)}
                    className="font-serif text-base font-bold text-white group-hover:text-amber-400 cursor-pointer line-clamp-1 transition-colors"
                  >
                    {trip.title}
                  </h4>
                  <p className="text-xs text-stone-400 flex items-center gap-1 mt-1 truncate">
                    <MapPin className="w-3 h-3 text-stone-500" />
                    <span>{trip.destination}</span>
                  </p>
                </div>

                {/* Price & action */}
                <div className="pt-3 mt-3 border-t border-stone-800 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-stone-500 block">From</span>
                    <span className="font-bold text-sm text-stone-200">
                      {settings.defaultCurrency || '₹'}{trip.pricePerPerson.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onSelectTrip(trip)}
                      className="text-xs bg-stone-800 hover:bg-stone-700 text-stone-300 px-2.5 py-1.5 rounded-lg transition-colors"
                    >
                      Details
                    </button>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg transition-colors"
                      title="Ask on WhatsApp"
                    >
                      <MessageCircle className="w-3.5 h-3.5 fill-white" />
                    </a>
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
