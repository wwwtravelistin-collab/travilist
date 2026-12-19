import React, { useState } from 'react';
import { HeroBanner } from '../components/home/HeroBanner';
import { TripSearchBar } from '../components/home/TripSearchBar';
import { FeaturedTrips } from '../components/home/FeaturedTrips';
import { UpcomingDeparturesStrip } from '../components/home/UpcomingDeparturesStrip';
import { PopularDestinations } from '../components/home/PopularDestinations';
import { WhyChooseUs } from '../components/home/WhyChooseUs';
import { InstagramGallery } from '../components/home/InstagramGallery';
import { FaqSection } from '../components/home/FaqSection';
import { InquiryModal } from '../components/common/InquiryModal';
import { Trip } from '../types/travel';
import { MessageCircle, Compass, ArrowRight, Shield, Award, Users } from 'lucide-react';
import { useTravel } from '../context/TravelContext';
import { generateGeneralWhatsAppUrl } from '../lib/whatsapp';

interface HomePageProps {
  navigate: (path: string) => void;
  onSelectTrip: (trip: Trip) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ navigate, onSelectTrip }) => {
  const { settings } = useTravel();
  const [inquiryModalTrip, setInquiryModalTrip] = useState<Trip | null>(null);
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);

  const handleSearch = (params: {
    destination?: string;
    month?: string;
    duration?: string;
    maxBudget?: number;
  }) => {
    const searchParams = new URLSearchParams();
    if (params.destination) searchParams.set('destination', params.destination);
    if (params.month) searchParams.set('month', params.month);
    if (params.duration) searchParams.set('duration', params.duration);
    if (params.maxBudget) searchParams.set('budget', params.maxBudget.toString());

    navigate(`/explore?${searchParams.toString()}`);
  };

  const handleDestinationSelect = (destName: string) => {
    navigate(`/explore?destination=${encodeURIComponent(destName)}`);
  };

  const handleQuickInquire = (trip: Trip) => {
    setInquiryModalTrip(trip);
    setIsInquiryOpen(true);
  };

  const whatsappUrl = generateGeneralWhatsAppUrl(settings.whatsappNumber, settings.brandName);

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col">
      {/* Hero Banner Carousel */}
      <HeroBanner navigate={navigate} />

      {/* Trip Search Bar overlay */}
      <TripSearchBar onSearch={handleSearch} />

      {/* Featured Expeditions */}
      <FeaturedTrips
        onSelectTrip={onSelectTrip}
        onExploreAll={() => navigate('/explore')}
        onQuickInquire={handleQuickInquire}
      />

      {/* Upcoming Departures Strip */}
      <UpcomingDeparturesStrip
        onSelectTrip={onSelectTrip}
        onViewCalendar={() => navigate('/upcoming')}
      />

      {/* Popular Destinations Cards */}
      <PopularDestinations
        onSelectDestination={handleDestinationSelect}
        onExploreAll={() => navigate('/destinations')}
      />

      {/* Why Choose The Travelist */}
      <WhyChooseUs />

      {/* Visual Community Gallery (Instagram @thetravelist.in style) */}
      <InstagramGallery />

      {/* Callout / Direct WhatsApp Booking Banner */}
      <section className="py-20 bg-gradient-to-br from-stone-900 via-stone-950 to-stone-900 border-t border-stone-800 text-stone-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
            <Compass className="w-4 h-4" />
            <span>Custom Group Departures & Private Expeditions</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight">
            Ready for an Unscripted Adventure?
          </h2>

          <p className="text-stone-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Whether you want to join an upcoming small-group batch or customize a private road trip with your friends, our expedition team is ready to help you map it out.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-7 py-4 rounded-xl shadow-xl shadow-emerald-950/60 transition-all hover:scale-105 active:scale-95 text-sm"
            >
              <MessageCircle className="w-5 h-5 fill-white" />
              <span>Connect on Official WhatsApp</span>
            </a>

            <button
              onClick={() => {
                setInquiryModalTrip(null);
                setIsInquiryOpen(true);
              }}
              className="flex items-center gap-2 bg-stone-900 hover:bg-stone-800 border border-stone-700 text-stone-200 font-bold px-7 py-4 rounded-xl transition-all hover:scale-105 text-sm"
            >
              <span>Submit Inquiry Online</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <FaqSection />

      {/* Inquiry Modal */}
      <InquiryModal
        isOpen={isInquiryOpen}
        onClose={() => setIsInquiryOpen(false)}
        trip={inquiryModalTrip}
      />
    </div>
  );
};
