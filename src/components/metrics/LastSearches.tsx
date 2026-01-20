import { MetricsCard } from "./MetricsCard";

interface Search {
  type: string;
  term: string | null;
  at: string;
}

export function LastSearches({
  searches,
}: {
  searches: Search[];
}) {
  return (
    <MetricsCard title="Last Searches" emoji="🕒">
      {searches.length ? (
        <ul className="text-sm space-y-1">
          {searches.map((s, i) => (
            <li key={i} className="flex justify-between">
              <span>
                {s.type} — {s.term ?? "N/A"}
              </span>
              <span className="text-gray-400">
                {new Date(s.at).toLocaleTimeString()}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-gray-400">No recent searches</p>
      )}
    </MetricsCard>
  );
}
