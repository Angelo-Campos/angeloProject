export const getAnimeById = async (id) => {
  const URL_BASE = "https://api.jikan.moe/v4";
  const response = await fetch(`${URL_BASE}/anime/${id}/full`);

  if (!response.ok) throw new Error("An error occurred");

  const result = await response.json();
  return result.data;
};
