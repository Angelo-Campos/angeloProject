import { Header } from "../../common/header";
import { AnimeCard } from "../components/anime-card";

import { useGetAnimes } from "../hook/use-get-animes";

export function AnimesPage() {
  const { animes, loading, error } = useGetAnimes();

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <>
      <Header />

      <main className="max-w-7xl w-[90%] mx-auto pt-32 pb-20">
        <div className="mb-12 text-center">
          <span className="text-sm uppercase tracking-widest text-red-700 font-semibold">
            Anime Collection
          </span>

          <h1 className="mt-3 text-4xl md:text-5xl font-extrabold text-zinc-800 dark:text-zinc-100">
            Discover your next{" "}
            <span className="text-red-700">favorite anime</span>
          </h1>

          <p className="mt-4 max-w-2xl mx-auto text-zinc-600 dark:text-zinc-400">
            Browse popular anime series, explore new stories and find your next
            obsession.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {animes.map((anime) => (
            <AnimeCard key={anime.mal_id} anime={anime} />
          ))}
        </div>
      </main>
    </>
  );
}
