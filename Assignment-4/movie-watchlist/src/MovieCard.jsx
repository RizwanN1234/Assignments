import React from 'react';

const MovieCard = ({ movie, onAddToWatchlist, isAdded }) => {
  return (
    <div style={styles.card}>
      <h3>{movie.title}</h3>
      <p style={styles.text}>Genre: {movie.genre}</p>
      <p style={styles.text}>Year: {movie.year}</p>
      <p style={styles.text}>Rating: ⭐ {movie.rating}</p>
      
      <button 
        onClick={() => onAddToWatchlist(movie)}
        disabled={isAdded}
        style={isAdded ? styles.btnDisabled : styles.btn}
      >
        {isAdded ? 'Added' : 'Add to Watchlist'}
      </button>
    </div>
  );
};

const styles = {
  card: {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '15px',
    width: '200px',
    backgroundColor: '#fff',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  text: { margin: 0, fontSize: '14px', color: '#555' },
  btn: { padding: '8px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' },
  btnDisabled: { padding: '8px', backgroundColor: '#ccc', color: '#666', border: 'none', borderRadius: '4px', cursor: 'not-allowed' }
};

export default MovieCard;