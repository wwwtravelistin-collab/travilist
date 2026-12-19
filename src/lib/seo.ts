import { Trip, Destination, SiteSettings } from '../types/travel';

export const DEFAULT_BRAND_NAME = 'The Travelist';
export const DEFAULT_HOME_SEO_TITLE = 'The Travelist | Domestic & International Tour Packages';
export const DEFAULT_HOME_SEO_DESCRIPTION =
  'Discover exciting domestic and international tour packages with The Travelist. Explore group tours, customized holidays, destinations and travel experiences across India and around the world.';
export const DEFAULT_HOME_KEYWORDS = [
  'The Travelist',
  'Travel Packages in India',
  'Domestic Tour Packages',
  'International Tour Packages',
  'Group Tour Packages',
  'Customized Holiday Packages',
  'Affordable Tour Packages',
  'Holiday Packages'
];

export interface GeneratedTripSeo {
  slug: string;
  seoTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  h1Heading: string;
  imageAlt: string;
}

export interface GeneratedDestinationSeo {
  seoTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  imageAlt: string;
}

export interface DocumentSeoInput {
  title: string;
  description: string;
  canonicalPath?: string;
  keywords?: string[];
  image?: string;
  ogType?: 'website' | 'article';
  noIndex?: boolean;
  siteBaseUrl?: string;
  brandName?: string;
  structuredData?: Record<string, unknown>[];
}

export function normalizeBaseUrl(rawUrl?: string): string {
  if (!rawUrl || typeof rawUrl !== 'string') return '';
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';
  if (!/^https?:\/\//i.test(trimmed)) return '';
  return trimmed.replace(/\/+$/, '');
}

/**
 * Single centralized domain-independent base URL resolver.
 * Priority:
 * 1. VITE_SITE_URL env var (recommended when connecting final custom domain on Vercel)
 * 2. Admin-configured canonicalBaseUrl in siteSettings/default
 * 3. Current runtime window.location.origin (auto-works on Vercel previews, production, localhost)
 */
export function resolveBaseUrl(siteSettingsBaseUrl?: string): string {
  const envUrl = normalizeBaseUrl(import.meta.env.VITE_SITE_URL as string | undefined);
  if (envUrl) return envUrl;

  const settingsUrl = normalizeBaseUrl(siteSettingsBaseUrl);
  if (settingsUrl) return settingsUrl;

  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin.replace(/\/+$/, '');
  }

  return '';
}

export function buildCanonicalUrl(path: string, siteSettingsBaseUrl?: string): string {
  const baseUrl = resolveBaseUrl(siteSettingsBaseUrl);
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  const pathWithoutQuery = cleanPath.split('?')[0].split('#')[0];
  const normalizedPath = pathWithoutQuery === '/' ? '/' : pathWithoutQuery.replace(/\/+$/, '');
  return baseUrl ? `${baseUrl}${normalizedPath}` : normalizedPath;
}

