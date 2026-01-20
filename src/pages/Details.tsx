import { useParams } from "react-router-dom";
import { AppLayout } from "../components/layout/AppLayout";
import { useDetails } from "../hooks/useDetails";
import { MovieDetailsView } from "../components/details/MovieDetailsView";
import { PeopleDetailsView } from "../components/details/PeopleDetailsView";
import { Loading } from "../components/layout/Loading";

export default function Details() {
  const { type, id } = useParams<{
    type: "movie" | "people";
    id: string;
  }>();

  const { data, loading, error } = useDetails(type, id);

  if (loading) {
    return (
      <AppLayout>
        <Loading label="Loading details..." />
      </AppLayout>
    );
  }

  if (error || !data || !type) {
    return (
      <AppLayout>
        <p className="p-6 text-gray-500">Not found</p>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      {type === "movie" ? (
        <MovieDetailsView movie={data as any} />
      ) : (
        <PeopleDetailsView person={data as any} />
      )}
    </AppLayout>
  );
}
