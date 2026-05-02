// Navbar.jsx — top navigation bar shown on every page
// Works with: context/AuthContext.jsx, App.css
// No backend changes needed — reads auth state from context
import React from "react";
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { currentUser, logout } = useAuth();

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">🍴 Food Frenzy</Link>

      <div className="navbar-links">
        <NavLink to="/">Browse</NavLink>
        {/* only show these links if the user is logged in */}
        {currentUser && <NavLink to="/saved">Saved</NavLink>}
        {currentUser && <NavLink to="/shopping">Shopping List</NavLink>}
      </div>

      <div className="navbar-auth">
        {currentUser ? (
          <>
            <span className="navbar-username">Hi, {currentUser.name.split(' ')[0]}</span>
            <button className="btn-nav" onClick={logout}>Log Out</button>
          </>
        ) : (
          <>
            <Link to="/login"><button className="btn-nav">Log In</button></Link>
            <Link to="/signup"><button className="btn-nav-primary">Sign Up</button></Link>
          </>
        )}
      </div>
    </nav>
  );
}
