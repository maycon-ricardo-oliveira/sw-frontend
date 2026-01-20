import { MetricsCard } from "./MetricsCard";

export function AverageRequestTime({ value }: { value: number }) {
  return (
    <MetricsCard title="Average Request Time" emoji="⏱">
      <p className="text-2xl font-bold text-green-600">
        {value} ms
      </p>
    </MetricsCard>
  );
}
