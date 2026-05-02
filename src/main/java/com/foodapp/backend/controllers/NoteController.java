package com.foodapp.backend.controllers;

import com.foodapp.backend.entities.Note;
import com.foodapp.backend.repositories.NoteRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notes")
@CrossOrigin(origins = "*")
public class NoteController {
    private final NoteRepository noteRepository;

    public NoteController(NoteRepository noteRepository) {
        this.noteRepository = noteRepository;
    }

    @GetMapping("/user/{userId}")
    public List<Note> getUserNotes(@PathVariable Integer userId) {
        return noteRepository.findByUserId(userId);
    }

    @GetMapping("/user/{userId}/recipe/{recipeId}")
    public List<Note> getRecipeNotes(@PathVariable Integer userId, @PathVariable Integer recipeId) {
        return noteRepository.findByUserIdAndRecipeId(userId, recipeId);
    }

    @PostMapping
    public Note addNote(@RequestBody Note note) {
        return noteRepository.save(note);
    }

    @DeleteMapping("/{noteId}")
    public void deleteNote(@PathVariable Integer noteId) {
        noteRepository.deleteById(noteId);
    }
}
