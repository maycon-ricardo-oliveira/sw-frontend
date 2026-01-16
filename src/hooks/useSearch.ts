// src/hooks/useSearch.ts
import { useState, useCallback } from "react";
import { searchItems } from "../api/api";

export type SearchType = "people" | "movie";

export function useSearch() {
  const [type, setType] = useState<SearchType>("people");
  const [term, setTerm] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const isDisabled = !term.trim() || loading;

  const handleSearch = useCallback(async () => {
    if (!term.trim()) return;

    setLoading(true);
    try {
      const data = await searchItems(type, term);
      setResults(data);
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, [type, term]);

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
