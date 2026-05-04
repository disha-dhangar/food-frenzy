// ShoppingPage.jsx — shopping list for the logged-in user
// Works with: userDataService.js, recipeService.js, App.css
// Backend integration: getShoppingItems, addShoppingItem, updateShoppingItem, deleteShoppingItem
//   in userDataService.js will call the real API

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getShoppingItems, addShoppingItem, updateShoppingItem, deleteShoppingItem } from '../services/userDataService';
import { getRecipes } from '../services/recipeService';
import { useAuth } from '../context/AuthContext';

// Ingredients from the DB look like "2 cups Olive Oil" or "1 tbsp Olive Oil" —
// the quantity is baked into the name string. This strips the leading amount + unit
// so we can group by just the ingredient name.
function extractIngredientName(str) {
  let s = str.trim();
  // strip "Ingredient 1:" / "Ingredient 2 -" label prefixes (mirrors step label fix in recipeService)
  s = s.replace(/^ingredient\s*\d+\s*[-:]\s*/i, '').trim();
  // remove parenthetical measurements anywhere in the leading portion e.g. "(10 oz.)" or "(2 lbs)"
  s = s.replace(/\(\s*[\d\s\/.]+\s*(?:oz|g|kg|ml|lbs?|cups?|tsp|tbsp)\.?\s*\)/gi, '').trim();
  // remove leading numbers, fractions, decimals, and ranges like "6 to 8"
  s = s.replace(/^[\d\s\/.\-]+(?:to\s+\d+\s+)?\s*/i, '');
  // remove a leading unit word
  s = s.replace(/^(oz|pkg|tsp|tbsp|tblsp|tbp|tbs|cups?|bunch(?:es)?|lbs?|kg|g(?!\w)|ml|cloves?|handful|large|medium|small|sticks?|leaves?|skinned|chopped|grated\s+zest(?:\s+of\s+\d+)?|to\s+serve)\.?\s+/i, '');
  return s.trim() || str.trim();
}

// Returns the leading quantity/unit prefix — the part before the ingredient name.
// e.g. "2 cups Olive Oil" → "2 cups"
function extractQtyPrefix(str) {
  const name = extractIngredientName(str);
  const idx = str.toLowerCase().indexOf(name.toLowerCase());
  return idx > 0 ? str.slice(0, idx).trim() : '';
}

// Groups items by base ingredient name. Same ingredient from different recipes
// gets one row: quantities listed separately, all source recipes shown as links.
function aggregateItems(items, allRecipes) {
  const groups = {};

  items.forEach((item) => {
    const baseName = extractIngredientName(item.name);
    const key      = baseName.toLowerCase();

    if (!groups[key]) {
      groups[key] = {
        name: baseName,
        quantities: [],
        itemIds: [],
        recipeMap: {},
      };
    }

    // prefer the stored quantity field; fall back to extracting from name for older items
    const qty = (item.quantity && item.quantity.trim()) ? item.quantity.trim() : extractQtyPrefix(item.name);
    if (qty) groups[key].quantities.push(qty);
    groups[key].itemIds.push(item.itemId);

    if (item.recipeId) {
      const match = allRecipes.find((r) => r.recipeId === item.recipeId);
      if (match) groups[key].recipeMap[match.recipeId] = { id: match.recipeId, title: match.title };
    }
  });

  return Object.values(groups).map((g) => {
    const allChecked = g.itemIds.every((id) =>
      items.find((i) => i.itemId === id)?.checked
    );
    return {
      name: g.name,
      displayQty: g.quantities.join(', '),
      itemIds: g.itemIds,
      recipes: Object.values(g.recipeMap),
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
      await deleteShoppingItem(itemId);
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

  // Get the distinct set of recipes that appear in the list, with IDs for linking
  const recipesInList = Object.values(
    items
      .filter((i) => i.recipeId)
      .reduce((acc, i) => {
        const match = allRecipes.find((r) => r.recipeId === i.recipeId);
        if (match && !acc[match.recipeId]) acc[match.recipeId] = { id: match.recipeId, title: match.title };
        return acc;
      }, {})
  );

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
            {recipesInList.map((r) => (
              <Link key={r.id} to={`/recipe/${r.id}`} className="tag" style={{ textDecoration: 'none' }}>{r.title}</Link>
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
                {/* Show which recipes this ingredient came from as clickable links */}
                {group.recipes.length > 0 && (
                  <span className="shopping-item-source">
                    from:{' '}
                    {group.recipes.map((r, i) => (
                      <span key={r.id}>
                        <Link to={`/recipe/${r.id}`}>{r.title}</Link>
                        {i < group.recipes.length - 1 ? ', ' : ''}
                      </span>
                    ))}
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
