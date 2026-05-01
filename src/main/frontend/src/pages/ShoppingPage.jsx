// ShoppingPage.jsx — shopping list for the logged-in user
// Works with: userDataService.js, recipeService.js, App.css
// Backend integration: getShoppingItems, addShoppingItem, updateShoppingItem, deleteShoppingItem
//   in userDataService.js will call the real API

import { useState, useEffect } from 'react';
import { getShoppingItems, addShoppingItem, updateShoppingItem, deleteShoppingItem } from '../services/userDataService';
import { getRecipes } from '../services/recipeService';
import { useAuth } from '../context/AuthContext';

// Parse a quantity string like "2 cups" or "200g" into { amount, unit }
// Returns null for amount if it can't be parsed as a number
function parseQuantity(str) {
  if (!str || !str.trim()) return { amount: null, unit: '' };
  const match = str.trim().match(/^([0-9.\/]+)\s*(.*)$/);
  if (!match) return { amount: null, unit: str.trim() };
  // Handle simple fractions like "1/2"
  const rawAmount = match[1].includes('/')
    ? match[1].split('/').reduce((a, b) => parseFloat(a) / parseFloat(b))
    : parseFloat(match[1]);
  return { amount: rawAmount, unit: match[2].trim().toLowerCase() };
}

// Format a number for display — drop unnecessary decimal places
function formatAmount(n) {
  if (n === null) return '';
  return Number.isInteger(n) ? String(n) : parseFloat(n.toFixed(2)).toString();
}

// Aggregate a flat list of shopping items into combined groups.
// Items with the same name + unit get merged and their amounts are summed.
// Returns an array of group objects for display.
function aggregateItems(items, allRecipes) {
  const groups = {};

  items.forEach((item) => {
    const { amount, unit } = parseQuantity(item.quantity);
    // Group key: lowercase name + unit so "2 cups flour" and "1 cup flour" combine
    const key = `${item.name.toLowerCase().trim()}__${unit}`;

    if (!groups[key]) {
      groups[key] = {
        name: item.name,
        unit,
        totalAmount: 0,
        hasAmount: false,
        itemIds: [],       // all underlying item IDs in this group
        recipeIds: new Set(),
      };
    }

    if (amount !== null) {
      groups[key].totalAmount += amount;
      groups[key].hasAmount = true;
    }
    groups[key].itemIds.push(item.itemId);
    if (item.recipeId) groups[key].recipeIds.add(item.recipeId);
  });

  // Build the final display-ready list from the groups
  return Object.values(groups).map((g) => {
    const recipeNames = [...g.recipeIds]
      .map((id) => allRecipes.find((r) => r.recipeId === id)?.title)
      .filter(Boolean);

    // Format the quantity string: "3 cups" or just "handful" if no numeric amount
    const displayQty = g.hasAmount
      ? `${formatAmount(g.totalAmount)}${g.unit ? ' ' + g.unit : ''}`
      : g.unit || '';

    // Group is checked only when ALL underlying items are checked
    const allChecked = g.itemIds.every((id) =>
      items.find((i) => i.itemId === id)?.checked
    );

    return {
      name: g.name,
      displayQty,
      itemIds: g.itemIds,
      recipeNames,
      allChecked,
    };
  });
}

export default function ShoppingPage() {
  const { currentUser } = useAuth();
  const [items, setItems]       = useState([]);
  const [allRecipes, setAllRecipes] = useState([]);
  const [newName, setNewName]   = useState('');

  // Load shopping items and all recipes so we can show recipe names
  useEffect(() => {
    getShoppingItems(currentUser.userId).then(setItems);
    getRecipes().then(setAllRecipes);
  }, [currentUser.userId]);

  async function handleAdd(e) {
    e.preventDefault();
    if (!newName.trim()) return;
    const item = await addShoppingItem(currentUser.userId, { name: newName.trim() });
    setItems((prev) => [...prev, item]);
    setNewName('');
  }

  // Toggle all underlying items in a group checked/unchecked
  async function handleToggleGroup(group) {
    const newChecked = !group.allChecked;
    const updated = [];
    for (const itemId of group.itemIds) {
      const result = await updateShoppingItem(currentUser.userId, itemId, { checked: newChecked });
      updated.push(result);
    }
    setItems((prev) =>
      prev.map((i) => {
        const match = updated.find((u) => u.itemId === i.itemId);
        return match || i;
      })
    );
  }

  // Delete all underlying items in a group
  async function handleDeleteGroup(group) {
    for (const itemId of group.itemIds) {
      await deleteShoppingItem(currentUser.userId, itemId);
    }
    setItems((prev) => prev.filter((i) => !group.itemIds.includes(i.itemId)));
  }

  // Remove all items that are fully checked
  async function handleClearChecked() {
    const checkedIds = items.filter((i) => i.checked).map((i) => i.itemId);
    for (const id of checkedIds) {
      await deleteShoppingItem(currentUser.userId, id);
    }
    setItems((prev) => prev.filter((i) => !i.checked));
  }

  // Build aggregated groups for display
  const aggregated = aggregateItems(items, allRecipes);
  const hasChecked = items.some((i) => i.checked);
  const remaining  = aggregated.filter((g) => !g.allChecked).length;

  // Get the distinct set of recipe names that appear in the list
  const recipesInList = [...new Set(
    items
      .filter((i) => i.recipeId)
      .map((i) => allRecipes.find((r) => r.recipeId === i.recipeId)?.title)
      .filter(Boolean)
  )];

  return (
    <div className="page">
      <div className="page-header">
        <h1>Shopping List</h1>
        <p>{remaining} ingredient{remaining !== 1 ? 's' : ''} remaining</p>
      </div>

      {/* Show which recipes are contributing items */}
      {recipesInList.length > 0 && (
        <div className="recipes-in-list">
          <span className="recipes-in-list-label">Recipes in this list:</span>
          <div className="recipes-in-list-tags">
            {recipesInList.map((name) => (
              <span key={name} className="tag">{name}</span>
            ))}
          </div>
        </div>
      )}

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

      {aggregated.length === 0 ? (
        <div className="empty-state">
          <p>Your shopping list is empty.</p>
          <p style={{ fontSize: '0.88rem' }}>
            Visit a recipe and click "Add to Shopping List" to add ingredients here.
          </p>
        </div>
      ) : (
        <>
          <p className="shopping-section-label">Ingredients</p>

          {aggregated.map((group, i) => (
            <div key={i} className={`shopping-item ${group.allChecked ? 'checked' : ''}`}>
              <input
                type="checkbox"
                checked={group.allChecked}
                onChange={() => handleToggleGroup(group)}
              />
              <div className="shopping-item-info">
                <span className="shopping-item-name">{group.name}</span>
                {/* Show which recipes this ingredient came from */}
                {group.recipeNames.length > 0 && (
                  <span className="shopping-item-source">
                    from: {group.recipeNames.join(', ')}
                  </span>
                )}
              </div>
              {group.displayQty && (
                <span className="shopping-item-qty">{group.displayQty}</span>
              )}
              <button
                className="shopping-item-delete"
                onClick={() => handleDeleteGroup(group)}
              >
                ✕
              </button>
            </div>
          ))}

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
