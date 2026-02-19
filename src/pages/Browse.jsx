import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { searchMovies, getMovieById } from '../services/omdb';
import './Browse.css';

export default function Browse() {
  const { user, logout } = useAuth();
  const [query, setQuery] = useState('netflix');
  const [searchInput, setSearchInput] = useState('netflix');
  const [results, setResults] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');
    searchMovies(query, 1)
      .then(({ results: list, total: t, error: err }) => {
        if (cancelled) return;
        setResults(list || []);
        setTotal(t || 0);
        setError(err || '');
      })
      .catch(() => {
        if (!cancelled) setError('Failed to fetch movies');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, [query]);

  const handleSearch = (e) => {
    e.preventDefault();
    const q = searchInput.trim();
    setQuery(q || 'netflix');
  };

  const openDetail = async (imdbID) => {
    setSelected(null);
    setDetailLoading(true);
    try {
      const movie = await getMovieById(imdbID);
      setSelected(movie);
    } finally {
      setDetailLoading(false);
    }
  };

  return (
    <div className="browse">
      <header className="browse-header">
        <span className="browse-logo">NETFLIX</span>
        <form onSubmit={handleSearch} className="browse-search">
          <input
            type="text"
            placeholder="Search movies & series..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="browse-search-input"
          />
          <button type="submit" className="browse-search-btn">Search</button>
        </form>
        <div className="browse-user">
          <span className="browse-name">Hi, {user?.name || 'User'}</span>
          <button type="button" onClick={logout} className="browse-logout">Sign out</button>
        </div>
      </header>

      <main className="browse-main">
        <h2 className="browse-title">Movies &amp; TV from OMDB</h2>
        {error && <p className="browse-msg browse-msg-error">{error}</p>}
        {loading ? (
          <div className="browse-loading">Loading...</div>
        ) : (
          <div className="browse-grid">
            {results.map((item) => (
              <button
                key={item.imdbID}
                type="button"
                className="browse-card"
                onClick={() => openDetail(item.imdbID)}
              >
                <img
                  src={item.Poster !== 'N/A' ? item.Poster : '/placeholder-poster.png'}
                  alt={item.Title}
                  className="browse-card-poster"
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/300x450/1a1a1a/666?text=No+Poster'; }}
                />
                <div className="browse-card-info">
                  <span className="browse-card-title">{item.Title}</span>
                  <span className="browse-card-year">{item.Year} · {item.Type}</span>
                </div>
              </button>
            ))}
          </div>
        )}
        {!loading && total > 0 && (
          <p className="browse-total">Showing up to 10 of {total} results</p>
        )}
      </main>

      {detailLoading && (
        <div className="browse-modal-overlay">
          <div className="browse-modal browse-modal-loading">Loading details...</div>
        </div>
      )}
      {selected && !detailLoading && (
        <div className="browse-modal-overlay" onClick={() => setSelected(null)}>
          <div className="browse-modal" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="browse-modal-close" onClick={() => setSelected(null)} aria-label="Close">×</button>
            <div className="browse-modal-content">
              <img
                src={selected.Poster !== 'N/A' ? selected.Poster : 'https://via.placeholder.com/300x450/1a1a1a/666?text=No+Poster'}
                alt={selected.Title}
                className="browse-modal-poster"
              />
              <div className="browse-modal-details">
                <h3>{selected.Title}</h3>
                <p className="browse-modal-meta">{selected.Year} · {selected.Rated} · {selected.Runtime}</p>
                <p className="browse-modal-plot">{selected.Plot}</p>
                {selected.Genre && <p><strong>Genre:</strong> {selected.Genre}</p>}
                {selected.Actors && <p><strong>Cast:</strong> {selected.Actors}</p>}
                {selected.imdbRating && <p><strong>IMDb:</strong> {selected.imdbRating}/10</p>}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
