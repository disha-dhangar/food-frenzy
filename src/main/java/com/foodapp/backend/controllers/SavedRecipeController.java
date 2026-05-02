package com.foodapp.backend.controllers;

import com.foodapp.backend.entities.SavedRecipe;
import com.foodapp.backend.repositories.SavedRecipeRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/saved-recipes")
@CrossOrigin(origins = "*")
public class SavedRecipeController {

    private final SavedRecipeRepository savedRecipeRepository;

    public SavedRecipeController(SavedRecipeRepository savedRecipeRepository) {
        this.savedRecipeRepository = savedRecipeRepository;
    }

    @GetMapping("/{userId}")
    public List<SavedRecipe> getSavedRecipes(@PathVariable Integer userId) {
        return savedRecipeRepository.findByUserId(userId);
    }

    @PostMapping
    public SavedRecipe saveRecipe(@RequestBody SavedRecipe savedRecipe) {
        return savedRecipeRepository.save(savedRecipe);
    }

    @DeleteMapping("/{userId}/{recipeId}")
    public void deleteSavedRecipe(@PathVariable Integer userId,
            @PathVariable Integer recipeId) {
        savedRecipeRepository.deleteByUserIdAndRecipeId(userId, recipeId);
    }
}
