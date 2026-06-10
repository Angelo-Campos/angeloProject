import { AnimeByPopularity } from "../animes/components/anime-by-popularity";
import { Header } from "../common/header";
import { Hero } from "../components/hero";

export function HomePage() {
  return (
    <>
      <Header />
      <Hero />
      <AnimeByPopularity />
    </>
  );
}
