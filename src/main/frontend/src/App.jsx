// App.jsx — sets up routing and wraps the app in the auth context
// Works with: context/AuthContext.jsx, components/Navbar.jsx, all page components
// Backend integration: no changes needed here; update services instead

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

import BrowsePage       from './pages/BrowsePage';
import RecipeDetailPage from './pages/RecipeDetailPage';
import LoginPage        from './pages/LoginPage';
import SignupPage       from './pages/SignupPage';
import SavedPage        from './pages/SavedPage';
import ShoppingPage     from './pages/ShoppingPage';
import NoteEditorPage   from './pages/NoteEditorPage';
import ProfilePage      from './pages/ProfilePage';

import './App.css';

export default function App() {
  return (
    // AuthProvider must wrap BrowserRouter so ProtectedRoute can access auth state
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/"                  element={<BrowsePage />} />
          <Route path="/recipe/:recipeId"  element={<RecipeDetailPage />} />
          <Route path="/login"             element={<LoginPage />} />
          <Route path="/signup"            element={<SignupPage />} />

          {/* These pages require the user to be logged in */}
          <Route path="/saved"     element={<ProtectedRoute><SavedPage /></ProtectedRoute>} />
          <Route path="/shopping"  element={<ProtectedRoute><ShoppingPage /></ProtectedRoute>} />
          <Route path="/notes/:recipeId" element={<ProtectedRoute><NoteEditorPage /></ProtectedRoute>} />
          <Route path="/profile" element={<ProfilePage />} />

          {/* Catch-all: redirect unknown routes to browse */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
