// authService.js - handles login, signup, and session
// talks to POST /api/users/login and POST /api/users/signup on the backend
// session is managed in localStorage since the backend has no session endpoints
//
// note on how signup saves new users:
//   we send the user's info to /api/users/signup, which calls UserService.registerUser()
//   on the backend. that function BCrypt-hashes the password and runs an INSERT into
//   the users table via JDBC. the user is saved there — not here in the frontend.
//   we just store the returned user object in localStorage to keep the session alive.

const API_BASE = 'http://localhost:8080';
const USER_KEY = 'ff_user';

// returns the logged-in user object or null
export function getCurrentUser() {
  const stored = localStorage.getItem(USER_KEY);
  return stored ? JSON.parse(stored) : null;
}

// tries to log in — returns { success: true, user } or { success: false, error }
// backend returns the User object on success, or a plain string on failure
export async function login(email, password) {
  const res = await fetch(`${API_BASE}/api/users/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });

  const data = await res.json();

  // backend returns a string like "Invalid email or password" on failure
  if (!res.ok || typeof data === 'string') {
    return { success: false, error: 'Invalid email or password.' };
  }

  // store session without the password (backend already strips it before responding)
  const sessionUser = { userId: data.userId, name: data.name, email: data.email };
  localStorage.setItem(USER_KEY, JSON.stringify(sessionUser));
  return { success: true, user: sessionUser };
}

// signs up a new account and logs in automatically
// returns { success: true, user } or { success: false, error }
//
// the actual INSERT into the users table happens on the backend in UserService.registerUser()
// this function just sends the data and stores the returned user in localStorage
export async function signup(name, email, password) {
  const res = await fetch(`${API_BASE}/api/users/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password }),
  });

  const data = await res.json();

  // backend returns a string like "Email already exists" on failure
  if (!res.ok || typeof data === 'string') {
    return { success: false, error: data || 'Signup failed.' };
  }

  const sessionUser = { userId: data.userId, name: data.name, email: data.email };
  localStorage.setItem(USER_KEY, JSON.stringify(sessionUser));
  return { success: true, user: sessionUser };
}

// logs out — just clears the session from localStorage
// the backend has no logout endpoint since it doesn't manage sessions server-side
export function logout() {
  localStorage.removeItem(USER_KEY);
}
