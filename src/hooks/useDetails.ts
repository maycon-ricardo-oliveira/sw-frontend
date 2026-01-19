import { useEffect, useState } from "react";
import { getDetails } from "../api/api";
import type { MovieDetails, PeopleDetails } from "../types";

type SearchType = "movie" | "people";

export function useDetails(type?: SearchType, id?: string) {
  const [data, setData] = useState<MovieDetails | PeopleDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<null | string>(null);

  useEffect(() => {
    if (!type || !id) return;

    let isMounted = true;

    setLoading(true);
    setError(null);

    getDetails(type, id)
      .then((response) => {
        if (isMounted) {
          setData(response);
        }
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
  }, [type, id]);

  return {
    data,
    loading,
    error,
  };
}
  