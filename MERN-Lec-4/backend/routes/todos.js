// Todo routes for CRUD operations with authentication
const express = require('express');
const Todo = require('../models/Todo');
const authenticateToken = require('../middleware/auth');
const router = express.Router();

// GET /todos - Get all todos for authenticated user
router.get('/', authenticateToken, async (req, res) => {
  try {
    // Find all todos belonging to the authenticated user
    const todos = await Todo.find({ user: req.user._id })
      .select('_id title') // Only return id and title fields
      .sort({ createdAt: -1 }); // Sort by newest first
    
    // Return the todos array
    res.json(todos);
    
  } catch (error) {
    // Handle any errors during todo retrieval
    console.error('Get todos error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /todos - Create a new todo for authenticated user
router.post('/', authenticateToken, async (req, res) => {
  try {
    // Extract title from request body
    const { title } = req.body;
    
    // Check if title is provided
    if (!title || title.trim() === '') {
      return res.status(400).json({ error: 'Title is required' });
    }
    
    // Create new todo with user reference
    const todo = new Todo({
      title: title.trim(), // Remove extra whitespace
      user: req.user._id   // Link to authenticated user
    });
    
    // Save todo to database
    await todo.save();
    
    // Return the created todo with id and title
    res.status(201).json({
      id: todo._id,
      title: todo.title
    });
    
  } catch (error) {
    // Handle any errors during todo creation
    console.error('Create todo error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// DELETE /todos/:id - Delete a todo by ID for authenticated user
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    // Extract todo ID from URL parameters
    const { id } = req.params;
    
    // Check if ID is provided
    if (!id) {
      return res.status(400).json({ error: 'Todo ID is required' });
    }
    
    // Find and delete todo that belongs to authenticated user
    const todo = await Todo.findOneAndDelete({ 
      _id: id, 
      user: req.user._id 
    });
    
    // Check if todo was found and deleted
    if (!todo) {
      return res.status(404).json({ error: 'Todo not found or unauthorized' });
    }
    
    // Return success response
    res.json({ message: 'Todo deleted successfully' });
    
  } catch (error) {
    // Handle any errors during todo deletion
    console.error('Delete todo error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Export the router
module.exports = router;

