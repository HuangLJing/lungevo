const ALLOWED_ROUTES = new Set(['home', 'species', 'programs', 'orthologs', 'datasets', 'about']);

export function normalizeRoute(value) {
  if (typeof value !== 'string') return 'home';
  const lowered = value.trim().toLowerCase();
  return ALLOWED_ROUTES.has(lowered) ? lowered : 'home';
}

export function routeFromHash(hashValue) {
  if (typeof hashValue !== 'string' || hashValue.length === 0) return 'home';
  const withoutHash = hashValue.startsWith('#') ? hashValue.slice(1) : hashValue;
  return normalizeRoute(withoutHash);
}

// Dataset detail route: #datasets/LE-DS-001
export function parseDatasetDetailRoute(hashValue) {
  if (typeof hashValue !== 'string' || hashValue.length === 0) return null;
  const withoutHash = hashValue.startsWith('#') ? hashValue.slice(1) : hashValue;
  const match = withoutHash.match(/^datasets\/(LE-DS-\d+)$/i);
  if (match) {
    return { route: 'dataset-detail', datasetId: match[1].toUpperCase() };
  }
  return null;
}
