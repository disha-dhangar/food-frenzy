package com.foodapp.backend.entities;

import jakarta.persistence.*;

@Entity
@Table(name = "saved_recipes")
public class Saved {

    @EmbeddedId
    private SavedKey savedKey;

    @ManyToOne
    @MapsId("userId")
    @JoinColumn(name = "user_Id")
    private User user;

    @ManyToOne
    @MapsId("recipeId")
    @JoinColumn(name = "recipe_Id")
    private Recipe recipe;

    public Saved() {
    }

    public Saved(User user, Recipe recipe) {
        this.user = user;
        this.recipe = recipe;
        this.savedKey = new SavedKey(user.getUserId(), recipe.getRecipeId());
    }

    public SavedKey getKey() {
        return savedKey;
    }

    public void setKey(SavedKey savedKey) {
        this.savedKey = savedKey;
    }

    public User getUser() {
        return user;
    }

    public Recipe getSavedRecipe() {
        return recipe;
    }

    public void setUserId(User user) {
        this.user = user;
    }

    public void setSavedRecipe(Recipe recipe) {
        this.recipe = recipe;
    }

}
