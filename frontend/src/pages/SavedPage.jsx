// SavedPage.jsx — shows the logged-in user's saved recipes
// Works with: userDataService.js, recipeService.js, components/RecipeCard.jsx, App.css
// Backend integration: getSavedRecipes and toggleSavedRecipe in userDataService.js will call the API
import React from "react";
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import RecipeCard from '../components/RecipeCard';
import { getSavedRecipes, toggleSavedRecipe } from '../services/userDataService';
import { getRecipes } from '../services/recipeService';
import { useAuth } from '../context/AuthContext';

export default function SavedPage() {
  const { currentUser } = useAuth();
  const [savedIds, setSavedIds]   = useState([]);
  const [allRecipes, setAllRecipes] = useState([]);

  // Load the user's saved recipe IDs and all recipes so we can join them
  useEffect(() => {
    getSavedRecipes(currentUser.userId).then(setSavedIds);
    getRecipes().then(setAllRecipes);
  }, [currentUser.userId]);

  // Filter the full recipe list down to just the ones the user has saved
  const savedRecipes = allRecipes.filter((r) => savedIds.includes(r.recipeId));

  async function handleUnsave(recipeId) {
    await toggleSavedRecipe(currentUser.userId, recipeId);
    // Remove from local state so the card disappears immediately
    setSavedIds((prev) => prev.filter((id) => id !== recipeId));
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>Saved Recipes</h1>
        <p>{savedRecipes.length} recipe{savedRecipes.length !== 1 ? 's' : ''} saved</p>
      </div>

      {savedRecipes.length === 0 ? (
        <div className="empty-state">
          <p>You haven't saved any recipes yet.</p>
          <Link to="/">
            <button className="btn-primary">Browse Recipes</button>
          </Link>
        </div>
      ) : (
        <div className="recipe-grid">
          {savedRecipes.map((recipe) => (
            <div key={recipe.recipeId}>
              <RecipeCard recipe={recipe} onUnsave={handleUnsave} />
              {/* Quick link to the notes page for this recipe */}
              <div style={{ padding: '0.4rem 1rem 0.75rem', textAlign: 'right' }}>
                <Link to={`/notes/${recipe.recipeId}`} style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>
                  📝 My notes
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
