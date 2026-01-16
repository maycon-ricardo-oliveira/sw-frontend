interface Term {
  term: string;
  count: number;
  percentage: number;
}

interface Props {
  title: string;
  terms: Term[];
}

export function TopTerms({ title, terms }: Props) {
  return (
    <div className="bg-white border border-[#dadada] rounded p-4 shadow">
      <h2 className="font-bold mb-2">{title}</h2>

      {terms.length === 0 && (
        <p className="text-sm text-gray-400">No data</p>
      )}

      {terms.map((item) => (
        <div
          key={item.term}
          className="flex justify-between text-sm border-b border-b-[#c4c4c4] py-1"
        >
          <span>{item.term}</span>
          <span>{item.count} ({item.percentage}%)</span>
        </div>
      ))}
    </div>
  );
}
