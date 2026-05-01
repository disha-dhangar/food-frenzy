// mockState.js — mock data for users, saved recipes, shopping list, and notes
// Works with: authService.js, userDataService.js
// Backend integration: these arrays will be replaced by API responses once the backend is ready

// User shape:
//   userId    — string, primary key (DB-backed)
//   name      — string (DB-backed)
//   email     — string (DB-backed)
//   password  — string, plain text here for mock only! In real backend this would be hashed (DB-backed)
export const MOCK_USERS = [
  { userId: "user-001", name: "Kerry Syhavong",   email: "test@foodfrenzy.com", password: "password123" },
  { userId: "user-002", name: "Disha Dhangar",    email: "disha@foodfrenzy.com", password: "password123" },
  { userId: "user-003", name: "Emily Zhuang",     email: "emily@foodfrenzy.com", password: "password123" },
];

// SavedRecipe shape:
//   savedId   — string, primary key (DB-backed)
//   userId    — string, foreign key to Users (DB-backed)
//   recipeId  — string, foreign key to Recipes (DB-backed)
//   savedAt   — ISO date string (DB-backed)
export const MOCK_SAVED_RECIPES = [
  { savedId: "saved-001", userId: "user-001", recipeId: "rec-003", savedAt: "2025-04-01T12:00:00Z" },
  { savedId: "saved-002", userId: "user-001", recipeId: "rec-005", savedAt: "2025-04-05T09:30:00Z" },
  { savedId: "saved-003", userId: "user-001", recipeId: "rec-009", savedAt: "2025-04-10T18:00:00Z" },
  { savedId: "saved-004", userId: "user-002", recipeId: "rec-001", savedAt: "2025-04-02T14:00:00Z" },
];

// ShoppingItem shape:
//   itemId    — string, primary key (DB-backed)
//   userId    — string, foreign key to Users (DB-backed)
//   name      — string (DB-backed)
//   quantity  — string, e.g. "200g" or "2 cups" (DB-backed)
//   checked   — boolean, whether the user has checked it off (DB-backed)
//   recipeId  — string or null, links back to the recipe it came from (DB-backed); null if manually added
export const MOCK_SHOPPING_ITEMS = [
  { itemId: "item-001", userId: "user-001", name: "Fresh mozzarella", quantity: "200g",       checked: false, recipeId: "rec-001" },
  { itemId: "item-002", userId: "user-001", name: "Crushed tomatoes",  quantity: "1 cup",      checked: false, recipeId: "rec-001" },
  { itemId: "item-003", userId: "user-001", name: "Firm tofu",         quantity: "150g",       checked: true,  recipeId: "rec-003" },
  { itemId: "item-004", userId: "user-001", name: "Almond milk",       quantity: "1 carton",   checked: false, recipeId: null },
];

// Note shape:
//   noteId    — string, primary key (DB-backed)
//   userId    — string, foreign key to Users (DB-backed)
//   recipeId  — string, foreign key to Recipes (DB-backed)
//   body      — string, the user's personal note text (DB-backed)
//   updatedAt — ISO date string (DB-backed)
export const MOCK_NOTES = [
  {
    noteId: "note-001",
    userId: "user-001",
    recipeId: "rec-003",
    body: "Tried adding a bit of dashi stock — way more depth of flavor. Also used silken tofu instead of firm and it was amazing.",
    updatedAt: "2025-04-08T19:30:00Z",
  },
  {
    noteId: "note-002",
    userId: "user-001",
    recipeId: "rec-005",
    body: "Added a fried egg on top. 10/10 would recommend.",
    updatedAt: "2025-04-06T08:15:00Z",
  },
];
