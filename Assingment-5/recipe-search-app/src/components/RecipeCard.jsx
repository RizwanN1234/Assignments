import { useNavigate } from 'react-router-dom';

const RecipeCard = ({ recipe, isFavourite, onToggleFavourite }) => {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/recipes/${recipe.idMeal}`);
  };

  const handleFavouriteClick = (e) => {
    e.stopPropagation(); // prevent card click navigation
    onToggleFavourite(recipe);
  };

  return (
    <div onClick={handleCardClick} style={styles.card}>
      <img src={recipe.strMealThumb} alt={recipe.strMeal} style={styles.image} />
      <div style={styles.body}>
        <h3 style={styles.title}>{recipe.strMeal}</h3>
        <p style={styles.category}>{recipe.strCategory} · {recipe.strArea}</p>
        <button
          onClick={handleFavouriteClick}
          style={isFavourite ? styles.btnActive : styles.btn}
        >
          {isFavourite ? '★ Saved' : '☆ Save to Favourites'}
        </button>
      </div>
    </div>
  );
};

const styles = {
  card: {
    backgroundColor: '#fff',
    borderRadius: '10px',
    overflow: 'hidden',
    cursor: 'pointer',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
    transition: 'transform 0.2s'
  },
  image: {
    width: '100%',
    height: '180px',
    objectFit: 'cover'
  },
  body: {
    padding: '15px'
  },
  title: {
    fontSize: '18px',
    marginBottom: '5px'
  },
  category: {
    fontSize: '13px',
    color: '#777',
    marginBottom: '12px'
  },
  btn: {
    width: '100%',
    padding: '8px',
    borderRadius: '6px',
    backgroundColor: '#f4f4f4',
    color: '#333'
  },
  btnActive: {
    width: '100%',
    padding: '8px',
    borderRadius: '6px',
    backgroundColor: '#ffd60a',
    color: '#333',
    fontWeight: 'bold'
  }
};

export default RecipeCard;