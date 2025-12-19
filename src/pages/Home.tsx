import { useState } from "react";
import { searchItems } from "../api/api";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [type, setType] = useState<"people" | "movie">("people");
  const [term, setTerm] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [menuOpen, setMenuOpen] = useState(true);

  const isDisabled = !term.trim() || loading;
  const navigate = useNavigate();

  const handleSearch = async () => {
    if (!term.trim()) return;

    setLoading(true);

    try {
      const data = await searchItems(type, term);
      setResults(data);
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* SIDEBAR */}
      <div
        className={`bg-white border-r border-[#dadada] transition-all duration-300
          ${menuOpen ? "w-48" : "w-12"}
        `}
      >
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="w-full h-12 border-b border-[#dadada] font-bold"
        >
          {menuOpen ? "≪" : "≫"}
        </button>

        <div className="p-2 space-y-2">
          <button
            onClick={() => navigate("/")}
            className="w-full text-left text-sm px-2 py-1 font-bold hover:bg-gray-100 rounded"
          >
            {menuOpen && "Home"}
          </button>

          <button
            onClick={() => navigate("/metrics")}
            className="w-full text-left text-sm px-2 py-1 font-bold hover:bg-gray-100 rounded"
          >
            {menuOpen && "Metrics"}
          </button>
        </div>
      </div>

      {/* CONTENT */}
      <div className="flex-1 p-6">
        <div className="flex gap-6 max-w-5xl mx-auto">
          {/* Search Form */}
          <div className="bg-white p-6 py-8 rounded w-lg shadow border-[#dadada] border">
            <p className="font-semibold mb-2 text-[#383838]">
              What are you searching for?
            </p>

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

            <input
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
              onClick={handleSearch}
              disabled={isDisabled}
              className={`w-full py-[4px] rounded-full font-bold text-white transition
                ${isDisabled
                  ? "bg-[#c4c4c4] cursor-not-allowed"
                  : "bg-[#0ab463] hover:bg-[#089954]"}
              `}
            >
              {loading ? "Searching..." : "SEARCH"}
            </button>
          </div>

          {/* Results */}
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
              <div>
                {results.map((item) => (
                  <div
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
                  </div>
                ))}
              </div>
            )}

            {!loading && results.length === 0 && (
              <div className="flex flex-1 items-center justify-center text-center">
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
        </div>
      </div>
    </div>
  );
}
