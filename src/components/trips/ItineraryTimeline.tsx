import React, { useState } from 'react';
import { ChevronDown, Utensils, Bed, Sparkles, Check, ChevronUp } from 'lucide-react';
import { ItineraryDay } from '../../types/travel';

interface ItineraryTimelineProps {
  itinerary: ItineraryDay[];
}

export const ItineraryTimeline: React.FC<ItineraryTimelineProps> = ({ itinerary }) => {
  // By default expand Day 1
  const [expandedDays, setExpandedDays] = useState<Record<number, boolean>>({ 1: true });

  const toggleDay = (dayNum: number) => {
    setExpandedDays((prev) => ({
      ...prev,
      [dayNum]: !prev[dayNum]
    }));
  };

  const expandAll = () => {
    const all: Record<number, boolean> = {};
    itinerary.forEach((d) => {
      all[d.day] = true;
    });
    setExpandedDays(all);
  };

  const collapseAll = () => {
    setExpandedDays({});
  };

  if (!itinerary || itinerary.length === 0) {
    return (
      <div className="p-6 bg-stone-900 border border-stone-800 rounded-2xl text-stone-400 text-sm italic">
        Detailed day-by-day itinerary to be announced by the expedition team.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header with expand/collapse toggles */}
      <div className="flex items-center justify-between pb-2 border-b border-stone-800">
        <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
          Day-wise Expedition Schedule ({itinerary.length} Days)
        </h3>
        <div className="flex items-center gap-2 text-xs">
          <button
            onClick={expandAll}
            className="text-amber-400 hover:text-amber-300 font-medium px-2 py-1 rounded bg-stone-800/60"
          >
            Expand All
          </button>
          <button
            onClick={collapseAll}
            className="text-stone-400 hover:text-stone-300 font-medium px-2 py-1 rounded bg-stone-800/60"
          >
            Collapse All
          </button>
        </div>
      </div>

      {/* Timeline entries */}
      <div className="relative pl-6 sm:pl-8 space-y-6 before:absolute before:left-3 sm:before:left-4 before:top-3 before:bottom-3 before:w-0.5 before:bg-stone-800">
        {itinerary.map((dayItem) => {
          const isExpanded = !!expandedDays[dayItem.day];

          return (
            <div key={dayItem.day} className="relative group">
              {/* Timeline marker */}
              <button
                onClick={() => toggleDay(dayItem.day)}
                className={`absolute -left-6 sm:-left-8 top-1 w-6 sm:w-8 h-6 sm:h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all shadow-md ${
                  isExpanded
                    ? 'bg-amber-400 text-stone-950 ring-4 ring-amber-400/20'
                    : 'bg-stone-800 text-stone-300 group-hover:bg-stone-700'
                }`}
                aria-label={`Toggle Day ${dayItem.day}`}
              >
                {dayItem.day}
              </button>

              {/* Day card */}
              <div className="bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden transition-all hover:border-stone-700">
                {/* Day Header */}
                <button
                  onClick={() => toggleDay(dayItem.day)}
                  className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 font-serif text-base sm:text-lg font-bold text-white hover:text-amber-300 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs uppercase font-sans tracking-wider text-amber-400 font-semibold bg-amber-500/10 px-2 py-0.5 rounded">
                      Day {dayItem.day}
                    </span>
                    <span>{dayItem.title}</span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-stone-400 shrink-0 transition-transform duration-200 ${
                      isExpanded ? 'rotate-180 text-amber-400' : ''
                    }`}
                  />
                </button>

                {/* Day Content */}
                {isExpanded && (
                  <div className="px-4 sm:px-5 pb-5 pt-1 space-y-4 border-t border-stone-800/80 animate-fadeIn">
                    <p className="text-sm text-stone-300 leading-relaxed">
                      {dayItem.description}
                    </p>

                    {/* Highlights pill tags */}
                    {dayItem.highlights && dayItem.highlights.length > 0 && (
                      <div className="space-y-1.5">
                        <span className="text-[11px] uppercase tracking-wider text-stone-400 font-semibold block">
                          Day Highlights
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {dayItem.highlights.map((h, i) => (
                            <span
                              key={i}
                              className="text-xs bg-stone-800 text-emerald-300 border border-emerald-500/20 px-2.5 py-1 rounded-lg flex items-center gap-1.5"
                            >
                              <Check className="w-3 h-3 text-emerald-400" />
                              <span>{h}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Meal & Accommodation strip */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
                      {dayItem.meals && (
                        <div className="flex items-center gap-2 p-2.5 rounded-xl bg-stone-800/60 text-stone-300 border border-stone-800">
                          <Utensils className="w-4 h-4 text-amber-400 shrink-0" />
                          <div>
                            <span className="text-[10px] text-stone-400 block font-medium">Meals Included</span>
                            <span className="font-semibold text-stone-200">{dayItem.meals}</span>
                          </div>
                        </div>
                      )}

                      {dayItem.stay && (
                        <div className="flex items-center gap-2 p-2.5 rounded-xl bg-stone-800/60 text-stone-300 border border-stone-800">
                          <Bed className="w-4 h-4 text-emerald-400 shrink-0" />
                          <div>
                            <span className="text-[10px] text-stone-400 block font-medium">Overnight Stay</span>
                            <span className="font-semibold text-stone-200">{dayItem.stay}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
