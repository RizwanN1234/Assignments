import { Link } from 'react-router-dom';
import './Pages.css';

const Home = () => {
  return (
    <div className="home-hero">
      <h1>Find Your Next Favourite Meal 🍲</h1>
      <p>Search thousands of recipes from around the world, save your favourites, and cook something amazing tonight.</p>
      <Link to="/recipes" className="cta-btn">Browse Recipes →</Link>
    </div>
  );
};

export default Home;