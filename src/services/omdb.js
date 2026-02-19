const OMDB_BASE = 'https://www.omdbapi.com/';
const OMDB_KEY = '3668ff8c';

export async function searchMovies(query, page = 1) {
  const params = new URLSearchParams({ s: query, apikey: OMDB_KEY, page: String(page) });
  const res = await fetch(`${OMDB_BASE}?${params}`);
  const data = await res.json();
  if (data.Response === 'False') return { results: [], total: 0, error: data.Error };
  return { results: data.Search || [], total: parseInt(data.totalResults, 10) || 0 };
}

export async function getMovieById(imdbId) {
  const params = new URLSearchParams({ i: imdbId, apikey: OMDB_KEY });
  const res = await fetch(`${OMDB_BASE}?${params}`);
  const data = await res.json();
  if (data.Response === 'False') return null;
  return data;
}

export async function getMovieByTitle(title) {
  const params = new URLSearchParams({ t: title, apikey: OMDB_KEY });
  const res = await fetch(`${OMDB_BASE}?${params}`);
  const data = await res.json();
  if (data.Response === 'False') return null;
  return data;
}
