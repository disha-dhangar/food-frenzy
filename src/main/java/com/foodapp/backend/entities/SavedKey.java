package com.foodapp.backend.entities;

import java.io.Serializable;
import java.util.Objects;

import jakarta.persistence.Embeddable;

@Embeddable
public class SavedKey implements Serializable {
    protected int userId;
    protected int recipeId;

    public SavedKey() {
    }

    public SavedKey(int user_id, int recipe_id) {
        this.userId = user_id;
        this.recipeId = recipe_id;
    }

    public int getUserId() {
        return userId;
    }

    public int getRecipeId() {
        return recipeId;
    }

    public void setUserId(int user_id) {
        this.userId = user_id;

    }

    public void setRecipeId(int recipe_id) {
        this.recipeId = recipe_id;

    }

    @Override
    public boolean equals(Object object) {
        if (this == object)
            return true;
        if (!(object instanceof SavedKey))
            return false;
        SavedKey that = (SavedKey) object;
        return Objects.equals(userId, that.userId) &&
                Objects.equals(recipeId, that.recipeId);
    }

    @Override
    public int hashCode() {
        return Objects.hash(userId, recipeId);
    }
}