import { MetricsCard } from "./MetricsCard";

interface Term {
  term: string;
  count: number;
  percentage: number;
}

export function TopTerms({
  title,
  terms,
}: {
  title: string;
  terms: Term[];
}) {
  return (
    <MetricsCard title={title} emoji="🔥">
      {terms.length ? (
        <ul className="text-sm space-y-1">
          {terms.map((t) => (
            <li key={t.term} className="flex justify-between">
              <span>{t.term}</span>
              <span>{t.count} ({t.percentage}%)</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-gray-400">No data</p>
      )}
    </MetricsCard>
  );
}
