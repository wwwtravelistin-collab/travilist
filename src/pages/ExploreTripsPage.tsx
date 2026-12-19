import React, { useState, useMemo, useEffect } from 'react';
import { Search, Filter, SlidersHorizontal, MapPin, X, RotateCcw, Calendar, IndianRupee, Layers } from 'lucide-react';
import { useTravel } from '../context/TravelContext';
import { TripCard } from '../components/trips/TripCard';
import { Trip } from '../types/travel';
import { InquiryModal } from '../components/common/InquiryModal';

interface ExploreTripsPageProps {
  onSelectTrip: (trip: Trip) => void;
  initialParams?: URLSearchParams;
}

export const ExploreTripsPage: React.FC<ExploreTripsPageProps> = ({
  onSelectTrip,
  initialParams
}) => {
  const { publishedTrips, destinations, categories, settings } = useTravel();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDestination, setSelectedDestination] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [travelType, setTravelType] = useState<'all' | 'domestic' | 'international'>('all');
  const [selectedDuration, setSelectedDuration] = useState<string>('');
  const [maxBudget, setMaxBudget] = useState<number>(60000);
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price_low' | 'price_high' | 'duration'>('featured');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const [inquiryModalTrip, setInquiryModalTrip] = useState<Trip | null>(null);
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);

  // Sync initial query params if passed from homepage
  useEffect(() => {
    if (initialParams) {
      const dest = initialParams.get('destination');
      const cat = initialParams.get('category');
      const dur = initialParams.get('duration');
      const budget = initialParams.get('budget');

      if (dest) setSelectedDestination(dest);
      if (cat) setSelectedCategory(cat);
      if (dur) setSelectedDuration(dur);
      if (budget) setMaxBudget(Number(budget));
    }
  }, [initialParams]);

  // Filtered trips
  const filteredTrips = useMemo(() => {
    return publishedTrips.filter((trip) => {
      // 1. Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = trip.title.toLowerCase().includes(q);
        const matchesDest = trip.destination.toLowerCase().includes(q);
        const matchesDesc = trip.shortDescription.toLowerCase().includes(q);
        const matchesCat = trip.category.toLowerCase().includes(q);
        if (!matchesTitle && !matchesDest && !matchesDesc && !matchesCat) return false;
      }

      // 2. Destination
      if (selectedDestination && trip.destination !== selectedDestination) {
        if (!trip.destination.toLowerCase().includes(selectedDestination.toLowerCase())) {
          return false;
        }
      }

      // 3. Category
      if (selectedCategory && trip.category !== selectedCategory) {
        return false;
      }

      // 4. Domestic / International
      if (travelType === 'domestic' && trip.isInternational) return false;
      if (travelType === 'international' && !trip.isInternational) return false;

      // 5. Duration
      if (selectedDuration === 'short' && (trip.durationDays < 3 || trip.durationDays > 5)) return false;
      if (selectedDuration === 'medium' && (trip.durationDays < 6 || trip.durationDays > 8)) return false;
      if (selectedDuration === 'long' && trip.durationDays < 9) return false;

      // 6. Budget
      if (trip.pricePerPerson > maxBudget) return false;

      // 7. Status
      if (selectedStatus === 'open' && trip.bookingStatus !== 'open' && trip.bookingStatus !== 'limited') return false;
      if (selectedStatus === 'sold_out' && trip.bookingStatus !== 'sold_out') return false;
      if (selectedStatus === 'completed' && trip.bookingStatus !== 'completed') return false;

      return true;
    });
  }, [
    publishedTrips,
    searchQuery,
    selectedDestination,
    selectedCategory,
    travelType,
    selectedDuration,
    maxBudget,
    selectedStatus
  ]);

  // Sorted trips
  const sortedTrips = useMemo(() => {
    const list = [...filteredTrips];
    switch (sortBy) {
      case 'price_low':
        return list.sort((a, b) => a.pricePerPerson - b.pricePerPerson);
      case 'price_high':
        return list.sort((a, b) => b.pricePerPerson - a.pricePerPerson);
      case 'duration':
        return list.sort((a, b) => b.durationDays - a.durationDays);
      case 'featured':
      default:
        return list.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
    }
  }, [filteredTrips, sortBy]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedDestination('');
    setSelectedCategory('');
    setTravelType('all');
    setSelectedDuration('');
    setMaxBudget(60000);
    setSelectedStatus('all');
    setSortBy('featured');
  };

  const handleQuickInquire = (trip: Trip) => {
    setInquiryModalTrip(trip);
    setIsInquiryOpen(true);
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10 text-center sm:text-left">
          <span className="text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2 block">
            Curated Itineraries
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Explore All Expeditions
          </h1>
          <p className="text-stone-400 text-sm sm:text-base mt-2 max-w-2xl">
            Discover upcoming small-group road trips, Himalayan mountain circuits, and unscripted offbeat getaways.
          </p>
        </div>

        {/* Top Search & Filter Bar */}
        <div className="bg-stone-900 border border-stone-800 rounded-2xl p-4 mb-8 shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Keyword Search */}
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by trip, pass, or destination..."
              className="w-full bg-stone-800 border border-stone-700 rounded-xl pl-10 pr-4 py-2 text-sm text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-400"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-2.5 text-stone-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Quick Segment buttons */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            <div className="bg-stone-800 p-1 rounded-xl flex items-center gap-1 border border-stone-700/80">
              <button
                onClick={() => setTravelType('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  travelType === 'all' ? 'bg-amber-400 text-stone-950 font-bold' : 'text-stone-300 hover:text-white'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setTravelType('domestic')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  travelType === 'domestic' ? 'bg-amber-400 text-stone-950 font-bold' : 'text-stone-300 hover:text-white'
                }`}
              >
                Domestic
              </button>
              <button
                onClick={() => setTravelType('international')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  travelType === 'international' ? 'bg-amber-400 text-stone-950 font-bold' : 'text-stone-300 hover:text-white'
                }`}
              >
                International
              </button>
            </div>

            {/* Mobile filter toggle */}
            <button
              onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
              className="lg:hidden flex items-center gap-2 bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-medium px-3.5 py-2 rounded-xl border border-stone-700"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters</span>
            </button>

            {/* Sort selector */}
            <div className="flex items-center gap-1 text-xs">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-stone-200 focus:outline-none focus:border-amber-400 cursor-pointer"
              >
                <option value="featured">Featured First</option>
                <option value="price_low">Price: Low to High</option>
                <option value="price_high">Price: High to Low</option>
                <option value="duration">Duration: Longest</option>
              </select>
            </div>
          </div>
        </div>

        {/* Layout: Sidebar + Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Desktop Filter Sidebar (and Mobile Drawer) */}
          <div
            className={`lg:block ${
              mobileFilterOpen ? 'block' : 'hidden'
            } space-y-6 bg-stone-900 border border-stone-800 rounded-2xl p-6 h-fit shadow-xl`}
          >
            <div className="flex items-center justify-between pb-3 border-b border-stone-800">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2">
                <Filter className="w-4 h-4 text-amber-400" />
                <span>Filter Journeys</span>
              </h3>
              <button
                onClick={handleResetFilters}
                className="text-xs text-stone-400 hover:text-amber-400 flex items-center gap-1"
                title="Reset all filters"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            </div>

            {/* Destination Filter */}
            <div>
              <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider mb-2">
                Destination
              </label>
              <select
                value={selectedDestination}
                onChange={(e) => setSelectedDestination(e.target.value)}
                className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-xs text-stone-200 focus:outline-none focus:border-amber-400 cursor-pointer"
              >
                <option value="">All Destinations</option>
                {destinations.map((d) => (
                  <option key={d.id} value={d.name}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider mb-2">
                Expedition Style
              </label>
              <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                <button
                  type="button"
                  onClick={() => setSelectedCategory('')}
                  className={`w-full text-left text-xs px-2.5 py-1.5 rounded-lg transition-colors ${
                    selectedCategory === ''
                      ? 'bg-amber-500/20 text-amber-300 font-semibold'
                      : 'text-stone-400 hover:bg-stone-800 hover:text-stone-200'
                  }`}
                >
                  All Styles
                </button>
                {categories.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedCategory(c.name)}
                    className={`w-full text-left text-xs px-2.5 py-1.5 rounded-lg transition-colors truncate ${
                      selectedCategory === c.name
                        ? 'bg-amber-500/20 text-amber-300 font-semibold'
                        : 'text-stone-400 hover:bg-stone-800 hover:text-stone-200'
                    }`}
                  >
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Duration Filter */}
            <div>
              <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider mb-2">
                Duration
              </label>
              <div className="grid grid-cols-3 gap-1.5 text-xs">
                {[
                  { label: 'All', val: '' },
                  { label: '3-5 D', val: 'short' },
                  { label: '6-8 D', val: 'medium' },
                  { label: '9+ D', val: 'long' }
                ].map((item) => (
                  <button
                    key={item.val}
                    type="button"
                    onClick={() => setSelectedDuration(item.val)}
                    className={`py-1.5 rounded-lg border text-center transition-all ${
                      selectedDuration === item.val
                        ? 'border-amber-400 bg-amber-400/20 text-amber-300 font-semibold'
                        : 'border-stone-700 bg-stone-800/60 text-stone-400 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Budget Range Filter */}
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-stone-300 uppercase tracking-wider mb-2">
                <span>Budget Max</span>
                <span className="text-amber-400 font-bold">
                  {settings.defaultCurrency || '₹'}{maxBudget.toLocaleString('en-IN')}
                </span>
              </div>
              <input
                type="range"
                min={15000}
                max={60000}
                step={2500}
                value={maxBudget}
                onChange={(e) => setMaxBudget(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
              <div className="flex items-center justify-between text-[10px] text-stone-500 mt-1">
                <span>₹15,000</span>
                <span>₹60,000+</span>
              </div>
            </div>

            {/* Booking Status Filter */}
            <div>
              <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider mb-2">
                Status
              </label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-xs text-stone-200 focus:outline-none focus:border-amber-400 cursor-pointer"
              >
                <option value="all">All Trips</option>
                <option value="open">Open / Few Seats Left</option>
                <option value="sold_out">Sold Out</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>

          {/* Trips Grid */}
          <div className="lg:col-span-3 space-y-6">
            <div className="flex items-center justify-between text-xs text-stone-400">
              <span>
                Showing <strong className="text-stone-200">{sortedTrips.length}</strong> of {publishedTrips.length} published expeditions
              </span>
              {(searchQuery || selectedDestination || selectedCategory || travelType !== 'all' || selectedDuration || maxBudget < 60000) && (
                <button
                  onClick={handleResetFilters}
                  className="text-amber-400 hover:underline"
                >
                  Clear Active Filters
                </button>
              )}
            </div>

            {sortedTrips.length === 0 ? (
              <div className="bg-stone-900 border border-stone-800 rounded-2xl p-12 text-center space-y-4">
                <div className="w-16 h-16 bg-stone-800 rounded-full flex items-center justify-center mx-auto text-stone-500">
                  <Search className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-xl font-bold text-white">No Expeditions Matched</h3>
                <p className="text-xs sm:text-sm text-stone-400 max-w-md mx-auto">
                  We couldn't find any published journeys matching your selected filters. Try broadening your budget, duration, or search keyword.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs px-5 py-2.5 rounded-xl transition-all"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {sortedTrips.map((trip) => (
                  <TripCard
                    key={trip.id}
                    trip={trip}
                    onSelect={onSelectTrip}
                    onQuickInquire={handleQuickInquire}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Inquiry Modal */}
      <InquiryModal
        isOpen={isInquiryOpen}
        onClose={() => setIsInquiryOpen(false)}
        trip={inquiryModalTrip}
      />
    </div>
  );
};
