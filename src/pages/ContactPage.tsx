import React, { useState } from 'react';
import { Mail, Phone, MapPin, MessageCircle, Send, CheckCircle2, AlertCircle, Instagram, Compass } from 'lucide-react';
import { useTravel } from '../context/TravelContext';
import { generateGeneralWhatsAppUrl } from '../lib/whatsapp';

export const ContactPage: React.FC = () => {
  const { settings, submitInquiry, trips } = useTravel();

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [selectedTrip, setSelectedTrip] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const whatsappUrl = generateGeneralWhatsAppUrl(settings.whatsappNumber, settings.brandName);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!customerName.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }

    if (!phone.trim() || phone.replace(/\D/g, '').length < 8) {
      setErrorMsg('Please enter a valid contact phone or WhatsApp number.');
      return;
    }

    setLoading(true);
    try {
      await submitInquiry({
        customerName: customerName.trim(),
        phone: phone.trim(),
        email: email.trim() || undefined,
        tripTitle: selectedTrip || 'General Inquiries',
        message: message.trim() || undefined
      });
      setSubmitted(true);
      setCustomerName('');
      setPhone('');
      setEmail('');
      setSelectedTrip('');
      setMessage('');
    } catch (err) {
      console.error(err);
      setErrorMsg('Could not submit message. Please try contacting us directly via WhatsApp.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-amber-400 block">
            Get in Touch
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Connect With The Travelist
          </h1>
          <p className="text-stone-400 text-sm sm:text-base leading-relaxed">
            Planning a custom expedition, inquiring about an upcoming batch, or just seeking route advice? We’d love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Contact Details Card (2 Cols) */}
          <div className="lg:col-span-2 space-y-6 bg-stone-900 border border-stone-800 rounded-3xl p-6 sm:p-8 shadow-xl">
            <h2 className="font-serif text-2xl font-bold text-white">
              Expedition Contact Desk
            </h2>
            <p className="text-xs sm:text-sm text-stone-400 leading-relaxed">
              Reach us directly through our official channels. WhatsApp is our fastest communication medium for real-time seat availability.
            </p>

            <div className="space-y-5 pt-2 text-sm text-stone-300">
              {/* WhatsApp direct block */}
              <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 space-y-2">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider">
                  <MessageCircle className="w-4 h-4 fill-emerald-400" />
                  <span>Official WhatsApp</span>
                </div>
                <p className="text-xs text-stone-300">
                  Instant response from our trip captains:
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md transition-all"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>Chat on {settings.whatsappNumber}</span>
                </a>
              </div>

              {settings.contactPhone && (
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs text-stone-400 block">Phone Support</span>
                    <a
                      href={`tel:${settings.contactPhone.replace(/\s+/g, '')}`}
                      className="font-semibold text-white hover:text-amber-400"
                    >
                      {settings.contactPhone}
                    </a>
                  </div>
                </div>
              )}

              {settings.contactEmail && (
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs text-stone-400 block">Email Inquiries</span>
                    <a
                      href={`mailto:${settings.contactEmail}`}
                      className="font-semibold text-white hover:text-emerald-400"
                    >
                      {settings.contactEmail}
                    </a>
                  </div>
                </div>
              )}

              {settings.address && (
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs text-stone-400 block">Base Locations</span>
                    <span className="text-stone-200">{settings.address}</span>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-3">
                <Instagram className="w-5 h-5 text-pink-500 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs text-stone-400 block">Instagram Community</span>
                  <a
                    href={settings.instagramUrl || 'https://www.instagram.com/thetravelist.in/'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-pink-400 hover:underline"
                  >
                    {settings.instagramHandle || '@thetravelist.in'}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form Card (3 Cols) */}
          <div className="lg:col-span-3 bg-stone-900 border border-stone-800 rounded-3xl p-6 sm:p-8 shadow-xl">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-white">Message Dispatched!</h3>
                <p className="text-sm text-stone-300 max-w-md mx-auto">
                  Thank you for reaching out to The Travelist. Our team will review your travel query and get in touch via WhatsApp or phone.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold px-5 py-2.5 rounded-xl transition-colors"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-white">
                    Send Us an Inquiry
                  </h2>
                  <p className="text-xs text-stone-400 mt-1">
                    Fill in your details below and our road captains will respond within 24 hours.
                  </p>
                </div>

                {errorMsg && (
                  <div className="flex items-center gap-2 p-3 bg-rose-950/50 border border-rose-800 rounded-xl text-rose-300 text-xs">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Rahul Verma"
                      className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2.5 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2.5 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1">
                      Email Address (Optional)
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="rahul@example.com"
                      className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2.5 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1">
                      Trip of Interest
                    </label>
                    <select
                      value={selectedTrip}
                      onChange={(e) => setSelectedTrip(e.target.value)}
                      className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2.5 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                    >
                      <option value="">General Custom Inquiries</option>
                      {trips.filter((t) => !t.isDraft).map((t) => (
                        <option key={t.id} value={t.title}>
                          {t.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-1">
                    Your Travel Query / Dates / Questions
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us where you want to travel, group size, and any special requests..."
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2.5 text-sm text-stone-100 focus:outline-none focus:border-amber-400 resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold px-8 py-3.5 rounded-xl shadow-lg transition-all disabled:opacity-50 text-sm"
                  >
                    {loading ? (
                      <span>Sending...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
