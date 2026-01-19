import { useParams } from "react-router-dom";
import { useDetails } from "../hooks/useDetails";
import { MovieDetailsView } from "../components/details/MovieDetailsView";
import { PeopleDetailsView } from "../components/details/PeopleDetailsView";

export default function Details() {
  const { type, id } = useParams<{
    type: "movie" | "people";
    id: string;
  }>();

  const { data, loading, error } = useDetails(type, id);

  if (loading) return <p className="p-6">Loading...</p>;
  if (error) return <p className="p-6">{error}</p>;
  if (!data || !type) return <p className="p-6">Not found</p>;

  if (type === "movie") {
    return <MovieDetailsView movie={data as any} />;
  }

  return <PeopleDetailsView person={data as any} />;
}
