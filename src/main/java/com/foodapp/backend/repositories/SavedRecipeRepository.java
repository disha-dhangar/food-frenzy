package com.foodapp.backend.repositories;

import com.foodapp.backend.entities.Saved;
import com.foodapp.backend.entities.SavedKey;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SavedRecipeRepository extends JpaRepository<Saved, SavedKey> {
    List<Saved> findBySavedKeyUserId(Integer userId);
    void deleteBySavedKeyUserIdAndSavedKeyRecipeId(Integer userId, Integer recipeId);
}
