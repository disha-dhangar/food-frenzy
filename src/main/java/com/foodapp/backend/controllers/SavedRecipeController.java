package com.foodapp.backend.controllers;

import com.foodapp.backend.entities.Saved;
import com.foodapp.backend.repositories.SavedRecipeRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/saved_recipes")
@CrossOrigin(origins = "*")
public class SavedRecipeController {

    private final SavedRecipeRepository savedRecipeRepository;

    public SavedRecipeController(SavedRecipeRepository savedRecipeRepository) {
        this.savedRecipeRepository = savedRecipeRepository;
    }

    @GetMapping("/{userId}")
    public List<Saved> getSavedRecipes(@PathVariable Integer userId) {
        return savedRecipeRepository.findBySavedKeyUserId(userId);
    }

    @PostMapping
    public Saved saveRecipe(@RequestBody Saved savedRecipe) {
        return savedRecipeRepository.save(savedRecipe);
    }

    @DeleteMapping("/{userId}/{recipeId}")
    public void deleteSavedRecipe(@PathVariable Integer userId,
            @PathVariable Integer recipeId) {
        savedRecipeRepository.deleteBySavedKeyUserIdAndSavedKeyRecipeId(userId, recipeId);
    }
}
