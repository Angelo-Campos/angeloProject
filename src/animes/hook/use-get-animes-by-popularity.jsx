import { useEffect, useState } from "react";
import { getAnimesByPopularity } from "../services/get-animes-by-popularity";

export const useGetAnimesByPopularity = () => {
  const [animes, setAnime] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getAnimesByPopularity()
      .then((data) => setAnime(data))
      .catch((error) => setError(error.message))
      .finally(() => setLoading(false));
  }, []);

  return { animes, loading, error };
};
