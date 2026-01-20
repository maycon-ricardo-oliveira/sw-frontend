let cache: any | null = null;

export function getMetricsCache() {
  return cache;
}

export function setMetricsCache(data: any) {
  cache = data;
}

export function clearMetricsCache() {
  cache = null;
}
