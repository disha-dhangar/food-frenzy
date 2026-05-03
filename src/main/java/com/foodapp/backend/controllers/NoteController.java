package com.foodapp.backend.controllers;

import com.foodapp.backend.entities.Note;
import com.foodapp.backend.repositories.NoteRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PathVariable;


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


    @PutMapping("/{noteId}")
    public Note putNote(@PathVariable Integer id, @RequestBody Note note) {
     
        note.setNoteId(id);
        Note editNote = noteRepository.save(note);
        return editNote;
    }
}
