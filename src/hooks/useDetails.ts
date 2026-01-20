import { useEffect, useState, useMemo } from "react";
import { getDetails } from "../api/api";
import { getDetailsCache, setDetailsCache } from "../cache/detailsCache";
import type { MovieDetails, PeopleDetails } from "../types";

type SearchType = "movie" | "people";

export function useDetails(type?: SearchType, id?: string) {
  const [data, setData] = useState<MovieDetails | PeopleDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<null | string>(null);

  const cacheKey = useMemo(() => {
    if (!type || !id) return null;
    return `${type}:${id}`;
  }, [type, id]);

  const hasData = useMemo(() => !!data, [data]);
  const isNotFound = useMemo(
    () => !loading && !data && !!error,
    [loading, data, error]
  );

  useEffect(() => {
    if (!type || !id || !cacheKey) return;

    const cached = getDetailsCache(cacheKey);
    if (cached) {
      setData(cached);
      setLoading(false);
      return;
    }

    let isMounted = true;
    setLoading(true);
    setError(null);

    getDetails(type, id)
      .then((response) => {
        if (!isMounted) return;
        setData(response);
        setDetailsCache(cacheKey, response);
      })
      .catch(() => {
        if (isMounted) {
          setError("Failed to load details");
        }
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [type, id, cacheKey]);

  return {
    data,
    loading,
    error,
    hasData,
    isNotFound,
  };
}
