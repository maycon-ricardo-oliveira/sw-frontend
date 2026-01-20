import { useEffect, useState, useMemo } from "react";
import { getMetrics } from "../api/api";
import {
  getMetricsCache,
  setMetricsCache,
} from "../cache/metricsCache";

export function useMetrics() {
  const [data, setData] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const cached = getMetricsCache();

    if (cached) {
      setData(cached);
      setLoading(false);
      return;
    }

    getMetrics()
      .then((response) => {
        setMetricsCache(response);
        setData(response);
      })
      .finally(() => setLoading(false));
  }, []);

  /**
   * 🔹 useMemo aqui evita recriar objetos derivados
   * quando só o render acontece
   */
  const memoizedData = useMemo(() => {
    if (!data) return null;

    return {
      ...data,
      totalSearchesByType: data.totalSearchesByType,
      topTerms: data.topTerms,
      lastSearches: data.lastSearches,
    };
  }, [data]);

  return {
    data: memoizedData,
    loading,
  };
}
