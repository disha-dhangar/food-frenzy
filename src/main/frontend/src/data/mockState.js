// mockState.js - sample data for users, saved recipes, shopping list, and notes
// this is only used while the backend isn't connected yet
// to remove it when the backend is ready:
//   1. open authService.js and follow the comment there to remove MOCK_USERS
//   2. open userDataService.js and follow the comments there to remove the other three
//   once both files are updated to use fetch(), nothing imports this file anymore and you can delete it


// ---- sample users ----
// used by authService.js to check login credentials
//
// each user: userId, name, email, password
// note: passwords are plain text here just for testing - the real backend will hash them
//
// these are the accounts you can log in with while the backend isn't ready
// the demo hint on the login page shows test@recipevault.com / password123
export const MOCK_USERS = [
  { userId: "user-001", name: "Kerry Syhavong", email: "test@recipevault.com",  password: "password123" },
  { userId: "user-002", name: "Disha Dhangar",  email: "disha@recipevault.com", password: "password123" },
  { userId: "user-003", name: "Emily Zhuang",   email: "emily@recipevault.com", password: "password123" },
];


// ---- sample saved recipes ----
// used by userDataService.js to seed the saved list when a user first logs in
//
// each entry: savedId, userId (matches above), recipeId (matches recipes.js), savedAt
// valid recipeIds are "rec-001" through "rec-012"
export const MOCK_SAVED_RECIPES = [
  { savedId: "saved-001", userId: "user-001", recipeId: "rec-003", savedAt: "2025-04-01T12:00:00Z" },
  { savedId: "saved-002", userId: "user-001", recipeId: "rec-005", savedAt: "2025-04-05T09:30:00Z" },
  { savedId: "saved-003", userId: "user-001", recipeId: "rec-009", savedAt: "2025-04-10T18:00:00Z" },
  { savedId: "saved-004", userId: "user-002", recipeId: "rec-001", savedAt: "2025-04-02T14:00:00Z" },
];


// ---- sample shopping list items ----
// used by userDataService.js to seed the shopping list on first load
//
// each item: itemId, userId, name, quantity (e.g. "200 g"), checked, recipeId
// recipeId can be null if the item was added manually (not from a recipe)
export const MOCK_SHOPPING_ITEMS = [
  { itemId: "item-001", userId: "user-001", name: "Fresh mozzarella", quantity: "200 g",     checked: false, recipeId: "rec-001" },
  { itemId: "item-002", userId: "user-001", name: "Crushed tomatoes",  quantity: "1 cup",    checked: false, recipeId: "rec-001" },
  { itemId: "item-003", userId: "user-001", name: "Firm tofu",         quantity: "150 g",    checked: true,  recipeId: "rec-003" },
  { itemId: "item-004", userId: "user-001", name: "Almond milk",       quantity: "1 carton", checked: false, recipeId: null },
];


// ---- sample notes ----
// used by userDataService.js to seed notes on first load
//
// each note: noteId, userId, recipeId, body (the note text), updatedAt
// one note per user per recipe max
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
