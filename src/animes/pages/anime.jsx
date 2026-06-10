import { useParams } from "react-router";
import { Header } from "../../common/header";
import { useGetAnimesById } from "../hook/use-get-animes-by-id";

export function AnimePage() {
  const { id } = useParams();
  const { anime, loading, error } = useGetAnimesById(id);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  if (!anime) return null;

  const {
    title,
    synopsis,
    score,
    year,
    episodes,
    status,
    rating,
    genres,
    images,
  } = anime;

  return (
    <>
      <Header />

      <main className="pt-32 pb-20">
        <div className="max-w-7xl w-[90%] mx-auto">
          <section className="grid gap-12 lg:grid-cols-[350px_1fr] items-start">
            <div className="relative">
              <div className="absolute inset-0 bg-red-700/20 blur-3xl rounded-3xl" />
              <img
                src={images.webp.large_image_url}
                alt={title}
                className="relative rounded-3xl shadow-2xl border border-zinc-200 dark:border-zinc-800 w-full"
              />
            </div>

            <div>
              <span className="text-sm uppercase tracking-widest text-red-700 font-semibold">
                Anime Details
              </span>

              <h1 className="mt-3 text-4xl md:text-5xl font-extrabold text-zinc-800 dark:text-zinc-100">
                {title}
              </h1>

              <div className="mt-6 flex flex-wrap gap-3">
                <span className="rounded-full bg-red-700 text-white px-4 py-2 text-sm font-semibold">
                  ⭐ {score ?? "N/A"}
                </span>

                <span className="rounded-full bg-zinc-100 dark:bg-zinc-800 px-4 py-2 text-sm">
                  {year ?? "Unknown"}
                </span>

                <span className="rounded-full bg-zinc-100 dark:bg-zinc-800 px-4 py-2 text-sm">
                  {episodes ?? "?"} Episodes
                </span>

                <span className="rounded-full bg-zinc-100 dark:bg-zinc-800 px-4 py-2 text-sm">
                  {status}
                </span>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {genres?.map((genre) => (
                  <span
                    key={genre.mal_id}
                    className="rounded-full border border-red-700/20 bg-red-700/10 px-3 py-1 text-sm font-medium text-red-700"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>

              <div className="mt-8">
                <h2 className="text-2xl font-bold text-zinc-800 dark:text-zinc-100">
                  Synopsis
                </h2>
                <p className="mt-4 text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {synopsis}
                </p>
              </div>
            </div>
          </section>

          <section className="mt-16">
            <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-8 shadow-lg">
              <h2 className="text-2xl font-bold text-zinc-800 dark:text-zinc-100 mb-6">
                Information
              </h2>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <p className="text-zinc-500">Year</p>
                  <p className="font-semibold">{year ?? "Unknown"}</p>
                </div>

                <div>
                  <p className="text-zinc-500">Episodes</p>
                  <p className="font-semibold">{episodes ?? "Unknown"}</p>
                </div>

                <div>
                  <p className="text-zinc-500">Status</p>
                  <p className="font-semibold">{status}</p>
                </div>

                <div>
                  <p className="text-zinc-500">Rating</p>
                  <p className="font-semibold">{rating}</p>
                </div>

                <div>
                  <p className="text-zinc-500">Score</p>
                  <p className="font-semibold">{score}</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
