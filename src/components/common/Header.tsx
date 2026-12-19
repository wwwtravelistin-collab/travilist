import React, { useState } from 'react';
import { Menu, X, MessageCircle, Shield, ChevronRight, Phone } from 'lucide-react';
import { useTravel } from '../../context/TravelContext';
import { useAuth } from '../../context/AuthContext';
import { generateGeneralWhatsAppUrl } from '../../lib/whatsapp';
import { Logo } from './Logo';

interface HeaderProps {
  currentPath: string;
  navigate: (path: string) => void;
  showAdminButton?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ currentPath, navigate, showAdminButton = false }) => {
  const { settings } = useTravel();
  const { isAdmin, user } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Explore Trips', path: '/explore' },
    { label: 'Upcoming Departures', path: '/upcoming' },
    { label: 'Destinations', path: '/destinations' },
    { label: 'About Us', path: '/about' },
    { label: 'Contact', path: '/contact' }
  ];

  const handleNav = (path: string) => {
    navigate(path);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappUrl = generateGeneralWhatsAppUrl(settings.whatsappNumber, settings.brandName);

  return (
    <header className="sticky top-0 z-40 bg-stone-950/85 backdrop-blur-md border-b border-stone-800/80 transition-all">
      {/* Top micro banner */}
      <div className="bg-gradient-to-r from-amber-600 via-emerald-600 to-amber-700 text-stone-950 text-xs py-1 px-4 font-semibold text-center flex items-center justify-center gap-2">
        <span>
          {settings.announcementText || '✨ 2026 Himalayan & Northeast Expedition Batches Now Open!'}
        </span>
        <button
          onClick={() =>
            handleNav(
              settings.announcementTripSlug ? `/trips/${settings.announcementTripSlug}` : '/explore'
            )
          }
          className="underline hover:opacity-80 font-bold hidden sm:inline"
        >
          {settings.announcementCtaText || 'Explore Dates →'}
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo */}
          <Logo onClick={() => handleNav('/')} size="md" />

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = currentPath === link.path;
              return (
                <button
                  key={link.path}
                  onClick={() => handleNav(link.path)}
                  className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-all ${
                    isActive
                      ? 'text-amber-400 bg-stone-900/90 shadow-inner'
                      : 'text-stone-300 hover:text-white hover:bg-stone-900/50'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Action buttons */}
          <div className="hidden sm:flex items-center gap-3">
            {/* WhatsApp direct CTA */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-emerald-600/90 hover:bg-emerald-500 text-white text-xs font-semibold px-3.5 py-2 rounded-full shadow-lg shadow-emerald-950/40 transition-all hover:scale-105 active:scale-95"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Ask on WhatsApp</span>
            </a>

            {/* Admin link - only shown when explicitly enabled */}
            {showAdminButton && (
              <button
                onClick={() => handleNav('/admin')}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-all ${
                  isAdmin
                    ? 'border-amber-500/60 bg-amber-500/10 text-amber-400'
                    : 'border-stone-800 text-stone-400 hover:text-stone-200 hover:border-stone-700'
                }`}
                title={isAdmin ? `Logged in as Admin (${user?.email})` : 'Admin Dashboard Portal'}
              >
                <Shield className="w-3.5 h-3.5" />
                <span>Admin{isAdmin ? ' CMS' : ''}</span>
              </button>
            )}
          </div>

          {/* Mobile hamburger */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-emerald-600 text-white rounded-full sm:hidden"
              aria-label="WhatsApp Inquiry"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-stone-300 hover:text-white hover:bg-stone-800 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-stone-950 border-b border-stone-800 px-4 pt-3 pb-6 space-y-2 animate-fadeIn">
          <div className="pb-3 border-b border-stone-800/80 px-1">
            <Logo onClick={() => handleNav('/')} size="sm" />
          </div>
          {navLinks.map((link) => (
            <button
              key={link.path}
              onClick={() => handleNav(link.path)}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium flex items-center justify-between ${
                currentPath === link.path
                  ? 'bg-stone-900 text-amber-400 font-semibold'
                  : 'text-stone-300 hover:bg-stone-900/60'
              }`}
            >
              <span>{link.label}</span>
              <ChevronRight className="w-4 h-4 text-stone-500" />
            </button>
          ))}

          <div className="pt-3 border-t border-stone-800/80 flex flex-col gap-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-emerald-600 text-white py-2.5 rounded-xl font-semibold text-sm shadow-md"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Chat on WhatsApp</span>
            </a>
            {showAdminButton && (
              <button
                onClick={() => handleNav('/admin')}
                className="w-full flex items-center justify-center gap-2 bg-stone-900 border border-stone-800 text-stone-300 py-2.5 rounded-xl text-sm font-medium"
              >
                <Shield className="w-4 h-4 text-amber-400" />
                <span>Admin Dashboard {isAdmin && '(Logged In)'}</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
