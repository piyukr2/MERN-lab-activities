// Authentication middleware to verify JWT tokens from cookies
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Middleware function to authenticate requests
const authenticateToken = async (req, res, next) => {
  try {
    // Get the token from the httpOnly cookie
    const token = req.cookies.token;
    
    // If no token found, return unauthorized error
    if (!token) {
      return res.status(401).json({ error: 'Access denied. No token provided.' });
    }
    
    // Verify the JWT token using the secret key
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    
    // Find the user by ID from the decoded token
    const user = await User.findById(decoded.userId);
    
    // If user not found, return unauthorized error
    if (!user) {
      return res.status(401).json({ error: 'Invalid token. User not found.' });
    }
    
    // Add user information to request object for use in routes
    req.user = user;
    
    // Continue to the next middleware or route handler
    next();
  } catch (error) {
    // If token verification fails, return unauthorized error
    res.status(401).json({ error: 'Invalid token.' });
  }
};

// Export the authentication middleware
module.exports = authenticateToken;

