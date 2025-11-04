import React, { useState, useEffect } from 'react';
import './App.css';

const API_URL = 'http://localhost:5000/api/notes';

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [editingNote, setEditingNote] = useState(null); // State to hold the note being edited

  // Fetch all notes from the server on component mount
  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      // The new API returns { success: true, data: [...] }
      // So we need to extract the data array
      setNotes(data.data || []);
    } catch (error) {
      console.error("Failed to fetch notes:", error);
      setNotes([]); // Set empty array on error
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (editingNote) {
      // Update existing note
      await updateNote();
    } else {
      // Create new note
      await createNote();
    }
  };

  const createNote = async () => {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, content }),
      });
      if (response.ok) {
        fetchNotes(); // Re-fetch notes to include the new one
        setTitle('');
        setContent('');
      } else {
        const errorData = await response.json();
        console.error("Failed to create note:", errorData.message);
      }
    } catch (error) {
      console.error("Failed to create note:", error);
    }
  };

  const updateNote = async () => {
    try {
      const response = await fetch(`${API_URL}/${editingNote._id || editingNote.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, content }),
      });
      if (response.ok) {
        fetchNotes(); // Re-fetch notes to show the update
        setEditingNote(null);
        setTitle('');
        setContent('');
      } else {
        const errorData = await response.json();
        console.error("Failed to update note:", errorData.message);
      }
    } catch (error) {
      console.error("Failed to update note:", error);
    }
  };


  const deleteNote = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        fetchNotes(); // Re-fetch notes to reflect the deletion
      } else {
        const errorData = await response.json();
        console.error("Failed to delete note:", errorData.message);
      }
    } catch (error) {
      console.error("Failed to delete note:", error);
    }
  };

  const startEditing = (note) => {
    setEditingNote(note);
    setTitle(note.title);
    setContent(note.content);
  };

  const cancelEditing = () => {
    setEditingNote(null);
    setTitle('');
    setContent('');
  };

  return (
    <div className="App">
      <header>
        <h1>Notes App</h1>
      </header>
      <main>
        <form onSubmit={handleFormSubmit} className="note-form">
          <h2>{editingNote ? 'Edit Note' : 'Create a New Note'}</h2>
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <textarea
            placeholder="Content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          ></textarea>
          <button type="submit">{editingNote ? 'Update Note' : 'Add Note'}</button>
          {editingNote && <button type="button" onClick={cancelEditing} className="cancel-btn">Cancel</button>}
        </form>

        <div className="notes-list">
          <h2>Your Notes</h2>
          {notes.length === 0 ? <p>No notes yet. Add one!</p> :
            notes.map((note) => (
              <div key={note._id || note.id} className="note-card">
                <h3>{note.title}</h3>
                <p>{note.content}</p>
                <div className="note-actions">
                  <button onClick={() => startEditing(note)}>Edit</button>
                  <button onClick={() => deleteNote(note._id || note.id)} className="delete-btn">Delete</button>
                </div>
              </div>
            ))
          }
        </div>
      </main>
    </div>
  );
}

export default App;
