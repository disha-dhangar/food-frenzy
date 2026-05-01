// recipeService.js — handles fetching recipe data
// Works with: data/recipes.js, pages/BrowsePage.jsx, pages/RecipeDetailPage.jsx
// Backend integration: replace the array lookups below with fetch('/api/recipes') calls

import { MOCK_RECIPES } from '../data/recipes';

// Returns all recipes. Will later call GET /api/recipes
export async function getRecipes() {
  return MOCK_RECIPES;
}

// Returns a single recipe by its ID, or null if not found.
// Will later call GET /api/recipes/:recipeId
export async function getRecipeById(recipeId) {
  return MOCK_RECIPES.find((r) => r.recipeId === recipeId) || null;
}
