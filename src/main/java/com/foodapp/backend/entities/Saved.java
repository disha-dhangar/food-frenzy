package com.foodapp.backend.entities;

import jakarta.persistence.*;
@Entity
@Table(name = "saved_recipes")
public class Saved {

//  user_id INT NOT NULL,
//     recipe_id INT NOT NULL,
//     PRIMARY KEY (user_id, recipe_id),
//     FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
//     FOREIGN KEY (recipe_id) REFERENCES recipes(recipe_id) ON DELETE CASCADE



   @Id
   // @GeneratedValue(strategy = GenerationType.IDENTITY)

   @EmbeddedId
  private SavedKey savedKey;

 @ManyToOne
    @MapsId("userId")
    @JoinColumn(name ="userId")
    private User user;

     @ManyToOne
    @MapsId("recipeId")
    @JoinColumn(name ="recipeId")
    private Recipe recipe;

    public Saved(){
        
    }//contructor

//    @Column(name = "user_id")
//     private Integer user_id;

//      @Column(name = "recipe_id")
//     private int recipe_id;
public Saved(User user, Recipe recipe) {

    this.user= user;
    this.recipe = recipe;
    this.savedKey = new SavedKey(user.getUserId(), recipe.getRecipeId());
}
    public SavedKey getKey(){
        return savedKey;
    }
    
     public void setKey(SavedKey savedKey){
        this.savedKey= savedKey;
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
