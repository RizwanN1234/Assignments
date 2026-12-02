import { useState } from 'react';
import useRecipes from '../hooks/useRecipes';
import RecipeCard from '../components/RecipeCard';
import Spinner from '../components/Spinner';
import './Pages.css';

const Recipes = ({ favourites, toggleFavourite }) => {
  const [inputValue, setInputValue] = useState('');
  const [query, setQuery] = useState('chicken'); // default search

  const { data, loading, error } = useRecipes(query);

  const handleSubmit = (e) => {
    e.preventDefault();
    setQuery(inputValue.trim() || 'chicken');
  };

  return (
    <div className="page-container">
      <h2 className="page-title">Search Recipes</h2>

      <form onSubmit={handleSubmit} className="search-form">
        <input
          type="text"
          placeholder="Search for a recipe (e.g., pasta, chicken, cake)..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="search-input"
        />
        <button type="submit" className="search-btn">Search</button>
      </form>

      {loading && <Spinner />}
      {error && <p className="error-msg">{error}</p>}

      {!loading && !error && data.length === 0 && (
        <p className="no-results">No recipes found. Try a different search.</p>
      )}

      <div className="recipe-grid">
        {!loading && !error && data.map((recipe) => (
          <RecipeCard
            key={recipe.idMeal}
            recipe={recipe}
            isFavourite={favourites.some(f => f.idMeal === recipe.idMeal)}
            onToggleFavourite={toggleFavourite}
          />
        ))}
      </div>
    </div>
  );
};

export default Recipes;