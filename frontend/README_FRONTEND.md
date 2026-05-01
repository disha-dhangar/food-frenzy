# Food Frenzy — Frontend

React (Vite) frontend for the Food Frenzy app. Runs on `http://localhost:5173` and proxies `/api` requests to the Spring Boot backend at `http://localhost:8080`.

---

## Getting Started

```bash
cd frontend
npm install
npm run dev
```

App opens at http://localhost:5173

---

## Folder Structure

```
frontend/src/
├── App.jsx           ← routing setup and AuthProvider wrapper
├── App.css           ← all styles (single file, no CSS modules)
├── main.jsx          ← React entry point
│
├── context/
│   └── AuthContext.jsx     ← provides currentUser, login, signup, logout to all components
│
├── services/               ← THE LAYER THAT TALKS TO DATA (mock or real API)
│   ├── authService.js      ← login, signup, logout, session management
│   ├── recipeService.js    ← get all recipes, get one recipe by ID
│   └── userDataService.js  ← saved recipes, shopping list, notes
│
├── data/                   ← mock data (replaced by API when backend is ready)
│   ├── recipes.js          ← 12 recipe objects
│   └── mockState.js        ← mock users, saved recipes, shopping items, notes
│
├── components/
│   ├── Navbar.jsx          ← top nav, shows different links based on login state
│   ├── RecipeCard.jsx      ← recipe card used on Browse and Saved pages
│   └── ProtectedRoute.jsx  ← redirects to /login if user is not logged in
│
└── pages/
    ├── BrowsePage.jsx        ← / — recipe grid with search and filters
    ├── RecipeDetailPage.jsx  ← /recipe/:recipeId
    ├── LoginPage.jsx         ← /login
    ├── SignupPage.jsx        ← /signup
    ├── SavedPage.jsx         ← /saved (requires login)
    ├── ShoppingPage.jsx      ← /shopping (requires login)
    └── NoteEditorPage.jsx    ← /notes/:recipeId (requires login)
```

---

## Routes

| URL | Page | Login Required |
|---|---|---|
| `/` | Browse all recipes | No |
| `/recipe/:recipeId` | Recipe detail | No (save/shopping/notes buttons require login) |
| `/login` | Login form | No |
| `/signup` | Signup form | No |
| `/saved` | Your saved recipes | Yes |
| `/shopping` | Your shopping list | Yes |
| `/notes/:recipeId` | Note editor for a recipe | Yes |

---

## How Data Flows

Pages never touch `localStorage` directly. They call service functions, which handle all storage.

```
Page component
  → calls service function (e.g. getRecipes())
    → service reads from mock data array or localStorage
      → returns data to the page
```

When the real backend is ready:
```
Page component
  → calls same service function (no change here)
    → service calls fetch('/api/...') instead of mock data
      → returns the same shape of data
```

---

## Mock Mode vs Backend Integration Mode

Right now the app runs entirely on mock data and localStorage. Here's what changes when you wire the real Spring Boot API:

| File | What to change |
|---|---|
| `services/recipeService.js` | Replace `MOCK_RECIPES` array lookups with `fetch('/api/recipes')` and `fetch('/api/recipes/:id')` |
| `services/authService.js` | Replace localStorage login/signup with `fetch('/api/auth/login')` and `fetch('/api/auth/signup')` |
| `services/userDataService.js` | Replace localStorage read/writes with calls to `fetch('/api/users/:userId/saved')`, `/shopping`, `/notes/:recipeId` |
| `data/recipes.js` | No longer needed once `recipeService.js` fetches from the API |
| `data/mockState.js` | No longer needed once all services use the API |

The Vite proxy in `vite.config.js` already routes `/api/*` → `http://localhost:8080`, so you won't need to deal with CORS during development.

---

## Auth

Auth is simulated with `localStorage`:
- Login: checks email/password against mock users
- Signup: creates a new user and stores in `localStorage['ff_registered']`
- Session persists across page refreshes via `localStorage['ff_user']`

Test account: `test@foodfrenzy.com` / `password123`

When the backend is ready, only `services/authService.js` needs to change. Everything else (AuthContext, ProtectedRoute, all pages) stays the same.
