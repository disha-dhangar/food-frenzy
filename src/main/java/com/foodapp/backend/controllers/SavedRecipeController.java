package com.foodapp.backend.controllers;

import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.*;

import com.foodapp.backend.entities.Recipe;
import com.foodapp.backend.services.SavedService;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/saved_recipes")
@CrossOrigin(origins = "*")
public class SavedRecipeController {

    private final SavedService savedService;

    public SavedRecipeController(SavedService savedService) {
        this.savedService = savedService;
    }

    // Returns all saved recipe IDs for a user as a list of { userId, recipeId } objects
    @GetMapping("/{userId}")
    public List<Recipe> getSavedRecipes(@PathVariable Integer userId) {
        return savedService.getSavedRecipes(userId);
   
    }

    @PostMapping
    public String saveRecipe(@RequestBody Map<String, Integer> body) {
        Integer userId = body.get("userId");
        Integer recipeId = body.get("recipeId");

        return savedService.saveRecipe(userId, recipeId);
    }

    @DeleteMapping("/{userId}/{recipeId}")
    public ResponseEntity<String> deleteSavedRecipe(@PathVariable Integer userId,
                                                   @PathVariable Integer recipeId) {
      String s = savedService.removeSave(userId, recipeId);
      return ResponseEntity.ok(s);
    }
}


// //OLD
// import org.springframework.jdbc.core.JdbcTemplate;
// import org.springframework.web.bind.annotation.*;




// import java.util.List;
// import java.util.Map;


// @@ -12,46 +15,34 @@ import java.util.Map;
// @CrossOrigin(origins = "*")
// public class SavedRecipeController {

//     private final JdbcTemplate jdbcTemplate;

//     public SavedRecipeController(JdbcTemplate jdbcTemplate) {
//         this.jdbcTemplate = jdbcTemplate;
//     }

//     // Returns all saved recipe IDs for a user as a list of { userId, recipeId } objects
//     @GetMapping("/{userId}")
//     public List<Map<String, Object>> getSavedRecipes(@PathVariable Integer userId) {
//         return jdbcTemplate.queryForList(
//             "SELECT user_id AS userId, recipe_id AS recipeId FROM saved_recipes WHERE user_id = ?",
//             userId
//         );

//     }

//     // Saves a recipe for a user — expects { "userId": 1, "recipeId": 2 }
//     @PostMapping
//     public ResponseEntity<Object> saveRecipe(@RequestBody Map<String, Integer> body) {
//         Integer userId = body.get("userId");
//         Integer recipeId = body.get("recipeId");

//         if (userId == null || recipeId == null) {
//             return ResponseEntity.badRequest().body("userId and recipeId are required");
//         }

//         jdbcTemplate.update(
//             "INSERT INTO saved_recipes (user_id, recipe_id) VALUES (?, ?)",
//             userId, recipeId
//         );

//         return ResponseEntity.ok(Map.of("userId", userId, "recipeId", recipeId));
//     }

//     @DeleteMapping("/{userId}/{recipeId}")
//     public ResponseEntity<Void> deleteSavedRecipe(@PathVariable Integer userId,
//                                                    @PathVariable Integer recipeId) {
//         jdbcTemplate.update(
//             "DELETE FROM saved_recipes WHERE user_id = ? AND recipe_id = ?",
//             userId, recipeId
//         );
//         return ResponseEntity.ok().build();
//     }
// }