const FIREBASE_PROJECT_ID = 'silken-site-fv4kj';
const FIRESTORE_DATABASE_ID = 'ai-studio-ce920d9c-c9e7-41fa-8d1d-ad0d2df7d16f';
const FIRESTORE_SETTINGS_URL = `https://firestore.googleapis.com/v1/projects/${FIREBASE_PROJECT_ID}/databases/${FIRESTORE_DATABASE_ID}/documents/siteSettings/default`;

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
  booleanValue?: boolean;
};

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

async function fetchSiteSettings(): Promise<{ canonicalBaseUrl?: string; defaultNoIndex?: boolean }> {
  try {
    const res = await fetch(FIRESTORE_SETTINGS_URL);
    if (!res.ok) return {};
    const doc = (await res.json()) as { fields?: Record<string, FirestoreValue> };
    return {
      canonicalBaseUrl: doc.fields?.canonicalBaseUrl?.stringValue,
      defaultNoIndex: doc.fields?.defaultNoIndex?.booleanValue
    };
  } catch {
    return {};
  }
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  const settings = await fetchSiteSettings();
  const baseUrl = resolveBaseUrl(req, settings.canonicalBaseUrl);

  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');

  if (settings.defaultNoIndex === true) {
    return res.status(200).send('User-agent: *\nDisallow: /\n');
  }

  const lines = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /admin',
    'Disallow: /admin/',
    'Disallow: /*?*'
  ];

  if (baseUrl) {
    lines.push('', `Sitemap: ${baseUrl}/sitemap.xml`);
  }

  return res.status(200).send(`${lines.join('\n')}\n`);
}
