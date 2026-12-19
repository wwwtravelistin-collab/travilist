import React, { useState } from 'react';
import { Search, MapPin, Calendar, Clock, IndianRupee, ArrowRight } from 'lucide-react';
import { useTravel } from '../../context/TravelContext';

interface TripSearchBarProps {
  onSearch: (params: {
    destination?: string;
    month?: string;
    duration?: string;
    maxBudget?: number;
  }) => void;
}

export const TripSearchBar: React.FC<TripSearchBarProps> = ({ onSearch }) => {
  const { destinations, settings } = useTravel();

  const [selectedDest, setSelectedDest] = useState('');
  const [selectedMonth, setSelectedMonth] = useState('');
  const [selectedDuration, setSelectedDuration] = useState('');
  const [maxBudget, setMaxBudget] = useState<number>(50000);

  const months = [
    { label: 'Any Month', value: '' },
    { label: 'Nov 2026', value: '2026-11' },
    { label: 'Dec 2026', value: '2026-12' },
    { label: 'Jan 2027', value: '2027-01' },
    { label: 'Feb 2027', value: '2027-02' },
    { label: 'Mar 2027', value: '2027-03' }
  ];

  const durations = [
    { label: 'Any Duration', value: '' },
    { label: '3 - 5 Days', value: 'short' },
    { label: '6 - 8 Days', value: 'medium' },
    { label: '9+ Days', value: 'long' }
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({
      destination: selectedDest || undefined,
      month: selectedMonth || undefined,
      duration: selectedDuration || undefined,
      maxBudget: maxBudget < 50000 ? maxBudget : undefined
    });
  };

  return (
    <div className="relative -mt-10 sm:-mt-14 z-30 max-w-6xl mx-auto px-4 sm:px-6">
      <div className="bg-stone-900/95 border border-stone-800 rounded-2xl sm:rounded-3xl shadow-2xl backdrop-blur-xl p-4 sm:p-6 text-stone-100">
        <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-center">
          {/* Destination */}
          <div className="space-y-1 sm:border-r sm:border-stone-800 sm:pr-4">
            <label className="flex items-center gap-1.5 text-xs font-semibold text-amber-400 uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5" />
              <span>Destination</span>
            </label>
            <select
              value={selectedDest}
              onChange={(e) => setSelectedDest(e.target.value)}
              className="w-full bg-transparent text-stone-100 font-medium text-sm focus:outline-none cursor-pointer py-1"
            >
              <option value="" className="bg-stone-900 text-stone-200">Where to next? (All)</option>
              {destinations.map((d) => (
                <option key={d.id} value={d.name} className="bg-stone-900 text-stone-200">
                  {d.name}
                </option>
              ))}
            </select>
          </div>

          {/* Month */}
          <div className="space-y-1 sm:border-r sm:border-stone-800 sm:pr-4">
            <label className="flex items-center gap-1.5 text-xs font-semibold text-amber-400 uppercase tracking-wider">
              <Calendar className="w-3.5 h-3.5" />
              <span>Travel Month</span>
            </label>
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="w-full bg-transparent text-stone-100 font-medium text-sm focus:outline-none cursor-pointer py-1"
            >
              {months.map((m) => (
                <option key={m.value} value={m.value} className="bg-stone-900 text-stone-200">
                  {m.label}
                </option>
              ))}
            </select>
          </div>

          {/* Duration */}
          <div className="space-y-1 lg:border-r lg:border-stone-800 lg:pr-4">
            <label className="flex items-center gap-1.5 text-xs font-semibold text-amber-400 uppercase tracking-wider">
              <Clock className="w-3.5 h-3.5" />
              <span>Trip Duration</span>
            </label>
            <select
              value={selectedDuration}
              onChange={(e) => setSelectedDuration(e.target.value)}
              className="w-full bg-transparent text-stone-100 font-medium text-sm focus:outline-none cursor-pointer py-1"
            >
              {durations.map((d) => (
                <option key={d.value} value={d.value} className="bg-stone-900 text-stone-200">
                  {d.label}
                </option>
              ))}
            </select>
          </div>

          {/* Submit Search button */}
          <div className="pt-2 sm:pt-0">
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold py-3 px-6 rounded-xl shadow-lg shadow-amber-500/20 transition-all hover:scale-[1.02] active:scale-[0.98] text-sm"
            >
              <Search className="w-4 h-4" />
              <span>Find Journeys</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
