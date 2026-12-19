import React from 'react';
import { Users, Compass, ShieldCheck, HeartHandshake, Sparkles, Map } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const pillars = [
    {
      icon: Users,
      title: 'Small Curated Groups',
      description: 'We cap our batches at 10-14 travelers. No crowded tour buses; just intimate road camaraderie where strangers turn into lifelong friends.',
      tag: 'Max 14 Wanderlusts'
    },
    {
      icon: Compass,
      title: 'Certified Road Captains',
      description: 'Every trip is led by seasoned mountain explorers with high-altitude first-aid credentials, keen storytelling, and local relationships.',
      tag: 'Wilderness Certified'
    },
    {
      icon: Map,
      title: 'Boutique Character Stays',
      description: 'We skip generic sterile hotels in favor of hillside wooden lodges, riverside glamping domes, and warm village homestays with hot local meals.',
      tag: 'Handpicked Living'
    },
    {
      icon: HeartHandshake,
      title: 'Solo-Traveler Heaven',
      description: 'Over 60% of our travelers join solo! We pair solo same-gender wanderers and cultivate a judgment-free, welcoming community space.',
      tag: '60%+ Join Solo'
    },
    {
      icon: ShieldCheck,
      title: 'No Hidden Costs',
      description: 'What you see is what you pay. Clear inclusions, transparent exclusions, permits handled, and dedicated vehicle transit included.',
      tag: '100% Transparent'
    },
    {
      icon: Sparkles,
      title: 'Unscripted Moments',
      description: 'We build buffer time for impromptu sunset viewpoints, roadside chai stalls, starry bonfires, and stargazing under the Milky Way.',
      tag: 'Experiential Travel'
    }
  ];

  return (
    <section className="py-20 bg-stone-900/50 border-t border-stone-800 text-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2 block">
            The Travelist Difference
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Why Travel With Us?
          </h2>
          <p className="text-stone-400 text-sm sm:text-base mt-2">
            We don’t do tourist packages. We create immersive journeys for travelers who want to connect deeply with landscapes, cultures, and fellow explorers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="bg-stone-900 border border-stone-800 rounded-2xl p-6 sm:p-7 hover:border-amber-500/40 transition-all duration-300 hover:shadow-xl group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
                    {pillar.tag}
                  </span>
                </div>

                <h3 className="font-serif text-xl font-bold text-white group-hover:text-amber-300 transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-stone-400 text-xs sm:text-sm mt-2 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
