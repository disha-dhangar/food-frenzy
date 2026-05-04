package com.foodapp.backend.controllers;

import com.foodapp.backend.entities.Recipe;
import com.foodapp.backend.repositories.RecipeRepository;
import org.springframework.web.bind.annotation.*;
import com.foodapp.backend.services.SavedService;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/recipes")
@CrossOrigin(origins = "*")
public class RecipeController {

    private final RecipeRepository recipeRepository;
    private final SavedService savedService;

    public RecipeController(RecipeRepository recipeRepository, SavedService savedService) {
        this.recipeRepository = recipeRepository;
        this.savedService = savedService;
    }

    @GetMapping
    public List<Recipe> getAllRecipes() {
        return recipeRepository.findAll();
    }

    @GetMapping("/{id}")
    public Recipe getRecipeById(@PathVariable Integer id) {
        return recipeRepository.findById(id).orElse(null);
    }

    @GetMapping("/search")
    public List<Recipe> searchRecipes(@RequestParam String name) {
        return recipeRepository.findByNameContainingIgnoreCase(name);
    }

    @GetMapping("/area/{area}")
    public List<Recipe> getByArea(@PathVariable String area) {
        return recipeRepository.findByAreaIgnoreCase(area);
    }

    @GetMapping("/category/{category}")
    public List<Recipe> getByCategory(@PathVariable String category) {
        return recipeRepository.findByCategoryIgnoreCase(category);
    }

    @GetMapping("/categories")
    public List<Map<String, Object>> getCategoryCounts() {
        return savedService.getCategoryCounts();
    }
    
    // KM: IDK if this is one we need for our app functionality 
    @PostMapping
    public Recipe createRecipe(@RequestBody Recipe recipe) {
        return recipeRepository.save(recipe);
    }

    // KM: IDK if this is one we need for our app functionality
    @PutMapping("/{id}")
    public Recipe updateRecipe(@PathVariable Integer id, @RequestBody Recipe recipe) {
        recipe.setRecipeId(id);
        return recipeRepository.save(recipe);
    }

    // KM: IDK if this is one we need for our app functionality
    @DeleteMapping("/{id}")
    public void deleteRecipe(@PathVariable Integer id) {
        recipeRepository.deleteById(id);
    }
}
