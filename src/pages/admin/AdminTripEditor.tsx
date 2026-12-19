import React, { useState } from 'react';
import {
  X,
  Save,
  Plus,
  Trash2,
  Calendar,
  Clock,
  MapPin,
  Image,
  Layers,
  Utensils,
  Bed,
  Check,
  AlertCircle,
  Eye,
  Copy
} from 'lucide-react';
import { Trip, ItineraryDay, PackageOption, TripFAQ, BookingStatus } from '../../types/travel';
import { useTravel } from '../../context/TravelContext';
import { generateTripSeo, resolveBaseUrl, slugifySeo } from '../../lib/seo';

interface AdminTripEditorProps {
  trip?: Trip | null;
  onClose: () => void;
  onSaved: (tripId: string) => void;
}

export const AdminTripEditor: React.FC<AdminTripEditorProps> = ({
  trip,
  onClose,
  onSaved
}) => {
  const { saveTrip, destinations, categories, settings } = useTravel();

  const isEditing = !!trip;

  // Form states
  const [title, setTitle] = useState(trip?.title || '');
  const [slug, setSlug] = useState(trip?.slug || '');
  const [destination, setDestination] = useState(trip?.destination || (destinations[0]?.name || ''));
  const [category, setCategory] = useState(trip?.category || (categories[0]?.name || 'Himalayan Expeditions'));
  const [isInternational, setIsInternational] = useState(trip?.isInternational || false);
  const [shortDescription, setShortDescription] = useState(trip?.shortDescription || '');
  const [description, setDescription] = useState(trip?.description || '');
  const [coverImage, setCoverImage] = useState(
    trip?.coverImage || 'https://images.unsplash.com/photo-1598890777032-bde835ba27c2?auto=format&fit=crop&w=1200&q=80'
  );
  const [gallery, setGallery] = useState<string[]>(trip?.gallery || []);
  const [departureDates, setDepartureDates] = useState<string[]>(trip?.departureDates || ['2026-11-15']);
  const [durationDays, setDurationDays] = useState(trip?.durationDays || 6);
  const [durationNights, setDurationNights] = useState(trip?.durationNights || 5);
  const [departurePoint, setDeparturePoint] = useState(trip?.departurePoint || 'Delhi (Majnu Ka Tilla)');
  const [routeStops, setRouteStops] = useState<string[]>(trip?.routeStops || []);
  const [mapUrl, setMapUrl] = useState(trip?.mapUrl || '');
  const [pricePerPerson, setPricePerPerson] = useState(trip?.pricePerPerson || 19999);
  const [difficulty, setDifficulty] = useState<Trip['difficulty']>(trip?.difficulty || 'Moderate');
  const [seatCapacity, setSeatCapacity] = useState(trip?.seatCapacity || 14);
  const [availableSeats, setAvailableSeats] = useState(trip?.availableSeats !== undefined ? trip.availableSeats : 6);
  const [bookingStatus, setBookingStatus] = useState<BookingStatus>(trip?.bookingStatus || 'open');
  const [accommodation, setAccommodation] = useState(trip?.accommodation || '');
  const [meals, setMeals] = useState(trip?.meals || '');
  const [thingsToCarry, setThingsToCarry] = useState(trip?.thingsToCarry || '');
  const [cancellationPolicy, setCancellationPolicy] = useState(trip?.cancellationPolicy || '');
  const [isDraft, setIsDraft] = useState(trip?.isDraft !== undefined ? trip.isDraft : false);
  const [isFeatured, setIsFeatured] = useState(trip?.isFeatured !== undefined ? trip.isFeatured : false);

  // SEO states (auto-generated on save if left blank, manually editable here)
  const [seoTitle, setSeoTitle] = useState(trip?.seoTitle || '');
  const [metaDescription, setMetaDescription] = useState(trip?.metaDescription || '');
  const [primaryKeyword, setPrimaryKeyword] = useState(trip?.primaryKeyword || '');
  const [secondaryKeywordsText, setSecondaryKeywordsText] = useState(
    Array.isArray(trip?.secondaryKeywords) ? trip.secondaryKeywords.join(', ') : ''
  );
  const [h1Heading, setH1Heading] = useState(trip?.h1Heading || '');
  const [imageAlt, setImageAlt] = useState(trip?.imageAlt || '');
  const [noIndex, setNoIndex] = useState(Boolean(trip?.noIndex));

  // Dynamic Array lists
  const [itinerary, setItinerary] = useState<ItineraryDay[]>(
    trip?.itinerary && trip.itinerary.length > 0
      ? trip.itinerary
      : [
          {
            day: 1,
            title: 'Departure & Arrival',
            description: 'Assemble at the designated departure point and begin our scenic mountain transit.',
            meals: 'Dinner',
            stay: 'Boutique Lodge'
          }
        ]
  );

  const [inclusions, setInclusions] = useState<string[]>(
    trip?.inclusions || [
      'Round-trip sanitized transit in dedicated traveler/SUV',
      'All nights accommodation in boutique stays & camps',
      'Daily breakfast and dinner',
      'Travelist Road Captain support & medical oxygen'
    ]
  );

  const [exclusions, setExclusions] = useState<string[]>(
    trip?.exclusions || [
      'Personal snacks, lunches, and mineral water',
      'Any optional adventure activity charges'
    ]
  );

  const [packageOptions, setPackageOptions] = useState<PackageOption[]>(
    trip?.packageOptions || [
      { id: 'triple', name: 'Triple Sharing', price: pricePerPerson, description: 'Standard room sharing' }
    ]
  );

  const [faqs, setFaqs] = useState<TripFAQ[]>(trip?.faqs || []);

  const [isSaving, setIsSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Auto-generate slug from title
  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!isEditing || !slug) {
      setSlug(slugifySeo(val));
    }
  };

  const handleAutoGenerateSeo = () => {
    const generated = generateTripSeo(
      {
        title,
        slug,
        destination,
        category,
        isInternational,
        shortDescription,
        description,
        durationDays: Number(durationDays) || 0,
        durationNights: Number(durationNights) || 0,
        departurePoint,
        routeStops,
        pricePerPerson: Number(pricePerPerson) || 0
      },
      settings.brandName
    );
    if (!slug) setSlug(generated.slug);
    setSeoTitle(generated.seoTitle);
    setMetaDescription(generated.metaDescription);
    setPrimaryKeyword(generated.primaryKeyword);
    setSecondaryKeywordsText(generated.secondaryKeywords.join(', '));
    setH1Heading(generated.h1Heading);
    setImageAlt(generated.imageAlt);
  };

  // Itinerary helpers
  const handleAddDay = () => {
    const nextDayNum = itinerary.length + 1;
    setItinerary([
      ...itinerary,
      {
        day: nextDayNum,
        title: `Day ${nextDayNum} Schedule`,
        description: 'Explore breathtaking trails, local villages, and scenic vistas with our captain.',
        meals: 'Breakfast & Dinner',
        stay: 'Cozy Resort / Camp'
      }
    ]);
  };

  const handleRemoveDay = (index: number) => {
    const updated = itinerary.filter((_, i) => i !== index).map((d, i) => ({ ...d, day: i + 1 }));
    setItinerary(updated);
  };

  const handleUpdateDay = (index: number, field: keyof ItineraryDay, val: any) => {
    const updated = [...itinerary];
    updated[index] = { ...updated[index], [field]: val };
    setItinerary(updated);
  };

  // Departure dates helper
  const [newDateInput, setNewDateInput] = useState('');
  const handleAddDepartureDate = () => {
    if (newDateInput.trim() && !departureDates.includes(newDateInput.trim())) {
      setDepartureDates([...departureDates, newDateInput.trim()].sort());
      setNewDateInput('');
    }
  };
  const handleRemoveDepartureDate = (d: string) => {
    setDepartureDates(departureDates.filter((item) => item !== d));
  };

  // Gallery URL helper
  const [newGalleryInput, setNewGalleryInput] = useState('');
  const handleAddGalleryImage = () => {
    if (newGalleryInput.trim()) {
      setGallery([...gallery, newGalleryInput.trim()]);
      setNewGalleryInput('');
    }
  };
  const handleRemoveGalleryImage = (idx: number) => {
    setGallery(gallery.filter((_, i) => i !== idx));
  };

  // Inclusions helper
  const [newInclusionInput, setNewInclusionInput] = useState('');
  const handleAddInclusion = () => {
    if (newInclusionInput.trim()) {
      setInclusions([...inclusions, newInclusionInput.trim()]);
      setNewInclusionInput('');
    }
  };

  // Exclusions helper
  const [newExclusionInput, setNewExclusionInput] = useState('');
  const handleAddExclusion = () => {
    if (newExclusionInput.trim()) {
      setExclusions([...exclusions, newExclusionInput.trim()]);
      setNewExclusionInput('');
    }
  };

  // Package options helper
  const [newPkgName, setNewPkgName] = useState('');
  const [newPkgPrice, setNewPkgPrice] = useState<number>(pricePerPerson);
  const handleAddPackage = () => {
    if (newPkgName.trim()) {
      setPackageOptions([
        ...packageOptions,
        {
          id: `pkg-${Date.now()}`,
          name: newPkgName.trim(),
          price: Number(newPkgPrice) || pricePerPerson
        }
      ]);
      setNewPkgName('');
      setNewPkgPrice(pricePerPerson);
    }
  };

  // Route stops helper
  const [newStopInput, setNewStopInput] = useState('');
  const handleAddRouteStop = () => {
    if (newStopInput.trim()) {
      setRouteStops([...routeStops, newStopInput.trim()]);
      setNewStopInput('');
    }
  };

  // FAQ helper
  const [newFaqQ, setNewFaqQ] = useState('');
  const [newFaqA, setNewFaqA] = useState('');
  const handleAddFaq = () => {
    if (newFaqQ.trim() && newFaqA.trim()) {
      setFaqs([...faqs, { question: newFaqQ.trim(), answer: newFaqA.trim() }]);
      setNewFaqQ('');
      setNewFaqA('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!title.trim()) {
      setErrorMsg('Please enter a trip title.');
      return;
    }

    if (!slug.trim()) {
      setErrorMsg('Please specify a unique URL slug.');
      return;
    }

    if (!destination.trim()) {
      setErrorMsg('Please specify a destination.');
      return;
    }

    setIsSaving(true);
    try {
      const savedId = await saveTrip({
        ...(trip ? { id: trip.id, createdAt: trip.createdAt } : {}),
        title: title.trim(),
        slug: slug.trim(),
        destination: destination.trim(),
        category,
        isInternational,
        shortDescription: shortDescription.trim(),
        description: description.trim(),
        coverImage: coverImage.trim(),
        gallery,
        departureDates,
        durationDays: Number(durationDays) || 1,
        durationNights: Number(durationNights) || 0,
        departurePoint: departurePoint.trim(),
        routeStops,
        mapUrl: mapUrl.trim(),
        itinerary,
        pricePerPerson: Number(pricePerPerson) || 0,
        packageOptions,
        inclusions,
        exclusions,
        accommodation: accommodation.trim(),
        meals: meals.trim(),
        thingsToCarry: thingsToCarry.trim(),
        difficulty,
        seatCapacity: Number(seatCapacity) || 14,
        availableSeats: Number(availableSeats) || 0,
        bookingStatus,
        cancellationPolicy: cancellationPolicy.trim(),
        faqs,
        isDraft,
        isFeatured,
        seoTitle: seoTitle.trim(),
        metaDescription: metaDescription.trim(),
        primaryKeyword: primaryKeyword.trim(),
        secondaryKeywords: secondaryKeywordsText
          .split(',')
          .map((k) => k.trim())
          .filter(Boolean),
        h1Heading: h1Heading.trim(),
        imageAlt: imageAlt.trim(),
        noIndex
      });

      onSaved(savedId);
      onClose();
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Failed to save trip to Firestore.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-5xl bg-stone-900 border border-stone-800 rounded-3xl shadow-2xl p-6 sm:p-8 text-stone-100 my-8 max-h-[90vh] overflow-y-auto">
        {/* Top Header */}
        <div className="flex items-center justify-between pb-6 border-b border-stone-800 sticky top-0 bg-stone-900 z-10">
          <div>
            <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider block">
              {isEditing ? 'Editing Expedition' : 'Create New Expedition'}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-1">
              {title || 'Untitled Itinerary'}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="p-2 text-stone-400 hover:text-white rounded-xl bg-stone-800 transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {errorMsg && (
          <div className="my-4 flex items-center gap-2 p-3 bg-rose-950/60 border border-rose-800 rounded-xl text-rose-300 text-xs">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8 pt-6">
          {/* Section 1: Basic Information */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-amber-400 border-b border-stone-800 pb-2">
              1. Title, Slug & Classification
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-stone-300 mb-1">
                  Trip Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  placeholder="e.g. Spiti Valley 4x4 Circuit"
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2.5 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-300 mb-1">
                  URL Slug * (Unique)
                </label>
                <input
                  type="text"
                  required
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="spiti-valley-circuit"
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2.5 text-sm text-stone-100 focus:outline-none focus:border-amber-400 font-mono text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-stone-300 mb-1">
                  Destination *
                </label>
                <input
                  type="text"
                  required
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="e.g. Spiti Valley"
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2.5 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-300 mb-1">
                  Category / Style
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2.5 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                  <option value="Himalayan Expeditions">Himalayan Expeditions</option>
                  <option value="Road Trips & Overlanding">Road Trips & Overlanding</option>
                  <option value="Northeast Offbeat">Northeast Offbeat</option>
                  <option value="Cultural & Heritage">Cultural & Heritage</option>
                  <option value="Coastal & Heritage">Coastal & Heritage</option>
                  <option value="International Escapes">International Escapes</option>
                </select>
              </div>

              <div className="flex items-center gap-4 pt-6">
                <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-stone-300">
                  <input
                    type="checkbox"
                    checked={isInternational}
                    onChange={(e) => setIsInternational(e.target.checked)}
                    className="w-4 h-4 accent-amber-500 rounded"
                  />
                  <span>International Trip</span>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-300 mb-1">
                Short Card Summary (1-2 sentences)
              </label>
              <textarea
                rows={2}
                value={shortDescription}
                onChange={(e) => setShortDescription(e.target.value)}
                placeholder="Traverse the middle land between Tibet and India. Cross 15,000 ft mountain passes and camp beside Chandratal."
                className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2 text-sm text-stone-100 focus:outline-none focus:border-amber-400 resize-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-300 mb-1">
                Full Expedition Story & Overview
              </label>
              <textarea
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Comprehensive overview of the journey, landscapes, experience, and group dynamics..."
                className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
              />
            </div>
          </div>

          {/* Section 2: Visuals & Images */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-amber-400 border-b border-stone-800 pb-2">
              2. Photography & Gallery
            </h3>

            <div>
              <label className="block text-xs font-medium text-stone-300 mb-1">
                Cover Banner Image URL *
              </label>
              <div className="flex gap-2">
                <input
                  type="url"
                  required
                  value={coverImage}
                  onChange={(e) => setCoverImage(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="flex-1 bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                />
                {coverImage && (
                  <div className="w-12 h-10 rounded-lg overflow-hidden bg-stone-800 shrink-0 border border-stone-700">
                    <img src={coverImage} alt="Cover Preview" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>
            </div>

            {/* Gallery list */}
            <div>
              <label className="block text-xs font-medium text-stone-300 mb-1">
                Additional Gallery Photos
              </label>
              <div className="flex gap-2 mb-3">
                <input
                  type="url"
                  value={newGalleryInput}
                  onChange={(e) => setNewGalleryInput(e.target.value)}
                  placeholder="Add photo URL..."
                  className="flex-1 bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2 text-xs text-stone-100 focus:outline-none focus:border-amber-400"
                />
                <button
                  type="button"
                  onClick={handleAddGalleryImage}
                  className="bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs px-4 py-2 rounded-xl"
                >
                  Add Photo
                </button>
              </div>

              {gallery.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {gallery.map((img, idx) => (
                    <div key={idx} className="relative aspect-video rounded-lg overflow-hidden bg-stone-800 group border border-stone-700">
                      <img src={img} alt="" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => handleRemoveGalleryImage(idx)}
                        className="absolute top-1 right-1 p-1 bg-rose-600/80 hover:bg-rose-600 text-white rounded-md opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Section 3: Duration, Pricing & Dates */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-amber-400 border-b border-stone-800 pb-2">
              3. Dates, Logistics & Pricing
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-medium text-stone-300 mb-1">
                  Days
                </label>
                <input
                  type="number"
                  min={1}
                  value={durationDays}
                  onChange={(e) => setDurationDays(Number(e.target.value))}
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-300 mb-1">
                  Nights
                </label>
                <input
                  type="number"
                  min={0}
                  value={durationNights}
                  onChange={(e) => setDurationNights(Number(e.target.value))}
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-300 mb-1">
                  Starting Price ({settings.defaultCurrency || '₹'})
                </label>
                <input
                  type="number"
                  min={1000}
                  step={500}
                  value={pricePerPerson}
                  onChange={(e) => setPricePerPerson(Number(e.target.value))}
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-sm text-amber-400 font-bold focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-300 mb-1">
                  Difficulty Level
                </label>
                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value as any)}
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                >
                  <option value="Easy">Easy</option>
                  <option value="Moderate">Moderate</option>
                  <option value="Challenging">Challenging</option>
                  <option value="Strenuous">Strenuous</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-stone-300 mb-1">
                  Departure Point / Meeting Instructions
                </label>
                <input
                  type="text"
                  value={departurePoint}
                  onChange={(e) => setDeparturePoint(e.target.value)}
                  placeholder="e.g. Delhi (Majnu Ka Tilla) / Chandigarh"
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-300 mb-1">
                  Booking Status
                </label>
                <select
                  value={bookingStatus}
                  onChange={(e) => setBookingStatus(e.target.value as any)}
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                >
                  <option value="open">Open for Bookings</option>
                  <option value="limited">Few Seats Left</option>
                  <option value="sold_out">Sold Out</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-300 mb-1">
                  Available Seats Count
                </label>
                <input
                  type="number"
                  min={0}
                  max={seatCapacity}
                  value={availableSeats}
                  onChange={(e) => setAvailableSeats(Number(e.target.value))}
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>

            {/* Departure Dates List */}
            <div>
              <label className="block text-xs font-medium text-stone-300 mb-1">
                Upcoming Departure Dates (YYYY-MM-DD)
              </label>
              <div className="flex gap-2 mb-2">
                <input
                  type="date"
                  value={newDateInput}
                  onChange={(e) => setNewDateInput(e.target.value)}
                  className="bg-stone-800 border border-stone-700 rounded-xl px-3 py-1.5 text-xs text-stone-100 focus:outline-none focus:border-amber-400"
                />
                <button
                  type="button"
                  onClick={handleAddDepartureDate}
                  className="bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs px-3 py-1.5 rounded-xl"
                >
                  Add Departure Date
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {departureDates.map((d) => (
                  <span
                    key={d}
                    className="inline-flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs px-2.5 py-1 rounded-lg"
                  >
                    <span>📅 {d}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveDepartureDate(d)}
                      className="text-stone-400 hover:text-rose-400"
                    >
                      &times;
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {/* Route Stops */}
            <div>
              <label className="block text-xs font-medium text-stone-300 mb-1">
                Route Stops & Map Link
              </label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={newStopInput}
                  onChange={(e) => setNewStopInput(e.target.value)}
                  placeholder="e.g. Kalpa"
                  className="flex-1 bg-stone-800 border border-stone-700 rounded-xl px-3 py-1.5 text-xs text-stone-100 focus:outline-none focus:border-amber-400"
                />
                <button
                  type="button"
                  onClick={handleAddRouteStop}
                  className="bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs px-3 py-1.5 rounded-xl"
                >
                  Add Stop
                </button>
              </div>

              <div className="flex flex-wrap gap-2 mb-3">
                {routeStops.map((stop, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1.5 bg-stone-800 text-stone-200 text-xs px-2.5 py-1 rounded-lg border border-stone-700"
                  >
                    <span>{i + 1}. {stop}</span>
                    <button
                      type="button"
                      onClick={() => setRouteStops(routeStops.filter((_, idx) => idx !== i))}
                      className="text-stone-400 hover:text-rose-400"
                    >
                      &times;
                    </button>
                  </span>
                ))}
              </div>

              <input
                type="url"
                value={mapUrl}
                onChange={(e) => setMapUrl(e.target.value)}
                placeholder="Google Maps Directions URL (https://maps.google.com/...)"
                className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-xs text-stone-100 focus:outline-none focus:border-amber-400"
              />
            </div>
          </div>

          {/* Section 4: Day-Wise Itinerary */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-stone-800 pb-2">
              <h3 className="text-sm font-bold uppercase tracking-wider text-amber-400">
                4. Day-by-Day Itinerary ({itinerary.length} Days)
              </h3>
              <button
                type="button"
                onClick={handleAddDay}
                className="inline-flex items-center gap-1.5 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 text-xs font-semibold px-3 py-1.5 rounded-xl transition-all"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Day</span>
              </button>
            </div>

            <div className="space-y-4">
              {itinerary.map((dayItem, index) => (
                <div
                  key={index}
                  className="bg-stone-800/60 border border-stone-700/60 rounded-2xl p-4 sm:p-5 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                      Day {dayItem.day}
                    </span>
                    {itinerary.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveDay(index)}
                        className="text-xs text-rose-400 hover:text-rose-300 flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove Day</span>
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] text-stone-400 mb-1">
                        Day Title
                      </label>
                      <input
                        type="text"
                        value={dayItem.title}
                        onChange={(e) => handleUpdateDay(index, 'title', e.target.value)}
                        placeholder="e.g. Kalpa to Kaza via Nako Lake"
                        className="w-full bg-stone-900 border border-stone-700 rounded-xl px-3 py-1.5 text-xs text-stone-100 focus:outline-none focus:border-amber-400"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[11px] text-stone-400 mb-1">
                          Meals
                        </label>
                        <input
                          type="text"
                          value={dayItem.meals || ''}
                          onChange={(e) => handleUpdateDay(index, 'meals', e.target.value)}
                          placeholder="Breakfast & Dinner"
                          className="w-full bg-stone-900 border border-stone-700 rounded-xl px-3 py-1.5 text-xs text-stone-100 focus:outline-none focus:border-amber-400"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-stone-400 mb-1">
                          Overnight Stay
                        </label>
                        <input
                          type="text"
                          value={dayItem.stay || ''}
                          onChange={(e) => handleUpdateDay(index, 'stay', e.target.value)}
                          placeholder="Homestay in Kaza"
                          className="w-full bg-stone-900 border border-stone-700 rounded-xl px-3 py-1.5 text-xs text-stone-100 focus:outline-none focus:border-amber-400"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] text-stone-400 mb-1">
                      Day Description
                    </label>
                    <textarea
                      rows={2}
                      value={dayItem.description}
                      onChange={(e) => handleUpdateDay(index, 'description', e.target.value)}
                      placeholder="Details of the day's drive, sights, and experiences..."
                      className="w-full bg-stone-900 border border-stone-700 rounded-xl px-3 py-1.5 text-xs text-stone-100 focus:outline-none focus:border-amber-400 resize-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 5: Inclusions & Exclusions */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-amber-400 border-b border-stone-800 pb-2">
              5. Inclusions & Exclusions
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Inclusions */}
              <div>
                <label className="block text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-2">
                  Inclusions
                </label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={newInclusionInput}
                    onChange={(e) => setNewInclusionInput(e.target.value)}
                    placeholder="Add item..."
                    className="flex-1 bg-stone-800 border border-stone-700 rounded-xl px-3 py-1.5 text-xs text-stone-100 focus:outline-none focus:border-emerald-400"
                  />
                  <button
                    type="button"
                    onClick={handleAddInclusion}
                    className="bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs px-3 py-1.5 rounded-xl"
                  >
                    Add
                  </button>
                </div>
                <div className="space-y-1.5">
                  {inclusions.map((inc, i) => (
                    <div key={i} className="flex items-center justify-between text-xs bg-stone-800/80 p-2 rounded-lg text-stone-300">
                      <span>✓ {inc}</span>
                      <button
                        type="button"
                        onClick={() => setInclusions(inclusions.filter((_, idx) => idx !== i))}
                        className="text-stone-400 hover:text-rose-400 ml-2"
                      >
                        &times;
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Exclusions */}
              <div>
                <label className="block text-xs font-semibold text-rose-400 uppercase tracking-wider mb-2">
                  Exclusions
                </label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={newExclusionInput}
                    onChange={(e) => setNewExclusionInput(e.target.value)}
                    placeholder="Add item..."
                    className="flex-1 bg-stone-800 border border-stone-700 rounded-xl px-3 py-1.5 text-xs text-stone-100 focus:outline-none focus:border-rose-400"
                  />
                  <button
                    type="button"
                    onClick={handleAddExclusion}
                    className="bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs px-3 py-1.5 rounded-xl"
                  >
                    Add
                  </button>
                </div>
                <div className="space-y-1.5">
                  {exclusions.map((exc, i) => (
                    <div key={i} className="flex items-center justify-between text-xs bg-stone-800/80 p-2 rounded-lg text-stone-300">
                      <span>✕ {exc}</span>
                      <button
                        type="button"
                        onClick={() => setExclusions(exclusions.filter((_, idx) => idx !== i))}
                        className="text-stone-400 hover:text-rose-400 ml-2"
                      >
                        &times;
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Section 5.5: Dynamic SEO & Search Appearance */}
          <div className="p-4 sm:p-5 rounded-2xl bg-stone-950/60 border border-stone-800 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-white">SEO & Search Appearance</h3>
                <p className="text-[11px] text-stone-400">
                  Leave blank to auto-generate from actual trip details on publish, or customize manually below.
                </p>
              </div>
              <button
                type="button"
                onClick={handleAutoGenerateSeo}
                className="px-3 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-300 text-xs font-semibold transition-colors"
              >
                Auto-Generate SEO
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-stone-300 font-medium">SEO Title</label>
                  <span className="text-[10px] text-stone-500">{seoTitle.length}/65</span>
                </div>
                <input
                  type="text"
                  value={seoTitle}
                  onChange={(e) => setSeoTitle(e.target.value)}
                  placeholder="Auto-generated from trip title & duration"
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-stone-100 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-stone-300 font-medium mb-1">H1 Heading</label>
                <input
                  type="text"
                  value={h1Heading}
                  onChange={(e) => setH1Heading(e.target.value)}
                  placeholder={title || 'Defaults to trip title'}
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-stone-100 focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>

            <div className="text-xs">
              <div className="flex items-center justify-between mb-1">
                <label className="text-stone-300 font-medium">Meta Description</label>
                <span className="text-[10px] text-stone-500">{metaDescription.length}/160</span>
              </div>
              <textarea
                rows={2}
                value={metaDescription}
                onChange={(e) => setMetaDescription(e.target.value)}
                placeholder="Auto-generated from actual trip summary, duration, and departure point"
                className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-stone-100 focus:outline-none focus:border-amber-400"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block text-stone-300 font-medium mb-1">Primary Keyword</label>
                <input
                  type="text"
                  value={primaryKeyword}
                  onChange={(e) => setPrimaryKeyword(e.target.value)}
                  placeholder={destination ? `${destination} Tour Packages` : 'e.g. Kashmir Tour Packages'}
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-stone-100 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-stone-300 font-medium mb-1">Cover Image ALT Text</label>
                <input
                  type="text"
                  value={imageAlt}
                  onChange={(e) => setImageAlt(e.target.value)}
                  placeholder="Descriptive alt text for cover photo"
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-stone-100 focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block text-stone-300 font-medium mb-1">Secondary Keywords (comma-separated)</label>
                <input
                  type="text"
                  value={secondaryKeywordsText}
                  onChange={(e) => setSecondaryKeywordsText(e.target.value)}
                  placeholder="Group Tour, Domestic Tour Package, Road Trip"
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-stone-100 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="flex items-end pb-1.5">
                <label className="flex items-center gap-2 cursor-pointer text-xs text-stone-300">
                  <input
                    type="checkbox"
                    checked={noIndex}
                    onChange={(e) => setNoIndex(e.target.checked)}
                    className="w-4 h-4 accent-amber-500 rounded"
                  />
                  <span>Prevent search engines from indexing (noindex)</span>
                </label>
              </div>
            </div>

            {/* Live Google Search Preview */}
            <div className="bg-white rounded-xl p-3.5 text-left space-y-1 border border-stone-700">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-stone-500 block">
                Google Search Preview
              </span>
              <p className="text-[11px] text-emerald-700 truncate">
                {`${resolveBaseUrl(settings.canonicalBaseUrl) || window.location.origin}/trips/${slugifySeo(slug || title || 'your-trip-slug')}`}
              </p>
              <p className="text-sm font-medium text-blue-700 truncate">
                {seoTitle ||
                  generateTripSeo(
                    {
                      title,
                      slug,
                      destination,
                      category,
                      isInternational,
                      shortDescription,
                      description,
                      durationDays: Number(durationDays) || 0,
                      durationNights: Number(durationNights) || 0,
                      departurePoint,
                      pricePerPerson: Number(pricePerPerson) || 0
                    },
                    settings.brandName
                  ).seoTitle}
              </p>
              <p className="text-xs text-stone-600 line-clamp-2">
                {metaDescription ||
                  generateTripSeo(
                    {
                      title,
                      slug,
                      destination,
                      category,
                      isInternational,
                      shortDescription,
                      description,
                      durationDays: Number(durationDays) || 0,
                      durationNights: Number(durationNights) || 0,
                      departurePoint,
                      pricePerPerson: Number(pricePerPerson) || 0
                    },
                    settings.brandName
                  ).metaDescription}
              </p>
            </div>
          </div>

          {/* Section 6: Publishing & Feature controls */}
          <div className="p-4 rounded-2xl bg-stone-800/70 border border-stone-700 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-6">
              <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-stone-200">
                <input
                  type="checkbox"
                  checked={isDraft}
                  onChange={(e) => setIsDraft(e.target.checked)}
                  className="w-4 h-4 accent-amber-500 rounded"
                />
                <span>Save as Private Draft (Hidden from public)</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-amber-300">
                <input
                  type="checkbox"
                  checked={isFeatured}
                  onChange={(e) => setIsFeatured(e.target.checked)}
                  className="w-4 h-4 accent-amber-500 rounded"
                />
                <span>Feature on Homepage</span>
              </label>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-semibold"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={isSaving}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 text-xs font-bold shadow-lg disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                <span>{isSaving ? 'Saving to Database...' : isEditing ? 'Update Trip' : 'Publish Trip'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
