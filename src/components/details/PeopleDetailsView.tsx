import { useNavigate } from "react-router-dom";
import type { PeopleDetails } from "../../types";

interface Props {
  person: PeopleDetails;
}

export function PeopleDetailsView({ person }: Props) {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100 p-6 ">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded shadow border-[#dadada] border">
        <h1 className="text-xl font-bold mb-6">{person.name}</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h2 className="pb-2 font-bold text-lg border-b-1 border-b-[#c4c4c4] mb-3">
              Details
            </h2>

            <ul className="text-sm space-y-1">
              <li><strong>Birth Year:</strong> {person.birthYear}</li>
              <li><strong>Gender:</strong> {person.gender}</li>
              <li><strong>Eye Color:</strong> {person.eyeColor}</li>
              <li><strong>Hair Color:</strong> {person.hairColor}</li>
              <li><strong>Height:</strong> {person.height}</li>
              <li><strong>Mass:</strong> {person.mass}</li>
            </ul>
          </div>

          <div>
            <h2 className="pb-2 font-bold text-lg border-b-1 border-b-[#c4c4c4] mb-3">
              Movies
            </h2>

            {person.movies?.length > 0 ? (
              <div className="text-sm text-blue-600 flex flex-wrap gap-1">
                {person.movies.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => navigate(item.url)}
                    className="text-blue-600 hover:underline mr-2"
                  >
                    {item.title}
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-400">No movies</p>
            )}
          </div>
        </div>

        <button
          onClick={() => navigate("/")}
          aria-label="Back to search page"
          className="py-[4px] px-6 rounded-full font-bold text-white transition bg-[#0ab463] hover:bg-[#089954]"
        >
          BACK TO SEARCH
        </button>
      </div>
    </div>
  );
}
