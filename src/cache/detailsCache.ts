import type { MovieDetails, PeopleDetails } from "../types";

type DetailsCacheValue = MovieDetails | PeopleDetails;

const detailsCache = new Map<string, DetailsCacheValue>();

export function getDetailsCache(key: string): DetailsCacheValue | null {
  return detailsCache.get(key) ?? null;
}

export function setDetailsCache(
  key: string,
  value: DetailsCacheValue
) {
  detailsCache.set(key, value);
}
