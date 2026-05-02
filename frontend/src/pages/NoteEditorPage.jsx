// NoteEditorPage.jsx — lets the user write/edit a personal note for a saved recipe
// Works with: userDataService.js, recipeService.js, App.css
// Backend integration: getNoteForRecipe and saveRecipeNote in userDataService.js will call the API
import React from "react";
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getNoteForRecipe, saveRecipeNote } from '../services/userDataService';
import { getRecipeById } from '../services/recipeService';
import { useAuth } from '../context/AuthContext';

export default function NoteEditorPage() {
  const { recipeId } = useParams();
  const { currentUser } = useAuth();

  const [recipe, setRecipe]         = useState(null);
  const [noteBody, setNoteBody]     = useState('');
  const [savedMsg, setSavedMsg]     = useState('');
  const [lastUpdated, setLastUpdated] = useState(null);

  // Load the recipe title and any existing note when the page opens
  useEffect(() => {
    getRecipeById(recipeId).then(setRecipe);

    getNoteForRecipe(currentUser.userId, recipeId).then((note) => {
      if (note) {
        setNoteBody(note.body);
        setLastUpdated(note.updatedAt);
      }
    });
  }, [recipeId, currentUser.userId]);

  async function handleSave() {
    const saved = await saveRecipeNote(currentUser.userId, recipeId, noteBody);
    setLastUpdated(saved.updatedAt);
    // Show a brief "Saved!" message that disappears after 2 seconds
    setSavedMsg('Saved!');
    setTimeout(() => setSavedMsg(''), 2000);
  }

  if (!recipe) return <div className="page"><p>Loading...</p></div>;

  return (
    <div className="page">
      <Link to={`/recipe/${recipeId}`} className="back-link">← Back to recipe</Link>

      <div className="page-header">
        <h1>My Notes</h1>
        <p>For: {recipe.title}</p>
      </div>

      <div className="notes-section">
        <textarea
          className="notes-textarea"
          value={noteBody}
          onChange={(e) => setNoteBody(e.target.value)}
          placeholder="Write your personal notes here — substitutions you tried, things to do differently, how you'd rate it..."
          rows={8}
        />

        {lastUpdated && (
          <p className="notes-updated">
            Last saved: {new Date(lastUpdated).toLocaleString()}
          </p>
        )}

        <div className="notes-footer">
          <button className="btn-primary" onClick={handleSave}>
            Save Note
          </button>
          {savedMsg && <span className="notes-saved">{savedMsg}</span>}
        </div>
      </div>
    </div>
  );
}
