import { useNavigate } from "react-router-dom";
import type { PeopleDetails } from "../../types";

interface Props {
  person: PeopleDetails;
  related: any[];
  loadingRelated: boolean;
}

export function PeopleDetailsView({
  person,
  related,
  loadingRelated,
}: Props) {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100 p-6 ">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded shadow rounded shadow border-[#dadada] border">
        <h1 className="text-xl font-bold mb-6">{person.name}</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h2 className="pb-2 font-bold text-lg border-b-1 border-b-[#c4c4c4] mb-3">
              Details
            </h2>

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

          <div>
            <h2 className="pb-2 font-bold text-lg border-b-1 border-b-[#c4c4c4] mb-3">
              Movies
            </h2>

            {person.movies?.length > 0 ? (
              <ul className="text-sm space-y-1">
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
