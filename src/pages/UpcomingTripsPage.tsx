import React, { useState, useMemo } from 'react';
import { Calendar, Clock, MapPin, MessageCircle, ArrowRight, LayoutList, CalendarRange, Filter } from 'lucide-react';
import { useTravel } from '../context/TravelContext';
import { Trip } from '../types/travel';
import { generateTripWhatsAppUrl } from '../lib/whatsapp';
import { InquiryModal } from '../components/common/InquiryModal';

interface UpcomingTripsPageProps {
  onSelectTrip: (trip: Trip) => void;
}

export const UpcomingTripsPage: React.FC<UpcomingTripsPageProps> = ({ onSelectTrip }) => {
  const { publishedTrips, destinations, settings } = useTravel();

  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');
  const [selectedMonth, setSelectedMonth] = useState<string>('');
  const [selectedDestination, setSelectedDestination] = useState<string>('');
  const [inquiryTrip, setInquiryTrip] = useState<{ trip: Trip; date: string } | null>(null);

  // Extract all valid upcoming departures
  const allDepartures = useMemo(() => {
    const list: Array<{
      trip: Trip;
      date: string;
      parsedDate: Date;
      monthKey: string;
      monthLabel: string;
    }> = [];

    publishedTrips
      .filter((t) => t.bookingStatus !== 'completed' && t.bookingStatus !== 'cancelled')
      .forEach((trip) => {
        (trip.departureDates || []).forEach((d) => {
          const parsed = new Date(d);
          const validDate = isNaN(parsed.getTime()) ? new Date('2026-11-01') : parsed;
          const monthKey = `${validDate.getFullYear()}-${String(validDate.getMonth() + 1).padStart(2, '0')}`;
          const monthLabel = validDate.toLocaleString('default', { month: 'long', year: 'numeric' });

          list.push({
            trip,
            date: d,
            parsedDate: validDate,
            monthKey,
            monthLabel
          });
        });
      });

    // Sort chronologically
    return list.sort((a, b) => a.parsedDate.getTime() - b.parsedDate.getTime());
  }, [publishedTrips]);

  // Unique months available
  const availableMonths = useMemo(() => {
    const map = new Map<string, string>();
    allDepartures.forEach((item) => {
      if (!map.has(item.monthKey)) {
        map.set(item.monthKey, item.monthLabel);
      }
    });
    return Array.from(map.entries()).map(([k, label]) => ({ key: k, label }));
  }, [allDepartures]);

  // Filtered departures
  const filteredDepartures = useMemo(() => {
    return allDepartures.filter((item) => {
      if (selectedMonth && item.monthKey !== selectedMonth) return false;
      if (selectedDestination && !item.trip.destination.toLowerCase().includes(selectedDestination.toLowerCase())) {
        return false;
      }
      return true;
    });
  }, [allDepartures, selectedMonth, selectedDestination]);

  // Group by month for Calendar view
  const groupedByMonth = useMemo(() => {
    const groups: Record<string, typeof filteredDepartures> = {};
    filteredDepartures.forEach((item) => {
      if (!groups[item.monthLabel]) groups[item.monthLabel] = [];
      groups[item.monthLabel].push(item);
    });
    return groups;
  }, [filteredDepartures]);

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-2 block">
              2026 - 2027 Batches
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
              Upcoming Trips Calendar
            </h1>
            <p className="text-stone-400 text-sm sm:text-base mt-2 max-w-xl">
              Chronological departure schedule across the Himalayas, Northeast, Rajasthan, and International circuits.
            </p>
          </div>

          {/* View Mode Toggle */}
          <div className="bg-stone-900 border border-stone-800 p-1.5 rounded-xl flex items-center gap-1 self-start md:self-auto">
            <button
              onClick={() => setViewMode('list')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                viewMode === 'list' ? 'bg-amber-400 text-stone-950 font-bold' : 'text-stone-400 hover:text-white'
              }`}
            >
              <LayoutList className="w-3.5 h-3.5" />
              <span>List View</span>
            </button>
            <button
              onClick={() => setViewMode('calendar')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                viewMode === 'calendar' ? 'bg-amber-400 text-stone-950 font-bold' : 'text-stone-400 hover:text-white'
              }`}
            >
              <CalendarRange className="w-3.5 h-3.5" />
              <span>Month View</span>
            </button>
          </div>
        </div>

        {/* Filters bar */}
        <div className="bg-stone-900 border border-stone-800 rounded-2xl p-4 shadow-xl flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <Filter className="w-3.5 h-3.5 text-amber-400" />
              <span className="text-stone-300 font-medium">Filter by:</span>
            </div>

            {/* Month Filter */}
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-stone-200 focus:outline-none focus:border-amber-400 cursor-pointer"
            >
              <option value="">All Months</option>
              {availableMonths.map((m) => (
                <option key={m.key} value={m.key}>
                  {m.label}
                </option>
              ))}
            </select>

            {/* Destination Filter */}
            <select
              value={selectedDestination}
              onChange={(e) => setSelectedDestination(e.target.value)}
              className="bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-stone-200 focus:outline-none focus:border-amber-400 cursor-pointer"
            >
              <option value="">All Destinations</option>
              {destinations.map((d) => (
                <option key={d.id} value={d.name}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>

          <span className="text-stone-400">
            Found <strong className="text-stone-200">{filteredDepartures.length}</strong> upcoming departures
          </span>
        </div>

        {/* Content Views */}
        {filteredDepartures.length === 0 ? (
          <div className="bg-stone-900 border border-stone-800 rounded-2xl p-12 text-center text-stone-400 space-y-3">
            <Calendar className="w-12 h-12 text-stone-600 mx-auto" />
            <h3 className="font-serif text-lg font-bold text-white">No departures matching filters</h3>
            <p className="text-xs">Try selecting a different travel month or clear the destination filter.</p>
          </div>
        ) : viewMode === 'list' ? (
          /* List View */
          <div className="space-y-4">
            {filteredDepartures.map((item, idx) => {
              const { trip, date } = item;
              const whatsappUrl = generateTripWhatsAppUrl(
                settings.whatsappNumber,
                trip.title,
                date,
                trip.pricePerPerson,
                settings.defaultCurrency || '₹'
              );

              return (
                <div
                  key={`${trip.id}-${date}-${idx}`}
                  className="bg-stone-900 border border-stone-800 rounded-2xl p-5 hover:border-amber-500/40 transition-all flex flex-col md:flex-row md:items-center justify-between gap-5 group"
                >
                  {/* Left: Date & Image */}
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-stone-950 shrink-0">
                      <img
                        src={trip.coverImage}
                        alt={trip.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="bg-amber-500/10 border border-amber-500/30 text-amber-300 font-bold text-xs px-2.5 py-0.5 rounded-lg">
                          📅 {date}
                        </span>
                        <span className="text-[11px] text-stone-400">
                          {trip.durationDays}D / {trip.durationNights}N
                        </span>
                        {trip.bookingStatus === 'limited' && (
                          <span className="text-[10px] bg-rose-500/20 text-rose-300 border border-rose-500/30 px-2 py-0.5 rounded">
                            Few Seats
                          </span>
                        )}
                      </div>

                      <h3
                        onClick={() => onSelectTrip(trip)}
                        className="font-serif text-lg font-bold text-white group-hover:text-amber-400 cursor-pointer transition-colors"
                      >
                        {trip.title}
                      </h3>

                      <p className="text-xs text-stone-400 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-stone-500" />
                        <span>{trip.destination}</span>
                        <span className="mx-1">•</span>
                        <span>Starts: {trip.departurePoint || 'Delhi'}</span>
                      </p>
                    </div>
                  </div>

                  {/* Right: Price & Buttons */}
                  <div className="flex items-center justify-between md:justify-end gap-6 pt-3 md:pt-0 border-t md:border-t-0 border-stone-800">
                    <div>
                      <span className="text-[10px] text-stone-500 block">Starting Price</span>
                      <span className="font-serif text-xl font-bold text-amber-400">
                        {settings.defaultCurrency || '₹'}{trip.pricePerPerson.toLocaleString('en-IN')}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onSelectTrip(trip)}
                        className="text-xs bg-stone-800 hover:bg-stone-700 text-stone-200 font-semibold px-4 py-2.5 rounded-xl transition-all"
                      >
                        View Itinerary
                      </button>

                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow-md transition-all"
                      >
                        <MessageCircle className="w-4 h-4 fill-white" />
                        <span>Ask on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* Month View */
          <div className="space-y-10">
            {Object.entries(groupedByMonth).map(([monthTitle, items]) => (
              <div key={monthTitle} className="space-y-4">
                <h3 className="font-serif text-2xl font-bold text-amber-400 border-b border-stone-800 pb-2">
                  {monthTitle} ({items.length} departures)
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {items.map((item, idx) => {
                    const { trip, date } = item;
                    const whatsappUrl = generateTripWhatsAppUrl(
                      settings.whatsappNumber,
                      trip.title,
                      date,
                      trip.pricePerPerson,
                      settings.defaultCurrency || '₹'
                    );

                    return (
                      <div
                        key={`${trip.id}-${date}-${idx}`}
                        className="bg-stone-900 border border-stone-800 rounded-xl p-4 flex flex-col justify-between hover:border-amber-500/40 transition-all group"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-emerald-300 bg-emerald-500/10 px-2 py-0.5 rounded">
                              📅 {date}
                            </span>
                            <span className="text-stone-400 font-medium">
                              {trip.durationDays}D / {trip.durationNights}N
                            </span>
                          </div>

                          <h4
                            onClick={() => onSelectTrip(trip)}
                            className="font-serif text-base font-bold text-white group-hover:text-amber-400 cursor-pointer line-clamp-1"
                          >
                            {trip.title}
                          </h4>

                          <p className="text-xs text-stone-400 flex items-center gap-1 truncate">
                            <MapPin className="w-3 h-3 text-stone-500" />
                            <span>{trip.destination}</span>
                          </p>
                        </div>

                        <div className="pt-3 mt-3 border-t border-stone-800 flex items-center justify-between">
                          <span className="font-bold text-sm text-stone-200">
                            {settings.defaultCurrency || '₹'}{trip.pricePerPerson.toLocaleString('en-IN')}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() => onSelectTrip(trip)}
                              className="text-xs bg-stone-800 hover:bg-stone-700 text-stone-300 px-2.5 py-1.5 rounded-lg"
                            >
                              Itinerary
                            </button>
                            <a
                              href={whatsappUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg"
                              title="WhatsApp Chat"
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
            ))}
          </div>
        )}
      </div>

      {/* Inquiry Modal */}
      {inquiryTrip && (
        <InquiryModal
          isOpen={true}
          onClose={() => setInquiryTrip(null)}
          trip={inquiryTrip.trip}
          defaultDate={inquiryTrip.date}
        />
      )}
    </div>
  );
};
