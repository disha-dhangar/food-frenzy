package com.foodapp.backend.controllers;

import com.foodapp.backend.entities.ShoppingListItem;
import com.foodapp.backend.repositories.ShoppingListRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/shopping-list")
@CrossOrigin(origins = "*")
public class ShoppingListController {

    private final ShoppingListRepository shoppingListRepository;

    public ShoppingListController(ShoppingListRepository shoppingListRepository) {
        this.shoppingListRepository = shoppingListRepository;
    }

    @GetMapping("/{userId}")
    public List<ShoppingListItem> getItems(@PathVariable Integer userId) {
        return shoppingListRepository.findByUserId(userId);
    }

    @PostMapping
    public ShoppingListItem addItem(@RequestBody ShoppingListItem item) {
        if (item.getChecked() == null)
            item.setChecked(false);
        return shoppingListRepository.save(item);
    }

    @PutMapping("/{itemId}")
    public ShoppingListItem updateItem(@PathVariable Integer itemId, @RequestBody ShoppingListItem updatedItem) {
        ShoppingListItem item = shoppingListRepository.findById(itemId).orElse(null);

        if (item == null)
            return null;

        item.setName(updatedItem.getName());
        item.setQuantity(updatedItem.getQuantity());
        item.setChecked(updatedItem.getChecked());
        item.setRecipeId(updatedItem.getRecipeId());

        return shoppingListRepository.save(item);
    }

    @DeleteMapping("/{itemId}")
    public void deleteItem(@PathVariable Integer itemId) {
        shoppingListRepository.deleteById(itemId);
    }

}
