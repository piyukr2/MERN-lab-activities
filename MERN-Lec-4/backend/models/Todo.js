// Todo model for MongoDB - stores todo items linked to users
const mongoose = require('mongoose');

// Define the todo schema with title and user reference
const todoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true, // Title is mandatory
    trim: true      // Remove whitespace from beginning and end
  },
  user: {
    type: mongoose.Schema.Types.ObjectId, // Reference to User document
    ref: 'User',                         // Points to User model
    required: true                       // Every todo must belong to a user
  }
}, {
  timestamps: true // Automatically add createdAt and updatedAt fields
});

// Export the Todo model
module.exports = mongoose.model('Todo', todoSchema);

