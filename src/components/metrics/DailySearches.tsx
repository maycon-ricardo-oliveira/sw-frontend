import { MetricsCard } from "./MetricsCard";

export function DailySearches({
  data,
}: {
  data: Record<string, number>;
}) {
  const days = Object.entries(data);

  if (!days.length) {
    return (
      <MetricsCard title="Daily Searches" emoji="📈">
        <p className="text-sm text-gray-400">No data</p>
      </MetricsCard>
    );
  }

  return (
    <MetricsCard title="Daily Searches" emoji="📈">
      <ul className="text-sm space-y-1">
        {days.map(([day, count]) => (
          <li key={day} className="flex justify-between">
            <span>{day}</span>
            <strong>{count}</strong>
          </li>
        ))}
      </ul>
    </MetricsCard>
  );
}
