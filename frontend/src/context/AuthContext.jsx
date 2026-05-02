// AuthContext.jsx — provides login/logout/signup state to the whole app
// Works with: services/authService.js, components/ProtectedRoute.jsx, components/Navbar.jsx
// Backend integration: authService.js is the only file that needs to change for real API auth
import React from "react";
import { createContext, useContext, useState } from 'react';
import * as authService from '../services/authService';

const AuthContext = createContext(null);

// Wrap the whole app in this so any component can call useAuth()
export function AuthProvider({ children }) {
  // Initialize from localStorage so the user stays logged in after a page refresh
  const [currentUser, setCurrentUser] = useState(() => authService.getCurrentUser());

  // Logs in with email and password. Returns { success, error } so the page can show errors.
  function login(email, password) {
    const result = authService.login(email, password);
    if (result.success) setCurrentUser(result.user);
    return result;
  }

  // Creates a new account and auto-logs in. Returns { success, error }.
  function signup(name, email, password) {
    const result = authService.signup(name, email, password);
    if (result.success) setCurrentUser(result.user);
    return result;
  }

  // Logs the current user out
  function logout() {
    authService.logout();
    setCurrentUser(null);
  }

  return (
    <AuthContext.Provider value={{ currentUser, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Call this in any component to get { currentUser, login, signup, logout }
export function useAuth() {
  return useContext(AuthContext);
}
