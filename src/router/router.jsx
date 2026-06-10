import { createBrowserRouter } from "react-router";
import { Home } from "../app/home/home";
import { Animes } from "../app/anime/animes";
import { Anime } from "../app/anime/anime";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/animes",
    Component: Animes,
  },
  {
    path: "/anime/:id",
    Component: Anime,
  },
]);
