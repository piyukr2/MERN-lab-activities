const mongoose = require('mongoose');

// Define Note Schema
const noteSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Title is required'],
        trim: true,
        minlength: [1, 'Title must be at least 1 character long'],
        maxlength: [100, 'Title cannot exceed 100 characters']
    },
    content: {
        type: String,
        required: [true, 'Content is required'],
        trim: true,
        minlength: [1, 'Content must be at least 1 character long'],
        maxlength: [1000, 'Content cannot exceed 1000 characters']
    }
}, {
    timestamps: true, // This adds createdAt and updatedAt fields automatically
    versionKey: false // Remove __v field
});

// Create indexes for better query performance
noteSchema.index({ title: 'text', content: 'text' }); // Text search index
noteSchema.index({ createdAt: -1 }); // Sort by creation date

// Add virtual for formatted dates
noteSchema.virtual('formattedCreatedAt').get(function() {
    return this.createdAt.toLocaleDateString();
});

noteSchema.virtual('formattedUpdatedAt').get(function() {
    return this.updatedAt.toLocaleDateString();
});

// Ensure virtual fields are serialized
noteSchema.set('toJSON', {
    virtuals: true
});

// Create Note Model
const Note = mongoose.model('Note', noteSchema);

module.exports = Note;
