// Main entry point for the React application
import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import store from './store/store';
import App from './App';

// Get the root element from the HTML
const root = ReactDOM.createRoot(document.getElementById('root'));

// Render the app wrapped with Redux Provider
root.render(
  <React.StrictMode>
    {/* Provide Redux store to all components */}
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);


