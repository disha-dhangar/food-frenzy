import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getSavedRecipes, getShoppingItems } from '../services/userDataService';

export default function ProfilePage() {
  const { currentUser, logout } = useAuth();
  const [savedRecipes, setSavedRecipes] = useState([]);
  const [shoppingItems, setShoppingItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!currentUser) return;
    Promise.all([
      getSavedRecipes(currentUser.userId),
      getShoppingItems(currentUser.userId),
    ]).then(([saved, shopping]) => {
      setSavedRecipes(saved);
      setShoppingItems(shopping);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [currentUser]);

  if (!currentUser) return <div className="page"><p>Not logged in.</p></div>;

  const name = currentUser.name || 'User';
  const initials = name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);
  const uncheckedCount = shoppingItems.filter((i) => !i.checked).length;

  return (
    <div className="page">

      <div className="profile-card">
        <div className="profile-avatar">{initials}</div>
        <div className="profile-info">
          <h1 className="profile-name">{name}</h1>
          <p className="profile-email">{currentUser.email}</p>
        </div>
        <button className="btn-secondary profile-logout" onClick={logout}>Log Out</button>
      </div>

      <div className="profile-stats">
        <div className="profile-stat">
          <span className="stat-value">{loading ? '—' : savedRecipes.length}</span>
          <span className="stat-label">Saved Recipes</span>
        </div>
        <div className="profile-stat">
          <span className="stat-value">{loading ? '—' : shoppingItems.length}</span>
          <span className="stat-label">Shopping Items</span>
        </div>
        <div className="profile-stat">
          <span className="stat-value">{loading ? '—' : uncheckedCount}</span>
          <span className="stat-label">Items Remaining</span>
        </div>
      </div>

      <div className="profile-sections">

        <div className="profile-section">
          <div className="profile-section-header">
            <h2>Saved Recipes</h2>
            <Link to="/saved" className="profile-section-link">View all →</Link>
          </div>
          {loading ? <p className="results-count">Loading...</p> : (
            savedRecipes.length === 0
              ? <div className="empty-state"><p>No saved recipes yet.</p><Link to="/"><button className="btn-primary">Browse Recipes</button></Link></div>
              : <p className="results-count">You have {savedRecipes.length} saved recipe{savedRecipes.length !== 1 ? 's' : ''}. <Link to="/saved">View them →</Link></p>
          )}
        </div>

        <div className="profile-section">
          <div className="profile-section-header">
            <h2>Shopping List</h2>
            <Link to="/shopping" className="profile-section-link">View all →</Link>
          </div>
          {loading ? <p className="results-count">Loading...</p> : (
            shoppingItems.length === 0
              ? <div className="empty-state"><p>Your shopping list is empty.</p><Link to="/shopping"><button className="btn-primary">Go to Shopping List</button></Link></div>
              : (
                <ul className="profile-shopping-preview">
                  {shoppingItems.slice(0, 5).map((item) => (
                    <li key={item.itemId} className={`profile-shopping-item ${item.checked ? 'checked' : ''}`}>
                      <span className="profile-shopping-name">{item.name}</span>
                      {item.quantity && <span className="profile-shopping-qty">{item.quantity}</span>}
                    </li>
                  ))}
                  {shoppingItems.length > 5 && <li className="profile-shopping-more"><Link to="/shopping">+ {shoppingItems.length - 5} more items</Link></li>}
                </ul>
              )
          )}
        </div>

        <div className="profile-section">
          <div className="profile-section-header"><h2>Recipe Notes</h2></div>
          <p className="results-count">Notes are saved per recipe. <Link to="/saved">Go to a saved recipe</Link> to view or edit notes.</p>
        </div>

      </div>
    </div>
  );
}
