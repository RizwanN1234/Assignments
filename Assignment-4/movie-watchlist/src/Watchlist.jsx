import React from 'react';

const Watchlist = ({ watchlist, onRemove }) => {
  return (
    <div style={styles.container}>
      <h2>My Watchlist ({watchlist.length})</h2>
      {watchlist.length === 0 ? (
        <p>No movies in your watchlist yet.</p>
      ) : (
        <ul style={styles.list}>
          {watchlist.map((movie) => (
            <li key={movie.id} style={styles.listItem}>
              <span>{movie.title} ({movie.year})</span>
              <button 
                onClick={() => onRemove(movie.id)}
                style={styles.removeBtn}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const styles = {
  container: {
    border: '1px solid #ccc',
    padding: '15px',
    borderRadius: '8px',
    backgroundColor: '#f9f9f9',
    width: '300px',
    height: 'fit-content'
  },
  list: { listStyleType: 'none', padding: 0, marginTop: '10px' },
  listItem: { 
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    padding: '8px 0',
    borderBottom: '1px solid #ddd'
  },
  removeBtn: {
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    padding: '4px 8px',
    borderRadius: '4px',
    cursor: 'pointer'
  }
};

export default Watchlist;