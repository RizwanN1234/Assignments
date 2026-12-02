import { useState, useEffect } from 'react';
import axios from 'axios';

const useRecipes = (query) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRecipes = async () => {
      setLoading(true);
      setError(null);
      try {
        // Use search endpoint if there's a query, else use a default letter
        const url = query
          ? `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
          : `https://www.themealdb.com/api/json/v1/1/search.php?s=chicken`;

        const response = await axios.get(url);
        // TheMealDB returns { meals: [...] } or { meals: null }
        setData(response.data.meals || []);
      } catch (err) {
        setError('Failed to fetch recipes. Please try again.');
        setData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipes();
  }, [query]); // Re-runs whenever query changes

  return { data, loading, error };
};

export default useRecipes;