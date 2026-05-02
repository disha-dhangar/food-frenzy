// RecipeCard.jsx — reusable card used on BrowsePage and SavedPage
// Works with: App.css, pages/BrowsePage.jsx, pages/SavedPage.jsx
// No backend changes needed — receives data as props
import React from "react";
import { Link } from 'react-router-dom';

// Props:
//   recipe   — a recipe object from recipeService
//   onUnsave — optional callback; if provided, an "Unsave" button is shown
export default function RecipeCard({ recipe, onUnsave }) {
  const totalTime = recipe.prepTimeMinutes + recipe.cookTimeMinutes;

  return (
    <div className="recipe-card">
      {/* Colored div as a placeholder since we don't have real images yet */}
      <div
        className="card-image"
        style={{ backgroundColor: recipe.cardColor }}
      >
        {recipe.title}
      </div>

      <div className="card-body">
        <h3 className="card-title">{recipe.title}</h3>

        <p className="card-meta">
          {recipe.cuisine} · {recipe.category} · {totalTime} min
        </p>

        {/* Dietary tags only if the recipe has any */}
        {recipe.dietaryTags.length > 0 && (
          <div className="card-tags">
            {recipe.dietaryTags.map((tag) => (
              <span key={tag} className="tag tag-dietary">{tag}</span>
            ))}
          </div>
        )}

        <div className="card-actions">
          <Link to={`/recipe/${recipe.recipeId}`}>
            <button className="btn-primary">View Recipe</button>
          </Link>
          {onUnsave && (
            <button className="btn-danger" onClick={() => onUnsave(recipe.recipeId)}>
              Unsave
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
