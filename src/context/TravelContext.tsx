import React, { createContext, useContext, useEffect, useState, useMemo } from 'react';
import {
  collection,
  doc,
  onSnapshot,
  setDoc,
  deleteDoc,
  updateDoc,
  writeBatch,
  query,
  where
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { useAuth } from './AuthContext';
import {
  Trip,
  Destination,
  Category,
  Banner,
  Inquiry,
  SiteSettings,
  InquiryStatus
} from '../types/travel';
import {
  DEFAULT_SITE_SETTINGS,
  INITIAL_BANNERS,
  INITIAL_CATEGORIES,
  INITIAL_DESTINATIONS,
  INITIAL_TRIPS
} from '../lib/sampleData';
import { generateTripSeo, generateDestinationSeo, slugifySeo } from '../lib/seo';

interface TravelContextType {
  trips: Trip[];
  publishedTrips: Trip[];
  featuredTrips: Trip[];
  destinations: Destination[];
  categories: Category[];
  banners: Banner[];
  activeBanners: Banner[];
  inquiries: Inquiry[];
  settings: SiteSettings;
  loading: boolean;
  isSeeding: boolean;
  saveTrip: (tripData: Partial<Trip>) => Promise<string>;
  deleteTrip: (tripId: string) => Promise<void>;
  toggleTripPublish: (tripId: string, currentDraftStatus: boolean) => Promise<void>;
  saveBanner: (bannerData: Partial<Banner>) => Promise<string>;
  deleteBanner: (bannerId: string) => Promise<void>;
  saveDestination: (destData: Partial<Destination>) => Promise<string>;
  deleteDestination: (destId: string) => Promise<void>;
  saveCategory: (categoryData: Partial<Category>) => Promise<string>;
  deleteCategory: (categoryId: string) => Promise<void>;
  saveSiteSettings: (settingsData: Partial<SiteSettings>) => Promise<void>;
  submitInquiry: (inquiryData: Omit<Inquiry, 'id' | 'createdAt' | 'status'>) => Promise<string>;
  updateInquiryStatus: (inquiryId: string, status: InquiryStatus, notes?: string) => Promise<void>;
  seedInitialDataToFirestore: () => Promise<void>;
  clearDemoDataFromFirestore: () => Promise<void>;
  getTripBySlug: (slug: string) => Trip | undefined;
}

const TravelContext = createContext<TravelContextType | null>(null);

export const TravelProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAdmin } = useAuth();

  const [firestoreTrips, setFirestoreTrips] = useState<Trip[] | null>(null);
  const [firestoreDestinations, setFirestoreDestinations] = useState<Destination[] | null>(null);
  const [firestoreCategories, setFirestoreCategories] = useState<Category[] | null>(null);
  const [firestoreBanners, setFirestoreBanners] = useState<Banner[] | null>(null);
  const [firestoreInquiries, setFirestoreInquiries] = useState<Inquiry[]>([]);
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [isSeeding, setIsSeeding] = useState(false);

  // 1. Listen for site settings
  useEffect(() => {
    const unsub = onSnapshot(
      doc(db, 'siteSettings', 'default'),
      (docSnap) => {
        if (docSnap.exists()) {
          const loaded = { ...DEFAULT_SITE_SETTINGS, ...docSnap.data() } as SiteSettings;
          if (!loaded.whatsappNumber || loaded.whatsappNumber === '+91 98765 43210') {
            loaded.whatsappNumber = '+91 7987395846';
          }
          if (!loaded.contactPhone || loaded.contactPhone === '+91 98765 43210') {
            loaded.contactPhone = '+91 7987395846';
          }
          setSettings(loaded);
        } else {
          setSettings(DEFAULT_SITE_SETTINGS);
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, 'siteSettings/default');
      }
    );
    return () => unsub();
  }, []);

  // 2. Listen for trips
  useEffect(() => {
    const unsub = onSnapshot(
      collection(db, 'trips'),
      (snapshot) => {
        if (!snapshot.empty) {
          const loaded = snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Trip));
          setFirestoreTrips(loaded);
        } else {
          setFirestoreTrips([]);
        }
        setLoading(false);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'trips');
        setLoading(false);
      }
    );
    return () => unsub();
  }, []);

  // 3. Listen for destinations
  useEffect(() => {
    const unsub = onSnapshot(
      collection(db, 'destinations'),
      (snapshot) => {
        if (!snapshot.empty) {
          const loaded = snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Destination));
          setFirestoreDestinations(loaded);
        } else {
          setFirestoreDestinations([]);
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'destinations');
      }
    );
    return () => unsub();
  }, []);

  // 4. Listen for categories
  useEffect(() => {
    const unsub = onSnapshot(
      collection(db, 'categories'),
      (snapshot) => {
        if (!snapshot.empty) {
          const loaded = snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Category));
          setFirestoreCategories(loaded);
        } else {
          setFirestoreCategories([]);
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'categories');
      }
    );
    return () => unsub();
  }, []);

  // 5. Listen for banners
  useEffect(() => {
    const unsub = onSnapshot(
      collection(db, 'banners'),
      (snapshot) => {
        if (!snapshot.empty) {
          const loaded = snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Banner));
          loaded.sort((a, b) => (a.order || 0) - (b.order || 0));
          setFirestoreBanners(loaded);
        } else {
          setFirestoreBanners([]);
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'banners');
      }
    );
    return () => unsub();
  }, []);

  // 6. Listen for inquiries (Only when authorized admin)
  useEffect(() => {
    if (!isAdmin) {
      setFirestoreInquiries([]);
      return;
    }

    const unsub = onSnapshot(
      collection(db, 'inquiries'),
      (snapshot) => {
        const loaded = snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Inquiry));
        loaded.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        setFirestoreInquiries(loaded);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'inquiries');
      }
    );
    return () => unsub();
  }, [isAdmin]);

  // Fallback to sample data when Firestore is initially empty
  const trips = useMemo(() => {
    if (firestoreTrips !== null && firestoreTrips.length > 0) {
      return firestoreTrips;
    }
    return INITIAL_TRIPS;
  }, [firestoreTrips]);

  const destinations = useMemo(() => {
    if (firestoreDestinations !== null && firestoreDestinations.length > 0) {
      return firestoreDestinations;
    }
    return INITIAL_DESTINATIONS;
  }, [firestoreDestinations]);

  const categories = useMemo(() => {
    if (firestoreCategories !== null && firestoreCategories.length > 0) {
      return firestoreCategories;
    }
    return INITIAL_CATEGORIES;
  }, [firestoreCategories]);

  const banners = useMemo(() => {
    if (firestoreBanners !== null && firestoreBanners.length > 0) {
      return firestoreBanners;
    }
    return INITIAL_BANNERS;
  }, [firestoreBanners]);

  const publishedTrips = useMemo(() => {
    return trips.filter((t) => !t.isDraft);
  }, [trips]);

  const featuredTrips = useMemo(() => {
    return trips.filter((t) => !t.isDraft && t.isFeatured);
  }, [trips]);

  const activeBanners = useMemo(() => {
    return banners.filter((b) => b.isActive);
  }, [banners]);

  const getTripBySlug = (slug: string): Trip | undefined => {
    return trips.find((t) => t.slug === slug || t.id === slug);
  };

  // CRUD Operations
  const saveTrip = async (tripData: Partial<Trip>): Promise<string> => {
    const id = tripData.id || `trip-${Date.now()}`;
    const now = new Date().toISOString();
    const seoBaseInput: Partial<Trip> = {
      ...tripData,
      title: tripData.title || 'Untitled Trip',
      slug: slugifySeo(tripData.slug || tripData.title || `trip-${Date.now()}`)
    };
    const autoSeo = generateTripSeo(seoBaseInput, settings.brandName);

    const finalData: Trip = {
      id,
      title: seoBaseInput.title || 'Untitled Trip',
      slug: autoSeo.slug || `trip-${Date.now()}`,
      destination: tripData.destination || '',
      destinationId: tripData.destinationId || '',
      category: tripData.category || 'Road Trips & Overlanding',
      isInternational: tripData.isInternational || false,
      shortDescription: tripData.shortDescription || '',
      description: tripData.description || '',
      coverImage: tripData.coverImage || 'https://images.unsplash.com/photo-1598890777032-bde835ba27c2?auto=format&fit=crop&w=1200&q=80',
      gallery: tripData.gallery || [],
      startDate: tripData.startDate || '',
      endDate: tripData.endDate || '',
      departureDates: tripData.departureDates || [],
      durationDays: tripData.durationDays || 3,
      durationNights: tripData.durationNights || 2,
      departurePoint: tripData.departurePoint || 'Delhi',
      routeStops: tripData.routeStops || [],
      mapUrl: tripData.mapUrl || '',
      itinerary: tripData.itinerary || [],
      pricePerPerson: tripData.pricePerPerson || 9999,
      packageOptions: tripData.packageOptions || [],
      inclusions: tripData.inclusions || [],
      exclusions: tripData.exclusions || [],
      accommodation: tripData.accommodation || '',
      meals: tripData.meals || '',
      thingsToCarry: tripData.thingsToCarry || '',
      difficulty: tripData.difficulty || 'Moderate',
      seatCapacity: tripData.seatCapacity || 14,
      availableSeats: tripData.availableSeats !== undefined ? tripData.availableSeats : 14,
      bookingStatus: tripData.bookingStatus || 'open',
      cancellationPolicy: tripData.cancellationPolicy || '',
      faqs: tripData.faqs || [],
      isDraft: tripData.isDraft !== undefined ? tripData.isDraft : false,
      isFeatured: tripData.isFeatured !== undefined ? tripData.isFeatured : false,
      seoTitle: (tripData.seoTitle || '').trim() || autoSeo.seoTitle,
      metaDescription: (tripData.metaDescription || '').trim() || autoSeo.metaDescription,
      primaryKeyword: (tripData.primaryKeyword || '').trim() || autoSeo.primaryKeyword,
      secondaryKeywords:
        Array.isArray(tripData.secondaryKeywords) && tripData.secondaryKeywords.length > 0
          ? tripData.secondaryKeywords
          : autoSeo.secondaryKeywords,
      h1Heading: (tripData.h1Heading || '').trim() || autoSeo.h1Heading,
      imageAlt: (tripData.imageAlt || '').trim() || autoSeo.imageAlt,
      noIndex: Boolean(tripData.noIndex),
      createdAt: tripData.createdAt || now,
      updatedAt: now
    };

    try {
      await setDoc(doc(db, 'trips', id), finalData);
      return id;
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `trips/${id}`);
      throw error;
    }
  };

  const deleteTrip = async (tripId: string): Promise<void> => {
    try {
      await deleteDoc(doc(db, 'trips', tripId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `trips/${tripId}`);
      throw error;
    }
  };

  const toggleTripPublish = async (tripId: string, currentDraftStatus: boolean): Promise<void> => {
    try {
      await updateDoc(doc(db, 'trips', tripId), {
        isDraft: !currentDraftStatus,
        updatedAt: new Date().toISOString()
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `trips/${tripId}`);
      throw error;
    }
  };

  const saveBanner = async (bannerData: Partial<Banner>): Promise<string> => {
    const id = bannerData.id || `banner-${Date.now()}`;
    const now = new Date().toISOString();
    const finalData: Banner = {
      id,
      title: bannerData.title || 'Special Journey',
      subtitle: bannerData.subtitle || '',
      imageUrl: bannerData.imageUrl || 'https://images.unsplash.com/photo-1598890777032-bde835ba27c2?auto=format&fit=crop&w=1920&q=80',
      ctaText: bannerData.ctaText || 'Explore Trip',
      ctaLink: bannerData.ctaLink || '/explore',
      isActive: bannerData.isActive !== undefined ? bannerData.isActive : true,
      order: bannerData.order || 1,
      createdAt: bannerData.createdAt || now
    };

    try {
      await setDoc(doc(db, 'banners', id), finalData);
      return id;
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `banners/${id}`);
      throw error;
    }
  };

  const deleteBanner = async (bannerId: string): Promise<void> => {
    try {
      await deleteDoc(doc(db, 'banners', bannerId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `banners/${bannerId}`);
      throw error;
    }
  };

  const saveDestination = async (destData: Partial<Destination>): Promise<string> => {
    const id = destData.id || `dest-${Date.now()}`;
    const now = new Date().toISOString();
    const autoDestSeo = generateDestinationSeo(destData, settings.brandName);
    const finalData: Destination = {
      id,
      name: destData.name || 'New Destination',
      slug: slugifySeo(destData.slug || destData.name || `dest-${Date.now()}`),
      description: destData.description || '',
      coverImage: destData.coverImage || 'https://images.unsplash.com/photo-1598890777032-bde835ba27c2?auto=format&fit=crop&w=800&q=80',
      stateOrCountry: destData.stateOrCountry || 'India',
      highlights: destData.highlights || [],
      seoTitle: (destData.seoTitle || '').trim() || autoDestSeo.seoTitle,
      metaDescription: (destData.metaDescription || '').trim() || autoDestSeo.metaDescription,
      primaryKeyword: (destData.primaryKeyword || '').trim() || autoDestSeo.primaryKeyword,
      secondaryKeywords:
        Array.isArray(destData.secondaryKeywords) && destData.secondaryKeywords.length > 0
          ? destData.secondaryKeywords
          : autoDestSeo.secondaryKeywords,
      imageAlt: (destData.imageAlt || '').trim() || autoDestSeo.imageAlt,
      noIndex: Boolean(destData.noIndex),
      createdAt: destData.createdAt || now
    };

    try {
      await setDoc(doc(db, 'destinations', id), finalData);
      return id;
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `destinations/${id}`);
      throw error;
    }
  };

  const deleteDestination = async (destId: string): Promise<void> => {
    try {
      await deleteDoc(doc(db, 'destinations', destId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `destinations/${destId}`);
      throw error;
    }
  };

  const saveCategory = async (catData: Partial<Category>): Promise<string> => {
    const id = catData.id || `cat-${Date.now()}`;
    const now = new Date().toISOString();
    const finalData: Category = {
      id,
      name: catData.name || 'New Category',
      slug: catData.slug || `cat-${Date.now()}`,
      description: catData.description || '',
      createdAt: catData.createdAt || now
    };

    try {
      await setDoc(doc(db, 'categories', id), finalData);
      return id;
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `categories/${id}`);
      throw error;
    }
  };

  const deleteCategory = async (catId: string): Promise<void> => {
    try {
      await deleteDoc(doc(db, 'categories', catId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `categories/${catId}`);
      throw error;
    }
  };

  const saveSiteSettings = async (settingsData: Partial<SiteSettings>): Promise<void> => {
    const updated = {
      ...settings,
      ...settingsData,
      updatedAt: new Date().toISOString()
    };
    try {
      await setDoc(doc(db, 'siteSettings', 'default'), updated);
      setSettings(updated);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'siteSettings/default');
      throw error;
    }
  };

  const submitInquiry = async (
    inquiryData: Omit<Inquiry, 'id' | 'createdAt' | 'status'>
  ): Promise<string> => {
    const id = `inq-${Date.now()}`;
    const newInquiry: Inquiry = {
      id,
      customerName: inquiryData.customerName,
      phone: inquiryData.phone,
      email: inquiryData.email || '',
      tripId: inquiryData.tripId || '',
      tripTitle: inquiryData.tripTitle || '',
      preferredDepartureDate: inquiryData.preferredDepartureDate || '',
      travelersCount: inquiryData.travelersCount || 1,
      message: inquiryData.message || '',
      status: 'new',
      createdAt: new Date().toISOString()
    };

    try {
      await setDoc(doc(db, 'inquiries', id), newInquiry);
      return id;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `inquiries/${id}`);
      throw error;
    }
  };

  const updateInquiryStatus = async (
    inquiryId: string,
    status: InquiryStatus,
    notes?: string
  ): Promise<void> => {
    const payload: Partial<Inquiry> = { status };
    if (notes !== undefined) payload.adminNotes = notes;

    try {
      await updateDoc(doc(db, 'inquiries', inquiryId), payload);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `inquiries/${inquiryId}`);
      throw error;
    }
  };

  // Seed sample data to Firestore with writeBatch
  const seedInitialDataToFirestore = async (): Promise<void> => {
    setIsSeeding(true);
    try {
      const batch = writeBatch(db);

      // 1. Settings
      batch.set(doc(db, 'siteSettings', 'default'), {
        ...DEFAULT_SITE_SETTINGS,
        updatedAt: new Date().toISOString()
      });

      // 2. Categories
      for (const cat of INITIAL_CATEGORIES) {
        batch.set(doc(db, 'categories', cat.id), cat);
      }

      // 3. Destinations
      for (const dest of INITIAL_DESTINATIONS) {
        batch.set(doc(db, 'destinations', dest.id), dest);
      }

      // 4. Banners
      for (const banner of INITIAL_BANNERS) {
        batch.set(doc(db, 'banners', banner.id), banner);
      }

      // 5. Trips
      for (const trip of INITIAL_TRIPS) {
        batch.set(doc(db, 'trips', trip.id), trip);
      }

      await batch.commit();
    } catch (error) {
      console.error('Failed to seed initial data to Firestore:', error);
      handleFirestoreError(error, OperationType.WRITE, 'batch-seed');
      throw error;
    } finally {
      setIsSeeding(false);
    }
  };

  // Clear demo data if requested by admin
  const clearDemoDataFromFirestore = async (): Promise<void> => {
    setIsSeeding(true);
    try {
      const batch = writeBatch(db);
      for (const trip of trips) {
        batch.delete(doc(db, 'trips', trip.id));
      }
      for (const b of banners) {
        batch.delete(doc(db, 'banners', b.id));
      }
      for (const d of destinations) {
        batch.delete(doc(db, 'destinations', d.id));
      }
      for (const c of categories) {
        batch.delete(doc(db, 'categories', c.id));
      }
      await batch.commit();
    } catch (error) {
      console.error('Failed to clear demo data:', error);
      handleFirestoreError(error, OperationType.DELETE, 'batch-clear');
      throw error;
    } finally {
      setIsSeeding(false);
    }
  };

  return (
    <TravelContext.Provider
      value={{
        trips,
        publishedTrips,
        featuredTrips,
        destinations,
        categories,
        banners,
        activeBanners,
        inquiries: firestoreInquiries,
        settings,
        loading,
        isSeeding,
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
        submitInquiry,
        updateInquiryStatus,
        seedInitialDataToFirestore,
        clearDemoDataFromFirestore,
        getTripBySlug
      }}
    >
      {children}
    </TravelContext.Provider>
  );
};

export const useTravel = () => {
  const ctx = useContext(TravelContext);
  if (!ctx) throw new Error('useTravel must be used within TravelProvider');
  return ctx;
};
