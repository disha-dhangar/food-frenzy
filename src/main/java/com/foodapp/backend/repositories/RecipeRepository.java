package com.foodapp.backend.repositories;

import com.foodapp.backend.entities.Recipe;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface RecipeRepository extends JpaRepository<Recipe, Integer> {
    List<Recipe> findByNameContainingIgnoreCase(String name);

    List<Recipe> findByAreaIgnoreCase(String area);

    List<Recipe> findByCategoryIgnoreCase(String category);

    boolean existsByName(String name);

}
