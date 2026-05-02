package com.foodapp.backend.entities;

import jakarta.persistence.*;

@Entity
@Table(name = "notes")
public class Note {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "note_id")
    private Integer noteId;

    @Column(name = "user_id")
    private Integer userId;

    @Column(name = "recipe_id")
    private Integer recipeId;

    @Column(name = "note_text", columnDefinition = "TEXT")
    private String noteText;

    public Integer getNoteId() {
        return noteId;
    }

    public Integer getUserId() {
        return userId;
    }

    public Integer getRecipeId() {
        return recipeId;
    }

    public String getNoteText() {
        return noteText;
    }

    public void setNoteId(Integer noteId) {
        this.noteId = noteId;
    }

    public void setUserId(Integer userId) {
        this.userId = userId;
    }

    public void setRecipeId(Integer recipeId) {
        this.recipeId = recipeId;
    }

    public void setNoteText(String noteText) {
        this.noteText = noteText;
    }

}
