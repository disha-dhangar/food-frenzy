package com.foodapp.backend.repositories;

import com.foodapp.backend.entities.Note;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface NoteRepository extends JpaRepository<Note, Integer> {
    List<Note> findByUserId(Integer userId);

    List<Note> findByUserIdAndRecipeId(Integer userId, Integer recipeId);

    void deleteByUserIdAndRecipeId(Integer userId, Integer recipeId);
    
    void deleteById(Integer noteId);
}
