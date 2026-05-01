// authService.js - handles login, signup, and session stuff
// currently uses the fake users from data/mockState.js + localStorage to simulate auth
// used by: context/AuthContext.jsx (which every page goes through)
//
// to connect to the real backend, replace each function body with a fetch() call
// the exact calls are shown in the comments above each function

import { MOCK_USERS } from '../data/mockState'; // remove this when the backend is connected

// where we store the logged-in user in localStorage (mock mode only)
const USER_KEY = 'ff_user';
// users who signed up during this browser session (mock mode only)
const REGISTERED_KEY = 'ff_registered';


// returns the logged-in user object, or null if no one is logged in
// real version: const res = await fetch('/api/auth/me', { credentials: 'include' });
//               if (!res.ok) return null;
//               return res.json();
export function getCurrentUser() {
  const stored = localStorage.getItem(USER_KEY);
  return stored ? JSON.parse(stored) : null;
}


// tries to log in - returns { success: true, user } or { success: false, error }
// checks mock users first, then anyone who signed up this session
// real version: const res = await fetch('/api/auth/login', {
//                 method: 'POST',
//                 headers: { 'Content-Type': 'application/json' },
//                 body: JSON.stringify({ email, password }),
//               });
//               if (!res.ok) return { success: false, error: 'Invalid email or password.' };
//               return { success: true, user: await res.json() };
export function login(email, password) {
  const registered = getRegisteredUsers();
  const allUsers = [...MOCK_USERS, ...registered];

  const user = allUsers.find((u) => u.email === email && u.password === password);

  if (!user) {
    return { success: false, error: "Invalid email or password." };
  }

  // save to localStorage without the password
  const sessionUser = { userId: user.userId, name: user.name, email: user.email };
  localStorage.setItem(USER_KEY, JSON.stringify(sessionUser));
  return { success: true, user: sessionUser };
}


// creates a new account and logs them in automatically
// returns { success: true, user } or { success: false, error } if the email's taken
// real version: const res = await fetch('/api/auth/signup', {
//                 method: 'POST',
//                 headers: { 'Content-Type': 'application/json' },
//                 body: JSON.stringify({ name, email, password }),
//               });
//               if (!res.ok) return { success: false, error: (await res.json()).message };
//               return { success: true, user: await res.json() };
export function signup(name, email, password) {
  const registered = getRegisteredUsers();
  const allUsers = [...MOCK_USERS, ...registered];

  if (allUsers.find((u) => u.email === email)) {
    return { success: false, error: "An account with that email already exists." };
  }

  const newUser = { userId: `user-${Date.now()}`, name, email, password };
  registered.push(newUser);
  localStorage.setItem(REGISTERED_KEY, JSON.stringify(registered));

  const sessionUser = { userId: newUser.userId, name: newUser.name, email: newUser.email };
  localStorage.setItem(USER_KEY, JSON.stringify(sessionUser));
  return { success: true, user: sessionUser };
}


// logs the user out
// real version: await fetch('/api/auth/logout', { method: 'POST' });
export function logout() {
  localStorage.removeItem(USER_KEY);
}


// helper - gets users who signed up during this browser session (mock mode only)
// this whole function can be deleted when the backend is connected
function getRegisteredUsers() {
  const stored = localStorage.getItem(REGISTERED_KEY);
  return stored ? JSON.parse(stored) : [];
}
