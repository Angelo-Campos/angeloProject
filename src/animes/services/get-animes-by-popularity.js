export const getAnimesByPopularity = async () => {
  const response = await fetch(
    "https://api.jikan.moe/v4/top/anime?filter=bypopularity",
  );

  if (!response.ok) throw new Error("An error occurred");

  const result = await response.json();
  return result.data;
};
