import { useMetrics } from "../hooks/useMetrics";
import { Loading } from "../components/layout/Loading";
import { TotalSearches } from "../components/metrics/TotalSearches";
import { TopTerms } from "../components/metrics/TopTerms";
import { LastSearches } from "../components/metrics/LastSearches";
import { AppLayout } from "../components/layout/AppLayout";

export default function Metrics() {
  const { data, loading } = useMetrics();

  if (loading) {
    return (
      <AppLayout>
        <Loading label="Loading metrics..." />
      </AppLayout>
    );
  }

  if (!data) {
    return (
      <AppLayout>
        <p className="p-6">No metrics available</p>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="max-w-5xl mx-auto space-y-6">
        <TotalSearches data={data.totalSearchesByType} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <TopTerms
            title="Top People Searches"
            terms={data.topTerms.people}
          />
          <TopTerms
            title="Top Movie Searches"
            terms={data.topTerms.movie}
          />
        </div>

        <LastSearches searches={data.lastSearches} />
      </div>
    </AppLayout>
  );
}
