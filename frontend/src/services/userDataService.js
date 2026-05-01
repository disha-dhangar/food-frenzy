// userDataService.js — handles saved recipes, shopping list, and notes for a logged-in user
// Works with: data/mockState.js, SavedPage, ShoppingPage, NoteEditorPage, RecipeDetailPage
// Backend integration: replace localStorage calls with fetch('/api/users/:userId/...') calls

import { MOCK_SAVED_RECIPES, MOCK_SHOPPING_ITEMS, MOCK_NOTES } from '../data/mockState';

// ── localStorage key helpers ──────────────────────────────
function savedKey(userId)    { return `ff_saved_${userId}`; }
function shoppingKey(userId) { return `ff_shopping_${userId}`; }
function notesKey(userId)    { return `ff_notes_${userId}`; }

// Reads from localStorage, falling back to the seed data for that user on first load
function loadSaved(userId) {
  const stored = localStorage.getItem(savedKey(userId));
  if (stored !== null) return JSON.parse(stored);
  // First time: seed from mock data
  const seeded = MOCK_SAVED_RECIPES
    .filter((s) => s.userId === userId)
    .map((s) => s.recipeId);
  localStorage.setItem(savedKey(userId), JSON.stringify(seeded));
  return seeded;
}

function loadShopping(userId) {
  const stored = localStorage.getItem(shoppingKey(userId));
  if (stored !== null) return JSON.parse(stored);
  const seeded = MOCK_SHOPPING_ITEMS.filter((item) => item.userId === userId);
  localStorage.setItem(shoppingKey(userId), JSON.stringify(seeded));
  return seeded;
}

function loadNotes(userId) {
  const stored = localStorage.getItem(notesKey(userId));
  if (stored !== null) return JSON.parse(stored);
  // Convert seeded notes array into a { recipeId: {body, updatedAt} } map
  const seeded = {};
  MOCK_NOTES
    .filter((n) => n.userId === userId)
    .forEach((n) => {
      seeded[n.recipeId] = { body: n.body, updatedAt: n.updatedAt };
    });
  localStorage.setItem(notesKey(userId), JSON.stringify(seeded));
  return seeded;
}

// ── Saved Recipes ─────────────────────────────────────────

// Returns an array of recipeId strings the user has saved.
// Will later call GET /api/users/:userId/saved
export async function getSavedRecipes(userId) {
  return loadSaved(userId);
}

// Saves or unsaves a recipe for the user.
// Returns { saved: true } if the recipe is now saved, { saved: false } if it was removed.
// Will later call POST /api/users/:userId/saved or DELETE /api/users/:userId/saved/:recipeId
export async function toggleSavedRecipe(userId, recipeId) {
  const saved = loadSaved(userId);
  const index = saved.indexOf(recipeId);

  if (index === -1) {
    saved.push(recipeId);
    localStorage.setItem(savedKey(userId), JSON.stringify(saved));
    return { saved: true };
  } else {
    saved.splice(index, 1);
    localStorage.setItem(savedKey(userId), JSON.stringify(saved));
    return { saved: false };
  }
}

// ── Shopping List ─────────────────────────────────────────

// Returns all shopping list items for the user.
// Will later call GET /api/users/:userId/shopping
export async function getShoppingItems(userId) {
  return loadShopping(userId);
}

// Adds a new item to the user's shopping list.
// item should have { name, quantity, recipeId } — itemId and checked are set here.
// Will later call POST /api/users/:userId/shopping
export async function addShoppingItem(userId, item) {
  const items = loadShopping(userId);
  const newItem = {
    itemId: `item-${Date.now()}`,
    userId,
    name: item.name,
    quantity: item.quantity || "",
    checked: false,
    recipeId: item.recipeId || null,
  };
  items.push(newItem);
  localStorage.setItem(shoppingKey(userId), JSON.stringify(items));
  return newItem;
}

// Updates an existing shopping item (e.g. toggling checked).
// changes is an object with only the fields to update, like { checked: true }.
// Will later call PATCH /api/users/:userId/shopping/:itemId
export async function updateShoppingItem(userId, itemId, changes) {
  const items = loadShopping(userId);
  const idx = items.findIndex((i) => i.itemId === itemId);
  if (idx === -1) return null;
  items[idx] = { ...items[idx], ...changes };
  localStorage.setItem(shoppingKey(userId), JSON.stringify(items));
  return items[idx];
}

// Deletes a shopping list item by ID.
// Will later call DELETE /api/users/:userId/shopping/:itemId
export async function deleteShoppingItem(userId, itemId) {
  const items = loadShopping(userId).filter((i) => i.itemId !== itemId);
  localStorage.setItem(shoppingKey(userId), JSON.stringify(items));
}

// ── Notes ─────────────────────────────────────────────────

// Returns the note for a specific recipe, or null if none exists.
// Will later call GET /api/users/:userId/notes/:recipeId
export async function getNoteForRecipe(userId, recipeId) {
  const notes = loadNotes(userId);
  return notes[recipeId] || null;
}

// Saves (creates or updates) the note for a recipe.
// Returns the saved note object { body, updatedAt }.
// Will later call PUT /api/users/:userId/notes/:recipeId
export async function saveRecipeNote(userId, recipeId, body) {
  const notes = loadNotes(userId);
  const note = { body, updatedAt: new Date().toISOString() };
  notes[recipeId] = note;
  localStorage.setItem(notesKey(userId), JSON.stringify(notes));
  return note;
}
