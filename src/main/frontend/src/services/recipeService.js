// recipeService.js - gets recipe data for the app
// right now it just pulls from the hardcoded array in data/recipes.js
// pages that use this: BrowsePage, RecipeDetailPage, ShoppingPage
//
// to swap in real backend data, just replace the two function bodies below
// with fetch() calls - nothing else in the app needs to change

import { MOCK_RECIPES } from '../data/recipes'; // remove this when the backend is connected


// returns all recipes
// real version: const res = await fetch('/api/recipes'); return res.json();
export async function getRecipes() {
  return MOCK_RECIPES;
}


// returns a single recipe by id, or null if it doesn't exist
// real version: const res = await fetch(`/api/recipes/${recipeId}`);
//               if (!res.ok) return null;
//               return res.json();
export async function getRecipeById(recipeId) {
  return MOCK_RECIPES.find((r) => r.recipeId === recipeId) || null;
}
