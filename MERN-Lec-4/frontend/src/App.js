// Main App component that handles authentication flow and todo management
import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectIsAuthenticated, clearCredentials } from './store/authSlice';
import { clearTodos } from './store/todoSlice';
import { authAPI } from './services/api';
import Signin from './components/Signin';
import Signup from './components/Signup';
import TodoList from './components/TodoList';

const App = () => {
  // Get authentication status from Redux store
  const isAuthenticated = useSelector(selectIsAuthenticated);
  
  // Local state for auth form switching
  const [showSignup, setShowSignup] = useState(false);
  
  // Get dispatch function from Redux
  const dispatch = useDispatch();

  // Check authentication status on app load
  useEffect(() => {
    // This effect runs when the component mounts
    // In a real app, you might check for existing tokens here
    console.log('App loaded, authentication status:', isAuthenticated);
  }, [isAuthenticated]);

  // Function to handle logout
  const handleLogout = async () => {
    try {
      // Call logout API
      await authAPI.logout();
      
      // Clear Redux state
      dispatch(clearCredentials());
      dispatch(clearTodos());
      
    } catch (error) {
      console.error('Logout error:', error);
      // Even if API call fails, clear local state
      dispatch(clearCredentials());
      dispatch(clearTodos());
    }
  };

  // Function to switch between signin and signup forms
  const toggleAuthForm = () => {
    setShowSignup(!showSignup);
  };

  // If user is not authenticated, show authentication forms
  if (!isAuthenticated) {
    return (
      <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
        {showSignup ? (
          <Signup onSwitchToSignin={toggleAuthForm} />
        ) : (
          <Signin onSwitchToSignup={toggleAuthForm} />
        )}
      </div>
    );
  }

  // If user is authenticated, show todo app
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      {/* Header with logout button */}
      <header style={{ 
        backgroundColor: '#007bff', 
        color: 'white', 
        padding: '15px 20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <h1 style={{ margin: 0, fontSize: '24px' }}>Todo App</h1>
        <button
          onClick={handleLogout}
          style={{
            padding: '8px 16px',
            backgroundColor: '#dc3545',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '14px'
          }}
        >
          Logout
        </button>
      </header>
      
      {/* Main content area */}
      <main>
        <TodoList />
      </main>
    </div>
  );
};

export default App;


