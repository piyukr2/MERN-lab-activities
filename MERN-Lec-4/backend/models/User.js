// User model for MongoDB - stores user authentication data
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Define the user schema with email and password fields
const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true, // Email is mandatory
    unique: true,   // Each email can only be used once
    lowercase: true // Convert to lowercase for consistency
  },
  password: {
    type: String,
    required: true, // Password is mandatory
    minlength: 6    // Minimum 6 characters for security
  }
}, {
  timestamps: true // Automatically add createdAt and updatedAt fields
});

// Middleware to hash password before saving to database
userSchema.pre('save', async function(next) {
  // Only hash password if it has been modified (or is new)
  if (!this.isModified('password')) return next();
  
  try {
    // Hash the password with salt rounds of 12
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Method to compare password during login
userSchema.methods.comparePassword = async function(candidatePassword) {
  // Use bcrypt to compare the provided password with stored hash
  return await bcrypt.compare(candidatePassword, this.password);
};

// Export the User model
module.exports = mongoose.model('User', userSchema);

