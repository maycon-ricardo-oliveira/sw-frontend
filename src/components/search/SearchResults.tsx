import { useNavigate } from "react-router-dom";

interface Props {
  results: any[];
  loading: boolean;
  type: string;
}

export function SearchResults({ results, loading, type }: Props) {
  const navigate = useNavigate();

  return (
    <div className="bg-white min-h-3/4 border-[#dadada] border w-full p-4 rounded shadow flex flex-col">
      <h2 className="pb-2 font-bold text-lg border-b border-b-[#c4c4c4] mb-3">
        Results
      </h2>

      {loading && (
        <div className="flex flex-1 items-center justify-center">
          <p className="text-sm font-bold text-[#c4c4c4]">
            Searching...
          </p>
        </div>
      )}

      {!loading && results.length > 0 && (
        <ul>
          {results.map((item) => (
            <li
              key={item.id}
              className="flex justify-between items-center border-b font-bold border-b-[#c4c4c4] py-2"
            >
              <span>{item.name || item.title}</span>

              <button
                onClick={() =>
                  navigate(`/details/${type}/${item.id}`)
                }
                className="bg-[#0ab463] hover:bg-[#089954] text-white font-bold px-4 py-1 rounded-full"
              >
                SEE DETAILS
              </button>
            </li>
          ))}
        </ul>
      )}

      {!loading && results.length === 0 && (
        <div 
          className="flex flex-1 items-center justify-center text-center"
          role="status"
          aria-live="polite"
        >
          <div>
            <p className="text-sm font-semibold text-gray-400">
              There are zero matches.
            </p>
            <p className="text-sm font-semibold text-gray-400">
              Use the form to search for People or Movies.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
