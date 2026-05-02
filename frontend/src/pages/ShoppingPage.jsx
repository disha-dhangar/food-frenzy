// ShoppingPage.jsx — shopping list for the logged-in user
// Works with: userDataService.js, App.css
// Backend integration: all functions called here (getShoppingItems, etc.) will be updated in userDataService.js
import React from "react";
import { useState, useEffect } from 'react';
import { getShoppingItems, addShoppingItem, updateShoppingItem, deleteShoppingItem } from '../services/userDataService';
import { useAuth } from '../context/AuthContext';

export default function ShoppingPage() {
  const { currentUser } = useAuth();
  const [items, setItems]   = useState([]);
  const [newName, setNewName] = useState('');

  // Load all shopping items for this user when the page mounts
  useEffect(() => {
    getShoppingItems(currentUser.userId).then(setItems);
  }, [currentUser.userId]);

  async function handleAdd(e) {
    e.preventDefault();
    if (!newName.trim()) return;
    const item = await addShoppingItem(currentUser.userId, { name: newName.trim() });
    setItems((prev) => [...prev, item]);
    setNewName('');
  }

  async function handleToggleCheck(item) {
    const updated = await updateShoppingItem(currentUser.userId, item.itemId, {
      checked: !item.checked,
    });
    setItems((prev) => prev.map((i) => (i.itemId === updated.itemId ? updated : i)));
  }

  async function handleDelete(itemId) {
    await deleteShoppingItem(currentUser.userId, itemId);
    setItems((prev) => prev.filter((i) => i.itemId !== itemId));
  }

  // Remove all checked items at once
  async function handleClearChecked() {
    const checkedIds = items.filter((i) => i.checked).map((i) => i.itemId);
    for (const id of checkedIds) {
      await deleteShoppingItem(currentUser.userId, id);
    }
    setItems((prev) => prev.filter((i) => !i.checked));
  }

  // Split items into two groups: ones added from a recipe vs manually typed
  const fromRecipes = items.filter((i) => i.recipeId !== null);
  const manual      = items.filter((i) => i.recipeId === null);
  const hasChecked  = items.some((i) => i.checked);

  function ShoppingItem({ item }) {
    return (
      <div className={`shopping-item ${item.checked ? 'checked' : ''}`}>
        <input
          type="checkbox"
          checked={item.checked}
          onChange={() => handleToggleCheck(item)}
        />
        <span className="shopping-item-name">{item.name}</span>
        {item.quantity && <span className="shopping-item-qty">{item.quantity}</span>}
        <button className="shopping-item-delete" onClick={() => handleDelete(item.itemId)}>
          ✕
        </button>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>Shopping List</h1>
        <p>{items.filter((i) => !i.checked).length} item{items.filter((i) => !i.checked).length !== 1 ? 's' : ''} remaining</p>
      </div>

      {/* Add a custom item manually */}
      <form className="shopping-add" onSubmit={handleAdd}>
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="Add an item..."
        />
        <button type="submit" className="btn-primary">Add</button>
      </form>

      {items.length === 0 ? (
        <div className="empty-state">
          <p>Your shopping list is empty.</p>
          <p style={{ fontSize: '0.88rem' }}>
            Visit a recipe and click "Add to Shopping List" to add ingredients here.
          </p>
        </div>
      ) : (
        <>
          {/* Items that came from a recipe */}
          {fromRecipes.length > 0 && (
            <>
              <p className="shopping-section-label">From Recipes</p>
              {fromRecipes.map((item) => <ShoppingItem key={item.itemId} item={item} />)}
            </>
          )}

          {/* Manually added items */}
          {manual.length > 0 && (
            <>
              <p className="shopping-section-label">Other Items</p>
              {manual.map((item) => <ShoppingItem key={item.itemId} item={item} />)}
            </>
          )}

          {/* Only show this button if there's something to clear */}
          {hasChecked && (
            <button className="shopping-clear" onClick={handleClearChecked}>
              Clear checked items
            </button>
          )}
        </>
      )}
    </div>
  );
}
