package com.foodapp.backend.repositories;

import com.foodapp.backend.entities.SavedRecipe;
import com.foodapp.backend.entities.SavedRecipeId;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SavedRecipeRepository extends JpaRepository<SavedRecipe, SavedRecipeId> {
    List<SavedRecipe> findByUserId(Integer userId);
    void deleteByUserIdAndRecipeId(Integer userId, Integer recipeId);
}
