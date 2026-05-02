// RecipeDetailPage.jsx — shows full recipe info: image, ingredients, instructions, and user actions
// Works with: recipeService.js, userDataService.js, context/AuthContext.jsx, App.css
// Backend integration: update getRecipeById, toggleSavedRecipe, addShoppingItem in their service files
import React from "react";
import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getRecipeById } from '../services/recipeService';
import { getSavedRecipes, toggleSavedRecipe, addShoppingItem } from '../services/userDataService';
import { useAuth } from '../context/AuthContext';

export default function RecipeDetailPage() {
  const { recipeId } = useParams();
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const [recipe, setRecipe]   = useState(null);
  const [saved, setSaved]     = useState(false);
  const [addedMsg, setAddedMsg] = useState('');

  // Load recipe data and check if user has it saved
  useEffect(() => {
    getRecipeById(recipeId).then((data) => setRecipe(data));

    if (currentUser) {
      getSavedRecipes(currentUser.userId).then((savedIds) => {
        setSaved(savedIds.includes(recipeId));
      });
    }
  }, [recipeId, currentUser]);

  if (!recipe) return <div className="page"><p>Loading...</p></div>;

  async function handleToggleSave() {
    if (!currentUser) { navigate('/login'); return; }
    const result = await toggleSavedRecipe(currentUser.userId, recipeId);
    setSaved(result.saved);
  }

  // Add every ingredient in this recipe to the user's shopping list
  async function handleAddAllToShopping() {
    if (!currentUser) { navigate('/login'); return; }
    for (const ing of recipe.ingredients) {
      await addShoppingItem(currentUser.userId, {
        name: ing.name,
        quantity: `${ing.quantity} ${ing.unit}`,
        recipeId: recipe.recipeId,
      });
    }
    setAddedMsg('All ingredients added to your shopping list!');
    setTimeout(() => setAddedMsg(''), 3000);
  }

  return (
    <div className="page">
      <Link to="/" className="back-link">← Back to recipes</Link>

      {/* Colored placeholder div instead of a real image */}
      <div className="detail-image" style={{ backgroundColor: recipe.cardColor }}>
        {recipe.title}
      </div>

      <h1 className="detail-title">{recipe.title}</h1>

      <div className="detail-tags">
        <span className="tag">{recipe.cuisine}</span>
        <span className="tag">{recipe.category}</span>
        <span className="tag">{recipe.difficulty}</span>
        {recipe.dietaryTags.map((t) => (
          <span key={t} className="tag tag-dietary">{t}</span>
        ))}
      </div>

      {/* Quick stats row */}
      <div className="detail-stats">
        <div className="stat">
          <span className="stat-value">{recipe.prepTimeMinutes} min</span>
          <span className="stat-label">Prep</span>
        </div>
        <div className="stat">
          <span className="stat-value">{recipe.cookTimeMinutes} min</span>
          <span className="stat-label">Cook</span>
        </div>
        <div className="stat">
          <span className="stat-value">{recipe.prepTimeMinutes + recipe.cookTimeMinutes} min</span>
          <span className="stat-label">Total</span>
        </div>
        <div className="stat">
          <span className="stat-value">{recipe.servings}</span>
          <span className="stat-label">Servings</span>
        </div>
      </div>

      {/* Ingredients + instructions in a two-column layout */}
      <div className="detail-layout">
        <div className="detail-section">
          <h3>Ingredients</h3>
          <ul className="ingredients-list">
            {recipe.ingredients.map((ing) => (
              <li key={ing.ingredientId}>
                <span className="ingredient-amount">{ing.quantity} {ing.unit}</span>
                <span>{ing.name}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="detail-section">
          <h3>Instructions</h3>
          <ol className="instructions-list">
            {recipe.instructions.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
        </div>
      </div>

      {/* Action buttons — only show if the user is logged in */}
      {currentUser && (
        <div className="detail-actions">
          <button
            className={saved ? 'btn-secondary' : 'btn-primary'}
            onClick={handleToggleSave}
          >
            {saved ? '✓ Saved' : 'Save Recipe'}
          </button>

          <button className="btn-secondary" onClick={handleAddAllToShopping}>
            + Add to Shopping List
          </button>

          <Link to={`/notes/${recipeId}`}>
            <button className="btn-secondary">📝 My Notes</button>
          </Link>

          {addedMsg && <span style={{ color: 'var(--green)', fontSize: '0.88rem', alignSelf: 'center' }}>{addedMsg}</span>}
        </div>
      )}
    </div>
  );
}
