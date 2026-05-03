// package com.foodapp.backend.entities;

// import java.io.Serializable;
// import java.util.Objects;

// public class SavedRecipeId implements Serializable {
//     private Integer userId;
//     private Integer recipeId;

//     public SavedRecipeId() {
//     }

//     public SavedRecipeId(Integer userId, Integer recipeId) {
//         this.userId = userId;
//         this.recipeId = recipeId;
//     }

//     public Integer getUserId() {
//         return userId;
//     }

//     public Integer getRecipeId() {
//         return recipeId;
//     }

//     @Override
//     public boolean equals(Object o) {
//         if (this == o)
//             return true;
//         if (!(o instanceof SavedRecipeId))
//             return false;
//         SavedRecipeId that = (SavedRecipeId) o;
//         return Objects.equals(userId, that.userId) && Objects.equals(recipeId, that.recipeId);
//     }

//     @Override
//     public int hashCode() {
//         return Objects.hash(userId, recipeId);
//     }
// }
