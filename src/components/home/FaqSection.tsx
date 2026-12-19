import React, { useState } from 'react';
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';
import { useTravel } from '../../context/TravelContext';
import { generateGeneralWhatsAppUrl } from '../../lib/whatsapp';

export const FaqSection: React.FC = () => {
  const { settings } = useTravel();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How does booking work through WhatsApp?',
      a: 'When you click "Ask on WhatsApp" on any trip, a prefilled message is created with the trip name, price, and upcoming departure dates. You connect directly with our expedition team, who will confirm seat availability, answer custom questions, and send the secure booking registration link.'
    },
    {
      q: 'Can I join trips as a solo traveler?',
      a: 'Yes, absolutely! Over 60% of people who travel with The Travelist sign up solo. We pair solo travelers of the same gender in twin/triple sharing rooms so you don’t have to pay single room supplements unless you prefer a private room.'
    },
    {
      q: 'What is the average group size on an expedition?',
      a: 'We keep our groups small and curated—typically 10 to 14 travelers per batch. This allows us to maintain flexibility, access authentic homestays, and foster deep community bonding.'
    },
    {
      q: 'What happens if a trip is cancelled due to weather or landslides?',
      a: 'Mountain safety is our non-negotiable priority. In rare instances where severe weather or landslides block roads, our captains coordinate alternate safe scenic routes or reschedule your booking with full credit transferred toward future batches.'
    },
    {
      q: 'Can you customize private road trips for our friend or family group?',
      a: 'Yes! If you have a private group of 4 or more, we can customize travel dates, vehicle choices (Innova Crysta, 4x4 Thar, Urbania), and accommodations suited to your pace. Reach out to our WhatsApp desk to design a custom itinerary.'
    }
  ];

  const whatsappUrl = generateGeneralWhatsAppUrl(settings.whatsappNumber, settings.brandName);

  return (
    <section className="py-20 bg-stone-900/60 border-t border-stone-800 text-stone-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2">
            <HelpCircle className="w-4 h-4" />
            <span>Got Questions?</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-stone-400 text-sm sm:text-base mt-2">
            Everything you need to know about joining a Travelist expedition.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-stone-900 border border-stone-800 rounded-xl overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full py-4 px-5 text-left flex items-center justify-between gap-4 font-medium text-stone-100 hover:text-amber-400 transition-colors text-sm sm:text-base"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-stone-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-amber-400' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-stone-300 leading-relaxed border-t border-stone-800/80 pt-3 animate-fadeIn">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* WhatsApp Help CTA */}
        <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-amber-950/40 via-stone-900 to-emerald-950/40 border border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h4 className="font-serif text-lg font-bold text-white">Have a specific question in mind?</h4>
            <p className="text-xs text-stone-400 mt-1">
              Our travel specialists and road captains are available 7 days a week.
            </p>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs px-5 py-3 rounded-xl transition-all shadow-lg shrink-0"
          >
            <MessageCircle className="w-4 h-4 fill-white" />
            <span>Chat With Expedition Team</span>
          </a>
        </div>
      </div>
    </section>
  );
};
