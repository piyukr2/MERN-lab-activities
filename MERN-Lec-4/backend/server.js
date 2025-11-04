// Main server file for MERN Todo App with Redux and Authentication
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const cookieParser = require('cookie-parser');
require('dotenv').config();

// Import route handlers
const todoRoutes = require('./routes/todos');
const User = require('./models/User');
const jwt = require('jsonwebtoken');

// Create Express application
const app = express();

// Middleware setup
app.use(cors({
  origin: 'http://localhost:3000', // Frontend URL
  credentials: true // Allow cookies to be sent
}));
app.use(express.json()); // Parse JSON request bodies
app.use(cookieParser()); // Parse cookies from requests

// Connect to MongoDB database
const connectDB = async () => {
  try {
    // Connect to MongoDB using connection string
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/todoapp', {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1); // Exit process if database connection fails
  }
};

// Call database connection function
connectDB();

// Auth Routes
// POST /signup - Register a new user
app.post('/signup', async (req, res) => {
  try {
    // Extract email and password from request body
    const { email, password } = req.body;
    
    // Check if email and password are provided
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }
    
    // Check if password is at least 6 characters
    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters' });
    }
    
    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists with this email' });
    }
    
    // Create new user (password will be hashed by pre-save middleware)
    const user = new User({ email, password });
    await user.save();
    
    // Generate JWT token with user ID
    const token = jwt.sign(
      { userId: user._id }, 
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '7d' } // Token expires in 7 days
    );
    
    // Set httpOnly cookie with the token
    res.cookie('token', token, {
      httpOnly: true,  // Cookie cannot be accessed by JavaScript
      secure: false,   // Set to true in production with HTTPS
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days in milliseconds
      sameSite: 'lax'  // CSRF protection
    });
    
    // Return success response with token
    res.status(201).json({ 
      message: 'User created successfully',
      token: token 
    });
    
  } catch (error) {
    // Handle any errors during user creation
    console.error('Signup error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /signin - Login existing user
app.post('/signin', async (req, res) => {
  try {
    // Extract email and password from request body
    const { email, password } = req.body;
    
    // Check if email and password are provided
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }
    
    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }
    
    // Compare provided password with stored hash
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }
    
    // Generate JWT token with user ID
    const token = jwt.sign(
      { userId: user._id }, 
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '7d' } // Token expires in 7 days
    );
    
    // Set httpOnly cookie with the token
    res.cookie('token', token, {
      httpOnly: true,  // Cookie cannot be accessed by JavaScript
      secure: false,   // Set to true in production with HTTPS
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days in milliseconds
      sameSite: 'lax'  // CSRF protection
    });
    
    // Return success response with token
    res.json({ 
      message: 'Login successful',
      token: token 
    });
    
  } catch (error) {
    // Handle any errors during login
    console.error('Signin error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /logout - Logout user
app.post('/logout', (req, res) => {
  try {
    // Clear the httpOnly cookie
    res.clearCookie('token');
    
    // Return success response
    res.json({ message: 'Logout successful' });
    
  } catch (error) {
    // Handle any errors during logout
    console.error('Logout error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Todo Routes
app.use('/todos', todoRoutes);  // Todo routes (GET, POST, DELETE)

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ message: 'Server is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// 404 handler for undefined routes
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Start server on specified port
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
});
