interface Props {
  data: {
    people: number;
    movie: number;
  };
}

export function TotalSearches({ data }: Props) {
  return (
    <div className="bg-white border border-[#dadada] rounded p-4 shadow">
      <h2 className="font-bold mb-2">Total Searches</h2>
      <p className="text-sm">People: {data.people}</p>
      <p className="text-sm">Movies: {data.movie}</p>
    </div>
  );
}
