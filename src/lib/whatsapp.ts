/**
 * WhatsApp Utility for The Travelist
 * Safely generates WhatsApp click-to-chat links with URL-encoded dynamic prefilled messages
 */

export const DEFAULT_WHATSAPP_NUMBER = '+91 7987395846';
export const DEFAULT_WHATSAPP_MESSAGE =
  'Hello, I am interested in your travel packages. Please share more details.';

export function cleanWhatsAppNumber(phone?: string): string {
  if (!phone) return '917987395846';
  // Strip all spaces, dashes, brackets, and non-digit characters
  let cleaned = phone.replace(/[^0-9]/g, '');
  if (!cleaned) return '917987395846';

  // If 10 digits (e.g. 7987395846), prepend 91 for India
  if (cleaned.length === 10) {
    cleaned = '91' + cleaned;
  } else if (cleaned.length === 11 && cleaned.startsWith('0')) {
    cleaned = '91' + cleaned.slice(1);
  }
  return cleaned;
}

export function generateFloatingWhatsAppUrl(
  whatsappNumber?: string,
  message: string = DEFAULT_WHATSAPP_MESSAGE
): string {
  const cleaned = cleanWhatsAppNumber(whatsappNumber || DEFAULT_WHATSAPP_NUMBER);
  return `https://wa.me/${cleaned}?text=${encodeURIComponent(message)}`;
}

export function generateTripWhatsAppUrl(
  whatsappNumber: string = DEFAULT_WHATSAPP_NUMBER,
  tripTitle: string,
  departureDate?: string,
  price?: number,
  currency: string = '₹'
): string {
  const cleanedNumber = cleanWhatsAppNumber(whatsappNumber);
  if (!cleanedNumber) return '#';

  const dateStr = departureDate || 'Upcoming Batch';
  const priceStr = price ? `${currency}${price.toLocaleString('en-IN')}` : 'As Listed';

  const message = `Hello The Travelist, I am interested in ${tripTitle}. Departure date: ${dateStr}. Price: ${priceStr}. Please share availability, itinerary and booking details.`;

  return `https://wa.me/${cleanedNumber}?text=${encodeURIComponent(message)}`;
}

export function generateGeneralWhatsAppUrl(
  whatsappNumber: string = DEFAULT_WHATSAPP_NUMBER,
  _brandName: string = 'The Travelist',
  customMessage?: string
): string {
  const cleanedNumber = cleanWhatsAppNumber(whatsappNumber);
  const message = customMessage || DEFAULT_WHATSAPP_MESSAGE;

  return `https://wa.me/${cleanedNumber}?text=${encodeURIComponent(message)}`;
}

export function generateDirectCustomerWhatsAppUrl(
  customerPhone: string,
  customerName: string,
  tripTitle?: string
): string {
  const cleanedNumber = cleanWhatsAppNumber(customerPhone);
  if (!cleanedNumber) return '#';

  const tripRef = tripTitle ? ` regarding your inquiry for ${tripTitle}` : '';
  const message = `Hello ${customerName}, this is The Travelist team${tripRef}. Thank you for reaching out to us! How can we assist you with your trip planning?`;

  return `https://wa.me/${cleanedNumber}?text=${encodeURIComponent(message)}`;
}
