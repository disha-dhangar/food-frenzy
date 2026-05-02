// recipeService.js - fetches recipe data from the Spring Boot backend
// Backend returns: { recipeId, name, area, category, ingredients, steps }
// normalize() maps those to the field names the frontend components expect

function normalize(r) {
  return {
    recipeId:        r.recipeId,
    title:           r.name        || 'Untitled',
    cuisine:         r.area        || 'Unknown',
    category:        r.category    || 'Unknown',
    ingredients:     r.ingredients || '',
    steps:           r.steps       || '',
    dietaryTags:     [],
    prepTimeMinutes: 0,
    cookTimeMinutes: 0,
    servings:        0,
    difficulty:      'Unknown',
    cardColor:       '#2d6a4f',
  };
}

// returns all recipes from the database
export async function getRecipes() {
  const res = await fetch('/api/recipes');
  if (!res.ok) throw new Error('Failed to fetch recipes');
  return (await res.json()).map(normalize);
}

// returns a single recipe by id, or null if not found
export async function getRecipeById(recipeId) {
  const res = await fetch(`/api/recipes/${recipeId}`);
  if (!res.ok) return null;
  return normalize(await res.json());
}

// search recipes by name using the backend search endpoint
export async function searchRecipes(query) {
  if (!query || !query.trim()) return getRecipes();
  const res = await fetch(`/api/recipes/search?name=${encodeURIComponent(query.trim())}`);
  if (!res.ok) throw new Error('Search failed');
  return (await res.json()).map(normalize);
}
