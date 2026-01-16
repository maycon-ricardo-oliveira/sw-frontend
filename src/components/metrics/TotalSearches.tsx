interface Props {
  data: {
    people: number;
    movie: number;
  };
}

export function TotalSearches({ data }: Props) {
  return (
    <section 
      aria-labelledby="total-searches-title"
    
      className="bg-white border border-[#dadada] rounded p-4 shadow">
      <h2 id="total-searches-title">Total Searches</h2>
      <p className="text-sm">People: {data.people}</p>
      <p className="text-sm">Movies: {data.movie}</p>
    </section>
  );
}
