// ProtectedRoute.jsx — redirects to /login if the user is not logged in
// Works with: context/AuthContext.jsx, App.jsx
// No backend changes needed — this is purely a frontend routing guard
import React from "react";
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children }) {
  const { currentUser } = useAuth();

  // If not logged in, send them to the login page
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
