export const getAnimes = async () => {
  const response = await fetch("https://api.jikan.moe/v4/anime");

  if (!response.ok) throw new Error("An error occurred");

  return response.json();
};
