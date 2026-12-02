import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import Spinner from '../components/Spinner';
import './Pages.css';

const RecipeDetail = ({ favourites, toggleFavourite }) => {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDetail = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await axios.get(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
        );
        setRecipe(res.data.meals ? res.data.meals[0] : null);
      } catch (err) {
        setError('Failed to load recipe details.');
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
  }, [id]);

  if (loading) return <Spinner />;
  if (error) return <p className="error-msg">{error}</p>;
  if (!recipe) return <p className="no-results">Recipe not found.</p>;

  const isFav = favourites.some(f => f.idMeal === recipe.idMeal);

  // Extract ingredients (API stores them as strIngredient1..20)
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ing = recipe[`strIngredient${i}`];
    const measure = recipe[`strMeasure${i}`];
    if (ing && ing.trim()) {
      ingredients.push(`${measure} ${ing}`);
    }
  }

  return (
    <div className="detail-container">
      <Link to="/recipes" className="back-link">← Back to Recipes</Link>
      <div className="detail-header">
        <img src={recipe.strMealThumb} alt={recipe.strMeal} className="detail-img" />
        <div>
          <h1>{recipe.strMeal}</h1>
          <p className="detail-meta">{recipe.strCategory} · {recipe.strArea}</p>
          <button
            onClick={() => toggleFavourite(recipe)}
            className={isFav ? 'fav-btn active' : 'fav-btn'}
          >
            {isFav ? '★ Saved to Favourites' : '☆ Save to Favourites'}
          </button>
        </div>
      </div>

      <div className="detail-section">
        <h2>Ingredients</h2>
        <ul className="ingredients-list">
          {ingredients.map((ing, i) => <li key={i}>{ing}</li>)}
        </ul>
      </div>

      <div className="detail-section">
        <h2>Instructions</h2>
        <p style={{ whiteSpace: 'pre-line', lineHeight: 1.7 }}>
          {recipe.strInstructions}
        </p>
      </div>
    </div>
  );
};

export default RecipeDetail;