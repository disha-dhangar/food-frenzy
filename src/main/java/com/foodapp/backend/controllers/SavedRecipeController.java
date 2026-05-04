package com.foodapp.backend.controllers;

import org.springframework.http.ResponseEntity;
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

    // Returns all saved recipe IDs for a user as a list of { userId, recipeId }
    // objects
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
    public ResponseEntity<String> deleteSavedRecipe(@PathVariable Integer userId, @PathVariable Integer recipeId) {
        String s = savedService.removeSave(userId, recipeId);
        return ResponseEntity.ok(s);
    }

    @GetMapping("/{userId}/count")
    public int countSaved(@PathVariable Integer userId) {
        return savedService.countSavedRecipes(userId);
    }
}