// authService.js — handles login, signup, and session management
// Works with: data/mockState.js, context/AuthContext.jsx
// Backend integration: replace localStorage logic here with fetch('/api/auth/...') calls

import { MOCK_USERS } from '../data/mockState';

// localStorage key for the currently logged-in user
const USER_KEY = 'ff_user';
// localStorage key for users who signed up during this session
const REGISTERED_KEY = 'ff_registered';

// Returns the currently logged-in user object, or null if nobody is logged in
export function getCurrentUser() {
  const stored = localStorage.getItem(USER_KEY);
  return stored ? JSON.parse(stored) : null;
}

// Tries to log in with an email and password.
// Returns { success: true, user } on success, or { success: false, error } on failure.
// Will later call POST /api/auth/login
export function login(email, password) {
  // Check seeded users first, then any users who signed up in this session
  const registered = getRegisteredUsers();
  const allUsers = [...MOCK_USERS, ...registered];

  const user = allUsers.find(
    (u) => u.email === email && u.password === password
  );

  if (!user) {
    return { success: false, error: "Invalid email or password." };
  }

  // Save logged-in user to localStorage (minus password for safety)
  const sessionUser = { userId: user.userId, name: user.name, email: user.email };
  localStorage.setItem(USER_KEY, JSON.stringify(sessionUser));
  return { success: true, user: sessionUser };
}

// Creates a new account and automatically logs in.
// Returns { success: true, user } on success, or { success: false, error } if email is taken.
// Will later call POST /api/auth/signup
export function signup(name, email, password) {
  const registered = getRegisteredUsers();
  const allUsers = [...MOCK_USERS, ...registered];

  // Make sure the email isn't already in use
  if (allUsers.find((u) => u.email === email)) {
    return { success: false, error: "An account with that email already exists." };
  }

  const newUser = {
    userId: `user-${Date.now()}`,
    name,
    email,
    password,
  };

  // Save the new user to localStorage so they can log in again later
  registered.push(newUser);
  localStorage.setItem(REGISTERED_KEY, JSON.stringify(registered));

  // Auto log in
  const sessionUser = { userId: newUser.userId, name: newUser.name, email: newUser.email };
  localStorage.setItem(USER_KEY, JSON.stringify(sessionUser));
  return { success: true, user: sessionUser };
}

// Logs the current user out by clearing their session from localStorage.
// Will later call POST /api/auth/logout
export function logout() {
  localStorage.removeItem(USER_KEY);
}

// Helper: gets the list of users who signed up during this session
function getRegisteredUsers() {
  const stored = localStorage.getItem(REGISTERED_KEY);
  return stored ? JSON.parse(stored) : [];
}
