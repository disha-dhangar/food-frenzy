// userDataService.js - handles saved recipes, shopping list, and notes per user
// currently reads/writes to localStorage and seeds from mock data on first load
// used by: SavedPage, ShoppingPage, NoteEditorPage, RecipeDetailPage
//
// to connect to the real backend, replace each function body with a fetch() call
// the endpoint for each one is shown in the comment above it

import { MOCK_SAVED_RECIPES, MOCK_SHOPPING_ITEMS, MOCK_NOTES } from '../data/mockState'; // remove when backend is connected

// localStorage keys - only used in mock mode
function savedKey(userId)    { return `ff_saved_${userId}`; }
function shoppingKey(userId) { return `ff_shopping_${userId}`; }
function notesKey(userId)    { return `ff_notes_${userId}`; }

// loads saved recipeIds from localStorage, seeding from mock data the first time a user logs in
// delete this when connecting to the real backend
function loadSaved(userId) {
  const stored = localStorage.getItem(savedKey(userId));
  if (stored !== null) return JSON.parse(stored);
  const seeded = MOCK_SAVED_RECIPES.filter((s) => s.userId === userId).map((s) => s.recipeId);
  localStorage.setItem(savedKey(userId), JSON.stringify(seeded));
  return seeded;
}

// same deal for shopping items
// delete when connecting to the real backend
function loadShopping(userId) {
  const stored = localStorage.getItem(shoppingKey(userId));
  if (stored !== null) return JSON.parse(stored);
  const seeded = MOCK_SHOPPING_ITEMS.filter((item) => item.userId === userId);
  localStorage.setItem(shoppingKey(userId), JSON.stringify(seeded));
  return seeded;
}

// same deal for notes - stored as { [recipeId]: { body, updatedAt } }
// delete when connecting to the real backend
function loadNotes(userId) {
  const stored = localStorage.getItem(notesKey(userId));
  if (stored !== null) return JSON.parse(stored);
  const seeded = {};
  MOCK_NOTES
    .filter((n) => n.userId === userId)
    .forEach((n) => { seeded[n.recipeId] = { body: n.body, updatedAt: n.updatedAt }; });
  localStorage.setItem(notesKey(userId), JSON.stringify(seeded));
  return seeded;
}


// ---- saved recipes ----

// returns array of saved recipeId strings for the user
// real version: GET /api/users/${userId}/saved
export async function getSavedRecipes(userId) {
  return loadSaved(userId);
}

// saves or unsaves a recipe - returns { saved: true } or { saved: false }
// real version: POST /api/users/${userId}/saved with { recipeId }
//           or: DELETE /api/users/${userId}/saved/${recipeId}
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


// ---- shopping list ----

// returns all shopping list items for the user
// real version: GET /api/users/${userId}/shopping
export async function getShoppingItems(userId) {
  return loadShopping(userId);
}

// adds a new item - pass { name, quantity, recipeId } (recipeId can be null if manually added)
// real version: POST /api/users/${userId}/shopping with { name, quantity, recipeId }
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

// updates fields on an existing item - pass just the fields you want to change e.g. { checked: true }
// real version: PATCH /api/users/${userId}/shopping/${itemId} with the changes
export async function updateShoppingItem(userId, itemId, changes) {
  const items = loadShopping(userId);
  const idx = items.findIndex((i) => i.itemId === itemId);
  if (idx === -1) return null;
  items[idx] = { ...items[idx], ...changes };
  localStorage.setItem(shoppingKey(userId), JSON.stringify(items));
  return items[idx];
}

// deletes an item by id
// real version: DELETE /api/users/${userId}/shopping/${itemId}
export async function deleteShoppingItem(userId, itemId) {
  const items = loadShopping(userId).filter((i) => i.itemId !== itemId);
  localStorage.setItem(shoppingKey(userId), JSON.stringify(items));
}


// ---- notes ----

// returns the note for a recipe, or null if there isn't one
// real version: GET /api/users/${userId}/notes/${recipeId}
export async function getNoteForRecipe(userId, recipeId) {
  const notes = loadNotes(userId);
  return notes[recipeId] || null;
}

// saves (or updates) a note for a recipe - returns { body, updatedAt }
// real version: PUT /api/users/${userId}/notes/${recipeId} with { body }
export async function saveRecipeNote(userId, recipeId, body) {
  const notes = loadNotes(userId);
  const note = { body, updatedAt: new Date().toISOString() };
  notes[recipeId] = note;
  localStorage.setItem(notesKey(userId), JSON.stringify(notes));
  return note;
}
