import axios from "axios";
import { extractId } from "../utils/extractId";

export const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL
});

/* SEARCH */
export const searchItems = async (
  type: "movie" | "people",
  term: string
) => {
  const { data } = await api.get(`/search/${type}`, {
    params: { term },
  });
  return data.data;
};

/* DETAILS */
export const getDetails = async (
  type: "movie" | "people",
  id: string
) => {
  const { data } = await api.get(`/details/${type}/${id}`);
  return data.data;
};

/* METRICS (mantém igual) */
export const getMetrics = async () => {
  const { data } = await api.get("/metrics");
  return data.data;
};

export async function getRelated(urls: string[], type: "movie" | "people") {
  const requests = urls
    .map(extractId)
    .filter(Boolean)
    .map((id) => getDetails(type, id));

  const responses = await Promise.all(requests);

  return responses.map((res:any) => ({
    id: res.id,
    label: type === "movie" ? res.title : res.name,
    link: `/details/${type}/${res.id}`,
  }));
}
