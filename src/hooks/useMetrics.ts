import { useEffect, useState } from "react";
import { getMetrics } from "../api/api";

export function useMetrics() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    getMetrics()
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  return {
    data,
    loading,
  };
}
