interface Props {
  searches: {
    type: string;
    term: string;
    at: string;
  }[];
}

export function LastSearches({ searches }: Props) {
  return (
    <div className="bg-white border border-[#dadada] rounded p-4 shadow">
      <h2 className="font-bold mb-2">Last Searches</h2>

      {searches.map((item, index) => (
        <div
          key={index}
          className="text-sm border-b border-b-[#c4c4c4] py-1"
        >
          {item.type} — {item.term}
        </div>
      ))}
    </div>
  );
}
