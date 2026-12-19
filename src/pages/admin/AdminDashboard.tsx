import React, { useState } from 'react';
import {
  Compass,
  LayoutDashboard,
  Map,
  Image,
  Inbox,
  Settings,
  Plus,
  Edit2,
  Trash2,
  Copy,
  Eye,
  CheckCircle,
  AlertCircle,
  LogOut,
  Phone,
  MessageCircle,
  Download,
  Search,
  ExternalLink,
  Shield,
  Sparkles,
  RefreshCw,
  FolderTree
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTravel } from '../../context/TravelContext';
import { Trip, Banner, Destination, Category, Inquiry, InquiryStatus } from '../../types/travel';
import { AdminTripEditor } from './AdminTripEditor';
import {
  generateDirectCustomerWhatsAppUrl,
  cleanWhatsAppNumber,
  generateFloatingWhatsAppUrl,
  DEFAULT_WHATSAPP_NUMBER,
  DEFAULT_WHATSAPP_MESSAGE
} from '../../lib/whatsapp';
import { Logo, THE_TRAVELIST_LOGO_URL } from '../../components/common/Logo';
import {
  DEFAULT_HOME_SEO_TITLE,
  DEFAULT_HOME_SEO_DESCRIPTION,
  DEFAULT_HOME_KEYWORDS,
  resolveBaseUrl
} from '../../lib/seo';

interface AdminDashboardProps {
  onBackToWebsite: () => void;
  onPreviewTrip: (trip: Trip) => void;
}

