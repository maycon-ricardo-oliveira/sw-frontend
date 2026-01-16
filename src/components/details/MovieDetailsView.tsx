import { useNavigate } from "react-router-dom";
import type { MovieDetails } from "../../types";

interface Props {
  movie: MovieDetails & { characters?: string[] };
  related: any[];
  loadingRelated: boolean;
}

export function MovieDetailsView({ movie, related, loadingRelated }: Props) {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#ededed] p-6 ">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded shadow border-[#dadada] border">
        <h1 className="text-xl font-bold mb-6">{movie.title}</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h2 className="pb-2 font-bold text-lg border-b-1 border-b-[#c4c4c4] mb-3">
              Opening Crawl
            </h2>

            <p className="text-sm whitespace-pre-line">
              {movie.openingCrawl}
            </p>
          </div>

          <div>
            <h2 className="pb-2 font-bold text-lg border-b-1 border-b-[#c4c4c4] mb-3">
              Characters
            </h2>

            <div className="text-sm text-blue-600 flex flex-wrap gap-1">
              {!loadingRelated &&
                related.map((item) => (
                  <li>
                    <button
                      key={item.id}
                      onClick={() => navigate(item.link)}
                      className="text-blue-600 hover:underline mr-2"
                    >
                      {item.label}
                    </button>
                  </li>
                  
                ))}
            </div>
          </div>
        </div>

        <button
          onClick={() => navigate("/")}
          aria-label="Back to search page"
          className="py-[4px] px-6 rounded-full font-bold text-white transition bg-[#0ab463] text-white hover:bg-[#089954]"
        >
          BACK TO SEARCH
        </button>
      </div>
    </div>
  );
}
