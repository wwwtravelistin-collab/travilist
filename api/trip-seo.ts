const FIREBASE_PROJECT_ID = 'silken-site-fv4kj';
const FIRESTORE_DATABASE_ID = 'ai-studio-ce920d9c-c9e7-41fa-8d1d-ad0d2df7d16f';
const FIRESTORE_BASE_URL = `https://firestore.googleapis.com/v1/projects/${FIREBASE_PROJECT_ID}/databases/${FIRESTORE_DATABASE_ID}/documents`;
const DEFAULT_BRAND = 'The Travelist';

interface ApiRequest {
  query?: Record<string, string | string[] | undefined>;
  headers: Record<string, string | string[] | undefined>;
}

interface ApiResponse {
  status: (code: number) => ApiResponse;
  setHeader: (name: string, value: string) => void;
  send: (body: string) => void;
}

type FirestoreValue = {
  stringValue?: string;
  integerValue?: string;
  doubleValue?: number;
  booleanValue?: boolean;
  timestampValue?: string;
  nullValue?: null;
  arrayValue?: { values?: FirestoreValue[] };
  mapValue?: { fields?: Record<string, FirestoreValue> };
};

interface FirestoreDoc {
  fields?: Record<string, FirestoreValue>;
}

function getEnv(key: string): string | undefined {
  const proc = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process;
  return proc?.env?.[key];
}

function getHeader(req: ApiRequest, name: string): string {
  const value = req.headers[name] ?? req.headers[name.toLowerCase()];
  if (Array.isArray(value)) return value[0] || '';
  return value || '';
}

function normalizeBaseUrl(raw?: string): string {
  if (!raw || typeof raw !== 'string') return '';
  const trimmed = raw.trim();
  if (!/^https?:\/\//i.test(trimmed)) return '';
  return trimmed.replace(/\/+$/, '');
}

function resolveBaseUrl(req: ApiRequest, settingsBaseUrl?: string): string {
  const envUrl =
    normalizeBaseUrl(getEnv('SITE_URL')) || normalizeBaseUrl(getEnv('VITE_SITE_URL'));
  if (envUrl) return envUrl;

  const dbUrl = normalizeBaseUrl(settingsBaseUrl);
  if (dbUrl) return dbUrl;

  const protoHeader = getHeader(req, 'x-forwarded-proto').split(',')[0].trim();
  const proto = protoHeader === 'http' || protoHeader === 'https' ? protoHeader : 'https';
  const host = (getHeader(req, 'x-forwarded-host') || getHeader(req, 'host'))
    .split(',')[0]
    .trim();

  return host ? `${proto}://${host}` : '';
}

function decodeValue(val?: FirestoreValue): unknown {
  if (!val) return undefined;
  if (val.stringValue !== undefined) return val.stringValue;
  if (val.booleanValue !== undefined) return val.booleanValue;
  if (val.integerValue !== undefined) return Number(val.integerValue);
  if (val.doubleValue !== undefined) return val.doubleValue;
  if (val.timestampValue !== undefined) return val.timestampValue;
  if (val.nullValue !== undefined) return null;
  if (val.arrayValue?.values) return val.arrayValue.values.map(decodeValue);
  if (val.mapValue?.fields) {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(val.mapValue.fields)) {
      out[k] = decodeValue(v);
    }
    return out;
  }
  return undefined;
}

function decodeDoc(doc: FirestoreDoc): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  if (doc.fields) {
    for (const [k, v] of Object.entries(doc.fields)) {
      out[k] = decodeValue(v);
    }
  }
  return out;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

