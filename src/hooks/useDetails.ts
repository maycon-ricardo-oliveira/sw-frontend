import { useEffect, useState } from "react";
import { getDetails, getRelated } from "../api/api";
import type { MovieDetails, PeopleDetails } from "../types";

type SearchType = "movie" | "people";

export function useDetails(type?: SearchType, id?: string) {
  const [data, setData] = useState<MovieDetails | PeopleDetails | null>(null);
  const [related, setRelated] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingRelated, setLoadingRelated] = useState(false);

  useEffect(() => {
    if (!type || !id) return;

    setLoading(true);

    getDetails(type, id)
      .then(setData)
      .finally(() => setLoading(false));
  }, [type, id]);

  useEffect(() => {
    if (!data || !type) return;

    const urls =
      type === "people"
        ? (data as PeopleDetails).movies
        : (data as MovieDetails & { characters?: string[] }).characters;

    if (!urls?.length) return;

    setLoadingRelated(true);

    getRelated(urls, type === "people" ? "movie" : "people")
      .then(setRelated)
      .finally(() => setLoadingRelated(false));
  }, [data, type]);

  return {
    data,
    related,
    loading,
    loadingRelated,
  };
}
