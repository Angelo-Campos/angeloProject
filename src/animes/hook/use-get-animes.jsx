import { useEffect, useState } from "react";
import { getAnimes } from "../services/get-animes";

export const useGetAnimes = () => {
  const [animes, setAnimes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getAnimes()
      .then((data) => setAnimes(data.data))
      .catch((error) => setError(error.message))
      .finally(() => setLoading(false));
  }, []);

  return {
    animes,
    loading,
    error,
  };
};
