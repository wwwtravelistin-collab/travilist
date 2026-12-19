import React, { useState, useEffect } from 'react';
import { useAuth } from './context/AuthContext';
import { useTravel } from './context/TravelContext';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminLogin } from './pages/admin/AdminLogin';
import { TripDetailsPage } from './pages/TripDetailsPage';
import { Logo } from './components/common/Logo';
import { Trip } from './types/travel';
import { X, ExternalLink } from 'lucide-react';
import { applyDocumentSeo } from './lib/seo';

export const AdminApp: React.FC = () => {
  const { user, isAdmin, loading: authLoading } = useAuth();
  const { settings } = useTravel();
  const [previewTrip, setPreviewTrip] = useState<Trip | null>(null);

  useEffect(() => {
    applyDocumentSeo({
      title: `Admin CMS | ${settings.brandName || 'The Travelist'}`,
      description: 'Private administration portal.',
      canonicalPath: '/admin',
      noIndex: true,
      siteBaseUrl: settings.canonicalBaseUrl,
      brandName: settings.brandName || 'The Travelist'
    });
  }, [settings.brandName, settings.canonicalBaseUrl]);

  // Customer website URL - fallback to root or environment variable
  const customerSiteUrl = (import.meta.env.VITE_CUSTOMER_SITE_URL as string) || '/';

  const handleBackToWebsite = () => {
    if (customerSiteUrl && customerSiteUrl.startsWith('http') && !customerSiteUrl.includes(window.location.host)) {
      window.open(customerSiteUrl, '_blank', 'noopener,noreferrer');
    } else {
      window.history.pushState({}, '', '/');
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };

  const handlePreviewTrip = (trip: Trip) => {
    setPreviewTrip(trip);
  };

  // 1. Loading state while verifying Firebase Auth credentials
  if (authLoading) {
    return (
      <div className="min-h-screen bg-stone-950 flex flex-col items-center justify-center p-4 text-stone-100">
        <div className="flex flex-col items-center gap-4 animate-fadeIn">
          <Logo size="lg" showText={true} />
          <div className="flex items-center gap-2.5 text-xs text-amber-400 font-semibold tracking-wider uppercase mt-2">
            <div className="w-4 h-4 border-2 border-amber-400 border-t-transparent rounded-full animate-spin" />
            <span>Verifying Admin Access...</span>
          </div>
        </div>
      </div>
    );
  }

  // 2. Unauthenticated or non-admin state
  if (!user || !isAdmin) {
    return <AdminLogin onBackToHome={handleBackToWebsite} />;
  }

  // 3. Authenticated Admin View
  return (
    <div className="min-h-screen bg-stone-950 text-stone-100">
      <AdminDashboard
        onBackToWebsite={handleBackToWebsite}
        onPreviewTrip={handlePreviewTrip}
      />

      {/* In-app Customer Trip Preview Modal */}
      {previewTrip && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex flex-col overflow-y-auto">
          <div className="sticky top-0 z-10 bg-stone-900/95 border-b border-stone-800 px-6 py-3 flex items-center justify-between text-xs">
            <div className="flex items-center gap-3">
              <span className="px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 font-semibold uppercase tracking-wider text-[11px]">
                Trip Customer Preview
              </span>
              <span className="text-stone-300 font-medium">{previewTrip.title}</span>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  const targetUrl = customerSiteUrl.endsWith('/')
                    ? `${customerSiteUrl}trips/${previewTrip.slug}`
                    : `${customerSiteUrl}/trips/${previewTrip.slug}`;
                  window.open(targetUrl, '_blank', 'noopener,noreferrer');
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-stone-800 hover:bg-stone-700 text-stone-200 rounded-lg transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open in Live Site</span>
              </button>
              <button
                onClick={() => setPreviewTrip(null)}
                className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 transition-colors"
                aria-label="Close preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="flex-1 bg-stone-950">
            <TripDetailsPage
              trip={previewTrip}
              onBack={() => setPreviewTrip(null)}
              onSelectTrip={(t) => setPreviewTrip(t)}
            />
          </div>
        </div>
      )}
    </div>
  );
};