function truncateText(text: string, maxLength: number): string {
  const cleaned = (text || '').replace(/\s+/g, ' ').trim();
  if (cleaned.length <= maxLength) return cleaned;
  const sliced = cleaned.slice(0, maxLength - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  return (lastSpace > 40 ? sliced.slice(0, lastSpace) : sliced).replace(/[,.;:\s]+$/, '') + '…';
}

function isHttpUrl(url: unknown): url is string {
  return typeof url === 'string' && /^https?:\/\//i.test(url.trim());
}

function mapAvailability(status: unknown): string {
  switch (status) {
    case 'sold_out':
      return 'https://schema.org/SoldOut';
    case 'limited':
      return 'https://schema.org/LimitedAvailability';
    case 'completed':
    case 'cancelled':
      return 'https://schema.org/Discontinued';
    default:
      return 'https://schema.org/InStock';
  }
}

async function fetchSiteSettings(): Promise<Record<string, unknown>> {
  try {
    const res = await fetch(`${FIRESTORE_BASE_URL}/siteSettings/default`);
    if (!res.ok) return {};
    const doc = (await res.json()) as FirestoreDoc;
    return decodeDoc(doc);
  } catch {
    return {};
  }
}

async function fetchTripBySlug(slug: string): Promise<Record<string, unknown> | null> {
  // Primary fast lookup via Firestore structured query
  try {
    const res = await fetch(`${FIRESTORE_BASE_URL}:runQuery`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        structuredQuery: {
          from: [{ collectionId: 'trips' }],
          where: {
            fieldFilter: {
              field: { fieldPath: 'slug' },
              op: 'EQUAL',
              value: { stringValue: slug }
            }
          },
          limit: 5
        }
      })
    });

    if (res.ok) {
      const rows = (await res.json()) as Array<{ document?: FirestoreDoc }>;
      for (const row of rows) {
        if (row.document) {
          return decodeDoc(row.document);
        }
      }
      return null;
    }
  } catch {
    // Fall through to collection scan below
  }

  // Fallback scan in case structured query is unavailable
  try {
    const res = await fetch(`${FIRESTORE_BASE_URL}/trips?pageSize=100`);
    if (!res.ok) return null;
    const data = (await res.json()) as { documents?: FirestoreDoc[] };
    for (const doc of data.documents || []) {
      const parsed = decodeDoc(doc);
      if (typeof parsed.slug === 'string' && parsed.slug.trim() === slug) {
        return parsed;
      }
    }
  } catch {
    return null;
  }

  return null;
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  const rawSlug = req.query?.slug;
  const slug = (Array.isArray(rawSlug) ? rawSlug[0] : rawSlug || '').trim();

  const settings = await fetchSiteSettings();
  const brand =
    typeof settings.brandName === 'string' && settings.brandName.trim()
      ? settings.brandName.trim()
      : DEFAULT_BRAND;
  const baseUrl = resolveBaseUrl(
    req,
    typeof settings.canonicalBaseUrl === 'string' ? settings.canonicalBaseUrl : undefined
  );
  const defaultNoIndex = settings.defaultNoIndex === true;

  res.setHeader('Content-Type', 'text/html; charset=utf-8');

  if (!slug) {
    res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
    return res.status(404).send(`<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Trip Not Found | ${escapeHtml(brand)}</title>
    <meta name="robots" content="noindex, nofollow" />
  </head>
  <body>
    <main>
      <h1>Trip Not Found</h1>
      <p>The requested tour package could not be found.</p>
      <p><a href="${escapeHtml(baseUrl || '')}/explore">Explore all tour packages</a></p>
    </main>
  </body>
</html>`);
  }

  const trip = await fetchTripBySlug(slug);

  if (!trip || trip.isDraft === true) {
    res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
    return res.status(404).send(`<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Trip Not Found | ${escapeHtml(brand)}</title>
    <meta name="robots" content="noindex, nofollow" />
  </head>
  <body>
    <main>
      <h1>Trip Not Found</h1>
      <p>This tour package is unavailable or no longer published.</p>
      <p><a href="${escapeHtml(baseUrl || '')}/explore">Explore all tour packages</a></p>
    </main>
  </body>
</html>`);
  }

  const title = (typeof trip.title === 'string' && trip.title.trim()) || 'Tour Package';
  const h1Heading =
    (typeof trip.h1Heading === 'string' && trip.h1Heading.trim()) || title;
  const destination =
    typeof trip.destination === 'string' ? trip.destination.trim() : '';
  const departurePoint =
    typeof trip.departurePoint === 'string' ? trip.departurePoint.trim() : '';
  const durationDays = Number(trip.durationDays) || 0;
  const durationNights = Number(trip.durationNights) || 0;
  const durationText =
    durationDays > 0
      ? durationNights > 0
        ? `${durationDays}D/${durationNights}N`
        : `${durationDays} Days`
      : '';
  const pricePerPerson =
    typeof trip.pricePerPerson === 'number' && trip.pricePerPerson > 0
      ? trip.pricePerPerson
      : 0;

  const seoTitle =
    (typeof trip.seoTitle === 'string' && trip.seoTitle.trim()) ||
    truncateText(
      durationText ? `${title} (${durationText}) | ${brand}` : `${title} | ${brand}`,
      65
    );

  const fallbackDescParts: string[] = [];
  if (typeof trip.shortDescription === 'string' && trip.shortDescription.trim()) {
    fallbackDescParts.push(trip.shortDescription.trim());
  } else if (typeof trip.description === 'string' && trip.description.trim()) {
    fallbackDescParts.push(trip.description.trim());
  } else {
    fallbackDescParts.push(
      `Explore ${title}${destination ? ` in ${destination}` : ''} with ${brand}.`
    );
  }
  const extraFacts: string[] = [];
  if (durationText && !fallbackDescParts[0].includes(durationText)) extraFacts.push(durationText);
  if (
    departurePoint &&
    !fallbackDescParts[0].toLowerCase().includes(departurePoint.toLowerCase())
  ) {
    extraFacts.push(`from ${departurePoint}`);
  }
  if (pricePerPerson > 0) {
    extraFacts.push(`starting at ₹${pricePerPerson.toLocaleString('en-IN')}`);
  }

  const metaDescription =
    (typeof trip.metaDescription === 'string' && trip.metaDescription.trim()) ||
    truncateText(
      extraFacts.length > 0
        ? `${fallbackDescParts[0].replace(/\.+$/, '')}. ${extraFacts.join(', ')}.`
        : fallbackDescParts[0],
      160
    );

  const keywords: string[] = [];
  if (typeof trip.primaryKeyword === 'string' && trip.primaryKeyword.trim()) {
    keywords.push(trip.primaryKeyword.trim());
  }
  if (Array.isArray(trip.secondaryKeywords)) {
    for (const k of trip.secondaryKeywords) {
      if (typeof k === 'string' && k.trim()) keywords.push(k.trim());
    }
  }
  const uniqueKeywords = Array.from(new Set(keywords));

  const canonicalPath = `/trips/${encodeURIComponent(slug)}`;
  const canonicalUrl = baseUrl ? `${baseUrl}${canonicalPath}` : canonicalPath;
  const coverImage = isHttpUrl(trip.coverImage) ? trip.coverImage.trim() : '';
  const gallery = Array.isArray(trip.gallery)
    ? trip.gallery.filter((img): img is string => isHttpUrl(img)).map((img) => img.trim())
    : [];
  const imageAlt =
    (typeof trip.imageAlt === 'string' && trip.imageAlt.trim()) ||
    (destination
      ? `${title} - ${destination} tour package by ${brand}`
      : `${title} tour package by ${brand}`);
  const robotsValue =
    defaultNoIndex || trip.noIndex === true ? 'noindex, nofollow' : 'index, follow';

  const itinerary = Array.isArray(trip.itinerary)
    ? (trip.itinerary as Array<{ day?: number; title?: string; description?: string }>)
    : [];
  const inclusions = Array.isArray(trip.inclusions)
    ? trip.inclusions.filter((i): i is string => typeof i === 'string' && i.trim().length > 0)
    : [];

  const tripSchema: Record<string, unknown> = {
    '@type': 'TouristTrip',
    '@id': `${canonicalUrl}#trip`,
    name: title,
    description: metaDescription,
    url: canonicalUrl,
    touristType:
      trip.isInternational === true
        ? 'International Travelers'
        : 'Domestic & Group Travelers',
    provider: {
      '@type': 'TravelAgency',
      name: brand,
      ...(baseUrl ? { url: `${baseUrl}/` } : {})
    }
  };

  if (coverImage) {
    tripSchema.image = [coverImage, ...gallery];
  }
  if (itinerary.length > 0) {
    tripSchema.itinerary = {
      '@type': 'ItemList',
      numberOfItems: itinerary.length,
      itemListElement: itinerary.map((day, idx) => ({
        '@type': 'ListItem',
        position: day.day || idx + 1,
        name: day.title || `Day ${idx + 1}`,
        ...(day.description ? { description: day.description } : {})
      }))
    };
  }
  if (pricePerPerson > 0) {
    tripSchema.offers = {
      '@type': 'Offer',
      url: canonicalUrl,
      price: pricePerPerson,
      priceCurrency: 'INR',
      availability: mapAvailability(trip.bookingStatus)
    };
  }

  const breadcrumbItems: Array<{ '@type': string; position: number; name: string; item: string }> = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl || ''}/` },
    { '@type': 'ListItem', position: 2, name: 'Explore', item: `${baseUrl || ''}/explore` },
    { '@type': 'ListItem', position: 3, name: title, item: canonicalUrl }
  ];

  const jsonLdGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      tripSchema,
      {
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbItems
      }
    ]
  };

  const fullDescription =
    typeof trip.description === 'string' && trip.description.trim()
      ? trip.description.trim()
      : metaDescription;

  const metaItems: string[] = [];
  if (destination) metaItems.push(`<li><strong>Destination:</strong> ${escapeHtml(destination)}</li>`);
  if (durationText) metaItems.push(`<li><strong>Duration:</strong> ${escapeHtml(durationText)}</li>`);
  if (departurePoint) {
    metaItems.push(`<li><strong>Departure:</strong> ${escapeHtml(departurePoint)}</li>`);
  }
  if (pricePerPerson > 0) {
    metaItems.push(
      `<li><strong>Starting Price:</strong> ₹${escapeHtml(pricePerPerson.toLocaleString('en-IN'))} per person</li>`
    );
  }

  const itineraryHtml =
    itinerary.length > 0
      ? `<section><h2>Itinerary</h2><ol>${itinerary
          .map(
            (day, idx) =>
              `<li><h3>Day ${escapeHtml(String(day.day || idx + 1))}: ${escapeHtml(day.title || '')}</h3>${
                day.description ? `<p>${escapeHtml(day.description)}</p>` : ''
              }</li>`
          )
          .join('')}</ol></section>`
      : '';

  const inclusionsHtml =
    inclusions.length > 0
      ? `<section><h2>Inclusions</h2><ul>${inclusions
          .map((item) => `<li>${escapeHtml(item)}</li>`)
          .join('')}</ul></section>`
      : '';

  res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=3600');

  return res.status(200).send(`<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(seoTitle)}</title>
    <meta name="description" content="${escapeHtml(metaDescription)}" />
    <meta name="robots" content="${escapeHtml(robotsValue)}" />
    ${uniqueKeywords.length > 0 ? `<meta name="keywords" content="${escapeHtml(uniqueKeywords.join(', '))}" />` : ''}
    <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />
    <meta property="og:type" content="article" />
    <meta property="og:title" content="${escapeHtml(seoTitle)}" />
    <meta property="og:description" content="${escapeHtml(metaDescription)}" />
    <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
    <meta property="og:site_name" content="${escapeHtml(brand)}" />
    <meta property="og:locale" content="en_IN" />
    ${coverImage ? `<meta property="og:image" content="${escapeHtml(coverImage)}" />` : ''}
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(seoTitle)}" />
    <meta name="twitter:description" content="${escapeHtml(metaDescription)}" />
    ${coverImage ? `<meta name="twitter:image" content="${escapeHtml(coverImage)}" />` : ''}
    <script type="application/ld+json">${safeJsonLd(jsonLdGraph)}</script>
  </head>
  <body>
    <header>
      <nav aria-label="Breadcrumb">
        <a href="${escapeHtml(baseUrl || '')}/">Home</a> /
        <a href="${escapeHtml(baseUrl || '')}/explore">Explore</a> /
        <span>${escapeHtml(title)}</span>
      </nav>
    </header>
    <main>
      <article>
        <h1>${escapeHtml(h1Heading)}</h1>
        ${coverImage ? `<img src="${escapeHtml(coverImage)}" alt="${escapeHtml(imageAlt)}" />` : ''}
        ${metaItems.length > 0 ? `<ul>${metaItems.join('')}</ul>` : ''}
        <p>${escapeHtml(fullDescription)}</p>
        ${itineraryHtml}
        ${inclusionsHtml}
        <p><a href="${escapeHtml(baseUrl || '')}/explore">View more tour packages by ${escapeHtml(brand)}</a></p>
      </article>
    </main>
  </body>
</html>`);
}
