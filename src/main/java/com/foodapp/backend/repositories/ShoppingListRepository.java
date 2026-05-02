package com.foodapp.backend.repositories;

import com.foodapp.backend.entities.ShoppingListItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ShoppingListRepository extends JpaRepository<ShoppingListItem, Integer> {
    List<ShoppingListItem> findByUserId(Integer userId);

    void deleteByUserIdAndItemId(Integer userId, Integer itemId);
}
