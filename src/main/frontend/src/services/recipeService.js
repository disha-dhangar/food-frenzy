// recipeService.js - gets recipe data from the backend API
// pages that use this: BrowsePage, RecipeDetailPage, ShoppingPage

const API_BASE = 'http://localhost:8080';

// the backend Recipe shape doesn't match what our pages expect, so we remap
// it here — that way nothing else in the app needs to change
//
// backend field  →  what pages use
//   name         →  title
//   area         →  cuisine  (the CSV calls it "area", we call it "cuisine")
//   ingredients  →  ingredients  (DB stores as one big string, we split into array)
//   steps        →  instructions (DB stores as one big string, we split into array)
// some recipes in the dataset store ingredients/steps as an R vector: c("item1", "item2", ...)
// this extracts the quoted strings out of that format
function parseRVector(str) {
  const s = str.replace(/\xa0/g, ' ').replace(/\n/g, ' ').trim();
  if (!s.startsWith('c(')) return null;
  const items = [];
  const re = /"((?:[^"\\]|\\.)*)"/g;
  let m;
  while ((m = re.exec(s)) !== null) items.push(m[1]);
  return items.length > 0 ? items : null;
}

function adaptRecipe(r) {
  // ingredients: try R vector format first, fall back to comma-split
  const rawIngredients = (r.ingredients || '').trim();
  const ingredientNames = parseRVector(rawIngredients)
    || rawIngredients.split(',').map(s => s.trim()).filter(Boolean);

  const ingredients = ingredientNames
    .map((s, i) => {
      // strip "Ingredient 1:" / "INGREDIENT 2 -" label prefixes the same way we strip "step 1" from instructions
      const name = s.replace(/^ingredient\s*\d+\s*[-:]\s*/i, '').trim();
      return { ingredientId: `ing-${r.recipeId}-${i}`, quantity: '', unit: '', name };
    })
    .filter(ing => ing.name && !/^ingredient\s*\d+$/i.test(ing.name));

  // steps in the DB come in several formats depending on the recipe source:
  //   c("step one", "step two")            (R vector)
  //   "step one | step two | step three"   (pipe-separated)
  //   "step one\nstep two\nstep three"     (newline-separated)
  //   "step one.Step two.Step three"       (period+capital runon)
  //   "*Section header\nstep one..."       (asterisk section headers)
  const rawSteps = (r.steps || '').replace(/\xa0/g, ' ').replace(/\r\n/g, '\n').trim();

  let instructions;
  const rSteps = parseRVector(rawSteps);
  if (rSteps) {
    instructions = rSteps;
  } else if (rawSteps.includes(' | ')) {
    instructions = rawSteps.split(' | ');
  } else if (rawSteps.includes('\n')) {
    instructions = rawSteps.split('\n');
  } else {
    // sentences run together — split on period directly followed by a capital letter
    instructions = rawSteps
      .split(/\.(?=[A-Z])/)
      .map((s, i, arr) => i < arr.length - 1 ? s + '.' : s);
  }

  instructions = instructions
    .map(s => s.replace(/^\*+\s*/, '').trim())  // strip leading * from section headers
    .filter(Boolean)
    .filter(s => !/^step\s*\d/i.test(s));  // strip "step 1" / "STEP 2 - TITLE" label lines

  return {
    recipeId: r.recipeId,
    title: r.name,
    cuisine: r.area || 'Unknown',
    category: r.category || 'Uncategorized',
    ingredients,
    instructions,
    dietaryTags: [],      // not in the dataset
    difficulty: null,     // not in the dataset
    cardColor: '#c07430', // default color, dataset has no images
  };
}

// returns all recipes
export async function getRecipes() {
  const res = await fetch(`${API_BASE}/api/recipes`);
  const data = await res.json();
  return data.map(adaptRecipe);
}

// returns a single recipe by id, or null if not found
export async function getRecipeById(recipeId) {
  const res = await fetch(`${API_BASE}/api/recipes/${recipeId}`);
  if (!res.ok) return null;
  const data = await res.json();
  return data ? adaptRecipe(data) : null;
}

export async function getCategoryCounts() {
  const res = await fetch(`${API_BASE}/api/recipes/categories`);
  return res.json();
}
