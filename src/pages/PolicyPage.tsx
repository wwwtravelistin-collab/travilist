import React from 'react';
import { ShieldCheck, FileText, RotateCcw } from 'lucide-react';
import { useTravel } from '../context/TravelContext';

interface PolicyPageProps {
  type: 'privacy' | 'terms' | 'cancellation';
  navigate: (path: string) => void;
}

export const PolicyPage: React.FC<PolicyPageProps> = ({ type, navigate }) => {
  const { settings } = useTravel();

  const getPolicyContent = () => {
    switch (type) {
      case 'cancellation':
        return {
          title: 'Cancellation and Refund Policy',
          icon: RotateCcw,
          content: (
            <div className="space-y-6 text-sm text-stone-300 leading-relaxed">
              <section className="space-y-2">
                <h3 className="font-serif text-lg font-bold text-white">1. Cancellation Timelines & Refunds</h3>
                <p>
                  At {settings.brandName}, we strive to keep our cancellation terms reasonable and transparent:
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-stone-300">
                  <li><strong>30 days or more prior to departure:</strong> 100% refund of the trip token amount (or 100% transfer credit to any future batch within 12 months).</li>
                  <li><strong>15 to 29 days prior to departure:</strong> 50% refund of the total package cost.</li>
                  <li><strong>Less than 14 days prior to departure:</strong> Non-refundable, as vehicles, hotel rooms, and wilderness permits are pre-booked.</li>
                </ul>
              </section>

              <section className="space-y-2">
                <h3 className="font-serif text-lg font-bold text-white">2. Natural Calamities & Roadblocks</h3>
                <p>
                  High mountain routes in Spiti, Ladakh, and Northeast are subject to sudden weather shifts. In case a route is blocked by landslides or snowfall, our captains will reroute to a safe alternate itinerary. Any unavoidable extra accommodation charges necessitated by extended delays will be split equally among travelers.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="font-serif text-lg font-bold text-white">3. Seat Replacement Transfer</h3>
                <p>
                  If you cannot travel, you may transfer your seat to a friend or family member up to 5 days before departure at zero replacement fee, subject to permit issuance limits.
                </p>
              </section>
            </div>
          )
        };

      case 'terms':
        return {
          title: 'Terms and Conditions',
          icon: FileText,
          content: (
            <div className="space-y-6 text-sm text-stone-300 leading-relaxed">
              <section className="space-y-2">
                <h3 className="font-serif text-lg font-bold text-white">1. Expedition Agreement</h3>
                <p>
                  By booking an expedition with {settings.brandName}, you acknowledge that our itineraries involve active overland road travel, high altitudes, and rustic terrains.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="font-serif text-lg font-bold text-white">2. Health & Acclimatization</h3>
                <p>
                  Travelers joining high-altitude Himalayan circuits (Spiti, Ladakh) must be in sound medical health. Please disclose any preexisting cardiovascular or respiratory conditions prior to departure.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="font-serif text-lg font-bold text-white">3. Community Conduct</h3>
                <p>
                  We maintain a strictly inclusive, safe, and respectful environment for all travelers. Harassment, discrimination, or reckless behavior will result in immediate removal from the trip without refund.
                </p>
              </section>
            </div>
          )
        };

      case 'privacy':
      default:
        return {
          title: 'Privacy Policy',
          icon: ShieldCheck,
          content: (
            <div className="space-y-6 text-sm text-stone-300 leading-relaxed">
              <section className="space-y-2">
                <h3 className="font-serif text-lg font-bold text-white">1. Information We Collect</h3>
                <p>
                  {settings.brandName} only collects information you deliberately provide when inquiring or booking an expedition: your name, phone/WhatsApp number, email address, and travel dates.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="font-serif text-lg font-bold text-white">2. How We Use Your Information</h3>
                <p>
                  Your contact details are used strictly to coordinate trip logistics, verify permits with district authorities, and communicate itinerary updates. We never sell or share your personal data with third-party advertisers.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="font-serif text-lg font-bold text-white">3. Security</h3>
                <p>
                  All customer inquiry and booking data is stored on secure, authenticated cloud databases adhering to modern access control standards.
                </p>
              </section>
            </div>
          )
        };
    }
  };

  const { title, icon: Icon, content } = getPolicyContent();

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-2 border-b border-stone-800 pb-6">
          <div className="inline-flex items-center gap-2 text-amber-400 text-xs font-semibold uppercase tracking-wider">
            <Icon className="w-4 h-4" />
            <span>Official Policy</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight">
            {title}
          </h1>
          <p className="text-xs text-stone-400">
            Last updated: October 2026 • {settings.brandName}
          </p>
        </div>

        <div className="bg-stone-900 border border-stone-800 rounded-3xl p-6 sm:p-10 shadow-xl">
          {content}
        </div>

        <div className="flex items-center justify-between pt-4 text-xs text-stone-400">
          <button
            onClick={() => navigate('/')}
            className="text-amber-400 hover:underline font-medium"
          >
            &larr; Return to Homepage
          </button>
          <span>Questions? Contact us at {settings.contactEmail}</span>
        </div>
      </div>
    </div>
  );
};
