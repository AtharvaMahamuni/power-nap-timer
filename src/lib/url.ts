export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const clean = path.startsWith('/') ? path.slice(1) : path;
  if (!clean) return normalizedBase;
  const withTrailing = clean.endsWith('/') || /\.[a-z0-9]+$/i.test(clean) ? clean : `${clean}/`;
  return `${normalizedBase}${withTrailing}`;
}

export function canonicalUrl(path: string, site: URL | undefined): string {
  const origin = site ? site.toString().replace(/\/$/, '') : 'https://powernaptimer.com';
  const rel = withBase(path);
  return `${origin}${rel}`;
}
