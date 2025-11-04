// Authentication routes for user signup, signin, and logout
const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const router = express.Router();

// POST /signup - Register a new user
router.post('/signup', async (req, res) => {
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
router.post('/signin', async (req, res) => {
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
router.post('/logout', (req, res) => {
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

// Export the router
module.exports = router;
