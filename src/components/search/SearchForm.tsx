import { type SearchType } from "../../hooks/useSearch";

interface Props {
  type: SearchType;
  term: string;
  loading: boolean;
  isDisabled: boolean;
  setType(type: SearchType): void;
  setTerm(term: string): void;
  onSearch(): void;
}

export function SearchForm({
  type,
  term,
  loading,
  isDisabled,
  setType,
  setTerm,
  onSearch,
}: Props) {
  return (
    <div className="bg-white p-6 py-8 rounded w-lg shadow border-[#dadada] border">
      <p className="font-semibold mb-2 text-[#383838]">
        What are you searching for?
      </p>

        <fieldset>
          <legend className="sr-only">
            Search type
          </legend>

          <div className="flex gap-4 mb-3">
            <label className="flex items-center gap-1 font-bold text-[#383838]">
              <input
                type="radio"
                checked={type === "people"}
                onChange={() => setType("people")}
              />
              People
            </label>

            <label className="flex items-center gap-1 font-bold text-[#383838]">
              <input
                type="radio"
                checked={type === "movie"}
                onChange={() => setType("movie")}
              />
              Movies
            </label>
          </div>
        </fieldset>

        <label className="sr-only">
          Search term
        </label>
        <input
          id="search-term"
          className={`w-full rounded p-2 mb-3 font-bold border-[0.5px]
            ${isDisabled
              ? "text-[#c4c4c4] border-[#c4c4c4]"
              : "text-black border-[#c4c4c4] focus:border-[#0ab463]"}
          `}
          placeholder="e.g. Chewbacca, Yoda, Boba Fett"
          value={term}
          onChange={(e) => setTerm(e.target.value)}
        />

        <button
          onClick={onSearch}
          disabled={isDisabled}
          aria-busy={loading}
          aria-disabled={isDisabled}
          className={`w-full py-[4px] rounded-full font-bold text-white transition
            ${isDisabled
              ? "bg-[#c4c4c4] cursor-not-allowed"
              : "bg-[#0ab463] hover:bg-[#089954]"}
          `}
        >
          {loading ? "Searching..." : "SEARCH"}
        </button>
    </div>
  );
}
