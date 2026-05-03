// BrowsePage.jsx — landing page, shows all recipes with search and filtering
// Works with: recipeService.js, components/RecipeCard.jsx, App.css
// Backend integration: getRecipes() in recipeService.js will call GET /api/recipes

import { useState, useEffect } from 'react';
import RecipeCard from '../components/RecipeCard';
import { getRecipes } from '../services/recipeService';

export default function BrowsePage() {
  const [recipes, setRecipes] = useState([]);
  const [search, setSearch]   = useState('');

  const [activeCategory, setActiveCategory] = useState(null);
  const [activeCuisine, setActiveCuisine]   = useState(null);

  // Load all recipes when the page first mounts
  useEffect(() => {
    getRecipes().then((data) => setRecipes(data));
  }, []);

  // Build filter pill options from the actual data so they always match what's in the DB
  const categories = [...new Set(recipes.map((r) => r.category))].sort();
  const cuisines   = [...new Set(recipes.map((r) => r.cuisine))].sort();

  // Derive filtered list from all recipes on every render — no extra state needed
  const filtered = recipes.filter((r) => {
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      r.title.toLowerCase().includes(q) ||
      r.cuisine.toLowerCase().includes(q) ||
      r.category.toLowerCase().includes(q);

    const matchesCategory = !activeCategory || r.category === activeCategory;
    const matchesCuisine  = !activeCuisine  || r.cuisine  === activeCuisine;

    return matchesSearch && matchesCategory && matchesCuisine;
  });

  return (
    <div className="page">
      <div className="page-header">
        <h1>Browse Recipes</h1>
        <p>Find something delicious to make tonight.</p>
      </div>

      {/* Search bar */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search by name, cuisine, or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Filter pills — inline in this page instead of a separate component */}
      <div className="filter-bar">
        <div className="filter-group">
          <span className="filter-label">Category</span>
          {categories.map((cat) => (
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
          {cuisines.map((cuis) => (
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

      <p className="results-count">Showing {filtered.length} of {recipes.length} recipes</p>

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
    </div>
  );
}
