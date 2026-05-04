package com.foodapp.backend.services;

import java.util.List;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

import com.foodapp.backend.entities.Recipe;

import java.util.Map;

@Service
public class SavedService {
    private final JdbcTemplate jdbcTemplate;

    public SavedService(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public String saveRecipe(int userId, int recipeId) {
        String sql = "INSERT INTO saved_recipes (user_id, recipe_id) VALUES (?, ?)";
        try {
            jdbcTemplate.update(sql, userId, recipeId);
            return "saved";
        } catch (Exception e) {
            return "not saved";
        }
    }

    public List<Recipe> getSavedRecipes(int userId) {
        String sql = """
                SELECT r.recipe_id, r.name, r.area, r.category, r.ingredients, r.steps
                FROM saved_recipes sr
                JOIN recipes r ON sr.recipe_id = r.recipe_id
                WHERE sr.user_id = ?
                """;
        return jdbcTemplate.query(sql, (resSet, counter) -> {
            Recipe newRecipe = new Recipe();
            newRecipe.setRecipeId(resSet.getInt("recipe_id"));
            newRecipe.setName(resSet.getString("name"));
            newRecipe.setArea(resSet.getString("area"));
            newRecipe.setCategory(resSet.getString("category"));
            newRecipe.setIngredients(resSet.getString("ingredients"));
            newRecipe.setSteps(resSet.getString("steps"));
            return newRecipe;
        }, userId);
    }

    public String removeSave(int userId, int recipeId) {
        String sql = "DELETE FROM saved_recipes WHERE user_id = ? AND recipe_id = ?";
        int rows = jdbcTemplate.update(sql, userId, recipeId);
        return rows > 0 ? "removed" : "notremoved";
    }

    public boolean isSaved(int userId, int recipeId) {
        String sql = "SELECT COUNT(*) FROM saved_recipes WHERE user_id = ? AND recipe_id = ?";
        Integer count = jdbcTemplate.queryForObject(sql, Integer.class, userId, recipeId);
        return count != null && count > 0;
    }

    public int countSavedRecipes(int userId) {
        String sql = "SELECT COUNT(*) FROM saved_recipes WHERE user_id = ?";
        Integer count = jdbcTemplate.queryForObject(sql, Integer.class, userId);
        return count == null ? 0 : count;
    }

    public List<Map<String, Object>> getCategoryCounts() {
        String sql = """
            SELECT category, COUNT(*) AS count
            FROM recipes
            GROUP BY category
            ORDER BY count DESC
            """;

        return jdbcTemplate.queryForList(sql);
    }
}
