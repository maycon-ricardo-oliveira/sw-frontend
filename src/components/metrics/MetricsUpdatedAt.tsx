import { MetricsCard } from "./MetricsCard";

export function MetricsUpdatedAt({ value }: { value: string }) {
  return (
    <MetricsCard title="Last Update" emoji="🔄">
      <p className="text-sm text-gray-600">
        {new Date(value).toLocaleString()}
      </p>
    </MetricsCard>
  );
}
