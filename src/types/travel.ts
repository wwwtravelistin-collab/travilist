export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  meals?: string;
  stay?: string;
  highlights?: string[];
}

export interface PackageOption {
  id: string;
  name: string; // e.g. "Triple / Quad Sharing", "Double Sharing"
  price: number;
  description?: string;
}

export interface TripFAQ {
  question: string;
  answer: string;
}

export type BookingStatus = 'open' | 'limited' | 'sold_out' | 'completed' | 'cancelled';

export interface Trip {
  id: string;
  title: string;
  slug: string;
  destination: string;
  destinationId?: string;
  category: string; // e.g. "Adventure", "Road Trip", "Heritage", "Trek", "Backpacking"
  isInternational?: boolean;
  shortDescription: string;
  description: string;
  coverImage: string;
  gallery: string[];
  startDate?: string;
  endDate?: string;
  departureDates: string[]; // List of upcoming departure dates e.g. "2026-11-15", "2026-12-05"
  durationDays: number;
  durationNights: number;
  departurePoint: string; // e.g. "Delhi (Majnu Ka Tilla)" or "Chandigarh"
  routeStops: string[]; // e.g. ["Delhi", "Shimla", "Kaza", "Chandratal", "Manali"]
  mapUrl?: string; // Google Maps embed or link
  itinerary: ItineraryDay[];
  pricePerPerson: number;
  packageOptions?: PackageOption[];
  inclusions: string[];
  exclusions: string[];
  accommodation: string;
  meals: string;
  thingsToCarry?: string;
  difficulty?: 'Easy' | 'Moderate' | 'Challenging' | 'Strenuous';
  seatCapacity?: number;
  availableSeats?: number;
  bookingStatus: BookingStatus;
  cancellationPolicy?: string;
  faqs?: TripFAQ[];
  isDraft: boolean;
  isFeatured: boolean;
  seoTitle?: string;
  metaDescription?: string;
  primaryKeyword?: string;
  secondaryKeywords?: string[];
  h1Heading?: string;
  imageAlt?: string;
  noIndex?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Destination {
  id: string;
  name: string;
  slug: string;
  description: string;
  coverImage: string;
  stateOrCountry: string;
  highlights: string[];
  seoTitle?: string;
  metaDescription?: string;
  primaryKeyword?: string;
  secondaryKeywords?: string[];
  imageAlt?: string;
  noIndex?: boolean;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  iconName?: string;
  createdAt: string;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  ctaText: string;
  ctaLink: string;
  isActive: boolean;
  order: number;
  createdAt: string;
}

export type InquiryStatus = 'new' | 'contacted' | 'follow_up' | 'converted' | 'closed';

export interface Inquiry {
  id: string;
  customerName: string;
  phone: string;
  email?: string;
  tripId?: string;
  tripTitle?: string;
  preferredDepartureDate?: string;
  travelersCount?: number;
  message?: string;
  status: InquiryStatus;
  createdAt: string;
  adminNotes?: string;
}

export interface SiteSettings {
  id?: string;
  brandName: string;
  tagline: string;
  logoUrl?: string;
  whatsappNumber: string; // international format e.g. "+919876543210"
  contactPhone: string;
  contactEmail: string;
  address: string;
  instagramUrl: string;
  instagramHandle: string;
  heroHeadline: string;
  heroSubheadline: string;
  defaultCurrency: string; // "₹"
  footerText: string;
  announcementText?: string;
  announcementCtaText?: string;
  announcementTripSlug?: string;
  suggestionsEyebrow?: string;
  suggestionsTitle?: string;
  suggestionsDescription?: string;
  suggestedTripIds?: string[];
  canonicalBaseUrl?: string;
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string;
  defaultNoIndex?: boolean;
  updatedAt?: string;
}

export interface AdminUser {
  id: string;
  email: string;
  role: 'superadmin' | 'admin' | 'moderator';
  addedAt: string;
}
