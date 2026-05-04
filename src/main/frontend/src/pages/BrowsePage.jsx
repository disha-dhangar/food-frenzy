// BrowsePage.jsx — landing page, shows all recipes with search and filtering
// Works with: recipeService.js, components/RecipeCard.jsx, App.css
// Backend integration: getRecipes() in recipeService.js will call GET /api/recipes

import { useState, useEffect } from 'react';
import RecipeCard from '../components/RecipeCard';
import { getRecipes, getCategoryCounts } from '../services/recipeService';

export default function BrowsePage() {
  const [recipes, setRecipes] = useState([]);
  const [categoryCounts, setCategoryCounts] = useState([]);
  const [search, setSearch] = useState('');

  const [activeCategory, setActiveCategory] = useState(null);
  const [activeCuisine, setActiveCuisine] = useState(null);

  const PAGE_SIZE = 50;
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [recommended, setRecommended] = useState([]);
  const [showAllCategories, setShowAllCategories] = useState(false);
  const CATEGORY_LIMIT = 12;

  useEffect(() => {
    getRecipes().then((data) => {
      setRecipes(data);

      const shuffled = [...data].sort(() => Math.random() - 0.5);
      setRecommended(shuffled.slice(0, 3));
    });

    getCategoryCounts().then(setCategoryCounts);
  }, []);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [search, activeCategory, activeCuisine]);

  const cuisines = [...new Set(recipes.map((r) => r.cuisine))].sort();

  const filtered = recipes.filter((r) => {
    const q = search.toLowerCase();

    const matchesSearch =
      !q ||
      r.title?.toLowerCase().includes(q);

    const matchesCategory = !activeCategory || r.category === activeCategory;
    const matchesCuisine = !activeCuisine || r.cuisine === activeCuisine;

    return matchesSearch && matchesCategory && matchesCuisine;
  });

  return (
    <div className="page">
      <div className="page-header">
        <h1>Browse Recipes</h1>
        <p>Find something delicious to make tonight.</p>
      </div>

      {recommended.length > 0 && !search && !activeCategory && !activeCuisine && (
        <div className="recommended-section">
          <h2 className="section-title">Recommended For You</h2>
          <div className="recipe-grid">
            {recommended.map((recipe) => (
              <RecipeCard key={recipe.recipeId} recipe={recipe} />
            ))}
          </div>
        </div>
      )}

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="filter-bar">
        <div className="filter-group">
          <span className="filter-label">Category</span>

          {(showAllCategories ? categoryCounts : categoryCounts.slice(0, CATEGORY_LIMIT)).map((cat) => (
            <button
              key={cat.category}
              className={`filter-pill ${activeCategory === cat.category ? 'active' : ''}`}
              onClick={() =>
                setActiveCategory(activeCategory === cat.category ? null : cat.category)
              }
            >
              {cat.category} ({cat.count})
            </button>
          ))}
          {categoryCounts.length > CATEGORY_LIMIT && (
            <button
              className="filter-pill"
              onClick={() => setShowAllCategories((v) => !v)}
              style={{ fontStyle: 'italic' }}
            >
              {showAllCategories ? 'Show less' : `+${categoryCounts.length - CATEGORY_LIMIT} more`}
            </button>
          )}
        </div>

        <div className="filter-group">
          <span className="filter-label">Cuisine</span>

          {cuisines.map((cuisine) => (
            <button
              key={cuisine}
              className={`filter-pill ${activeCuisine === cuisine ? 'active' : ''}`}
              onClick={() =>
                setActiveCuisine(activeCuisine === cuisine ? null : cuisine)
              }
            >
              {cuisine}
            </button>
          ))}
        </div>
      </div>

      <p className="results-count">
        Showing {Math.min(visibleCount, filtered.length)} of {filtered.length} recipes
      </p>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <p>No recipes match your search or filters.</p>
        </div>
      ) : (
        <>
          <div className="recipe-grid">
            {filtered.slice(0, visibleCount).map((recipe) => (
              <RecipeCard key={recipe.recipeId} recipe={recipe} />
            ))}
          </div>

          {visibleCount < filtered.length && (
            <div style={{ textAlign: 'center', marginTop: '2rem' }}>
              <button
                className="btn-secondary"
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
              >
                Show More ({filtered.length - visibleCount} remaining)
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}