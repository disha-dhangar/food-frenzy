-- Purpose: Add a new saved recipe
-- URL: http://localhost:8080/recipe/
INSERT INTO saved_recipes (user_id, recipe_id) VALUES (?, ?);


-- Purpose: Retrieves all saved recipes for a specific user
-- URL: http://localhost:8080/saved
SELECT r.recipe_id, r.name, r.area, r.category, r.ingredients, r.steps
FROM saved_recipes sr
JOIN recipes r ON sr.recipe_id = r.recipe_id
WHERE sr.user_id = ?;

-- Purpose: Removes a recipe from a user's saved recipes list
-- URL: /users/{userId}/saved-recipes/{recipeId}
DELETE FROM saved_recipes WHERE user_id = ? AND recipe_id = ?;

-- Purpose: Checks if a specific recipe is already saved by a user
-- URL: http://localhost:8080/saved
SELECT COUNT(*) FROM saved_recipes WHERE user_id = ? AND recipe_id = ?;

-- Purpose: Counts total number of saved recipes for a user
-- URL: http://localhost:8080/saved
SELECT COUNT(*) FROM saved_recipes WHERE user_id = ?;

-- Purpose: Gets count of recipes by category
-- URL: http://localhost:8080/
SELECT category, COUNT(*) AS count
FROM recipes
GROUP BY category
ORDER BY count DESC;

-- Purpose: Checks if a user with the given email already exists
-- URL: http://localhost:8080/signup
SELECT COUNT(*) FROM users WHERE email = ?;

-- Purpose: Inserts a new user into the database with hashed password
-- URL: http://localhost:8080/signup
INSERT INTO users (name, email, password) VALUES (?, ?, ?);

-- Purpose: Retrieves stored hashed password for authentication
-- URL: http://localhost:8080/login
SELECT password FROM users WHERE email = ?;