import { MetricsCard } from "./MetricsCard";

export function TotalSearches({
  data,
}: {
  data: { people: number; movie: number };
}) {
  return (
    <MetricsCard title="Total Searches" emoji="📊">
      <div className="flex justify-between text-sm">
        <span>People</span>
        <strong>{data.people}</strong>
      </div>
      <div className="flex justify-between text-sm">
        <span>Movies</span>
        <strong>{data.movie}</strong>
      </div>
    </MetricsCard>
  );
}
