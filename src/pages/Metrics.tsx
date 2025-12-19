import { useEffect, useState } from "react";
import { getMetrics } from "../api/api";
import { useNavigate } from "react-router-dom";

type MetricsResponse = {
  totalSearchesByType: {
    people: number;
    movie: number;
  };
  topTerms: {
    people: { term: string; count: number; percentage: number }[];
    movie: { term: string; count: number; percentage: number }[];
  };
  dailySearches: Record<string, number>;
  lastSearches: {
    type: "people" | "movie";
    term: string;
    at: string;
  }[];
  averageRequestTimeMs: number;
  updatedAt: string;
};

export default function Metrics() {
  const [data, setData] = useState<MetricsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getMetrics()
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="font-bold text-gray-400">Loading metrics...</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="font-bold text-gray-400">No metrics available</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto bg-white p-6 rounded shadow border border-[#dadada]">
        {/* HEADER */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-xl font-bold">Metrics</h1>

          <button
            onClick={() => navigate("/")}
            className="bg-[#0ab463] hover:bg-[#089954] text-white font-bold px-4 py-1 rounded-full"
          >
            BACK TO SEARCH
          </button>
        </div>

        {/* TOTAL SEARCHES */}
        <section className="mb-6">
          <h2 className="font-bold text-lg mb-2 border-b border-[#c4c4c4] pb-1">
            Total Searches by Type
          </h2>

          <ul className="text-sm space-y-1">
            <li>
              <strong>People:</strong> {data.totalSearchesByType.people}
            </li>
            <li>
              <strong>Movies:</strong> {data.totalSearchesByType.movie}
            </li>
          </ul>
        </section>

        {/* TOP TERMS */}
        <section className="mb-6">
          <h2 className="font-bold text-lg mb-2 border-b border-[#c4c4c4] pb-1">
            Top Search Terms
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            {/* PEOPLE */}
            <div>
              <h3 className="font-semibold mb-2">People</h3>

              {data.topTerms.people.length ? (
                <ul className="space-y-1">
                  {data.topTerms.people.map((item, index) => (
                    <li key={index}>
                      {item.term} — {item.count} searches ({item.percentage}%)
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-400">No searches</p>
              )}
            </div>

            {/* MOVIES */}
            <div>
              <h3 className="font-semibold mb-2">Movies</h3>

              {data.topTerms.movie.length ? (
                <ul className="space-y-1">
                  {data.topTerms.movie.map((item, index) => (
                    <li key={index}>
                      {item.term} — {item.count} searches ({item.percentage}%)
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-400">No searches</p>
              )}
            </div>
          </div>
        </section>

        {/* DAILY SEARCHES */}
        <section className="mb-6">
          <h2 className="font-bold text-lg mb-2 border-b border-[#c4c4c4] pb-1">
            Daily Searches
          </h2>

          <ul className="text-sm space-y-1">
            {Object.entries(data.dailySearches).map(([date, count]) => (
              <li key={date}>
                {date}: {count}
              </li>
            ))}
          </ul>
        </section>

        {/* LAST SEARCHES */}
        <section className="mb-6">
          <h2 className="font-bold text-lg mb-2 border-b border-[#c4c4c4] pb-1">
            Last Searches
          </h2>

          <ul className="text-sm space-y-1">
            {data.lastSearches.map((item, index) => (
              <li key={index}>
                <strong>{item.type}</strong> — "{item.term}" at{" "}
                {new Date(item.at).toLocaleString()}
              </li>
            ))}
          </ul>
        </section>

        {/* AVERAGE TIME */}
        <section>
          <h2 className="font-bold text-lg mb-2 border-b border-[#c4c4c4] pb-1">
            Performance
          </h2>

          <p className="text-sm">
            <strong>Average Request Time:</strong>{" "}
            {data.averageRequestTimeMs.toFixed(2)} ms
          </p>

          <p className="text-xs text-gray-400 mt-1">
            Updated at {new Date(data.updatedAt).toLocaleString()}
          </p>
        </section>
      </div>
    </div>
  );
}
