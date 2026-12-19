import React, { useState, useEffect } from 'react';
import { useTravel } from './context/TravelContext';
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { WhatsAppButton } from './components/common/WhatsAppButton';
import { HomePage } from './pages/HomePage';
import { ExploreTripsPage } from './pages/ExploreTripsPage';
import { TripDetailsPage } from './pages/TripDetailsPage';
import { UpcomingTripsPage } from './pages/UpcomingTripsPage';
import { DestinationsPage } from './pages/DestinationsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { PolicyPage } from './pages/PolicyPage';
import { Trip } from './types/travel';
import {
  DEFAULT_HOME_SEO_TITLE,
  DEFAULT_HOME_SEO_DESCRIPTION,
  DEFAULT_HOME_KEYWORDS,
  applyDocumentSeo,
  buildBreadcrumbSchema,
  buildOrganizationAndAgencySchemas,
  buildTouristTripSchema,
  generateTripSeo,
  resolveBaseUrl
} from './lib/seo';

export const CustomerApp: React.FC = () => {
  const { trips, getTripBySlug, settings } = useTravel();

  // Route state
  const [currentPath, setCurrentPath] = useState<string>(() => {
    return window.location.pathname || '/';
  });
  const [currentParams, setCurrentParams] = useState<URLSearchParams>(() => {
    return new URLSearchParams(window.location.search);
  });

  // Selected trip for details view
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);

  // Sync state with browser location
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
      setCurrentParams(new URLSearchParams(window.location.search));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Sync dynamic SEO metadata, canonical URL, Open Graph, and JSON-LD structured data
  useEffect(() => {
    const brand = settings.brandName || 'The Travelist';
    const baseUrl = resolveBaseUrl(settings.canonicalBaseUrl);
    const globalNoIndex = Boolean(settings.defaultNoIndex);
    const homeKeywords = settings.seoKeywords
      ? settings.seoKeywords.split(',').map((k) => k.trim()).filter(Boolean)
      : DEFAULT_HOME_KEYWORDS;
    const defaultImage =
      settings.logoUrl && /^https?:\/\//i.test(settings.logoUrl) ? settings.logoUrl : undefined;

    if (currentPath.startsWith('/trips/')) {
      const slug = currentPath.replace('/trips/', '').replace(/\/+$/, '');
      const found = getTripBySlug(slug);
      if (found) {
        setSelectedTrip(found);
        const autoSeo = generateTripSeo(found, brand);
        const tripKeywords = [
          found.primaryKeyword || autoSeo.primaryKeyword,
          ...(Array.isArray(found.secondaryKeywords) && found.secondaryKeywords.length > 0
            ? found.secondaryKeywords
            : autoSeo.secondaryKeywords)
        ];

        applyDocumentSeo({
          title: found.seoTitle || autoSeo.seoTitle,
          description: found.metaDescription || autoSeo.metaDescription,
          canonicalPath: `/trips/${found.slug}`,
          keywords: tripKeywords,
          image: found.coverImage || defaultImage,
          ogType: 'article',
          noIndex: globalNoIndex || Boolean(found.isDraft) || Boolean(found.noIndex),
          siteBaseUrl: settings.canonicalBaseUrl,
          brandName: brand,
          structuredData: [
            buildTouristTripSchema(baseUrl, found, settings),
            buildBreadcrumbSchema(baseUrl, [
              { name: 'Home', path: '/' },
              { name: 'Explore Trips', path: '/explore' },
              { name: found.title, path: `/trips/${found.slug}` }
            ])
          ]
        });
      } else {
        setSelectedTrip(null);
        applyDocumentSeo({
          title: `Trip Not Found | ${brand}`,
          description: DEFAULT_HOME_SEO_DESCRIPTION,
          canonicalPath: currentPath,
          noIndex: true,
          siteBaseUrl: settings.canonicalBaseUrl,
          brandName: brand
        });
      }
    } else if (currentPath === '/') {
      applyDocumentSeo({
        title: settings.seoTitle || DEFAULT_HOME_SEO_TITLE,
        description: settings.seoDescription || DEFAULT_HOME_SEO_DESCRIPTION,
        canonicalPath: '/',
        keywords: homeKeywords,
        image: defaultImage,
        noIndex: globalNoIndex,
        siteBaseUrl: settings.canonicalBaseUrl,
        brandName: brand,
        structuredData: buildOrganizationAndAgencySchemas(baseUrl, settings)
      });
    } else if (currentPath === '/explore') {
      const destFilter = currentParams.get('destination');
      applyDocumentSeo({
        title: destFilter
          ? `${destFilter} Tour Packages | ${brand}`
          : `Explore Domestic & International Tour Packages | ${brand}`,
        description: destFilter
          ? `Explore curated ${destFilter} group tours and customized holiday packages with ${brand}.`
          : `Browse all domestic and international group tours, road trips, and customized holiday packages curated by ${brand}.`,
        canonicalPath: '/explore',
        keywords: destFilter ? [`${destFilter} Tour Packages`, ...homeKeywords] : homeKeywords,
        image: defaultImage,
        noIndex: globalNoIndex || Boolean(currentParams.toString()),
        siteBaseUrl: settings.canonicalBaseUrl,
        brandName: brand,
        structuredData: [
          buildBreadcrumbSchema(baseUrl, [
            { name: 'Home', path: '/' },
            { name: 'Explore Trips', path: '/explore' }
          ])
        ]
      });
    } else if (currentPath === '/upcoming') {
      applyDocumentSeo({
        title: `Upcoming Group Tour Departures | ${brand}`,
        description: `Check upcoming group tour batch dates across India and international destinations with ${brand}.`,
        canonicalPath: '/upcoming',
        keywords: ['Upcoming Group Tours', ...homeKeywords],
        image: defaultImage,
        noIndex: globalNoIndex,
        siteBaseUrl: settings.canonicalBaseUrl,
        brandName: brand,
        structuredData: [
          buildBreadcrumbSchema(baseUrl, [
            { name: 'Home', path: '/' },
            { name: 'Upcoming Departures', path: '/upcoming' }
          ])
        ]
      });
    } else if (currentPath === '/destinations') {
      applyDocumentSeo({
        title: `Destinations | Domestic & International Tours | ${brand}`,
        description: `Explore top domestic and international travel destinations with ${brand}—from Kashmir, Manali, Goa and Kerala to Dubai, Thailand, Bali and Vietnam.`,
        canonicalPath: '/destinations',
        keywords: ['Tour Destinations', 'Domestic Tour Packages', 'International Tour Packages', ...homeKeywords],
        image: defaultImage,
        noIndex: globalNoIndex,
        siteBaseUrl: settings.canonicalBaseUrl,
        brandName: brand,
        structuredData: [
          buildBreadcrumbSchema(baseUrl, [
            { name: 'Home', path: '/' },
            { name: 'Destinations', path: '/destinations' }
          ])
        ]
      });
    } else if (currentPath === '/about') {
      applyDocumentSeo({
        title: `About ${brand} | Group & Customized Travel Experts`,
        description: `Learn the story behind ${brand} and how we design memorable domestic and international group tours and customized holiday packages.`,
        canonicalPath: '/about',
        keywords: homeKeywords,
        image: defaultImage,
        noIndex: globalNoIndex,
        siteBaseUrl: settings.canonicalBaseUrl,
        brandName: brand,
        structuredData: [
          ...buildOrganizationAndAgencySchemas(baseUrl, settings),
          buildBreadcrumbSchema(baseUrl, [
            { name: 'Home', path: '/' },
            { name: 'About Us', path: '/about' }
          ])
        ]
      });
    } else if (currentPath === '/contact') {
      applyDocumentSeo({
        title: `Contact ${brand} | Plan Your Tour Package`,
        description: `Get in touch with ${brand} for domestic and international group tours, customized holiday packages, and trip bookings.`,
        canonicalPath: '/contact',
        keywords: homeKeywords,
        image: defaultImage,
        noIndex: globalNoIndex,
        siteBaseUrl: settings.canonicalBaseUrl,
        brandName: brand,
        structuredData: [
          buildBreadcrumbSchema(baseUrl, [
            { name: 'Home', path: '/' },
            { name: 'Contact', path: '/contact' }
          ])
        ]
      });
    } else if (currentPath === '/privacy') {
      applyDocumentSeo({
        title: `Privacy Policy | ${brand}`,
        description: `Read the privacy policy for ${brand}.`,
        canonicalPath: '/privacy',
        noIndex: globalNoIndex,
        siteBaseUrl: settings.canonicalBaseUrl,
        brandName: brand
      });
    } else if (currentPath === '/terms') {
      applyDocumentSeo({
        title: `Terms & Conditions | ${brand}`,
        description: `Read the booking terms and conditions for ${brand}.`,
        canonicalPath: '/terms',
        noIndex: globalNoIndex,
        siteBaseUrl: settings.canonicalBaseUrl,
        brandName: brand
      });
    } else if (currentPath === '/cancellation-policy') {
      applyDocumentSeo({
        title: `Cancellation Policy | ${brand}`,
        description: `Read the trip cancellation and refund policy for ${brand}.`,
        canonicalPath: '/cancellation-policy',
        noIndex: globalNoIndex,
        siteBaseUrl: settings.canonicalBaseUrl,
        brandName: brand
      });
    } else {
      applyDocumentSeo({
        title: settings.seoTitle || DEFAULT_HOME_SEO_TITLE,
        description: settings.seoDescription || DEFAULT_HOME_SEO_DESCRIPTION,
        canonicalPath: currentPath,
        noIndex: true,
        siteBaseUrl: settings.canonicalBaseUrl,
        brandName: brand
      });
    }
  }, [currentPath, currentParams, trips, settings]);

  const navigate = (path: string) => {
    const [pathPart, queryPart] = path.split('?');
    window.history.pushState({}, '', path);
    setCurrentPath(pathPart || '/');
    setCurrentParams(new URLSearchParams(queryPart || ''));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectTrip = (trip: Trip) => {
    setSelectedTrip(trip);
    navigate(`/trips/${trip.slug}`);
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col font-sans selection:bg-amber-500 selection:text-stone-950">
      {/* Header with admin button strictly disabled on customer website */}
      <Header currentPath={currentPath} navigate={navigate} showAdminButton={false} />

      <main className="flex-1">
        {/* Route handling for Customer website */}
        {currentPath.startsWith('/trips/') && selectedTrip ? (
          <TripDetailsPage
            trip={selectedTrip}
            onBack={() => navigate('/explore')}
            onSelectTrip={handleSelectTrip}
          />
        ) : currentPath === '/explore' ? (
          <ExploreTripsPage
            onSelectTrip={handleSelectTrip}
            initialParams={currentParams}
          />
        ) : currentPath === '/upcoming' ? (
          <UpcomingTripsPage onSelectTrip={handleSelectTrip} />
        ) : currentPath === '/destinations' ? (
          <DestinationsPage
            onSelectDestination={(destName) =>
              navigate(`/explore?destination=${encodeURIComponent(destName)}`)
            }
          />
        ) : currentPath === '/about' ? (
          <AboutPage />
        ) : currentPath === '/contact' ? (
          <ContactPage />
        ) : currentPath === '/privacy' ? (
          <PolicyPage type="privacy" navigate={navigate} />
        ) : currentPath === '/terms' ? (
          <PolicyPage type="terms" navigate={navigate} />
        ) : currentPath === '/cancellation-policy' ? (
          <PolicyPage type="cancellation" navigate={navigate} />
        ) : (
          <HomePage navigate={navigate} onSelectTrip={handleSelectTrip} />
        )}
      </main>

      {/* Footer with admin link strictly disabled on customer website */}
      <Footer navigate={navigate} showAdminLink={false} />
      <WhatsAppButton />
    </div>
  );
};
