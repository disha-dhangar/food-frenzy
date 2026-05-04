package com.foodapp.backend.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

import com.foodapp.backend.entities.Recipe;
import com.foodapp.backend.entities.Saved;

@Service
public class SavedService {
    private final JdbcTemplate jdbcTemplate;
    // private final int user_id;
    // private final int recipe_id;

    @Autowired
    public SavedService(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
        // this.user_id = userId;
        // this.recipe_id = recipeId;
    }

    public String saveRecipe(int userId, int recipeId) {

        int row = jdbcTemplate.update(
                "INSERT INTO saved_recipes (userId, recipeId) VALUES (?, ?)",
                userId,
                recipeId);

        return ("saved");
    }// save

    public List<Recipe> getSavedRecipes(int userId) {
        String sql = "SELECT * FROM recipes JOIN saved_recipes ON saved_recipes.recipe_id = recipes.recipe_id WHERE saved_recipes.userId =?";

        // Select from recipies, saved recipies where savedrecipies.recipieID =
        // recipie.recipie ID && saved.userID = (input)

        // return null;
       
return jdbcTemplate.query(

 sql, (resSet, counter) -> {
Recipe newRecipe = new Recipe();

newRecipe.setName(resSet.getString("name"));
newRecipe.setRecipeId(resSet.getInt("recipe_id"));
newRecipe.setArea(resSet.getString("area"));
newRecipe.setCategory(resSet.getString("category"));
newRecipe.setIngredients(resSet.getString("ingredients"));
newRecipe.setSteps(resSet.getString("steps"));


return newRecipe;
 }, userId);

    }

    public String removeSave(int userId, int recipeId) {



        if (isSaved(userId, recipeId ) == true){
        String sql = "DELETE FROM saved_recipes WHERE saved_recipes.userId =? AND saved_recipes.recipeId = ?";

        try {
           int row= jdbcTemplate.update(

                    sql, userId);
                    if(row >0) {
                        return "removed";

                    }
        } catch (Exception e) {
            return "notremoved";
        }

        return "removed";

    }
     return "notremoved";
    }
    
    public boolean isSaved(int userId, int recipeId) {

        String sql = "SELECT 1 from saved_recipes WHERE EXISTS (SELECT 1 FROM saved_recipes WHERE saved_recipes.userId = ? AND saved_recipes.recipeId = ?)";

        int savedExists = 0;
    
        try{
             savedExists = jdbcTemplate.queryForObject(
                sql, int.class, userId, recipeId
             );

             return (savedExists == 1);

        } catch (Exception e) {
            return false;
    }
}
}
