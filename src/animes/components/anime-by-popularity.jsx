import { useGetAnimesByPopularity } from "../hook/use-get-animes-by-popularity";
import { AnimeCard } from "./anime-card";

export function AnimeByPopularity() {
  const { animes, loading, error } = useGetAnimesByPopularity();

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <section className="max-w-7xl w-[90%] mx-auto">
      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
        {animes.slice(0, 4).map((anime) => (
          <AnimeCard key={anime.mal_id} anime={anime} />
        ))}
      </div>
    </section>
  );
}
