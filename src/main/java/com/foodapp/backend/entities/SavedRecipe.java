package com.foodapp.backend.entities;

import jakarta.persistence.*;

@Entity
@Table(name = "saved_recipes")
@IdClass(SavedRecipeId.class)
public class SavedRecipe {

    @Id
    @Column(name = "user_id")
    private Integer userId;

    @Id
    @Column(name = "recipe_id")
    private Integer recipeId;

    public Integer getUserId() {
        return userId;
    }

    public Integer getRecipeId() {
        return recipeId;
    }

    public void setUserId(Integer userId) {
        this.userId = userId;
    }

    public void setRecipeId(Integer recipeId) {
        this.recipeId = recipeId;
    }
}
