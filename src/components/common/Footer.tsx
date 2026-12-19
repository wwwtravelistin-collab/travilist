import React from 'react';
import { MessageCircle, Mail, Phone, MapPin, Instagram, Heart, ArrowUpRight } from 'lucide-react';
import { useTravel } from '../../context/TravelContext';
import { generateGeneralWhatsAppUrl } from '../../lib/whatsapp';
import { Logo } from './Logo';

interface FooterProps {
  navigate: (path: string) => void;
  showAdminLink?: boolean;
}

export const Footer: React.FC<FooterProps> = ({ navigate, showAdminLink = false }) => {
  const { settings, categories, destinations } = useTravel();

  const whatsappUrl = generateGeneralWhatsAppUrl(settings.whatsappNumber, settings.brandName);

  const handleNav = (path: string) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-stone-950 text-stone-300 border-t border-stone-800/80 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-stone-800/80">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Logo onClick={() => handleNav('/')} size="md" />
            <p className="text-sm text-stone-400 leading-relaxed max-w-sm">
              {settings.footerText ||
                'Curated small-group journeys, high-altitude road trips, and offbeat expeditions designed for curious souls who seek raw nature and genuine friendships on the road.'}
            </p>

            {/* Social & Contact pills */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={settings.instagramUrl || 'https://www.instagram.com/thetravelist.in/'}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-gradient-to-r from-purple-900/40 to-pink-900/40 hover:from-purple-800/60 hover:to-pink-800/60 border border-pink-500/30 text-pink-300 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all"
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>{settings.instagramHandle || '@thetravelist.in'}</span>
                <ArrowUpRight className="w-3 h-3 opacity-60" />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-emerald-950/40 hover:bg-emerald-900/60 border border-emerald-500/30 text-emerald-300 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp Desk</span>
                <ArrowUpRight className="w-3 h-3 opacity-60" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase tracking-wider font-semibold text-stone-400 font-sans">
              Explore
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => handleNav('/explore')}
                  className="hover:text-amber-400 transition-colors text-left"
                >
                  All Expeditions
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('/upcoming')}
                  className="hover:text-amber-400 transition-colors text-left"
                >
                  Upcoming Departures
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('/destinations')}
                  className="hover:text-amber-400 transition-colors text-left"
                >
                  Destinations
                </button>
              </li>
              {categories.slice(0, 3).map((c) => (
                <li key={c.id}>
                  <button
                    onClick={() => handleNav(`/explore?category=${encodeURIComponent(c.name)}`)}
                    className="text-stone-400 hover:text-stone-200 transition-colors text-left"
                  >
                    {c.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Info */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase tracking-wider font-semibold text-stone-400 font-sans">
              The Travelist
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => handleNav('/about')}
                  className="hover:text-amber-400 transition-colors text-left"
                >
                  Our Story & Philosophy
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('/contact')}
                  className="hover:text-amber-400 transition-colors text-left"
                >
                  Contact & Inquiries
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('/privacy')}
                  className="hover:text-amber-400 transition-colors text-left"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('/terms')}
                  className="hover:text-amber-400 transition-colors text-left"
                >
                  Terms & Conditions
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('/cancellation-policy')}
                  className="hover:text-amber-400 transition-colors text-left"
                >
                  Cancellation & Refund Policy
                </button>
              </li>
            </ul>
          </div>

          {/* Official Contact Info */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase tracking-wider font-semibold text-stone-400 font-sans">
              Contact Desk
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-400">
              {settings.contactPhone && (
                <li className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <a
                    href={`tel:${settings.contactPhone.replace(/\s+/g, '')}`}
                    className="hover:text-white transition-colors"
                  >
                    {settings.contactPhone}
                  </a>
                </li>
              )}
              {settings.contactEmail && (
                <li className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <a
                    href={`mailto:${settings.contactEmail}`}
                    className="hover:text-white transition-colors"
                  >
                    {settings.contactEmail}
                  </a>
                </li>
              )}
              {settings.address && (
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <span>{settings.address}</span>
                </li>
              )}
              {showAdminLink && (
                <li className="pt-2">
                  <button
                    onClick={() => handleNav('/admin')}
                    className="text-stone-500 hover:text-stone-400 text-[11px] underline"
                  >
                    Administrator Portal
                  </button>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p>© {new Date().getFullYear()} {settings.brandName || 'The Travelist'}. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Designed for wanderers with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> & the open road.
          </p>
        </div>
      </div>
    </footer>
  );
};
