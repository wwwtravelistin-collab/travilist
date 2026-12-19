import React, { useState } from 'react';
import {
  MapPin,
  Calendar,
  Clock,
  Users,
  Compass,
  Check,
  X,
  MessageCircle,
  Share2,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  Info,
  HelpCircle,
  AlertCircle
} from 'lucide-react';
import { Trip } from '../types/travel';
import { useTravel } from '../context/TravelContext';
import { ItineraryTimeline } from '../components/trips/ItineraryTimeline';
import { InquiryModal } from '../components/common/InquiryModal';
import { generateTripWhatsAppUrl } from '../lib/whatsapp';

interface TripDetailsPageProps {
  trip: Trip;
  onBack: () => void;
  onSelectTrip: (trip: Trip) => void;
}

export const TripDetailsPage: React.FC<TripDetailsPageProps> = ({
  trip,
  onBack,
  onSelectTrip
}) => {
  const { publishedTrips, settings } = useTravel();

  const [selectedDate, setSelectedDate] = useState<string>(
    trip.departureDates && trip.departureDates.length > 0 ? trip.departureDates[0] : ''
  );
  const [selectedPackageId, setSelectedPackageId] = useState<string>(
    trip.packageOptions && trip.packageOptions.length > 0 ? trip.packageOptions[0].id : ''
  );
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [isInquiryModalOpen, setIsInquiryModalOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Combine cover image and gallery
  const allImages = [trip.coverImage, ...(trip.gallery || [])].filter(Boolean);

  // Current package or standard price
  const activePackage = trip.packageOptions?.find((p) => p.id === selectedPackageId);
  const currentPrice = activePackage ? activePackage.price : trip.pricePerPerson;

  // Prefilled WhatsApp URL according to prompt specs
  const whatsappUrl = generateTripWhatsAppUrl(
    settings.whatsappNumber,
    trip.title,
    selectedDate || undefined,
    currentPrice,
    settings.defaultCurrency || '₹'
  );

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${trip.title} | ${settings.brandName}`,
        text: `Check out this expedition: ${trip.title}`,
        url: window.location.href
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  // Similar trips (same category or destination, excluding current)
  const similarTrips = publishedTrips
    .filter(
      (t) =>
        t.id !== trip.id &&
        (t.category === trip.category || t.destination === trip.destination)
    )
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Navigation Breadcrumb & Back */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-stone-300 hover:text-white bg-stone-900 border border-stone-800 px-3.5 py-2 rounded-xl transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back to Expeditions</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 text-xs text-stone-300 hover:text-white bg-stone-900 border border-stone-800 px-3 py-2 rounded-xl transition-colors"
              title="Share Trip URL"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>{copiedLink ? 'Link Copied!' : 'Share Itinerary'}</span>
            </button>
          </div>
        </div>

        {/* Hero Title Section */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="bg-amber-500/10 border border-amber-500/30 text-amber-400 font-semibold text-xs px-3 py-1 rounded-full">
              {trip.category}
            </span>
            {trip.isInternational && (
              <span className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-semibold text-xs px-3 py-1 rounded-full">
                International
              </span>
            )}
            <span className="text-stone-400 text-xs flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-amber-500" />
              <span>{trip.destination}</span>
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
            {trip.h1Heading || trip.title}
          </h1>

          <p className="text-stone-300 text-sm sm:text-base max-w-3xl leading-relaxed">
            {trip.shortDescription}
          </p>
        </div>

        {/* Gallery Section */}
        <div className="space-y-3">
          {/* Main Large Image */}
          <div className="relative aspect-[16/9] sm:aspect-[21/9] rounded-2xl overflow-hidden bg-stone-900 border border-stone-800 group shadow-2xl">
            <img
              src={allImages[activeGalleryIndex] || trip.coverImage}
              alt={trip.imageAlt || `${trip.title} - ${trip.destination} tour package`}
              className="w-full h-full object-cover object-center transition-all duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent pointer-events-none" />

            <button
              onClick={() => setLightboxOpen(true)}
              className="absolute bottom-4 right-4 bg-stone-950/80 hover:bg-stone-900 border border-stone-700/80 text-white p-2.5 rounded-xl backdrop-blur-md transition-all"
              aria-label="View Fullscreen Photo"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>

          {/* Thumbnails row */}
          {allImages.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-thin">
              {allImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveGalleryIndex(idx)}
                  className={`relative w-24 h-16 sm:w-32 sm:h-20 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                    idx === activeGalleryIndex
                      ? 'border-amber-400 ring-2 ring-amber-400/30'
                      : 'border-stone-800 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`Thumb ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Key Quick Matrix Info Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 bg-stone-900/90 border border-stone-800 rounded-2xl p-4 sm:p-5 text-xs text-stone-300 shadow-xl">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-semibold text-stone-500 block">Duration</span>
            <span className="font-bold text-sm text-stone-100 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-emerald-400" />
              <span>{trip.durationDays}D / {trip.durationNights}N</span>
            </span>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] uppercase font-semibold text-stone-500 block">Starting Point</span>
            <span className="font-semibold text-stone-200 truncate block" title={trip.departurePoint}>
              {trip.departurePoint || 'To be announced'}
            </span>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] uppercase font-semibold text-stone-500 block">Difficulty</span>
            <span className="font-semibold text-amber-400 block">
              {trip.difficulty || 'Moderate'}
            </span>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] uppercase font-semibold text-stone-500 block">Group Size</span>
            <span className="font-semibold text-stone-200 block">
              {trip.seatCapacity ? `Max ${trip.seatCapacity} seats` : 'Small group (10-14)'}
            </span>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] uppercase font-semibold text-stone-500 block">Availability</span>
            <span className="font-semibold text-emerald-400 block">
              {trip.availableSeats !== undefined && trip.availableSeats > 0
                ? `${trip.availableSeats} seats remaining`
                : 'Batches Open'}
            </span>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] uppercase font-semibold text-stone-500 block">Starting Price</span>
            <span className="font-bold text-sm text-amber-400 block">
              {settings.defaultCurrency || '₹'}{trip.pricePerPerson.toLocaleString('en-IN')}
            </span>
          </div>
        </div>

        {/* Main Content Layout: Left Body (2/3) + Right Sticky Booking Box (1/3) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left Column: Itinerary, Details, Inclusions */}
          <div className="lg:col-span-2 space-y-12">
            {/* Overview / Story */}
            <div className="space-y-4">
              <h3 className="font-serif text-2xl font-bold text-white">
                About This Expedition
              </h3>
              <div className="prose prose-invert prose-stone max-w-none text-sm sm:text-base leading-relaxed text-stone-300 whitespace-pre-line">
                {trip.description}
              </div>
            </div>

            {/* Route Stops Strip */}
            {trip.routeStops && trip.routeStops.length > 0 && (
              <div className="space-y-3 bg-stone-900 border border-stone-800 rounded-2xl p-5">
                <h4 className="text-xs uppercase tracking-wider font-semibold text-amber-400 flex items-center gap-1.5">
                  <Compass className="w-4 h-4" />
                  <span>Expedition Route & Major Stops</span>
                </h4>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {trip.routeStops.map((stop, i) => (
                    <React.Fragment key={i}>
                      <span className="bg-stone-800 text-stone-200 px-3 py-1.5 rounded-lg text-xs font-medium border border-stone-700">
                        {stop}
                      </span>
                      {i < trip.routeStops.length - 1 && (
                        <span className="text-stone-500 text-xs font-bold">&rarr;</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>

                {trip.mapUrl && (
                  <div className="pt-2">
                    <a
                      href={trip.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-amber-400 hover:underline"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>View Route on Google Maps</span>
                    </a>
                  </div>
                )}
              </div>
            )}

            {/* Day-Wise Itinerary Timeline */}
            <ItineraryTimeline itinerary={trip.itinerary} />

            {/* Inclusions & Exclusions */}
            <div className="space-y-6">
              <h3 className="font-serif text-2xl font-bold text-white">
                What's Included & Excluded
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Inclusions */}
                <div className="bg-stone-900 border border-emerald-900/40 rounded-2xl p-5 sm:p-6 space-y-4">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>Inclusions</span>
                  </h4>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-stone-300">
                    {trip.inclusions && trip.inclusions.length > 0 ? (
                      trip.inclusions.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))
                    ) : (
                      <li className="text-stone-500 italic">Inclusions to be announced.</li>
                    )}
                  </ul>
                </div>

                {/* Exclusions */}
                <div className="bg-stone-900 border border-rose-900/40 rounded-2xl p-5 sm:p-6 space-y-4">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-rose-400 flex items-center gap-2">
                    <X className="w-4 h-4 text-rose-400" />
                    <span>Exclusions</span>
                  </h4>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-stone-300">
                    {trip.exclusions && trip.exclusions.length > 0 ? (
                      trip.exclusions.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <X className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))
                    ) : (
                      <li className="text-stone-500 italic">Standard exclusions apply.</li>
                    )}
                  </ul>
                </div>
              </div>
            </div>

            {/* Accommodation & Meals */}
            {(trip.accommodation || trip.meals) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {trip.accommodation && (
                  <div className="bg-stone-900 border border-stone-800 rounded-2xl p-5 space-y-2">
                    <h4 className="text-xs uppercase font-semibold text-amber-400">
                      Stay & Lodging
                    </h4>
                    <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                      {trip.accommodation}
                    </p>
                  </div>
                )}

                {trip.meals && (
                  <div className="bg-stone-900 border border-stone-800 rounded-2xl p-5 space-y-2">
                    <h4 className="text-xs uppercase font-semibold text-emerald-400">
                      Food & Meals
                    </h4>
                    <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                      {trip.meals}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Things to Carry */}
            {trip.thingsToCarry && (
              <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 space-y-3">
                <h3 className="font-serif text-xl font-bold text-white flex items-center gap-2">
                  <Info className="w-5 h-5 text-amber-400" />
                  <span>Essential Things to Carry</span>
                </h3>
                <p className="text-xs sm:text-sm text-stone-300 leading-relaxed whitespace-pre-line">
                  {trip.thingsToCarry}
                </p>
              </div>
            )}

            {/* Cancellation Policy */}
            <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 space-y-3">
              <h3 className="font-serif text-xl font-bold text-white flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <span>Cancellation & Refund Policy</span>
              </h3>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                {trip.cancellationPolicy ||
                  'Full refund if cancelled 30+ days prior to departure. 50% refund between 15-29 days. Non-refundable within 14 days of departure date.'}
              </p>
            </div>

            {/* Trip FAQs */}
            {trip.faqs && trip.faqs.length > 0 && (
              <div className="space-y-4">
                <h3 className="font-serif text-xl font-bold text-white flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-amber-400" />
                  <span>Trip Specific FAQs</span>
                </h3>
                <div className="space-y-3">
                  {trip.faqs.map((faq, idx) => (
                    <div
                      key={idx}
                      className="bg-stone-900 border border-stone-800 rounded-xl p-4 space-y-1.5"
                    >
                      <h4 className="font-semibold text-stone-100 text-sm">{faq.question}</h4>
                      <p className="text-xs text-stone-400 leading-relaxed">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Sticky Pricing & Inquiry Box */}
          <div className="space-y-6">
            <div className="sticky top-28 bg-stone-900 border border-stone-800 rounded-2xl p-6 shadow-2xl space-y-6">
              {/* Price header */}
              <div className="pb-4 border-b border-stone-800">
                <span className="text-xs text-stone-400 uppercase tracking-wider block">Price Per Person</span>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="font-serif text-3xl sm:text-4xl font-bold text-amber-400">
                    {settings.defaultCurrency || '₹'}{currentPrice.toLocaleString('en-IN')}
                  </span>
                  <span className="text-xs text-stone-400">/ traveler</span>
                </div>
              </div>

              {/* Package Options */}
              {trip.packageOptions && trip.packageOptions.length > 0 && (
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider">
                    Select Sharing Tier
                  </label>
                  <div className="space-y-2">
                    {trip.packageOptions.map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => setSelectedPackageId(opt.id)}
                        className={`w-full text-left p-3 rounded-xl border text-xs transition-all flex items-center justify-between ${
                          selectedPackageId === opt.id
                            ? 'border-amber-400 bg-amber-500/10 text-white font-semibold'
                            : 'border-stone-800 bg-stone-800/60 text-stone-300 hover:border-stone-700'
                        }`}
                      >
                        <div>
                          <span>{opt.name}</span>
                          {opt.description && (
                            <span className="text-[10px] text-stone-400 block font-normal">{opt.description}</span>
                          )}
                        </div>
                        <span className="font-bold text-amber-400 shrink-0">
                          {settings.defaultCurrency || '₹'}{opt.price.toLocaleString('en-IN')}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Upcoming Departure Dates Selector */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider">
                  Select Departure Batch
                </label>
                {trip.departureDates && trip.departureDates.length > 0 ? (
                  <div className="grid grid-cols-2 gap-2">
                    {trip.departureDates.map((dateStr) => (
                      <button
                        key={dateStr}
                        onClick={() => setSelectedDate(dateStr)}
                        className={`py-2 px-2.5 rounded-xl text-xs font-medium border text-center transition-all ${
                          selectedDate === dateStr
                            ? 'border-emerald-400 bg-emerald-500/20 text-emerald-300 font-bold'
                            : 'border-stone-800 bg-stone-800/60 text-stone-300 hover:border-stone-700'
                        }`}
                      >
                        📅 {dateStr}
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-stone-400 italic bg-stone-800/40 p-3 rounded-xl border border-stone-800">
                    Departure dates to be announced soon. Inquire below to get notified.
                  </p>
                )}
              </div>

              {/* WhatsApp Inquiry CTA */}
              <div className="space-y-3 pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-emerald-950/60 transition-all hover:scale-[1.02] active:scale-[0.98] text-sm"
                >
                  <MessageCircle className="w-5 h-5 fill-white" />
                  <span>Ask on WhatsApp (Direct Chat)</span>
                </a>

                <button
                  onClick={() => setIsInquiryModalOpen(true)}
                  className="w-full flex items-center justify-center gap-2 bg-stone-800 hover:bg-stone-700 text-stone-200 font-semibold py-3 rounded-xl transition-all text-xs"
                >
                  <span>Submit Booking Request Online</span>
                </button>

                <p className="text-[11px] text-stone-500 text-center leading-relaxed">
                  Opens WhatsApp with prefilled message to The Travelist official desk. No automatic charges or logins required.
                </p>
              </div>

              {/* Trust Badges */}
              <div className="pt-4 border-t border-stone-800 space-y-2 text-xs text-stone-400">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Verified Mountain Road Captains</span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Curated Boutique & Campsite Stays</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Curated Small Batches (Max 12-14)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Similar Expeditions */}
        {similarTrips.length > 0 && (
          <div className="pt-16 border-t border-stone-800 space-y-8">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-amber-400 block">
                More Adventures
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-1">
                You Might Also Love
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {similarTrips.map((simTrip) => (
                <div
                  key={simTrip.id}
                  onClick={() => {
                    onSelectTrip(simTrip);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden cursor-pointer hover:border-amber-500/40 transition-all group"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-stone-950">
                    <img
                      src={simTrip.coverImage}
                      alt={simTrip.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 space-y-2">
                    <span className="text-[10px] text-amber-400 uppercase font-semibold">
                      {simTrip.category}
                    </span>
                    <h4 className="font-serif text-base font-bold text-white group-hover:text-amber-400 transition-colors line-clamp-1">
                      {simTrip.title}
                    </h4>
                    <div className="flex items-center justify-between text-xs text-stone-400 pt-2 border-t border-stone-800">
                      <span>{simTrip.durationDays}D / {simTrip.durationNights}N</span>
                      <span className="font-bold text-stone-200">
                        {settings.defaultCurrency || '₹'}{simTrip.pricePerPerson.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-stone-950/95 backdrop-blur-md flex items-center justify-center p-4"
        >
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-5 right-5 text-stone-400 hover:text-white p-2"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={allImages[activeGalleryIndex]}
            alt={trip.title}
            className="max-h-[85vh] max-w-[90vw] object-contain rounded-xl shadow-2xl"
          />
        </div>
      )}

      {/* Booking Inquiry Modal */}
      <InquiryModal
        isOpen={isInquiryModalOpen}
        onClose={() => setIsInquiryModalOpen(false)}
        trip={trip}
        defaultDate={selectedDate}
      />
    </div>
  );
};
