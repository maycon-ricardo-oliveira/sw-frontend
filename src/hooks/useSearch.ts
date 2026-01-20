import { useState, useCallback, useMemo } from "react";
import { searchItems } from "../api/api";
import { getSearchCache, setSearchCache } from "../cache/searchCache";

export function useSearch() {
  const [type, setType] = useState<"people" | "movie">("people");
  const [term, setTerm] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const cacheKey = useMemo(
    () => `${type}:${term.trim().toLowerCase()}`,
    [type, term]
  );

  const isDisabled = useMemo(
    () => !term.trim() || loading,
    [term, loading]
  );

  const handleSearch = useCallback(async () => {
    if (!term.trim()) return;

    const cached = getSearchCache(cacheKey);
    if (cached) {
      setResults(cached);
      return;
    }

    setLoading(true);
    try {
      const data = await searchItems(type, term);
      setResults(data);
      setSearchCache(cacheKey, data);
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, [type, term, cacheKey]);

  return {
    type,
    setType,
    term,
    setTerm,
    results,
    loading,
    isDisabled,
    handleSearch,
  };
}
