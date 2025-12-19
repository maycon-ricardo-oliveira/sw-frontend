import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getDetails, getRelated } from "../api/api";
import type { MovieDetails, PeopleDetails } from "../types";


export default function Details() {
  const { type, id } = useParams<{
    type: "movie" | "people";
    id: string;
  }>();

  const navigate = useNavigate();
  const [data, setData] = useState<MovieDetails | PeopleDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadingRelated, setLoadingRelated] = useState(false);
  const [related, setRelated] = useState<any[]>([]);
useEffect(() => {

  if (!type || !id) return;

  getDetails(type, id)
    .then(setData)
    .finally(() => setLoading(false));
}, [type, id]);

  useEffect(() => {
    if (!data || !type) return;

    const urls =
      type === "people"
        ? (data as PeopleDetails).movies
        : (data as MovieDetails & { characters?: string[] }).characters;

    if (!urls?.length) return;

    setLoadingRelated(true);

    getRelated(
      urls,
      type === "people" ? "movie" : "people"
    )
      .then(setRelated)
      .finally(() => setLoadingRelated(false));
  }, [data, type]);


  if (loading) return <p className="p-6">Loading...</p>;
  if (!data) return <p className="p-6">Not found</p>;

  if (type === "movie") {
    const movie = data as MovieDetails & { characters?: string[] };

    return (
      <div className="min-h-screen bg-[#ededed] p-6 ">
        <div className="max-w-4xl mx-auto bg-white p-6 rounded shadow border-[#dadada] border">
          <h1 className="text-xl font-bold mb-6">{movie.title}</h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                
              <h2 className="pb-2 font-bold text-lg border-b-1 border-b-[#c4c4c4] mb-3">Opening Crawl</h2>

              <p className="text-sm whitespace-pre-line">
                {movie.openingCrawl}
              </p>
            </div>

            <div>
              <h2 className="pb-2 font-bold text-lg border-b-1 border-b-[#c4c4c4] mb-3">Characters</h2>

              <div className="text-sm text-blue-600 flex flex-wrap gap-1">
                { !loadingRelated && related.map((item) => (
                  <button
                    key={item.id}
                   onClick={() => navigate(item.link)}
                    className="text-blue-600 hover:underline mr-2"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={() => navigate("/")}
            className="py-[4px] px-6 rounded-full font-bold text-white transition bg-[#0ab463] text-white hover:bg-[#089954]"
         >
          BACK TO SEARCH
        </button>
        </div>
      </div>
    );
  }

if (type === "people") {
  const person = data as any;

  return (
    <div className="min-h-screen bg-gray-100 p-6 ">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded shadow rounded shadow border-[#dadada] border">
        {/* NAME */}
        <h1 className="text-xl font-bold mb-6">{person.name}</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* DETAILS */}
          <div>
            <h2 className="pb-2 font-bold text-lg border-b-1 border-b-[#c4c4c4] mb-3">Details</h2>

            <ul className="text-sm space-y-1">
              <li>
                <strong>Birth Year:</strong> {person.birthYear}
              </li>
              <li>
                <strong>Gender:</strong> {person.gender}
              </li>
              <li>
                <strong>Eye Color:</strong> {person.eyeColor}
              </li>
              <li>
                <strong>Hair Color:</strong> {person.hairColor}
              </li>
              <li>
                <strong>Height:</strong> {person.height}
              </li>
              <li>
                <strong>Mass:</strong> {person.mass}
              </li>
            </ul>
          </div>

          {/* MOVIES */}
          <div>
            <h2 className="pb-2 font-bold text-lg border-b-1 border-b-[#c4c4c4] mb-3">Movies</h2>

            {person.movies?.length > 0 ? (
              <ul className="text-sm space-y-1">
                {!loadingRelated && related.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => navigate(item.link)}
                    className="text-blue-600 hover:underline mr-2"
                  >
                    {item.label}
                  </button>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-gray-400">No movies</p>
            )}
          </div>
        </div>
        <button
          onClick={() => navigate("/")}
          className="py-[4px] px-6 rounded-full font-bold text-white transition bg-[#0ab463] text-white hover:bg-[#089954]"
        >
          BACK TO SEARCH
        </button>
      </div>
    </div>
  );
}

}
