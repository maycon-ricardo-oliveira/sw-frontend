type CacheKey = string;

const searchCache = new Map<CacheKey, any>();

export function getSearchCache(key: CacheKey) {
  return searchCache.get(key);
}

export function setSearchCache(key: CacheKey, value: any) {
  searchCache.set(key, value);
}

export function clearSearchCache() {
  searchCache.clear();
}
