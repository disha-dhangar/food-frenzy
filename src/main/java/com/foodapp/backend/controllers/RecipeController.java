package com.foodapp.backend.controllers;

import com.foodapp.backend.entities.Recipe;
import com.foodapp.backend.repositories.RecipeRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/recipes")
@CrossOrigin(origins = "*")
public class RecipeController {

    private final RecipeRepository recipeRepository;

    public RecipeController(RecipeRepository recipeRepository) {
        this.recipeRepository = recipeRepository;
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
