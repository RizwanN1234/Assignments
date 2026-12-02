import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Recipes from './pages/Recipes';
import RecipeDetail from './pages/RecipeDetail';
import Favourites from './pages/Favourites';
import './App.css';

function App() {
  // Lifted state for favourites — shared across all pages
  const [favourites, setFavourites] = useState([]);

  // Toggle add/remove favourite
  const toggleFavourite = (recipe) => {
    const exists = favourites.find(f => f.idMeal === recipe.idMeal);
    if (exists) {
      setFavourites(favourites.filter(f => f.idMeal !== recipe.idMeal));
    } else {
      setFavourites([...favourites, recipe]);
    }
  };

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/recipes"
          element={<Recipes favourites={favourites} toggleFavourite={toggleFavourite} />}
        />
        <Route
          path="/recipes/:id"
          element={<RecipeDetail favourites={favourites} toggleFavourite={toggleFavourite} />}
        />
        <Route
          path="/favourites"
          element={<Favourites favourites={favourites} toggleFavourite={toggleFavourite} />}
        />
      </Routes>
    </>
  );
}

export default App;