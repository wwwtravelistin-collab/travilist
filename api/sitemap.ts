const FIREBASE_PROJECT_ID = 'silken-site-fv4kj';
const FIRESTORE_DATABASE_ID = 'ai-studio-ce920d9c-c9e7-41fa-8d1d-ad0d2df7d16f';
const FIRESTORE_BASE_URL = `https://firestore.googleapis.com/v1/projects/${FIREBASE_PROJECT_ID}/databases/${FIRESTORE_DATABASE_ID}/documents`;

interface ApiRequest {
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
  name?: string;
  fields?: Record<string, FirestoreValue>;
  updateTime?: string;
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
  if (!out.updatedAt && doc.updateTime) {
    out.updatedAt = doc.updateTime;
  }
  return out;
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

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function toIsoDate(value: unknown): string | undefined {
  if (typeof value !== 'string' || !value.trim()) return undefined;
  const parsed = Date.parse(value);
  if (Number.isNaN(parsed)) return undefined;
  return new Date(parsed).toISOString().split('T')[0];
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

async function fetchAllTrips(): Promise<Record<string, unknown>[]> {
  const trips: Record<string, unknown>[] = [];
  let pageToken = '';

  try {
    for (let i = 0; i < 10; i++) {
      const qs = new URLSearchParams({ pageSize: '100' });
      if (pageToken) qs.set('pageToken', pageToken);
      const res = await fetch(`${FIRESTORE_BASE_URL}/trips?${qs.toString()}`);
      if (!res.ok) break;
      const data = (await res.json()) as {
        documents?: FirestoreDoc[];
        nextPageToken?: string;
      };
      if (Array.isArray(data.documents)) {
        for (const doc of data.documents) {
          trips.push(decodeDoc(doc));
        }
      }
      if (!data.nextPageToken) break;
      pageToken = data.nextPageToken;
    }
  } catch {
    return trips;
  }

  return trips;
}

interface SitemapEntry {
  loc: string;
  lastmod?: string;
  changefreq: string;
  priority: string;
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  const [settings, trips] = await Promise.all([fetchSiteSettings(), fetchAllTrips()]);
  const baseUrl = resolveBaseUrl(
    req,
    typeof settings.canonicalBaseUrl === 'string' ? settings.canonicalBaseUrl : undefined
  );

  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');

  if (settings.defaultNoIndex === true || !baseUrl) {
    const emptyXml =
      '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n</urlset>\n';
    return res.status(200).send(emptyXml);
  }

  const settingsLastMod = toIsoDate(settings.updatedAt);

  const staticPages: Array<{ path: string; changefreq: string; priority: string }> = [
    { path: '/', changefreq: 'daily', priority: '1.0' },
    { path: '/explore', changefreq: 'daily', priority: '0.9' },
    { path: '/upcoming', changefreq: 'daily', priority: '0.9' },
    { path: '/destinations', changefreq: 'weekly', priority: '0.8' },
    { path: '/about', changefreq: 'monthly', priority: '0.7' },
    { path: '/contact', changefreq: 'monthly', priority: '0.7' },
    { path: '/privacy', changefreq: 'yearly', priority: '0.3' },
    { path: '/terms', changefreq: 'yearly', priority: '0.3' },
    { path: '/cancellation-policy', changefreq: 'yearly', priority: '0.3' }
  ];

  const entries: SitemapEntry[] = staticPages.map((page) => ({
    loc: `${baseUrl}${page.path}`,
    lastmod: settingsLastMod,
    changefreq: page.changefreq,
    priority: page.priority
  }));

  const seenSlugs = new Set<string>();
  for (const trip of trips) {
    const isDraft = trip.isDraft === true;
    const noIndex = trip.noIndex === true;
    const slug = typeof trip.slug === 'string' ? trip.slug.trim() : '';

    if (isDraft || noIndex || !slug || seenSlugs.has(slug)) continue;
    seenSlugs.add(slug);

    entries.push({
      loc: `${baseUrl}/trips/${encodeURIComponent(slug)}`,
      lastmod: toIsoDate(trip.updatedAt) || toIsoDate(trip.createdAt),
      changefreq: 'weekly',
      priority: trip.isFeatured === true ? '0.9' : '0.8'
    });
  }

  const body = entries
    .map((entry) => {
      const parts = [
        '  <url>',
        `    <loc>${escapeXml(entry.loc)}</loc>`,
        entry.lastmod ? `    <lastmod>${escapeXml(entry.lastmod)}</lastmod>` : null,
        `    <changefreq>${entry.changefreq}</changefreq>`,
        `    <priority>${entry.priority}</priority>`,
        '  </url>'
      ].filter(Boolean);
      return parts.join('\n');
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
  return res.status(200).send(xml);
}
