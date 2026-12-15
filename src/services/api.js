const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = "https://www.omdbapi.com/";
async function request(params) {
  if (!API_KEY) throw new Error("Configure VITE_OMDB_API_KEY");
  const url = new URL(BASE_URL);
  url.search = new URLSearchParams({apikey: API_KEY, ...params}).toString();
  const response = await fetch(url);
  if (!response.ok) throw new Error("Movie service unavailable");
  return response.json();
}
export async function searchMovies(title, type, page = 1) {
  try { return await request({s: title, ...(type ? {type} : {}), page: String(page)}); }
  catch (error) { return {Response: "False", Error: error.message}; }
}
export async function getMovieDetails(id) {
  try { return await request({i: id, plot: "full"}); }
  catch { return null; }
}
