package com.foodapp.backend.entities;

import jakarta.persistence.*;

@Entity
@Table(name = "shopping_list")
public class ShoppingListItem {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "item_id")
    private Integer itemId;

    @Column(name = "user_id")
    private Integer userId;

    private String name;
    private String quantity;
    private Boolean checked;

    @Column(name = "recipe_id")
    private Integer recipeId;

    public Integer getItemId() {
        return itemId;
    }

    public Integer getUserId() {
        return userId;
    }

    public String getName() {
        return name;
    }

    public String getQuantity() {
        return quantity;
    }

    public Boolean getChecked() {
        return checked;
    }

    public Integer getRecipeId() {
        return recipeId;
    }

    public void setItemId(Integer itemId) {
        this.itemId = itemId;
    }

    public void setUserId(Integer userId) {
        this.userId = userId;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void setQuantity(String quantity) {
        this.quantity = quantity;
    }

    public void setChecked(Boolean checked) {
        this.checked = checked;
    }

    public void setRecipeId(Integer recipeId) {
        this.recipeId = recipeId;
    }
}