export function slugifySeo(input: string): string {
  return (input || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
}

function truncateText(text: string, maxLength: number): string {
  const cleaned = (text || '').replace(/\s+/g, ' ').trim();
  if (cleaned.length <= maxLength) return cleaned;
  const sliced = cleaned.slice(0, maxLength - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  return (lastSpace > 40 ? sliced.slice(0, lastSpace) : sliced).replace(/[,.;:\s]+$/, '') + '…';
}

/**
 * Automatically generates accurate SEO metadata from real trip details.
 * Never fabricates prices, dates, ratings, or amenities.
 */
export function generateTripSeo(
  trip: Partial<Trip>,
  brandName: string = DEFAULT_BRAND_NAME
): GeneratedTripSeo {
  const brand = (brandName || DEFAULT_BRAND_NAME).trim();
  const title = (trip.title || '').trim() || 'Tour Package';
  const destination = (trip.destination || '').trim();
  const category = (trip.category || '').trim();
  const durationDays = Number(trip.durationDays) || 0;
  const durationNights = Number(trip.durationNights) || 0;
  const durationText =
    durationDays > 0
      ? durationNights > 0
        ? `${durationDays}D/${durationNights}N`
        : `${durationDays} Days`
      : '';
  const departurePoint = (trip.departurePoint || '').trim();
  const tourType = trip.isInternational ? 'International Tour Package' : 'Domestic Tour Package';

  const slug = slugifySeo(trip.slug || title);

  const rawTitle = durationText
    ? `${title} (${durationText}) | ${brand}`
    : `${title} | ${brand}`;
  const seoTitle = truncateText(rawTitle, 65);

  const baseDescParts: string[] = [];
  if (trip.shortDescription && trip.shortDescription.trim()) {
    baseDescParts.push(trip.shortDescription.trim());
  } else if (trip.description && trip.description.trim()) {
    baseDescParts.push(trip.description.trim());
  } else {
    baseDescParts.push(
      `Explore ${title}${destination ? ` in ${destination}` : ''} with ${brand}.`
    );
  }

  const extraFacts: string[] = [];
  if (durationText && !baseDescParts[0].includes(durationText)) {
    extraFacts.push(durationText);
  }
  if (departurePoint && !baseDescParts[0].toLowerCase().includes(departurePoint.toLowerCase())) {
    extraFacts.push(`from ${departurePoint}`);
  }
  if (typeof trip.pricePerPerson === 'number' && trip.pricePerPerson > 0) {
    extraFacts.push(`starting at ₹${trip.pricePerPerson.toLocaleString('en-IN')}`);
  }

  const metaDescription = truncateText(
    extraFacts.length > 0
      ? `${baseDescParts[0].replace(/\.+$/, '')}. ${extraFacts.join(', ')}.`
      : baseDescParts[0],
    160
  );

  const primaryKeyword = destination
    ? `${destination} Tour Packages`
    : `${title} Tour Package`;

  const secondarySet = new Set<string>();
  if (title) secondarySet.add(title);
  if (destination) {
    secondarySet.add(`${destination} Group Tour`);
    secondarySet.add(`${destination} Trip`);
  }
  secondarySet.add(tourType);
  if (category) secondarySet.add(category);
  secondarySet.add('Group Tour Packages');
  secondarySet.add('Customized Holiday Packages');
  if (departurePoint) secondarySet.add(`Trips from ${departurePoint}`);
  if (Array.isArray(trip.routeStops)) {
    trip.routeStops.slice(0, 3).forEach((stop) => {
      if (stop && stop.trim()) secondarySet.add(stop.trim());
    });
  }

  const secondaryKeywords = Array.from(secondarySet)
    .filter((k) => k.toLowerCase() !== primaryKeyword.toLowerCase())
    .slice(0, 10);

  const imageAlt = destination
    ? `${title} - ${destination} tour package by ${brand}`
    : `${title} tour package by ${brand}`;

  return {
    slug,
    seoTitle,
    metaDescription,
    primaryKeyword,
    secondaryKeywords,
    h1Heading: title,
    imageAlt
  };
}

/**
 * Automatically generates accurate SEO metadata for a destination.
 */
export function generateDestinationSeo(
  dest: Partial<Destination>,
  brandName: string = DEFAULT_BRAND_NAME
): GeneratedDestinationSeo {
  const brand = (brandName || DEFAULT_BRAND_NAME).trim();
  const name = (dest.name || '').trim() || 'Destination';
  const region = (dest.stateOrCountry || '').trim();

  const rawTitle = region
    ? `${name} Tour Packages (${region}) | ${brand}`
    : `${name} Tour Packages | ${brand}`;
  const seoTitle = truncateText(rawTitle, 65);

  const desc =
    dest.description && dest.description.trim()
      ? dest.description.trim()
      : `Discover group tours and customized ${name}${region ? `, ${region}` : ''} holiday packages with ${brand}.`;
  const metaDescription = truncateText(desc, 160);

  const primaryKeyword = `${name} Tour Packages`;
  const secondarySet = new Set<string>([
    `${name} Group Tours`,
    `${name} Holiday Packages`,
    `${name} Travel Guide`,
    'Customized Holiday Packages'
  ]);
  if (region) secondarySet.add(`${region} Tour Packages`);
  if (Array.isArray(dest.highlights)) {
    dest.highlights.slice(0, 4).forEach((h) => {
      if (h && h.trim()) secondarySet.add(h.trim());
    });
  }

  const imageAlt = region
    ? `${name}, ${region} tour packages by ${brand}`
    : `${name} tour packages by ${brand}`;

  return {
    seoTitle,
    metaDescription,
    primaryKeyword,
    secondaryKeywords: Array.from(secondarySet).slice(0, 8),
    imageAlt
  };
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  if (typeof document === 'undefined') return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function removeMetaTag(attr: 'name' | 'property', key: string) {
  if (typeof document === 'undefined') return;
  const el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (el) el.remove();
}

function setCanonicalLink(href: string) {
  if (typeof document === 'undefined') return;
  let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function setStructuredData(schemas: Record<string, unknown>[]) {
  if (typeof document === 'undefined') return;
  const existing = document.getElementById('travelist-jsonld');
  if (!schemas || schemas.length === 0) {
    if (existing) existing.remove();
    return;
  }

  const payload = schemas.length === 1 ? schemas[0] : { '@context': 'https://schema.org', '@graph': schemas };
  let script = existing as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = 'travelist-jsonld';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(payload);
}

export function applyDocumentSeo(input: DocumentSeoInput) {
  if (typeof document === 'undefined') return;

  const brand = (input.brandName || DEFAULT_BRAND_NAME).trim();
  const title = (input.title || DEFAULT_HOME_SEO_TITLE).trim();
  const description = truncateText(input.description || DEFAULT_HOME_SEO_DESCRIPTION, 160);
  const path = input.canonicalPath || window.location.pathname || '/';
  const canonicalUrl = buildCanonicalUrl(path, input.siteBaseUrl);
  const robotsValue = input.noIndex ? 'noindex, nofollow' : 'index, follow';

  document.title = title;
  setMetaTag('name', 'description', description);
  setMetaTag('name', 'robots', robotsValue);

  if (input.keywords && input.keywords.length > 0) {
    const cleanKeywords = Array.from(new Set(input.keywords.map((k) => k.trim()).filter(Boolean)));
    if (cleanKeywords.length > 0) {
      setMetaTag('name', 'keywords', cleanKeywords.join(', '));
    }
  } else {
    removeMetaTag('name', 'keywords');
  }

  setCanonicalLink(canonicalUrl);

  // Open Graph
  setMetaTag('property', 'og:type', input.ogType || 'website');
  setMetaTag('property', 'og:title', title);
  setMetaTag('property', 'og:description', description);
  setMetaTag('property', 'og:url', canonicalUrl);
  setMetaTag('property', 'og:site_name', brand);
  setMetaTag('property', 'og:locale', 'en_IN');

  // Twitter
  setMetaTag('name', 'twitter:card', 'summary_large_image');
  setMetaTag('name', 'twitter:title', title);
  setMetaTag('name', 'twitter:description', description);

  if (input.image && /^https?:\/\//i.test(input.image)) {
    setMetaTag('property', 'og:image', input.image);
    setMetaTag('name', 'twitter:image', input.image);
  } else {
    removeMetaTag('property', 'og:image');
    removeMetaTag('name', 'twitter:image');
  }

  setStructuredData(input.structuredData || []);
}

export function buildOrganizationAndAgencySchemas(
  baseUrl: string,
  settings: SiteSettings
): Record<string, unknown>[] {
  const brand = settings.brandName || DEFAULT_BRAND_NAME;
  const sameAs: string[] = [];
  if (settings.instagramUrl && /^https?:\/\//i.test(settings.instagramUrl)) {
    sameAs.push(settings.instagramUrl);
  }

  const org: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'TravelAgency'],
    '@id': `${baseUrl}/#organization`,
    name: brand,
    url: `${baseUrl}/`,
    description: settings.seoDescription || settings.footerText || DEFAULT_HOME_SEO_DESCRIPTION,
    areaServed: {
      '@type': 'Country',
      name: 'India'
    }
  };

  if (settings.logoUrl && /^https?:\/\//i.test(settings.logoUrl)) {
    org.logo = settings.logoUrl;
    org.image = settings.logoUrl;
  }
  if (settings.contactPhone) org.telephone = settings.contactPhone;
  if (settings.contactEmail) org.email = settings.contactEmail;
  if (settings.address) {
    org.address = {
      '@type': 'PostalAddress',
      streetAddress: settings.address,
      addressCountry: 'IN'
    };
  }
  if (sameAs.length > 0) org.sameAs = sameAs;

  const website: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${baseUrl}/#website`,
    name: brand,
    url: `${baseUrl}/`,
    inLanguage: 'en-IN',
    publisher: { '@id': `${baseUrl}/#organization` },
    potentialAction: {
      '@type': 'SearchAction',
      target: `${baseUrl}/explore?destination={search_term_string}`,
      'query-input': 'required name=search_term_string'
    }
  };

  return [org, website];
}

export function buildBreadcrumbSchema(
  baseUrl: string,
  items: { name: string; path: string }[]
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${baseUrl}${item.path.startsWith('/') ? item.path : `/${item.path}`}`
    }))
  };
}

function mapBookingAvailability(status?: Trip['bookingStatus']): string {
  switch (status) {
    case 'sold_out':
      return 'https://schema.org/SoldOut';
    case 'limited':
      return 'https://schema.org/LimitedAvailability';
    case 'completed':
    case 'cancelled':
      return 'https://schema.org/Discontinued';
    default:
      return 'https://schema.org/InStock';
  }
}

export function buildTouristTripSchema(
  baseUrl: string,
  trip: Trip,
  settings: SiteSettings
): Record<string, unknown> {
  const brand = settings.brandName || DEFAULT_BRAND_NAME;
  const generated = generateTripSeo(trip, brand);
  const url = `${baseUrl}/trips/${trip.slug}`;

  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    '@id': `${url}#trip`,
    name: trip.title,
    description: trip.metaDescription || generated.metaDescription,
    url,
    touristType: trip.isInternational ? 'International Travelers' : 'Domestic & Group Travelers',
    provider: {
      '@type': 'TravelAgency',
      name: brand,
      url: `${baseUrl}/`
    }
  };

  if (trip.coverImage && /^https?:\/\//i.test(trip.coverImage)) {
    schema.image = [trip.coverImage, ...(trip.gallery || []).filter((img) => /^https?:\/\//i.test(img))];
  }

  if (Array.isArray(trip.itinerary) && trip.itinerary.length > 0) {
    schema.itinerary = {
      '@type': 'ItemList',
      numberOfItems: trip.itinerary.length,
      itemListElement: trip.itinerary.map((day, idx) => ({
        '@type': 'ListItem',
        position: day.day || idx + 1,
        name: day.title,
        description: day.description
      }))
    };
  }

  if (typeof trip.pricePerPerson === 'number' && trip.pricePerPerson > 0) {
    schema.offers = {
      '@type': 'Offer',
      url,
      price: trip.pricePerPerson,
      priceCurrency: 'INR',
      availability: mapBookingAvailability(trip.bookingStatus)
    };
  }

  return schema;
}
