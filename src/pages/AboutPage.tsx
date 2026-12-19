import React from 'react';
import { Compass, Users, Heart, Shield, Sparkles, MapPin, Quote, MessageCircle, ArrowRight } from 'lucide-react';
import { useTravel } from '../context/TravelContext';
import { generateGeneralWhatsAppUrl } from '../lib/whatsapp';
import { Logo } from '../components/common/Logo';

export const AboutPage: React.FC = () => {
  const { settings } = useTravel();
  const whatsappUrl = generateGeneralWhatsAppUrl(settings.whatsappNumber, settings.brandName);

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 py-12 sm:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">

        {/* Hero Section */}
        <div className="text-center space-y-5 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider">
            <Compass className="w-4 h-4" />
            <span>ABOUT THE TRAVELIST</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight">
            Travel Beyond the Ordinary.
          </h1>

          <p className="text-stone-300 text-lg sm:text-xl font-light italic leading-relaxed max-w-2xl mx-auto border-l-2 border-amber-500/50 pl-4 sm:border-l-0 sm:pl-0">
            &ldquo;We believe the best journeys are not measured by the places you visit, but by the way they make you feel.&rdquo;
          </p>
        </div>

        {/* About The Travelist Editorial Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-stone-900 border border-stone-800 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?auto=format&fit=crop&w=1200&q=80"
                alt="Winding mountain pass in the Himalayas"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/20 to-transparent" />
              
              <div className="absolute top-4 left-4">
                <Logo size="sm" showText={false} />
              </div>

              <div className="absolute bottom-6 left-6 right-6 text-stone-200 space-y-1">
                <div className="inline-flex items-center gap-1.5 text-xs text-amber-400 font-medium">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>The High Himalayas & Beyond</span>
                </div>
                <h4 className="font-serif text-lg font-bold text-white">Experience-Led Exploration</h4>
                <p className="text-xs text-stone-400">Where roads turn into memories and strangers turn into companions.</p>
              </div>
            </div>

            {/* Decorative Floating Quote Pill */}
            <div className="hidden sm:block absolute -bottom-6 -right-6 bg-stone-900/95 border border-amber-500/30 rounded-xl p-4 shadow-xl backdrop-blur-md max-w-xs">
              <div className="flex items-center gap-2 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Our Philosophy</span>
              </div>
              <p className="text-xs text-stone-300 italic">
                &ldquo;Experiences over routines, curiosity over comfort zones.&rdquo;
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6 text-stone-300 text-base sm:text-lg leading-relaxed">
            <div className="space-y-4">
              <p className="text-white font-medium text-lg sm:text-xl leading-relaxed">
                The Travelist was born from a simple idea: to make travel more than just a plan on a map — to make it an experience worth remembering.
              </p>

              <p>
                Founded by <strong>Rahul Jaiswal</strong>, The Travelist is an experience-led travel brand built around exploration, meaningful connections, and the spirit of discovering something new.
              </p>

              <p>
                From the winding roads of the Himalayas to immersive road trips, mountain expeditions, treks, and thoughtfully curated holidays, we bring together destinations, experiences, and people who share a passion for the journey.
              </p>

              <p>
                Every journey deserves thoughtful planning. From carefully coordinated itineraries and stays to the little details that make a trip feel special, our approach is centred on creating experiences that feel seamless, personal, and memorable.
              </p>

              <p>
                We believe travel should take you beyond familiar landscapes, introduce you to different perspectives, and leave you with stories that become a part of who you are.
              </p>

              <p>
                At The Travelist, we are building more than a collection of trips. We are building a community of explorers — people who choose experiences over routines, curiosity over comfort zones, and memories over the ordinary.
              </p>
            </div>

            {/* Closing Brand Callout */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/20">
              <p className="text-stone-300 text-sm sm:text-base font-light italic">
                Our journey is only beginning, and there is so much more of the world waiting to be discovered.
              </p>
              <div className="mt-3 flex items-center justify-between">
                <div>
                  <span className="font-serif text-lg font-bold text-white block">The Travelist.</span>
                  <span className="text-amber-400 font-semibold text-xs tracking-wider uppercase">Your Journey Begins Here.</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* A Note from the Founder Section */}
        <div className="relative pt-8">
          <div className="relative rounded-3xl bg-gradient-to-b from-stone-900/90 to-stone-950 border border-stone-800 p-8 sm:p-12 lg:p-16 shadow-2xl overflow-hidden">
            {/* Background Watermark Quote Icon */}
            <Quote className="absolute top-6 right-6 sm:top-10 sm:right-10 w-24 h-24 sm:w-36 sm:h-36 text-amber-500/5 pointer-events-none" />

            <div className="max-w-3xl mx-auto space-y-8 relative">
              {/* Header */}
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider">
                  <Quote className="w-3.5 h-3.5" />
                  <span>A Note from the Founder</span>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
                  A Dream That Found Its Direction
                </h2>
              </div>

              {/* Founder Letter Content */}
              <div className="space-y-5 text-stone-300 text-base sm:text-lg leading-relaxed font-light">
                <p>
                  I’ve always felt that there is something special about travelling — the unfamiliar roads, the unexpected conversations, the quiet moments in the mountains, and the feeling of discovering a world beyond your everyday life.
                </p>

                <p>
                  For me, travel was never just about reaching a destination. It was about the freedom to explore, the courage to begin something of my own, and the possibility of creating experiences that people carry with them long after they return home.
                </p>

                <p className="text-amber-300/90 font-normal italic pl-4 border-l-2 border-amber-500/60 my-4">
                  That belief became the starting point of The Travelist.
                </p>

                <p>
                  Building this brand is a journey in itself. Every step is an opportunity to learn, to grow, and to create something meaningful not just for myself, but for every traveller who chooses to be a part of it.
                </p>

                <p>
                  My vision is to build a travel brand that people remember not only for where it takes them, but for how it makes them feel along the way.
                </p>

                <p>
                  This is more than a business I’m building. It is a dream I’m committed to pursuing, one journey at a time.
                </p>

                <p className="text-white font-medium">
                  And this is only the beginning.
                </p>
              </div>

              {/* Sign-off */}
              <div className="pt-6 border-t border-stone-800/80 flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-amber-500/70 shadow-lg shadow-amber-500/20 shrink-0 bg-stone-800 ring-4 ring-amber-500/10">
                    <img
                      src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiP5pOYl562neNH9tMifDE196tZlPdYLAOELaixd6NN3tjggKWS4_1rDC5oxcv4MljJGPaQDAECg_vQ537RSqAjw41Nmcg5EFekeLOV-bcwqmndBgtcybYJv_lHYzh2zWHrYDogeyOil3yTc4nQvK8-yc-suYRkyuzu3mi3Nfk2Alr0ivb-nCPnng4Q6H4/s320/Sunset%20Portrait%20Over%20a%20Mountain%20Lake.png"
                      alt="Rahul Jaiswal - Founder, The Travelist"
                      className="w-full h-full object-cover object-center"
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-bold text-white">Rahul Jaiswal</h3>
                    <p className="text-amber-400 text-xs sm:text-sm font-semibold tracking-wide">
                      Founder, The Travelist
                    </p>
                  </div>
                </div>

                <div className="hidden sm:block text-right">
                  <span className="text-xs uppercase tracking-widest text-stone-500 block">Personal Commitment</span>
                  <span className="text-stone-300 text-xs italic">Every traveler, every journey</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Guiding Principles */}
        <div className="space-y-8 pt-4">
          <div className="text-center space-y-3">
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
              What Defines Every Travelist Journey
            </h2>
            <p className="text-stone-400 text-sm max-w-xl mx-auto">
              Our travel ethos is built on respect, personal care, and unforgettable storytelling.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-stone-900/80 border border-stone-800/80 rounded-2xl p-6 sm:p-7 space-y-3.5 hover:border-amber-500/30 transition-all">
              <div className="w-11 h-11 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-lg font-bold text-white">Curated Community</h3>
              <p className="text-xs sm:text-sm text-stone-400 leading-relaxed">
                Intimate group sizes of passionate explorers so that every traveler connects, shares stories, and leaves with lifelong friendships.
              </p>
            </div>

            <div className="bg-stone-900/80 border border-stone-800/80 rounded-2xl p-6 sm:p-7 space-y-3.5 hover:border-amber-500/30 transition-all">
              <div className="w-11 h-11 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
                <Heart className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-lg font-bold text-white">Thoughtful Planning</h3>
              <p className="text-xs sm:text-sm text-stone-400 leading-relaxed">
                Handpicked stays, local road captains, authentic indigenous meals, and seamless coordination so you can immerse fully in the moment.
              </p>
            </div>

            <div className="bg-stone-900/80 border border-stone-800/80 rounded-2xl p-6 sm:p-7 space-y-3.5 hover:border-amber-500/30 transition-all">
              <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <Shield className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-lg font-bold text-white">Safety & Well-being</h3>
              <p className="text-xs sm:text-sm text-stone-400 leading-relaxed">
                Vetted fleets, experienced mountain drivers, oxygen pacing, and 24/7 route support ensuring you explore without hesitation.
              </p>
            </div>
          </div>
        </div>

        {/* WhatsApp & Inquiries CTA */}
        <div className="bg-gradient-to-r from-stone-900 via-stone-900 to-amber-950/40 border border-stone-800 rounded-3xl p-8 sm:p-12 text-center space-y-5">
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
            Ready to Begin Your Journey?
          </h3>
          <p className="text-sm sm:text-base text-stone-300 max-w-lg mx-auto">
            Connect directly with Rahul and our travel captains on WhatsApp. We are here to answer questions, share route insights, and help you find your next adventure.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm px-7 py-3.5 rounded-xl shadow-lg transition-all"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Message Us on WhatsApp</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
