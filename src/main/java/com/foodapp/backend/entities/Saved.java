package com.foodapp.backend.entities;

import jakarta.persistence.*;
@Entity
@Table(name = "saved")
public class Saved {

//  user_id INT NOT NULL,
//     recipe_id INT NOT NULL,
//     PRIMARY KEY (user_id, recipe_id),
//     FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
//     FOREIGN KEY (recipe_id) REFERENCES recipes(recipe_id) ON DELETE CASCADE



    // @Id
   // @GeneratedValue(strategy = GenerationType.IDENTITY)

   @EmbeddedId
   private SavedKey savedKey;

 @ManyToOne
    @MapsId("userId")
    @JoinColumn(name ="user_id")
    private User user;

     @OneToMany
    @MapsId("recipeId")
    @JoinColumn(name ="recipe_id")
    private Recipe recipe;

   @Column(name = "user_id")
    private Integer userId;

     @Column(name = "recipe")
    private int savedRecipeId;

     public Integer getUserId() {
        return userId;
    }
     public int getSavedRecipe() {
        return savedRecipeId;
    }

       public void setUserId(int userId) {
        this.userId = userId;
    }

    public void setSavedRecipe(int savedRecipeId) {
        this.savedRecipeId = savedRecipeId;
    }

}
