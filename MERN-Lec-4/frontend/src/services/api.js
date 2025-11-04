// API service for making HTTP requests to the backend
import axios from 'axios';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: 'http://localhost:5000', // Backend server URL
  withCredentials: true, // Include cookies in requests
  headers: {
    'Content-Type': 'application/json' // Set content type for JSON requests
  }
});

// Authentication API functions
export const authAPI = {
  // Sign up a new user
  signup: async (email, password) => {
    try {
      const response = await api.post('/signup', { email, password });
      return response.data; // Return response data
    } catch (error) {
      throw error.response?.data || { error: 'Signup failed' };
    }
  },

  // Sign in existing user
  signin: async (email, password) => {
    try {
      const response = await api.post('/signin', { email, password });
      return response.data; // Return response data
    } catch (error) {
      throw error.response?.data || { error: 'Signin failed' };
    }
  },

  // Logout user
  logout: async () => {
    try {
      const response = await api.post('/logout');
      return response.data; // Return response data
    } catch (error) {
      throw error.response?.data || { error: 'Logout failed' };
    }
  }
};

// Todo API functions
export const todoAPI = {
  // Get all todos for authenticated user
  getTodos: async () => {
    try {
      const response = await api.get('/todos');
      return response.data; // Return todos array
    } catch (error) {
      throw error.response?.data || { error: 'Failed to fetch todos' };
    }
  },

  // Create a new todo
  createTodo: async (title) => {
    try {
      const response = await api.post('/todos', { title });
      return response.data; // Return created todo
    } catch (error) {
      throw error.response?.data || { error: 'Failed to create todo' };
    }
  },

  // Delete a todo by ID
  deleteTodo: async (id) => {
    try {
      const response = await api.delete(`/todos/${id}`);
      return response.data; // Return success message
    } catch (error) {
      throw error.response?.data || { error: 'Failed to delete todo' };
    }
  }
};

// Export the api instance for direct use if needed
export default api;


