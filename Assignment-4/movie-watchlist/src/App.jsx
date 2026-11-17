import React, { useState, useEffect } from 'react';
import axios from 'axios';
import MovieCard from './MovieCard';
import Watchlist from './Watchlist';
import './App.css';

function App() {
  const [movies, setMovies] = useState([]);
  const [watchlist, setWatchlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  // Fetch data using Axios and useEffect
  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await axios.get('/movies.json');
        setMovies(response.data);
      } catch (error) {
        console.error("Error fetching movies:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  // Add movie to watchlist
  const handleAddToWatchlist = (movie) => {
    // Prevent duplicates (though the button is disabled, this is a fail-safe)
    if (!watchlist.find((item) => item.id === movie.id)) {
      setWatchlist([...watchlist, movie]);
    }
  };

  // Remove movie from watchlist
  const handleRemoveFromWatchlist = (id) => {
    setWatchlist(watchlist.filter((movie) => movie.id !== id));
  };

  // Filter logic
  const filteredMovies = filter === 'All' 
    ? movies 
    : movies.filter(movie => movie.genre === filter);

  return (
    <div className="app-container">
      <header className="header">
        <h1>Movie Watchlist App</h1>
      </header>

      <div className="main-content">
        <div className="movies-section">
          {/* Filter Buttons */}
          <div className="filter-buttons">
            {['All', 'Action', 'Comedy', 'Drama', 'Sci-Fi'].map((genre) => (
              <button 
                key={genre}
                onClick={() => setFilter(genre)}
                className={filter === genre ? 'active-filter' : 'filter-btn'}
              >
                {genre}
              </button>
            ))}
          </div>

          {/* Loading Spinner */}
          {loading ? (
            <div className="spinner-container">
              <div className="spinner"></div>
              <p>Loading movies...</p>
            </div>
          ) : (
            /* Movies Grid & Conditional Rendering */
            <div className="movies-grid">
              {filteredMovies.length > 0 ? (
                filteredMovies.map((movie) => (
                  <MovieCard 
                    key={movie.id} 
                    movie={movie} 
                    onAddToWatchlist={handleAddToWatchlist}
                    isAdded={watchlist.some(item => item.id === movie.id)}
                  />
                ))
              ) : (
                <p className="no-movies">No movies found for this genre.</p>
              )}
            </div>
          )}
        </div>

        {/* Watchlist Component */}
        <div className="watchlist-section">
          <Watchlist 
            watchlist={watchlist} 
            onRemove={handleRemoveFromWatchlist} 
          />
        </div>
      </div>
    </div>
  );
}

export default App;