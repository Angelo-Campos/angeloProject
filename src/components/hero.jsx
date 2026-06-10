import Berserk from "../assets/berserk.gif";

export function Hero() {
  return (
    <section className="relative py-50 overflow-hidden">
      <div className="max-w-7xl w-[90%] mx-auto">
        <div className="absolute inset-0 bg-linear-to-b from-transparent via-zinc-100/30 to-transparent dark:via-zinc-900/30 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-16">
            <div className="flex flex-col items-center text-center lg:items-start lg:text-left max-w-2xl">
              <span className="mb-4 text-sm uppercase tracking-widest text-red-700 font-semibold">
                Anime & Manga Hub
              </span>
              <h1 className="font-extrabold text-zinc-800 dark:text-zinc-100 text-4xl md:text-5xl lg:text-7xl leading-tight">
                Take your passion to the{" "}
                <span className="text-red-700">next level</span>
              </h1>
              <p className="mt-6 text-zinc-600 dark:text-zinc-300 text-base md:text-lg lg:text-xl leading-relaxed">
                Your daily dose of anime and manga. Explore and discover your
                favorite series all in one place, and stay up to date with the
                latest releases and news.
              </p>
              <button className="mt-8 px-8 py-4 rounded-xl bg-red-800 text-white font-semibold text-lg shadow-lg shadow-red-800/30 transition-all duration-300 hover:bg-red-700 hover:scale-105 hover:shadow-red-800/50">
                Contact Us
              </button>
            </div>
            <div className="relative w-full max-w-md lg:max-w-xl">
              <div className="absolute inset-0 bg-red-700/20 blur-3xl rounded-full" />
              <img
                src={Berserk}
                alt="Berserk animation"
                className="relative w-full aspect-square object-cover rounded-full border-4 border-zinc-200 dark:border-zinc-700 shadow-2xl transition-transform duration-500 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