type AdminTab = 'overview' | 'trips' | 'banners' | 'destinations' | 'inquiries' | 'contact' | 'settings';

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  onBackToWebsite,
  onPreviewTrip
}) => {
  const { user, logout } = useAuth();
  const {
    trips,
    publishedTrips,
    banners,
    destinations,
    categories,
    inquiries,
    settings,
    saveTrip,
    deleteTrip,
    toggleTripPublish,
    saveBanner,
    deleteBanner,
    saveDestination,
    deleteDestination,
    saveCategory,
    deleteCategory,
    saveSiteSettings,
    updateInquiryStatus,
    seedInitialDataToFirestore,
    clearDemoDataFromFirestore,
    isSeeding
  } = useTravel();

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');

  // Trip editor modal state
  const [editingTrip, setEditingTrip] = useState<Trip | null>(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [tripSearch, setTripSearch] = useState('');

  // Delete trip confirmation state
  const [deleteConfirmTripId, setDeleteConfirmTripId] = useState<string | null>(null);

  // Inquiries filter & search
  const [inquiryStatusFilter, setInquiryStatusFilter] = useState<string>('all');
  const [inquirySearch, setInquirySearch] = useState('');

  // Banner modal state
  const [editingBanner, setEditingBanner] = useState<Partial<Banner> | null>(null);
  const [isBannerModalOpen, setIsBannerModalOpen] = useState(false);

  // Destination modal state
  const [editingDestination, setEditingDestination] = useState<Partial<Destination> | null>(null);
  const [isDestModalOpen, setIsDestModalOpen] = useState(false);

  // Category modal state
  const [editingCategory, setEditingCategory] = useState<Partial<Category> | null>(null);
  const [isCatModalOpen, setIsCatModalOpen] = useState(false);

  // Settings form states
  const [brandName, setBrandName] = useState(settings.brandName || 'The Travelist');
  const initialLogo = !settings.logoUrl || settings.logoUrl.includes('AfuZlgyz9Ah') ? THE_TRAVELIST_LOGO_URL : settings.logoUrl;
  const [logoUrl, setLogoUrl] = useState(initialLogo);
  const initialWhatsApp =
    settings.whatsappNumber && settings.whatsappNumber !== '+91 98765 43210'
      ? settings.whatsappNumber
      : DEFAULT_WHATSAPP_NUMBER;
  const initialPhone =
    settings.contactPhone && settings.contactPhone !== '+91 98765 43210'
      ? settings.contactPhone
      : DEFAULT_WHATSAPP_NUMBER;

  const [whatsappNumber, setWhatsappNumber] = useState(initialWhatsApp);
  const [contactPhone, setContactPhone] = useState(initialPhone);
  const [contactEmail, setContactEmail] = useState(settings.contactEmail || 'explore@thetravelist.in');
  const [address, setAddress] = useState(settings.address || 'Indiranagar, Bengaluru, Karnataka & New Delhi');
  const [instagramUrl, setInstagramUrl] = useState(settings.instagramUrl || 'https://www.instagram.com/thetravelist.in/');
  const [instagramHandle, setInstagramHandle] = useState(settings.instagramHandle || '@thetravelist.in');
  const [heroHeadline, setHeroHeadline] = useState(settings.heroHeadline || '');
  const [defaultCurrency, setDefaultCurrency] = useState(settings.defaultCurrency || '₹');
  const [footerText, setFooterText] = useState(settings.footerText || '');
  const [announcementText, setAnnouncementText] = useState(
    settings.announcementText || '✨ 2026 Himalayan & Northeast Expedition Batches Now Open!'
  );
  const [announcementCtaText, setAnnouncementCtaText] = useState(
    settings.announcementCtaText || 'Explore Dates →'
  );
  const [announcementTripSlug, setAnnouncementTripSlug] = useState(
    settings.announcementTripSlug || ''
  );
  const [suggestionsEyebrow, setSuggestionsEyebrow] = useState(
    settings.suggestionsEyebrow || 'Handpicked & Curated'
  );
  const [suggestionsTitle, setSuggestionsTitle] = useState(
    settings.suggestionsTitle || 'Featured Expeditions'
  );
  const [suggestionsDescription, setSuggestionsDescription] = useState(
    settings.suggestionsDescription ||
      'Road trips, high-altitude passes, and pristine rainforest trails crafted by seasoned travel captains.'
  );
  const [suggestedTripIds, setSuggestedTripIds] = useState<string[]>(
    Array.isArray(settings.suggestedTripIds) ? settings.suggestedTripIds : []
  );
  const [canonicalBaseUrl, setCanonicalBaseUrl] = useState(settings.canonicalBaseUrl || '');
  const [seoTitle, setSeoTitle] = useState(settings.seoTitle || DEFAULT_HOME_SEO_TITLE);
  const [seoDescription, setSeoDescription] = useState(
    settings.seoDescription || DEFAULT_HOME_SEO_DESCRIPTION
  );
  const [seoKeywords, setSeoKeywords] = useState(
    settings.seoKeywords || DEFAULT_HOME_KEYWORDS.join(', ')
  );
  const [defaultNoIndex, setDefaultNoIndex] = useState(Boolean(settings.defaultNoIndex));
  const [settingsSuccess, setSettingsSuccess] = useState(false);
  const [contactSuccess, setContactSuccess] = useState(false);

  // Synchronize state when Firestore site settings load or update
  React.useEffect(() => {
    if (settings.whatsappNumber) {
      setWhatsappNumber(settings.whatsappNumber === '+91 98765 43210' ? DEFAULT_WHATSAPP_NUMBER : settings.whatsappNumber);
    }
    if (settings.contactPhone) {
      setContactPhone(settings.contactPhone === '+91 98765 43210' ? DEFAULT_WHATSAPP_NUMBER : settings.contactPhone);
    }
    if (settings.contactEmail) setContactEmail(settings.contactEmail);
    if (settings.address) setAddress(settings.address);
    if (settings.instagramUrl) setInstagramUrl(settings.instagramUrl);
    if (settings.instagramHandle) setInstagramHandle(settings.instagramHandle);
    if (settings.brandName) setBrandName(settings.brandName);
    if (settings.defaultCurrency) setDefaultCurrency(settings.defaultCurrency);
    if (settings.footerText) setFooterText(settings.footerText);
    if (settings.logoUrl) setLogoUrl(settings.logoUrl);
    if (settings.announcementText !== undefined) setAnnouncementText(settings.announcementText);
    if (settings.announcementCtaText !== undefined) setAnnouncementCtaText(settings.announcementCtaText);
    if (settings.announcementTripSlug !== undefined) setAnnouncementTripSlug(settings.announcementTripSlug);
    if (settings.suggestionsEyebrow !== undefined) setSuggestionsEyebrow(settings.suggestionsEyebrow);
    if (settings.suggestionsTitle !== undefined) setSuggestionsTitle(settings.suggestionsTitle);
    if (settings.suggestionsDescription !== undefined) setSuggestionsDescription(settings.suggestionsDescription);
    if (Array.isArray(settings.suggestedTripIds)) setSuggestedTripIds(settings.suggestedTripIds);
    if (settings.canonicalBaseUrl !== undefined) setCanonicalBaseUrl(settings.canonicalBaseUrl);
    if (settings.seoTitle !== undefined) setSeoTitle(settings.seoTitle);
    if (settings.seoDescription !== undefined) setSeoDescription(settings.seoDescription);
    if (settings.seoKeywords !== undefined) setSeoKeywords(settings.seoKeywords);
    if (settings.defaultNoIndex !== undefined) setDefaultNoIndex(Boolean(settings.defaultNoIndex));
  }, [settings]);

  // Stats calculation
  const totalTrips = trips.length;
  const draftTrips = trips.filter((t) => t.isDraft).length;
  const newInquiries = inquiries.filter((i) => i.status === 'new').length;
  const upcomingDeparturesCount = trips.reduce((acc, t) => acc + (t.departureDates?.length || 0), 0);

  // Handlers for trips
  const handleCreateTrip = () => {
    setEditingTrip(null);
    setIsEditorOpen(true);
  };

  const handleEditTrip = (trip: Trip) => {
    setEditingTrip(trip);
    setIsEditorOpen(true);
  };

  const handleDuplicateTrip = async (trip: Trip) => {
    const duplicated: Partial<Trip> = {
      ...trip,
      id: undefined,
      title: `${trip.title} (Copy)`,
      slug: `${trip.slug}-copy-${Date.now().toString().slice(-4)}`,
      isDraft: true,
      isFeatured: false
    };
    await saveTrip(duplicated);
  };

  const handleDeleteTrip = async (id: string) => {
    await deleteTrip(id);
    setDeleteConfirmTripId(null);
  };

  // CSV Export for Inquiries
  const handleExportInquiriesCsv = () => {
    if (inquiries.length === 0) return;
    const headers = ['ID', 'Date', 'Customer Name', 'Phone', 'Email', 'Trip', 'Departure Date', 'Travelers', 'Status', 'Message'];
    const rows = inquiries.map((i) => [
      i.id,
      i.createdAt,
      `"${(i.customerName || '').replace(/"/g, '""')}"`,
      `"${(i.phone || '').replace(/"/g, '""')}"`,
      `"${(i.email || '').replace(/"/g, '""')}"`,
      `"${(i.tripTitle || '').replace(/"/g, '""')}"`,
      i.preferredDepartureDate || '',
      i.travelersCount || 1,
      i.status,
      `"${(i.message || '').replace(/"/g, '""')}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `the-travelist-inquiries-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Save Contact & WhatsApp Settings
  const handleSaveContactSettings = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    await saveSiteSettings({
      whatsappNumber,
      contactPhone,
      contactEmail,
      address,
      instagramUrl,
      instagramHandle
    });
    setContactSuccess(true);
    setTimeout(() => setContactSuccess(false), 4000);
  };

  const toggleSuggestedTrip = (tripId: string) => {
    setSuggestedTripIds((prev) =>
      prev.includes(tripId) ? prev.filter((id) => id !== tripId) : [...prev, tripId]
    );
  };

  // Save Settings
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    await saveSiteSettings({
      brandName,
      logoUrl,
      whatsappNumber,
      contactPhone,
      contactEmail,
      address,
      instagramUrl,
      instagramHandle,
      heroHeadline,
      defaultCurrency,
      footerText,
      announcementText,
      announcementCtaText,
      announcementTripSlug,
      suggestionsEyebrow,
      suggestionsTitle,
      suggestionsDescription,
      suggestedTripIds,
      canonicalBaseUrl: canonicalBaseUrl.trim().replace(/\/+$/, ''),
      seoTitle: seoTitle.trim(),
      seoDescription: seoDescription.trim(),
      seoKeywords: seoKeywords.trim(),
      defaultNoIndex
    });
    setSettingsSuccess(true);
    setTimeout(() => setSettingsSuccess(false), 3000);
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col lg:flex-row">
      {/* Sidebar Navigation */}
      <aside className="w-full lg:w-64 bg-stone-900 border-b lg:border-b-0 lg:border-r border-stone-800 p-4 sm:p-6 flex flex-col justify-between shrink-0">
        <div className="space-y-6">
          {/* Brand header */}
          <div className="flex items-center justify-between">
            <Logo
              size="md"
              subtitle="Admin CMS"
              onClick={onBackToWebsite}
            />
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5 pt-2">
            {[
              { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard },
              { id: 'trips', label: `Trips & Itineraries (${totalTrips})`, icon: Map },
              { id: 'banners', label: `Hero Banners (${banners.length})`, icon: Image },
              { id: 'destinations', label: `Destinations & Categories`, icon: FolderTree },
              { id: 'inquiries', label: `Inquiries (${newInquiries} New)`, icon: Inbox, alert: newInquiries > 0 },
              { id: 'contact', label: 'Contact Settings', icon: MessageCircle },
              { id: 'settings', label: 'Website Settings', icon: Settings }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as AdminTab)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30 font-bold'
                      : 'text-stone-300 hover:bg-stone-800/80 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </div>
                  {tab.alert && (
                    <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* User profile & actions */}
        <div className="pt-6 border-t border-stone-800/80 space-y-3">
          <div className="flex items-center gap-2 text-xs text-stone-400 truncate">
            <Shield className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span className="truncate">{user?.email || 'Administrator'}</span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={onBackToWebsite}
              className="w-full py-2 bg-stone-800 hover:bg-stone-700 text-stone-200 rounded-xl text-[11px] font-medium flex items-center justify-center gap-1.5 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Public Site</span>
            </button>
            <button
              onClick={logout}
              className="w-full py-2 bg-rose-950/40 hover:bg-rose-900/60 text-rose-300 border border-rose-900/40 rounded-xl text-[11px] font-medium flex items-center justify-center gap-1.5 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Admin Content Area */}
      <main className="flex-1 p-4 sm:p-8 lg:p-10 overflow-y-auto">
        {/* ================= OVERVIEW TAB ================= */}
        {activeTab === 'overview' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase font-semibold text-amber-400">Control Panel</span>
                <h1 className="font-serif text-3xl font-bold text-white mt-0.5">Welcome, Captain</h1>
                <p className="text-xs text-stone-400">All trip updates, prices, banners and settings persist directly to Firebase Firestore.</p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={handleCreateTrip}
                  className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 text-stone-950 font-bold px-4 py-2.5 rounded-xl text-xs shadow-lg transition-all"
                >
                  <Plus className="w-4 h-4" />
                  <span>Create Expedition</span>
                </button>

                <button
                  onClick={() => seedInitialDataToFirestore()}
                  disabled={isSeeding}
                  className="flex items-center gap-1.5 bg-stone-800 hover:bg-stone-700 text-stone-200 font-semibold px-3.5 py-2.5 rounded-xl text-xs transition-colors border border-stone-700 disabled:opacity-50"
                  title="Populates Cloud Firestore with authentic sample trips, banners, categories, and settings"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>{isSeeding ? 'Seeding...' : 'Seed Sample Data'}</span>
                </button>
              </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-stone-900 border border-stone-800 rounded-2xl p-5 space-y-1">
                <span className="text-xs text-stone-400 font-medium">Published Expeditions</span>
                <p className="font-serif text-3xl font-bold text-emerald-400">{publishedTrips.length}</p>
                <span className="text-[10px] text-stone-500">Live for visitors</span>
              </div>

              <div className="bg-stone-900 border border-stone-800 rounded-2xl p-5 space-y-1">
                <span className="text-xs text-stone-400 font-medium">Draft Trips</span>
                <p className="font-serif text-3xl font-bold text-amber-400">{draftTrips}</p>
                <span className="text-[10px] text-stone-500">Hidden from public</span>
              </div>

              <div className="bg-stone-900 border border-stone-800 rounded-2xl p-5 space-y-1">
                <span className="text-xs text-stone-400 font-medium">Active Inquiries</span>
                <p className="font-serif text-3xl font-bold text-white">{inquiries.length}</p>
                <span className="text-[10px] text-emerald-400 font-semibold">{newInquiries} require action</span>
              </div>

              <div className="bg-stone-900 border border-stone-800 rounded-2xl p-5 space-y-1">
                <span className="text-xs text-stone-400 font-medium">Upcoming Batches</span>
                <p className="font-serif text-3xl font-bold text-stone-200">{upcomingDeparturesCount}</p>
                <span className="text-[10px] text-stone-500">Scheduled departures</span>
              </div>
            </div>

            {/* Quick Actions Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div
                onClick={() => setActiveTab('trips')}
                className="bg-stone-900 border border-stone-800 hover:border-amber-500/40 rounded-2xl p-5 cursor-pointer transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                  <Map className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-base font-bold text-white group-hover:text-amber-400">Manage Expeditions</h3>
                <p className="text-xs text-stone-400 mt-1">Add, edit, duplicate or toggle drafts for all travel packages.</p>
              </div>

              <div
                onClick={() => setActiveTab('inquiries')}
                className="bg-stone-900 border border-stone-800 hover:border-emerald-500/40 rounded-2xl p-5 cursor-pointer transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                  <Inbox className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-base font-bold text-white group-hover:text-emerald-400">Inquiry Leads Desk</h3>
                <p className="text-xs text-stone-400 mt-1">Directly chat on WhatsApp or call customers inquiring about trips.</p>
              </div>

              <div
                onClick={() => setActiveTab('contact')}
                className="bg-stone-900 border border-stone-800 hover:border-emerald-500/40 rounded-2xl p-5 cursor-pointer transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                  <MessageCircle className="w-5 h-5 fill-emerald-400 stroke-none" />
                </div>
                <h3 className="font-serif text-base font-bold text-white group-hover:text-emerald-400">WhatsApp & Contact</h3>
                <p className="text-xs text-stone-400 mt-1">Update official WhatsApp number (+91 7987395846) & floating chat button.</p>
              </div>

              <div
                onClick={() => setActiveTab('settings')}
                className="bg-stone-900 border border-stone-800 hover:border-amber-500/40 rounded-2xl p-5 cursor-pointer transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-stone-800 text-stone-200 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                  <Settings className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-base font-bold text-white group-hover:text-amber-400">Website CMS</h3>
                <p className="text-xs text-stone-400 mt-1">Configure brand logo, currency, headlines, and footer story.</p>
              </div>
            </div>

            {/* Recent Inquiries Quick Table */}
            <div className="bg-stone-900 border border-stone-800 rounded-3xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-xl font-bold text-white">Recent Customer Inquiries</h3>
                  <p className="text-xs text-stone-400">Latest leads submitted via website and trip booking requests</p>
                </div>
                <button
                  onClick={() => setActiveTab('inquiries')}
                  className="text-xs font-semibold text-amber-400 hover:underline"
                >
                  View All ({inquiries.length}) &rarr;
                </button>
              </div>

              {inquiries.length === 0 ? (
                <div className="p-8 text-center text-xs text-stone-500 bg-stone-950/40 rounded-2xl border border-stone-800">
                  No customer inquiries received yet. Visitors can submit inquiries from trip pages or WhatsApp buttons.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-stone-800 text-stone-400 uppercase font-semibold">
                        <th className="py-2.5 px-3">Date</th>
                        <th className="py-2.5 px-3">Customer</th>
                        <th className="py-2.5 px-3">Trip</th>
                        <th className="py-2.5 px-3">Status</th>
                        <th className="py-2.5 px-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-800/60">
                      {inquiries.slice(0, 5).map((inq) => {
                        const directWa = generateDirectCustomerWhatsAppUrl(inq.phone, inq.customerName, inq.tripTitle);

                        return (
                          <tr key={inq.id} className="hover:bg-stone-800/40">
                            <td className="py-3 px-3 text-stone-400">
                              {new Date(inq.createdAt).toLocaleDateString()}
                            </td>
                            <td className="py-3 px-3">
                              <span className="font-semibold text-white block">{inq.customerName}</span>
                              <span className="text-[11px] text-stone-400">{inq.phone}</span>
                            </td>
                            <td className="py-3 px-3 text-stone-300">
                              {inq.tripTitle || 'General Inquiry'}
                            </td>
                            <td className="py-3 px-3">
                              <span
                                className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                                  inq.status === 'new'
                                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                                    : inq.status === 'converted'
                                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                                    : 'bg-stone-800 text-stone-300'
                                }`}
                              >
                                {inq.status}
                              </span>
                            </td>
                            <td className="py-3 px-3 text-right">
                              <a
                                href={directWa}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-[11px] px-2.5 py-1 rounded-lg"
                              >
                                <MessageCircle className="w-3 h-3 fill-white" />
                                <span>WhatsApp</span>
                              </a>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ================= TRIPS MANAGEMENT TAB ================= */}
        {activeTab === 'trips' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase font-semibold text-amber-400">Inventory</span>
                <h1 className="font-serif text-3xl font-bold text-white mt-0.5">Trips & Itineraries</h1>
                <p className="text-xs text-stone-400">Manage packages, itineraries, departure dates, pricing, and draft status.</p>
              </div>

              <button
                onClick={handleCreateTrip}
                className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 text-stone-950 font-bold px-4 py-2.5 rounded-xl text-xs shadow-lg transition-all self-start sm:self-auto"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Trip</span>
              </button>
            </div>

            {/* Filter/Search */}
            <div className="bg-stone-900 border border-stone-800 rounded-2xl p-3 flex items-center gap-3">
              <Search className="w-4 h-4 text-stone-400 ml-2" />
              <input
                type="text"
                value={tripSearch}
                onChange={(e) => setTripSearch(e.target.value)}
                placeholder="Search trip by title or destination..."
                className="flex-1 bg-transparent text-sm text-stone-100 placeholder-stone-500 focus:outline-none"
              />
              <span className="text-xs text-stone-400 mr-2">
                {trips.length} Total ({publishedTrips.length} Published)
              </span>
            </div>

            {/* Trip List Table */}
            <div className="bg-stone-900 border border-stone-800 rounded-3xl overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="bg-stone-900/90 border-b border-stone-800 text-stone-400 uppercase font-semibold">
                      <th className="py-3 px-4">Trip</th>
                      <th className="py-3 px-4">Destination</th>
                      <th className="py-3 px-4">Duration</th>
                      <th className="py-3 px-4">Price</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4">Visibility</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-800">
                    {trips
                      .filter((t) =>
                        tripSearch
                          ? t.title.toLowerCase().includes(tripSearch.toLowerCase()) ||
                            t.destination.toLowerCase().includes(tripSearch.toLowerCase())
                          : true
                      )
                      .map((trip) => (
                        <tr key={trip.id} className="hover:bg-stone-800/40 transition-colors">
                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 rounded-xl overflow-hidden bg-stone-950 shrink-0">
                                <img src={trip.coverImage} alt="" className="w-full h-full object-cover" />
                              </div>
                              <div>
                                <span className="font-bold text-white text-sm block line-clamp-1">
                                  {trip.title}
                                </span>
                                <span className="text-[11px] text-stone-400 font-mono">
                                  /trips/{trip.slug}
                                </span>
                              </div>
                            </div>
                          </td>

                          <td className="py-3.5 px-4 text-stone-300">
                            {trip.destination}
                          </td>

                          <td className="py-3.5 px-4 text-stone-300">
                            {trip.durationDays}D / {trip.durationNights}N
                          </td>

                          <td className="py-3.5 px-4 font-bold text-amber-400">
                            {settings.defaultCurrency || '₹'}{trip.pricePerPerson.toLocaleString('en-IN')}
                          </td>

                          <td className="py-3.5 px-4">
                            <span
                              className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                                trip.bookingStatus === 'limited'
                                  ? 'bg-rose-500/20 text-rose-300'
                                  : trip.bookingStatus === 'sold_out'
                                  ? 'bg-stone-800 text-stone-400'
                                  : 'bg-emerald-500/20 text-emerald-300'
                              }`}
                            >
                              {trip.bookingStatus}
                            </span>
                          </td>

                          <td className="py-3.5 px-4">
                            <button
                              onClick={() => toggleTripPublish(trip.id, trip.isDraft)}
                              className={`text-[11px] font-semibold px-2.5 py-1 rounded-lg border transition-all ${
                                trip.isDraft
                                  ? 'bg-stone-800 border-stone-700 text-stone-400'
                                  : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                              }`}
                            >
                              {trip.isDraft ? 'Draft (Hidden)' : 'Published (Live)'}
                            </button>
                          </td>

                          <td className="py-3.5 px-4 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                onClick={() => onPreviewTrip(trip)}
                                className="p-1.5 text-stone-400 hover:text-white rounded-lg hover:bg-stone-800"
                                title="Preview Trip"
                              >
                                <Eye className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleEditTrip(trip)}
                                className="p-1.5 text-stone-400 hover:text-amber-400 rounded-lg hover:bg-stone-800"
                                title="Edit Trip"
                              >
                                <Edit2 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDuplicateTrip(trip)}
                                className="p-1.5 text-stone-400 hover:text-white rounded-lg hover:bg-stone-800"
                                title="Duplicate Trip"
                              >
                                <Copy className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => setDeleteConfirmTripId(trip.id)}
                                className="p-1.5 text-stone-400 hover:text-rose-400 rounded-lg hover:bg-stone-800"
                                title="Delete Trip"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ================= BANNERS TAB ================= */}
        {activeTab === 'banners' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase font-semibold text-amber-400">Visuals</span>
                <h1 className="font-serif text-3xl font-bold text-white mt-0.5">Hero Banners & Carousel</h1>
                <p className="text-xs text-stone-400">Manage promotional slides displayed on the homepage hero section.</p>
              </div>

              <button
                onClick={() => {
                  setEditingBanner({
                    title: 'New Himalayan Expedition',
                    subtitle: 'Embark on an unscripted road adventure with The Travelist.',
                    imageUrl: 'https://images.unsplash.com/photo-1598890777032-bde835ba27c2?auto=format&fit=crop&w=1920&q=80',
                    ctaText: 'Explore Expedition',
                    ctaLink: '/explore',
                    isActive: true,
                    order: banners.length + 1
                  });
                  setIsBannerModalOpen(true);
                }}
                className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 text-stone-950 font-bold px-4 py-2.5 rounded-xl text-xs shadow-lg transition-all self-start sm:self-auto"
              >
                <Plus className="w-4 h-4" />
                <span>Add Hero Banner</span>
              </button>
            </div>

            {/* Banners Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {banners.map((banner) => (
                <div
                  key={banner.id}
                  className="bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden shadow-xl flex flex-col justify-between"
                >
                  <div className="aspect-[16/9] relative overflow-hidden bg-stone-950">
                    <img src={banner.imageUrl} alt="" className="w-full h-full object-cover" />
                    <div className="absolute top-2 right-2">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          banner.isActive ? 'bg-emerald-500/90 text-white' : 'bg-stone-800 text-stone-400'
                        }`}
                      >
                        {banner.isActive ? 'Active' : 'Hidden'}
                      </span>
                    </div>
                  </div>

                  <div className="p-4 space-y-2 flex-1">
                    <span className="text-[10px] text-amber-400 font-bold">Order #{banner.order}</span>
                    <h3 className="font-serif text-lg font-bold text-white line-clamp-1">{banner.title}</h3>
                    <p className="text-xs text-stone-400 line-clamp-2">{banner.subtitle}</p>
                  </div>

                  <div className="p-4 pt-0 border-t border-stone-800/80 flex items-center justify-between text-xs">
                    <button
                      onClick={() => {
                        setEditingBanner(banner);
                        setIsBannerModalOpen(true);
                      }}
                      className="text-amber-400 hover:underline font-semibold"
                    >
                      Edit Banner
                    </button>
                    <button
                      onClick={() => deleteBanner(banner.id)}
                      className="text-stone-400 hover:text-rose-400"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= DESTINATIONS & CATEGORIES TAB ================= */}
        {activeTab === 'destinations' && (
          <div className="space-y-10 animate-fadeIn">
            {/* Destinations */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-white">Destinations ({destinations.length})</h2>
                  <p className="text-xs text-stone-400">Geographic landing destinations featured on the homepage</p>
                </div>
                <button
                  onClick={() => {
                    setEditingDestination({
                      name: '',
                      slug: '',
                      stateOrCountry: 'India',
                      description: '',
                      coverImage: 'https://images.unsplash.com/photo-1598890777032-bde835ba27c2?auto=format&fit=crop&w=800&q=80',
                      highlights: []
                    });
                    setIsDestModalOpen(true);
                  }}
                  className="flex items-center gap-1.5 bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold px-3.5 py-2 rounded-xl"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Destination</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {destinations.map((d) => (
                  <div key={d.id} className="bg-stone-900 border border-stone-800 rounded-2xl p-4 flex gap-3">
                    <div className="w-16 h-16 rounded-xl overflow-hidden bg-stone-950 shrink-0">
                      <img src={d.coverImage} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-serif text-base font-bold text-white">{d.name}</h4>
                        <button
                          onClick={() => deleteDestination(d.id)}
                          className="text-stone-500 hover:text-rose-400 p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="text-[11px] text-amber-400 block">{d.stateOrCountry}</span>
                      <p className="text-xs text-stone-400 line-clamp-1">{d.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Categories */}
            <div className="space-y-4 pt-6 border-t border-stone-800">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-white">Trip Styles & Categories ({categories.length})</h2>
                  <p className="text-xs text-stone-400">Classifications for filtering trips on the explore page</p>
                </div>
                <button
                  onClick={() => {
                    setEditingCategory({
                      name: '',
                      slug: '',
                      description: ''
                    });
                    setIsCatModalOpen(true);
                  }}
                  className="flex items-center gap-1.5 bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold px-3.5 py-2 rounded-xl"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Category</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {categories.map((c) => (
                  <div key={c.id} className="bg-stone-900 border border-stone-800 rounded-xl p-3 flex items-center justify-between">
                    <div>
                      <span className="font-bold text-white text-xs block">{c.name}</span>
                      <span className="text-[10px] text-stone-500 font-mono">slug: {c.slug}</span>
                    </div>
                    <button
                      onClick={() => deleteCategory(c.id)}
                      className="text-stone-500 hover:text-rose-400 p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================= INQUIRIES TAB ================= */}
        {activeTab === 'inquiries' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase font-semibold text-emerald-400">Lead Pipeline</span>
                <h1 className="font-serif text-3xl font-bold text-white mt-0.5">Inquiries & Booking Requests</h1>
                <p className="text-xs text-stone-400">Manage customer booking inquiries, communicate on WhatsApp, and update pipeline status.</p>
              </div>

              {inquiries.length > 0 && (
                <button
                  onClick={handleExportInquiriesCsv}
                  className="flex items-center gap-1.5 bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold px-4 py-2.5 rounded-xl border border-stone-700 self-start sm:self-auto"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export to CSV</span>
                </button>
              )}
            </div>

            {/* Filter and search */}
            <div className="bg-stone-900 border border-stone-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                {['all', 'new', 'contacted', 'follow_up', 'converted', 'closed'].map((st) => (
                  <button
                    key={st}
                    onClick={() => setInquiryStatusFilter(st)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all ${
                      inquiryStatusFilter === st
                        ? 'bg-amber-400 text-stone-950 font-bold'
                        : 'bg-stone-800 text-stone-400 hover:text-white'
                    }`}
                  >
                    {st.replace('_', ' ')}
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-64">
                <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={inquirySearch}
                  onChange={(e) => setInquirySearch(e.target.value)}
                  placeholder="Search name, phone, trip..."
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl pl-9 pr-3 py-1.5 text-xs text-stone-100 focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>

            {/* Inquiries List */}
            <div className="space-y-4">
              {inquiries.length === 0 ? (
                <div className="bg-stone-900 border border-stone-800 rounded-2xl p-12 text-center text-stone-400 text-xs">
                  No inquiries recorded yet. Inquiries submitted through trip modals and contact forms will appear here in real-time.
                </div>
              ) : (
                inquiries
                  .filter((inq) => {
                    if (inquiryStatusFilter !== 'all' && inq.status !== inquiryStatusFilter) return false;
                    if (inquirySearch) {
                      const q = inquirySearch.toLowerCase();
                      const matchName = inq.customerName.toLowerCase().includes(q);
                      const matchPhone = inq.phone.includes(q);
                      const matchTrip = (inq.tripTitle || '').toLowerCase().includes(q);
                      if (!matchName && !matchPhone && !matchTrip) return false;
                    }
                    return true;
                  })
                  .map((inq) => {
                    const directWa = generateDirectCustomerWhatsAppUrl(inq.phone, inq.customerName, inq.tripTitle);

                    return (
                      <div
                        key={inq.id}
                        className="bg-stone-900 border border-stone-800 rounded-2xl p-5 space-y-3 hover:border-stone-700 transition-all"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-stone-800">
                          <div>
                            <span className="font-bold text-white text-base block">{inq.customerName}</span>
                            <span className="text-xs text-stone-400">
                              Submitted on: {new Date(inq.createdAt).toLocaleString()}
                            </span>
                          </div>

                          <div className="flex items-center gap-3">
                            <select
                              value={inq.status}
                              onChange={(e) => updateInquiryStatus(inq.id, e.target.value as InquiryStatus)}
                              className="bg-stone-800 border border-stone-700 rounded-xl px-3 py-1.5 text-xs font-semibold text-stone-200 focus:outline-none focus:border-amber-400"
                            >
                              <option value="new">Status: New</option>
                              <option value="contacted">Status: Contacted</option>
                              <option value="follow_up">Status: Follow-up Required</option>
                              <option value="converted">Status: Converted</option>
                              <option value="closed">Status: Closed</option>
                            </select>

                            <a
                              href={directWa}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs px-3 py-1.5 rounded-xl shadow-md"
                            >
                              <MessageCircle className="w-3.5 h-3.5 fill-white" />
                              <span>WhatsApp</span>
                            </a>

                            <a
                              href={`tel:${inq.phone.replace(/\s+/g, '')}`}
                              className="p-1.5 bg-stone-800 hover:bg-stone-700 text-stone-200 rounded-xl"
                              title="Call"
                            >
                              <Phone className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        </div>

                        {/* Details */}
                        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs text-stone-300">
                          <div>
                            <span className="text-stone-500 block">Trip Interested</span>
                            <strong className="text-white">{inq.tripTitle || 'General Custom Inquiry'}</strong>
                          </div>
                          <div>
                            <span className="text-stone-500 block">Preferred Date</span>
                            <strong className="text-amber-400">{inq.preferredDepartureDate || 'Flexible'}</strong>
                          </div>
                          <div>
                            <span className="text-stone-500 block">Travelers Count</span>
                            <strong className="text-stone-200">{inq.travelersCount || 1} Person(s)</strong>
                          </div>
                          <div>
                            <span className="text-stone-500 block">Contact Phone</span>
                            <strong className="text-stone-200">{inq.phone}</strong>
                          </div>
                        </div>

                        {inq.message && (
                          <div className="bg-stone-950/60 p-3 rounded-xl border border-stone-800 text-xs text-stone-300">
                            <span className="text-stone-500 font-semibold block mb-0.5">Message / Special Requests:</span>
                            <p>{inq.message}</p>
                          </div>
                        )}
                      </div>
                    );
                  })
              )}
            </div>
          </div>
        )}

        {/* ================= CONTACT SETTINGS TAB ================= */}
        {activeTab === 'contact' && (
          <div className="max-w-4xl space-y-6 animate-fadeIn">
            <div>
              <span className="text-xs uppercase font-semibold text-emerald-400 tracking-wider">
                Communication Channels
              </span>
              <h1 className="font-serif text-3xl font-bold text-white mt-0.5">
                Contact & WhatsApp Settings
              </h1>
              <p className="text-xs sm:text-sm text-stone-400">
                Configure the centralized WhatsApp number, customer greeting message, and official contact desk. Changes save to Firestore and update the floating WhatsApp button in real time across the entire website.
              </p>
            </div>

            {contactSuccess && (
              <div className="flex items-center gap-3 p-4 bg-emerald-950/70 border border-emerald-600/60 rounded-2xl text-emerald-200 text-xs sm:text-sm shadow-xl">
                <CheckCircle className="w-5 h-5 shrink-0 text-emerald-400" />
                <div>
                  <strong className="block text-white font-semibold">Contact Settings Saved!</strong>
                  <span>WhatsApp mobile number updated in Firestore database. The floating button and inquiry links on all customer pages are updated immediately.</span>
                </div>
              </div>
            )}

            <form onSubmit={handleSaveContactSettings} className="space-y-6">
              {/* WhatsApp Floating Button Card */}
              <div className="bg-stone-900 border border-stone-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
                <div className="flex items-center justify-between border-b border-stone-800 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                      <MessageCircle className="w-5 h-5 fill-emerald-400 stroke-none" />
                    </div>
                    <div>
                      <h2 className="font-serif text-lg font-bold text-white">
                        Floating WhatsApp Button Configuration
                      </h2>
                      <p className="text-xs text-stone-400">
                        Appears globally on desktop and mobile on every customer page
                      </p>
                    </div>
                  </div>

                  <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium bg-emerald-950/80 text-emerald-300 border border-emerald-800">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Centralized in Firestore
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Left Column: Number Input & Pre-filled Message */}
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="block text-xs font-semibold text-stone-200">
                          WhatsApp Mobile Number *
                        </label>
                        <button
                          type="button"
                          onClick={() => setWhatsappNumber(DEFAULT_WHATSAPP_NUMBER)}
                          className="text-[11px] text-amber-400 hover:text-amber-300 hover:underline"
                        >
                          Use Default ({DEFAULT_WHATSAPP_NUMBER})
                        </button>
                      </div>
                      <input
                        type="text"
                        required
                        value={whatsappNumber}
                        onChange={(e) => setWhatsappNumber(e.target.value)}
                        placeholder="+91 7987395846"
                        className="w-full bg-stone-800/90 border border-stone-700 rounded-xl px-4 py-2.5 text-emerald-400 font-mono text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                      />
                      <p className="mt-1 text-[11px] text-stone-400">
                        Default: <strong className="text-stone-300">+91 7987395846</strong>. Accepts formats like <code className="text-stone-300">+91 7987395846</code> or <code className="text-stone-300">7987395846</code> (India code 91 is automatically prefixed for WhatsApp).
                      </p>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-200 mb-1.5">
                        Customer Pre-filled WhatsApp Message
                      </label>
                      <div className="bg-stone-950/70 border border-stone-800 rounded-xl p-3 text-xs text-stone-300 leading-relaxed font-sans">
                        &quot;{DEFAULT_WHATSAPP_MESSAGE}&quot;
                      </div>
                      <p className="mt-1 text-[11px] text-stone-500">
                        When a customer clicks the floating WhatsApp button anywhere on the website, this message is pre-filled in their chat window.
                      </p>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-400 mb-1">
                        Sanitized Number for WhatsApp API
                      </label>
                      <div className="font-mono text-xs text-stone-300 bg-stone-950 px-3 py-2 rounded-xl border border-stone-800">
                        +{cleanWhatsAppNumber(whatsappNumber)}
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Live Interactive Preview */}
                  <div className="bg-stone-950/60 border border-stone-800/80 rounded-2xl p-5 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-semibold text-stone-300">
                          Live Floating Button Preview
                        </span>
                        <span className="text-[10px] text-stone-400 uppercase tracking-wider">
                          Real-time Preview
                        </span>
                      </div>

                      {/* Mockup screen snippet */}
                      <div className="bg-stone-900 border border-stone-800 rounded-xl p-4 relative overflow-hidden flex flex-col items-end justify-center min-h-[140px]">
                        <div className="mb-2 flex items-center gap-2 bg-stone-950/90 border border-stone-700/60 text-stone-200 text-[11px] px-3 py-1.5 rounded-xl shadow-lg">
                          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                          <span>Plan your journey on WhatsApp</span>
                        </div>

                        <div className="relative flex items-center justify-center w-12 h-12 bg-[#25D366] text-white rounded-full shadow-lg shadow-emerald-950/80">
                          <span className="absolute -inset-1 rounded-full bg-[#25D366]/30 animate-ping opacity-60 pointer-events-none" />
                          <MessageCircle className="w-6 h-6 fill-white stroke-none" />
                          <span className="absolute top-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-stone-950 rounded-full" />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2 pt-2 border-t border-stone-800">
                      <div className="text-[11px] text-stone-400 truncate">
                        <span className="text-stone-500">Destination URL: </span>
                        <span className="font-mono text-emerald-400">
                          {generateFloatingWhatsAppUrl(whatsappNumber, DEFAULT_WHATSAPP_MESSAGE)}
                        </span>
                      </div>

                      <a
                        href={generateFloatingWhatsAppUrl(whatsappNumber, DEFAULT_WHATSAPP_MESSAGE)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs rounded-xl shadow transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Test WhatsApp Link Now</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* General Contact Channels Card */}
              <div className="bg-stone-900 border border-stone-800 rounded-3xl p-6 sm:p-8 space-y-5 shadow-xl">
                <div className="border-b border-stone-800 pb-3">
                  <h2 className="font-serif text-lg font-bold text-white">
                    Direct Phone, Email & Social Desk
                  </h2>
                  <p className="text-xs text-stone-400">
                    Contact details displayed on the Contact page, Footer, and customer support banners
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1">
                      Direct Voice Calling Phone
                    </label>
                    <input
                      type="text"
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      placeholder="+91 7987395846"
                      className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1">
                      Official Contact Email
                    </label>
                    <input
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="explore@thetravelist.in"
                      className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-1">
                    Office & Operations Address
                  </label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Indiranagar, Bengaluru, Karnataka & New Delhi, India"
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1">
                      Instagram Profile URL
                    </label>
                    <input
                      type="url"
                      value={instagramUrl}
                      onChange={(e) => setInstagramUrl(e.target.value)}
                      placeholder="https://www.instagram.com/thetravelist.in/"
                      className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2 text-sm text-pink-400 focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1">
                      Instagram Handle
                    </label>
                    <input
                      type="text"
                      value={instagramHandle}
                      onChange={(e) => setInstagramHandle(e.target.value)}
                      placeholder="@thetravelist.in"
                      className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-stone-800 flex items-center justify-between">
                  <button
                    type="submit"
                    className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-6 py-2.5 rounded-xl text-xs shadow-lg transition-all flex items-center gap-2"
                  >
                    <CheckCircle className="w-4 h-4" />
                    <span>Save Contact Settings</span>
                  </button>

                  <span className="text-[11px] text-stone-400">
                    Persists to Firestore <code className="text-stone-300">siteSettings/default</code>
                  </span>
                </div>
              </div>
            </form>
          </div>
        )}

        {/* ================= SETTINGS TAB ================= */}
        {activeTab === 'settings' && (
          <div className="max-w-3xl space-y-6 animate-fadeIn">
            <div>
              <span className="text-xs uppercase font-semibold text-amber-400">Configuration</span>
              <h1 className="font-serif text-3xl font-bold text-white mt-0.5">Website & Brand Settings</h1>
              <p className="text-xs text-stone-400">Update official contact details, WhatsApp number, Instagram links, and brand text.</p>
            </div>

            {settingsSuccess && (
              <div className="flex items-center gap-2 p-3 bg-emerald-950/60 border border-emerald-800 rounded-xl text-emerald-300 text-xs">
                <CheckCircle className="w-4 h-4 shrink-0" />
                <span>Settings saved successfully to Firestore! Changes reflect immediately on the public website.</span>
              </div>
            )}

            <form onSubmit={handleSaveSettings} className="bg-stone-900 border border-stone-800 rounded-3xl p-6 sm:p-8 space-y-5 shadow-xl">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-1">Brand Name</label>
                  <input
                    type="text"
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-medium text-stone-300">Official WhatsApp Number *</label>
                    <button
                      type="button"
                      onClick={() => setActiveTab('contact')}
                      className="text-[11px] text-emerald-400 hover:underline"
                    >
                      Open Contact Settings &rarr;
                    </button>
                  </div>
                  <input
                    type="text"
                    required
                    value={whatsappNumber}
                    onChange={(e) => setWhatsappNumber(e.target.value)}
                    placeholder="+91 7987395846"
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2 text-sm text-emerald-400 font-mono focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-300 mb-1">Brand Logo Image URL</label>
                <div className="flex gap-3 items-center">
                  <input
                    type="url"
                    value={logoUrl}
                    onChange={(e) => setLogoUrl(e.target.value)}
                    placeholder="https://..."
                    className="flex-1 bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2 text-sm text-stone-100 focus:outline-none focus:border-amber-400 font-mono text-xs"
                  />
                  {logoUrl && (
                    <div className="h-10 w-12 rounded-xl bg-stone-900 border border-stone-700 p-1 flex items-center justify-center shrink-0">
                      <img src={logoUrl} alt="Logo preview" className="h-full w-auto object-contain" />
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-1">Contact Phone</label>
                  <input
                    type="text"
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-1">Contact Email</label>
                  <input
                    type="email"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-1">Instagram URL</label>
                  <input
                    type="url"
                    value={instagramUrl}
                    onChange={(e) => setInstagramUrl(e.target.value)}
                    placeholder="https://www.instagram.com/thetravelist.in/"
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2 text-sm text-pink-400 focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-1">Instagram Handle</label>
                  <input
                    type="text"
                    value={instagramHandle}
                    onChange={(e) => setInstagramHandle(e.target.value)}
                    placeholder="@thetravelist.in"
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-300 mb-1">Business Office Address</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Indiranagar, Bengaluru, Karnataka & New Delhi"
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-300 mb-1">Default Currency Symbol</label>
                <input
                  type="text"
                  value={defaultCurrency}
                  onChange={(e) => setDefaultCurrency(e.target.value)}
                  className="w-24 bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2 text-sm text-amber-400 font-bold focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-300 mb-1">Footer Brand Message</label>
                <textarea
                  rows={3}
                  value={footerText}
                  onChange={(e) => setFooterText(e.target.value)}
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                />
              </div>

              {/* Trip Suggestions & Top Announcement Banner Controls */}
              <div className="pt-5 border-t border-stone-800 space-y-5">
                <div>
                  <h2 className="font-serif text-xl font-bold text-white flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span>Trip Suggestions & Top Banner</span>
                  </h2>
                  <p className="text-xs text-stone-400 mt-0.5">
                    Customize the top header announcement text, edit the Trip Suggestions heading/title/description, and choose which trips are featured live.
                  </p>
                </div>

                {/* Top Header Micro Banner */}
                <div className="bg-stone-950/60 border border-stone-800 rounded-2xl p-4 space-y-3">
                  <span className="text-[11px] uppercase tracking-wider font-semibold text-amber-400 block">
                    Top Announcement Banner Message
                  </span>
                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1">Banner Message</label>
                    <input
                      type="text"
                      value={announcementText}
                      onChange={(e) => setAnnouncementText(e.target.value)}
                      placeholder="✨ 2026 Himalayan & Northeast Expedition Batches Now Open!"
                      className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-stone-300 mb-1">Banner Link Text</label>
                      <input
                        type="text"
                        value={announcementCtaText}
                        onChange={(e) => setAnnouncementCtaText(e.target.value)}
                        placeholder="Explore Dates →"
                        className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-300 mb-1">Link To Trip (Optional)</label>
                      <select
                        value={announcementTripSlug}
                        onChange={(e) => setAnnouncementTripSlug(e.target.value)}
                        className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                      >
                        <option value="">All Trips (/explore)</option>
                        {publishedTrips.map((trip) => (
                          <option key={trip.id} value={trip.slug}>
                            {trip.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Trip Suggestions Copy */}
                <div className="bg-stone-950/60 border border-stone-800 rounded-2xl p-4 space-y-3">
                  <span className="text-[11px] uppercase tracking-wider font-semibold text-amber-400 block">
                    Trip Suggestions Section Text
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-stone-300 mb-1">Section Heading Label</label>
                      <input
                        type="text"
                        value={suggestionsEyebrow}
                        onChange={(e) => setSuggestionsEyebrow(e.target.value)}
                        placeholder="Handpicked & Curated"
                        className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-300 mb-1">Section Title</label>
                      <input
                        type="text"
                        value={suggestionsTitle}
                        onChange={(e) => setSuggestionsTitle(e.target.value)}
                        placeholder="Featured Expeditions"
                        className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1">Section Description</label>
                    <textarea
                      rows={2}
                      value={suggestionsDescription}
                      onChange={(e) => setSuggestionsDescription(e.target.value)}
                      placeholder="Road trips, high-altitude passes, and pristine rainforest trails crafted by seasoned travel captains."
                      className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                {/* Suggested Trips Selector */}
                <div className="bg-stone-950/60 border border-stone-800 rounded-2xl p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <span className="text-[11px] uppercase tracking-wider font-semibold text-amber-400 block">
                        Select Suggested / Featured Trips ({suggestedTripIds.length} Selected)
                      </span>
                      <p className="text-[11px] text-stone-400 mt-0.5">
                        Leave all unchecked to automatically show trips marked as Featured.
                      </p>
                    </div>
                    {suggestedTripIds.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setSuggestedTripIds([])}
                        className="text-[11px] text-stone-400 hover:text-amber-400 underline shrink-0"
                      >
                        Clear Selection
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-72 overflow-y-auto pr-1">
                    {publishedTrips.map((trip) => {
                      const isSelected = suggestedTripIds.includes(trip.id);
                      return (
                        <label
                          key={trip.id}
                          className={`flex items-center gap-3 p-2.5 rounded-xl border cursor-pointer transition-all ${
                            isSelected
                              ? 'bg-amber-500/10 border-amber-500/60 text-white'
                              : 'bg-stone-900 border-stone-800 text-stone-300 hover:border-stone-700'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => toggleSuggestedTrip(trip.id)}
                            className="accent-amber-500 w-4 h-4 shrink-0"
                          />
                          <img
                            src={trip.coverImage}
                            alt={trip.title}
                            className="w-10 h-10 rounded-lg object-cover shrink-0 border border-stone-700"
                          />
                          <div className="min-w-0">
                            <span className="text-xs font-semibold block truncate">{trip.title}</span>
                            <span className="text-[10px] text-stone-400 block truncate">
                              {trip.destination} • {trip.durationDays}D/{trip.durationNights}N
                            </span>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Domain-Independent SEO & Search Console Settings */}
              <div className="pt-5 border-t border-stone-800 space-y-4">
                <div>
                  <h2 className="font-serif text-xl font-bold text-white">SEO & Domain Configuration</h2>
                  <p className="text-xs text-stone-400 mt-0.5">
                    Leave Canonical Site Base URL blank to auto-detect the current deployed domain. Set it once after connecting your final custom domain.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-1">
                    Canonical Production Base URL (Optional)
                  </label>
                  <input
                    type="url"
                    value={canonicalBaseUrl}
                    onChange={(e) => setCanonicalBaseUrl(e.target.value)}
                    placeholder="Auto-detected from current deployment origin"
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2 text-xs text-stone-100 font-mono focus:outline-none focus:border-amber-400"
                  />
                  <div className="flex flex-wrap gap-3 mt-1.5 text-[11px] text-stone-400">
                    <a
                      href="/sitemap.xml"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-amber-400 hover:underline inline-flex items-center gap-1"
                    >
                      <ExternalLink className="w-3 h-3" />
                      <span>View Dynamic Sitemap</span>
                    </a>
                    <a
                      href="/robots.txt"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-amber-400 hover:underline inline-flex items-center gap-1"
                    >
                      <ExternalLink className="w-3 h-3" />
                      <span>View robots.txt</span>
                    </a>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-medium text-stone-300">Homepage SEO Title</label>
                    <span className="text-[10px] text-stone-500">{seoTitle.length}/65</span>
                  </div>
                  <input
                    type="text"
                    value={seoTitle}
                    onChange={(e) => setSeoTitle(e.target.value)}
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-medium text-stone-300">Homepage Meta Description</label>
                    <span className="text-[10px] text-stone-500">{seoDescription.length}/160</span>
                  </div>
                  <textarea
                    rows={2}
                    value={seoDescription}
                    onChange={(e) => setSeoDescription(e.target.value)}
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-1">
                    Homepage Keywords (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={seoKeywords}
                    onChange={(e) => setSeoKeywords(e.target.value)}
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2 text-xs text-stone-100 focus:outline-none focus:border-amber-400"
                  />
                </div>

                <label className="flex items-center gap-2 cursor-pointer text-xs text-stone-300">
                  <input
                    type="checkbox"
                    checked={defaultNoIndex}
                    onChange={(e) => setDefaultNoIndex(e.target.checked)}
                    className="w-4 h-4 accent-amber-500 rounded"
                  />
                  <span>Temporarily hide entire site from search engines (noindex, useful for staging)</span>
                </label>

                {/* Live Homepage Google Preview */}
                <div className="bg-white rounded-xl p-3.5 text-left space-y-1 border border-stone-700">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-stone-500 block">
                    Google Search Preview (Homepage)
                  </span>
                  <p className="text-[11px] text-emerald-700 truncate">
                    {`${resolveBaseUrl(canonicalBaseUrl) || window.location.origin}/`}
                  </p>
                  <p className="text-sm font-medium text-blue-700 truncate">
                    {seoTitle || DEFAULT_HOME_SEO_TITLE}
                  </p>
                  <p className="text-xs text-stone-600 line-clamp-2">
                    {seoDescription || DEFAULT_HOME_SEO_DESCRIPTION}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-stone-800 flex items-center justify-between">
                <button
                  type="submit"
                  className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-6 py-2.5 rounded-xl text-xs shadow-lg transition-all"
                >
                  Save Settings
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => seedInitialDataToFirestore()}
                    disabled={isSeeding}
                    className="text-xs text-amber-400 hover:underline px-3 py-1.5"
                  >
                    Seed Curated Trips & Banners
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm('Are you sure you want to clear all data? This cannot be undone.')) {
                        clearDemoDataFromFirestore();
                      }
                    }}
                    className="text-xs text-rose-400 hover:underline px-3 py-1.5"
                  >
                    Clear Database Data
                  </button>
                </div>
              </div>
            </form>
          </div>
        )}
      </main>

      {/* Trip Editor Modal */}
      {isEditorOpen && (
        <AdminTripEditor
          trip={editingTrip}
          onClose={() => setIsEditorOpen(false)}
          onSaved={() => {
            setIsEditorOpen(false);
          }}
        />
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirmTripId && (
        <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 max-w-sm w-full space-y-4 shadow-2xl">
            <h3 className="font-serif text-lg font-bold text-white">Confirm Deletion</h3>
            <p className="text-xs text-stone-300 leading-relaxed">
              Are you sure you want to permanently delete this trip? This action cannot be undone.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setDeleteConfirmTripId(null)}
                className="px-4 py-2 text-xs font-semibold rounded-xl bg-stone-800 text-stone-300 hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDeleteTrip(deleteConfirmTripId)}
                className="px-4 py-2 text-xs font-bold rounded-xl bg-rose-600 hover:bg-rose-500 text-white shadow-md"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hero Banner Add/Edit Modal */}
      {isBannerModalOpen && editingBanner && (
        <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 max-w-lg w-full space-y-4 shadow-2xl">
            <h3 className="font-serif text-xl font-bold text-white">Hero Banner Editor</h3>
            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-stone-400 mb-1">Headline</label>
                <input
                  type="text"
                  value={editingBanner.title || ''}
                  onChange={(e) => setEditingBanner({ ...editingBanner, title: e.target.value })}
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="block text-stone-400 mb-1">Subheadline</label>
                <textarea
                  rows={2}
                  value={editingBanner.subtitle || ''}
                  onChange={(e) => setEditingBanner({ ...editingBanner, subtitle: e.target.value })}
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="block text-stone-400 mb-1">Image URL</label>
                <input
                  type="url"
                  value={editingBanner.imageUrl || ''}
                  onChange={(e) => setEditingBanner({ ...editingBanner, imageUrl: e.target.value })}
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-400 mb-1">CTA Button Text</label>
                  <input
                    type="text"
                    value={editingBanner.ctaText || ''}
                    onChange={(e) => setEditingBanner({ ...editingBanner, ctaText: e.target.value })}
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block text-stone-400 mb-1">CTA Link</label>
                  <input
                    type="text"
                    value={editingBanner.ctaLink || ''}
                    onChange={(e) => setEditingBanner({ ...editingBanner, ctaLink: e.target.value })}
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-white"
                  />
                </div>
              </div>
              <div className="flex items-center gap-4 pt-1">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingBanner.isActive}
                    onChange={(e) => setEditingBanner({ ...editingBanner, isActive: e.target.checked })}
                    className="accent-amber-500"
                  />
                  <span>Active on Homepage</span>
                </label>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 pt-3 border-t border-stone-800">
              <button
                onClick={() => setIsBannerModalOpen(false)}
                className="px-4 py-2 text-xs rounded-xl bg-stone-800 text-stone-300"
              >
                Cancel
              </button>
              <button
                onClick={async () => {
                  if (editingBanner.title) {
                    await saveBanner(editingBanner);
                    setIsBannerModalOpen(false);
                  }
                }}
                className="px-5 py-2 text-xs font-bold rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950"
              >
                Save Banner
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Destination Modal */}
      {isDestModalOpen && editingDestination && (
        <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 max-w-md w-full space-y-4 shadow-2xl">
            <h3 className="font-serif text-xl font-bold text-white">Destination Details</h3>
            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-stone-400 mb-1">Destination Name</label>
                <input
                  type="text"
                  value={editingDestination.name || ''}
                  onChange={(e) => {
                    const val = e.target.value;
                    setEditingDestination({
                      ...editingDestination,
                      name: val,
                      slug: val.toLowerCase().replace(/[^a-z0-9]+/g, '-')
                    });
                  }}
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="block text-stone-400 mb-1">State or Country</label>
                <input
                  type="text"
                  value={editingDestination.stateOrCountry || ''}
                  onChange={(e) => setEditingDestination({ ...editingDestination, stateOrCountry: e.target.value })}
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="block text-stone-400 mb-1">Cover Image URL</label>
                <input
                  type="url"
                  value={editingDestination.coverImage || ''}
                  onChange={(e) => setEditingDestination({ ...editingDestination, coverImage: e.target.value })}
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="block text-stone-400 mb-1">Description</label>
                <textarea
                  rows={2}
                  value={editingDestination.description || ''}
                  onChange={(e) => setEditingDestination({ ...editingDestination, description: e.target.value })}
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-white"
                />
              </div>
              <div className="pt-2 border-t border-stone-800 space-y-2">
                <span className="text-[10px] uppercase tracking-wider font-semibold text-amber-400 block">
                  Destination SEO (Optional)
                </span>
                <input
                  type="text"
                  placeholder="SEO Title (auto-generated if blank)"
                  value={editingDestination.seoTitle || ''}
                  onChange={(e) => setEditingDestination({ ...editingDestination, seoTitle: e.target.value })}
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-white"
                />
                <textarea
                  rows={2}
                  placeholder="Meta Description (auto-generated if blank)"
                  value={editingDestination.metaDescription || ''}
                  onChange={(e) => setEditingDestination({ ...editingDestination, metaDescription: e.target.value })}
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-white"
                />
                <input
                  type="text"
                  placeholder="Primary Keyword (e.g. Kashmir Tour Packages)"
                  value={editingDestination.primaryKeyword || ''}
                  onChange={(e) => setEditingDestination({ ...editingDestination, primaryKeyword: e.target.value })}
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-white"
                />
                <input
                  type="text"
                  placeholder="Cover Image ALT Text"
                  value={editingDestination.imageAlt || ''}
                  onChange={(e) => setEditingDestination({ ...editingDestination, imageAlt: e.target.value })}
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-white"
                />
                <label className="flex items-center gap-2 cursor-pointer text-stone-300">
                  <input
                    type="checkbox"
                    checked={Boolean(editingDestination.noIndex)}
                    onChange={(e) => setEditingDestination({ ...editingDestination, noIndex: e.target.checked })}
                    className="accent-amber-500"
                  />
                  <span>Exclude from search indexing (noindex)</span>
                </label>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 pt-3 border-t border-stone-800">
              <button
                onClick={() => setIsDestModalOpen(false)}
                className="px-4 py-2 text-xs rounded-xl bg-stone-800 text-stone-300"
              >
                Cancel
              </button>
              <button
                onClick={async () => {
                  if (editingDestination.name) {
                    await saveDestination(editingDestination);
                    setIsDestModalOpen(false);
                  }
                }}
                className="px-5 py-2 text-xs font-bold rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950"
              >
                Save Destination
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Category Modal */}
      {isCatModalOpen && editingCategory && (
        <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 max-w-sm w-full space-y-4 shadow-2xl">
            <h3 className="font-serif text-xl font-bold text-white">Add Trip Category</h3>
            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-stone-400 mb-1">Category Name</label>
                <input
                  type="text"
                  value={editingCategory.name || ''}
                  onChange={(e) => {
                    const val = e.target.value;
                    setEditingCategory({
                      ...editingCategory,
                      name: val,
                      slug: val.toLowerCase().replace(/[^a-z0-9]+/g, '-')
                    });
                  }}
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="block text-stone-400 mb-1">Slug</label>
                <input
                  type="text"
                  value={editingCategory.slug || ''}
                  onChange={(e) => setEditingCategory({ ...editingCategory, slug: e.target.value })}
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-white font-mono"
                />
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 pt-3 border-t border-stone-800">
              <button
                onClick={() => setIsCatModalOpen(false)}
                className="px-4 py-2 text-xs rounded-xl bg-stone-800 text-stone-300"
              >
                Cancel
              </button>
              <button
                onClick={async () => {
                  if (editingCategory.name) {
                    await saveCategory(editingCategory);
                    setIsCatModalOpen(false);
                  }
                }}
                className="px-5 py-2 text-xs font-bold rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950"
              >
                Save Category
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
