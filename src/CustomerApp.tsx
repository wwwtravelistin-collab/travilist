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

  // Sync document title and handle trip slug lookup
  useEffect(() => {
    if (currentPath.startsWith('/trips/')) {
      const slug = currentPath.replace('/trips/', '');
      const found = getTripBySlug(slug);
      if (found) {
        setSelectedTrip(found);
        document.title = `${found.title} | ${settings.brandName || 'The Travelist'}`;
      }
    } else if (currentPath === '/') {
      document.title = `${settings.brandName || 'The Travelist'} | Curated Expeditions & Road Trips`;
    } else if (currentPath === '/explore') {
      document.title = `Explore All Journeys | ${settings.brandName || 'The Travelist'}`;
    } else if (currentPath === '/upcoming') {
      document.title = `Upcoming Departures Calendar | ${settings.brandName || 'The Travelist'}`;
    } else if (currentPath === '/destinations') {
      document.title = `Destinations | ${settings.brandName || 'The Travelist'}`;
    } else if (currentPath === '/about') {
      document.title = `About Us | ${settings.brandName || 'The Travelist'}`;
    } else if (currentPath === '/contact') {
      document.title = `Contact Us | ${settings.brandName || 'The Travelist'}`;
    } else if (currentPath === '/privacy') {
      document.title = `Privacy Policy | ${settings.brandName || 'The Travelist'}`;
    } else if (currentPath === '/terms') {
      document.title = `Terms & Conditions | ${settings.brandName || 'The Travelist'}`;
    } else if (currentPath === '/cancellation-policy') {
      document.title = `Cancellation Policy | ${settings.brandName || 'The Travelist'}`;
    }
  }, [currentPath, trips, settings.brandName]);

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
