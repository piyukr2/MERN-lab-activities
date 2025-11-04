const express = require('express');
const router = express.Router();
const {
    getAllNotes,
    getNoteById,
    createNote,
    updateNote,
    deleteNote,
    searchNotes
} = require('../controllers/noteController');

// @route   GET /api/notes/search
// @desc    Search notes by title or content
// @access  Public
router.get('/search', searchNotes);

// @route   GET /api/notes
// @desc    Get all notes
// @access  Public
router.get('/', getAllNotes);

// @route   GET /api/notes/:id
// @desc    Get single note by ID
// @access  Public
router.get('/:id', getNoteById);

// @route   POST /api/notes
// @desc    Create a new note
// @access  Public
router.post('/', createNote);

// @route   PUT /api/notes/:id
// @desc    Update a note
// @access  Public
router.put('/:id', updateNote);

// @route   DELETE /api/notes/:id
// @desc    Delete a note
// @access  Public
router.delete('/:id', deleteNote);

module.exports = router;
