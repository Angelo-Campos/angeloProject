import { useEffect, useState } from "react";
import { getAnimeById } from "../services/get-animes-by-id";

export const useGetAnimesById = (id) => {
  const [anime, setAnime] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getAnimeById(id)
      .then((data) => setAnime(data))
      .catch((error) => setError(error.message))
      .finally(() => setLoading(false));
  }, [id]);

  return { anime, loading, error };
};
