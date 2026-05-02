// BrowsePage.jsx — browse and search all recipes from the database
// Backend: GET /api/recipes (all), GET /api/recipes/search?name=... (search)
// Clicking a recipe navigates to /recipe/:recipeId

import { useState, useEffect } from 'react';
import RecipeCard from '../components/RecipeCard';
import { getRecipes, searchRecipes } from '../services/recipeService';

const CATEGORIES = ['Breakfast', 'Lunch', 'Dinner', 'Snack', 'Dessert'];
const CUISINES   = ['Italian', 'Mexican', 'Japanese', 'Indian', 'American', 'Mediterranean'];

export default function BrowsePage() {
  const [recipes, setRecipes]               = useState([]);
  const [loading, setLoading]               = useState(true);
  const [error, setError]                   = useState(null);
  const [search, setSearch]                 = useState('');
  const [activeCategory, setActiveCategory] = useState(null);
  const [activeCuisine, setActiveCuisine]   = useState(null);

  // Re-fetch from the database whenever the search text changes
  useEffect(() => {
    setLoading(true);
    setError(null);
    const request = search.trim() ? searchRecipes(search) : getRecipes();
    request
      .then((data) => {
        setRecipes(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Could not load recipes. Is the server running?');
        setLoading(false);
      });
  }, [search]);

  // Category and cuisine filters applied client-side on the DB results
  const filtered = recipes.filter((r) => {
    const matchesCategory = !activeCategory || r.category === activeCategory;
    const matchesCuisine  = !activeCuisine  || r.cuisine  === activeCuisine;
    return matchesCategory && matchesCuisine;
  });

  return (
    <div className="page">
      <div className="page-header">
        <h1>Browse Recipes</h1>
        <p>Find something delicious to make tonight.</p>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search by name, cuisine, or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="filter-bar">
        <div className="filter-group">
          <span className="filter-label">Category</span>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`filter-pill ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(activeCategory === cat ? null : cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="filter-group">
          <span className="filter-label">Cuisine</span>
          {CUISINES.map((cuis) => (
            <button
              key={cuis}
              className={`filter-pill ${activeCuisine === cuis ? 'active' : ''}`}
              onClick={() => setActiveCuisine(activeCuisine === cuis ? null : cuis)}
            >
              {cuis}
            </button>
          ))}
        </div>
      </div>

      {loading && <p className="results-count">Loading recipes...</p>}

      {error && <div className="form-error">{error}</div>}

      {!loading && !error && (
        <>
          <p className="results-count">
            Showing {filtered.length} of {recipes.length} recipes
          </p>

          {filtered.length === 0 ? (
            <div className="empty-state">
              <p>No recipes match your search or filters.</p>
            </div>
          ) : (
            <div className="recipe-grid">
              {filtered.map((recipe) => (
                <RecipeCard key={recipe.recipeId} recipe={recipe} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
