import { Link } from "react-router";

export function AnimeCard({ anime }) {
  const {
    mal_id,
    images: {
      webp: { large_image_url },
    },
    title,
    score,
    year,
    episodes,
    synopsis,
    genres,
  } = anime;

  return (
    <Link
      to={`/anime/${mal_id}`}
      className="group overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
    >
      <div className="relative overflow-hidden">
        <img
          src={large_image_url}
          alt={title}
          className="h-100 w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/10 to-transparent" />

        <div className="absolute top-4 right-4 rounded-full bg-red-700 px-3 py-1 text-sm font-bold text-white shadow-lg">
          ⭐ {score ?? "N/A"}
        </div>
      </div>

      <div className="p-5">
        <div className="mb-3 flex items-center justify-between text-sm">
          <span className="rounded-full bg-zinc-100 dark:bg-zinc-800 px-3 py-1 text-zinc-600 dark:text-zinc-300">
            {year ?? "Unknown"}
          </span>

          <span className="text-zinc-500 dark:text-zinc-400">
            {episodes ? `${episodes} Episodes` : "Ongoing"}
          </span>
        </div>

        <h3 className="min-h-14 line-clamp-2 text-xl font-bold text-zinc-800 dark:text-zinc-100">
          {title}
        </h3>

        <p className="mt-3 min-h-24 line-clamp-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          {synopsis || "No synopsis available."}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {genres?.slice(0, 3).map((genre) => (
            <span
              key={genre.mal_id}
              className="rounded-full border border-red-700/20 bg-red-700/10 px-2 py-1 text-xs font-medium text-red-700"
            >
              {genre.name}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
