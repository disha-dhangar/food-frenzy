/*
package com.foodapp.backend.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;

import com.foodapp.backend.entities.Note;

public class NoteService {
    private final JdbcTemplate jdbcTemplate;

    @Autowired
    public NoteService(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public String createNote(int userId, int recipeId, String note_text) {  

        int row = jdbcTemplate.update(
                "INSERT INTO notes (userId, recipeId, note_text) VALUES (?, ?, ?)",
                userId,
                recipeId, note_text);

        return ("saved");
    }// save

    public List<Note> getNotes(int userId, int recipeId) {

        String sql = "SELECT * FROM notes WHERE notes.userId = ? AND notes.recipeId = ?";

        return jdbcTemplate.query(

                sql, (resSet, counter) -> {
                    Note newNote = new Note();

                    newNote.setNoteId(resSet.getInt("note_id"));
                    newNote.setUserId(resSet.getInt("user_id"));
                    newNote.setRecipeId(resSet.getInt("recipe_id"));
                    newNote.setNoteText(resSet.getString("note_text"));

                    return newNote;
                }, userId);

    }// save

    public String deleteNote(int noteId) {

        String sql = "DELETE FROM notes WHERE notes.noteId = ?";

        try {
            int row = jdbcTemplate.update(

                    sql, noteId);
            if (row > 0) {
                return "removed";

            }
        } catch (Exception e) {
            return "notremoved";

        }
        return "notremoved";
    }
}
*/