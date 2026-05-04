// userDataService.js - saved recipes, shopping list, and notes
// all data lives in the database now — nothing is stored in localStorage anymore

const API_BASE = 'http://localhost:8080';
//
// backend endpoints used:
//   saved:    GET/POST/DELETE /api/saved_recipes/...
//   shopping: GET/POST/PUT/DELETE /api/shopping-list/...
//   notes:    GET/POST/DELETE /api/notes/...


// ---- saved recipes ----

// returns an array of recipeId integers the user has saved
// the backend returns full Saved objects with a composite key — we just pull out the recipeId
export async function getSavedRecipes(userId) {
  const res = await fetch(`${API_BASE}/api/saved_recipes/${userId}`);
  const data = await res.json();
  // each item looks like: { userId: 1, recipeId: 2 }
  return data.map(item => item.recipeId);
}

// saves or unsaves a recipe — returns { saved: true } or { saved: false }
export async function toggleSavedRecipe(userId, recipeId) {
  const saved = await getSavedRecipes(userId);
  const alreadySaved = saved.includes(Number(recipeId));

  if (alreadySaved) {
    // remove it
    await fetch(`${API_BASE}/api/saved_recipes/${userId}/${recipeId}`, { method: 'DELETE' });
    return { saved: false };
  } else {
    // add it — the backend expects a Saved entity with its composite key
    await fetch(`${API_BASE}/api/saved_recipes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: Number(userId),
        recipeId: Number(recipeId),
      }),
    });
    return { saved: true };
  }
}


// ---- shopping list ----

// returns all shopping list items for the user
export async function getShoppingItems(userId) {
  const res = await fetch(`${API_BASE}/api/shopping-list/${userId}`);
  return res.json();
}

// adds a new item — pass { name, quantity, recipeId }
// the backend sets itemId automatically
export async function addShoppingItem(userId, item) {
  const res = await fetch(`${API_BASE}/api/shopping-list`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      userId: Number(userId),
      name: item.name,
      quantity: item.quantity || '',
      checked: false,
      recipeId: item.recipeId ? Number(item.recipeId) : null,
    }),
  });
  return res.json();
}

// updates an existing item — pass just the fields you want to change e.g. { checked: true }
// the backend PUT endpoint needs the full item, so we fetch it first then merge the changes
export async function updateShoppingItem(userId, itemId, changes) {
  const items = await getShoppingItems(userId);
  const existing = items.find(i => i.itemId === Number(itemId));
  if (!existing) return null;

  const res = await fetch(`${API_BASE}/api/shopping-list/${itemId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...existing, ...changes }),
  });
  return res.json();
}

// deletes an item by id
export async function deleteShoppingItem(itemId) {
  await fetch(`${API_BASE}/api/shopping-list/${itemId}`, { method: 'DELETE' });
}


// ---- notes ----

// returns the note for a recipe, or null if the user hasn't written one
// backend returns a list so we take the first item if it exists
export async function getNoteForRecipe(userId, recipeId) {
  const res = await fetch(`${API_BASE}/api/notes/user/${userId}/recipe/${recipeId}`);
  const notes = await res.json();
  if (!notes || notes.length === 0) return null;
  // map noteText → body to match what the frontend pages expect
  return { body: notes[0].noteText, noteId: notes[0].noteId };
}

  export async function getSavedRecipeCount(userId){
    const res = await fetch(`${API_BASE}/api/saved_recipes/count/${userId}/count`);
    return res.json();
  }
  
// saves a note — there's no PUT/update endpoint on the backend, so we delete any
// existing note for this recipe first, then create a new one
export async function saveRecipeNote(userId, recipeId, body) {
  const res = await fetch(`${API_BASE}/api/notes/user/${userId}/recipe/${recipeId}`);
  const existing = await res.json();
  for (const note of existing) {
    await fetch(`${API_BASE}/api/notes/${note.noteId}`, { method: 'DELETE' });
  }

  const postRes = await fetch(`${API_BASE}/api/notes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      userId: Number(userId),
      recipeId: Number(recipeId),
      noteText: body,
    }),
  });
  const saved = await postRes.json();
  // map noteText → body to match what the frontend pages expect
  return { body: saved.noteText, noteId: saved.noteId };
}
