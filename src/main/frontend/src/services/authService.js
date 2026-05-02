// authService.js - handles login, signup, and session
// Login:  POST /api/users/login  → returns user object { userId, name, email }
// Signup: POST /api/users/signup → returns user object

const USER_KEY = 'ff_user';

// returns the logged-in user from localStorage, or null
export function getCurrentUser() {
  const stored = localStorage.getItem(USER_KEY);
  return stored ? JSON.parse(stored) : null;
}

// login with email + password — calls real backend with BCrypt check
export async function login(email, password) {
  try {
    const res = await fetch('/api/users/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (!res.ok || typeof data === 'string') {
      return { success: false, error: data || 'Invalid email or password.' };
    }

    const sessionUser = { userId: data.userId, name: data.name, email: data.email };
    localStorage.setItem(USER_KEY, JSON.stringify(sessionUser));
    return { success: true, user: sessionUser };

  } catch {
    return { success: false, error: 'Could not connect to server.' };
  }
}

// signup with name, email, password — calls real backend
export async function signup(name, email, password) {
  try {
    const res = await fetch('/api/users/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();

    if (!res.ok || typeof data === 'string') {
      return { success: false, error: data || 'Signup failed.' };
    }

    const sessionUser = { userId: data.userId, name: data.name, email: data.email };
    localStorage.setItem(USER_KEY, JSON.stringify(sessionUser));
    return { success: true, user: sessionUser };

  } catch {
    return { success: false, error: 'Could not connect to server.' };
  }
}

// logs the user out
export function logout() {
  localStorage.removeItem(USER_KEY);
}
