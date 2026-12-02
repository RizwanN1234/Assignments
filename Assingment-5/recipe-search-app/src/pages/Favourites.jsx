import RecipeCard from '../components/RecipeCard';
import './Pages.css';

const Favourites = ({ favourites, toggleFavourite }) => {
  return (
    <div className="page-container">
      <h2 className="page-title">Your Favourites ({favourites.length})</h2>

      {favourites.length === 0 ? (
        <p className="no-results">
          No favourites yet. Browse recipes and click "Save to Favourites"!
        </p>
      ) : (
        <div className="recipe-grid">
          {favourites.map((recipe) => (
            <RecipeCard
              key={recipe.idMeal}
              recipe={recipe}
              isFavourite={true}
              onToggleFavourite={toggleFavourite}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Favourites;