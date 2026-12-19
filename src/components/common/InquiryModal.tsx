import React, { useState, useEffect } from 'react';
import { X, CheckCircle, Send, MessageCircle, AlertCircle, Calendar, Users, Phone, Mail, User } from 'lucide-react';
import { useTravel } from '../../context/TravelContext';
import { Trip } from '../../types/travel';
import { generateTripWhatsAppUrl } from '../../lib/whatsapp';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  trip?: Trip | null;
  defaultDate?: string;
}

export const InquiryModal: React.FC<InquiryModalProps> = ({
  isOpen,
  onClose,
  trip,
  defaultDate
}) => {
  const { submitInquiry, settings, trips } = useTravel();

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [selectedTripId, setSelectedTripId] = useState(trip?.id || '');
  const [preferredDate, setPreferredDate] = useState(defaultDate || '');
  const [travelersCount, setTravelersCount] = useState(2);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (trip) {
      setSelectedTripId(trip.id);
      if (defaultDate) {
        setPreferredDate(defaultDate);
      } else if (trip.departureDates && trip.departureDates.length > 0) {
        setPreferredDate(trip.departureDates[0]);
      }
    }
  }, [trip, defaultDate]);

  if (!isOpen) return null;

  const currentSelectedTrip = trips.find((t) => t.id === selectedTripId) || trip;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!customerName.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }

    if (!phone.trim() || phone.replace(/\D/g, '').length < 8) {
      setErrorMsg('Please enter a valid phone or WhatsApp number with country code.');
      return;
    }

    setSubmitting(true);
    try {
      await submitInquiry({
        customerName: customerName.trim(),
        phone: phone.trim(),
        email: email.trim() || undefined,
        tripId: currentSelectedTrip?.id,
        tripTitle: currentSelectedTrip?.title || 'General Travel Inquiry',
        preferredDepartureDate: preferredDate || undefined,
        travelersCount: Number(travelersCount) || 1,
        message: message.trim() || undefined
      });

      setSubmitted(true);
    } catch (err) {
      console.error('Failed to submit inquiry:', err);
      setErrorMsg('Unable to submit inquiry at this moment. You can also message us directly on WhatsApp!');
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setCustomerName('');
    setPhone('');
    setEmail('');
    setMessage('');
    onClose();
  };

  const whatsappDirectUrl = currentSelectedTrip
    ? generateTripWhatsAppUrl(
        settings.whatsappNumber,
        currentSelectedTrip.title,
        preferredDate,
        currentSelectedTrip.pricePerPerson,
        settings.defaultCurrency || '₹'
      )
    : '#';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-sm overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-lg bg-stone-900 border border-stone-800 rounded-2xl shadow-2xl p-6 sm:p-8 text-stone-100 my-8">
        {/* Close button */}
        <button
          onClick={handleReset}
          className="absolute top-5 right-5 text-stone-400 hover:text-white p-1 rounded-lg bg-stone-800/60 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-6 space-y-5 animate-scaleIn">
            <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto ring-8 ring-emerald-500/10">
              <CheckCircle className="w-10 h-10" />
            </div>
            <div>
              <h3 className="font-serif text-2xl font-bold text-white">Inquiry Received!</h3>
              <p className="text-sm text-stone-300 mt-2 max-w-sm mx-auto">
                Thank you, <span className="font-semibold text-amber-400">{customerName}</span>. Our expedition team will review seat availability and reach out to you shortly on WhatsApp / Phone.
              </p>
            </div>

            <div className="bg-stone-800/70 border border-stone-700/60 rounded-xl p-4 text-xs text-stone-400 text-left space-y-1">
              <p><span className="text-stone-300 font-medium">Trip:</span> {currentSelectedTrip?.title || 'General Inquiry'}</p>
              {preferredDate && <p><span className="text-stone-300 font-medium">Departure Date:</span> {preferredDate}</p>}
              <p><span className="text-stone-300 font-medium">Contact:</span> {phone}</p>
            </div>

            <div className="flex flex-col gap-3 pt-2">
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-3 px-4 rounded-xl shadow-lg transition-all"
              >
                <MessageCircle className="w-5 h-5 fill-white" />
                <span>Chat Now on WhatsApp (Instant Response)</span>
              </a>
              <button
                onClick={handleReset}
                className="w-full py-2.5 text-xs text-stone-400 hover:text-stone-200 transition-colors"
              >
                Back to Website
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <span className="text-xs font-semibold tracking-wider uppercase text-amber-400">
                Direct Booking Inquiry
              </span>
              <h2 className="font-serif text-2xl font-bold text-white mt-0.5">
                {currentSelectedTrip ? currentSelectedTrip.title : 'Plan Your Journey'}
              </h2>
              <p className="text-xs text-stone-400 mt-1">
                Fill out this quick form or reach our expedition captains. Submitting this inquiry does not require any payment.
              </p>
            </div>

            {errorMsg && (
              <div className="flex items-center gap-2 p-3 bg-rose-950/50 border border-rose-800/80 rounded-xl text-rose-300 text-xs">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Trip selector if not fixed */}
            {!trip && (
              <div>
                <label className="block text-xs font-medium text-stone-300 mb-1">
                  Selected Expedition
                </label>
                <select
                  value={selectedTripId}
                  onChange={(e) => setSelectedTripId(e.target.value)}
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                >
                  <option value="">General Custom Inquiry</option>
                  {trips.filter(t => !t.isDraft).map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.title} ({settings.defaultCurrency || '₹'}{t.pricePerPerson.toLocaleString('en-IN')})
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Name */}
              <div>
                <label className="block text-xs font-medium text-stone-300 mb-1">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Ananya Sharma"
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl pl-9 pr-3 py-2 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              {/* Phone / WhatsApp */}
              <div>
                <label className="block text-xs font-medium text-stone-300 mb-1">
                  WhatsApp / Phone *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-emerald-400 absolute left-3 top-2.5" />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl pl-9 pr-3 py-2 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Email */}
              <div>
                <label className="block text-xs font-medium text-stone-300 mb-1">
                  Email Address (Optional)
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="wanderer@example.com"
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl pl-9 pr-3 py-2 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              {/* Preferred Date */}
              <div>
                <label className="block text-xs font-medium text-stone-300 mb-1">
                  Departure Date
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
                  {currentSelectedTrip?.departureDates && currentSelectedTrip.departureDates.length > 0 ? (
                    <select
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full bg-stone-800 border border-stone-700 rounded-xl pl-9 pr-3 py-2 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                    >
                      <option value="">Select an upcoming batch</option>
                      {currentSelectedTrip.departureDates.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full bg-stone-800 border border-stone-700 rounded-xl pl-9 pr-3 py-2 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Travelers count */}
            <div>
              <label className="block text-xs font-medium text-stone-300 mb-1">
                Number of Travelers
              </label>
              <div className="flex items-center gap-3">
                {[1, 2, 3, 4, 6].map((num) => (
                  <button
                    type="button"
                    key={num}
                    onClick={() => setTravelersCount(num)}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                      travelersCount === num
                        ? 'border-amber-400 bg-amber-400/20 text-amber-300'
                        : 'border-stone-700 bg-stone-800/80 text-stone-400 hover:text-white'
                    }`}
                  >
                    {num} {num === 1 ? 'Solo' : num >= 6 ? '6+' : ''}
                  </button>
                ))}
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="block text-xs font-medium text-stone-300 mb-1">
                Custom Requests / Questions (Optional)
              </label>
              <textarea
                rows={2}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="e.g. We want double sharing rooms, pickup from Chandigarh, vegetarian meals..."
                className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-sm text-stone-100 focus:outline-none focus:border-amber-400 resize-none"
              />
            </div>

            {/* Submit button */}
            <div className="pt-2 space-y-2">
              <button
                type="submit"
                disabled={submitting}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold py-3 rounded-xl shadow-lg shadow-amber-500/20 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
              >
                {submitting ? (
                  <span>Sending inquiry...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Inquiry to Expedition Desk</span>
                  </>
                )}
              </button>

              <div className="relative flex py-1 items-center">
                <div className="flex-grow border-t border-stone-800"></div>
                <span className="flex-shrink mx-2 text-[10px] text-stone-500 uppercase tracking-wider">or instant response</span>
                <div className="flex-grow border-t border-stone-800"></div>
              </div>

              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-emerald-600/90 hover:bg-emerald-500 text-white font-semibold py-2.5 rounded-xl text-xs transition-all"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Open in WhatsApp Directly</span>
              </a>

              <p className="text-[10px] text-stone-500 text-center pt-1">
                Note: Submitting this inquiry is an expression of interest and does not confirm a seat until payment is processed.
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
