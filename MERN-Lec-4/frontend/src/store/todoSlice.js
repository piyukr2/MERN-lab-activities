// Redux slice for todo state management
import { createSlice } from '@reduxjs/toolkit';

// Initial state for todos
const initialState = {
  todos: [] // Array to store all todo items
};

// Create todo slice with reducers
const todoSlice = createSlice({
  name: 'todos', // Name of the slice
  initialState,  // Initial state defined above
  reducers: {
    // Action to set all todos (used when fetching from server)
    setTodos: (state, action) => {
      state.todos = action.payload; // Replace all todos with new array
    },
    
    // Action to add a new todo to the list
    addTodo: (state, action) => {
      state.todos.push(action.payload); // Add new todo to the end of array
    },
    
    // Action to remove a todo by ID
    removeTodo: (state, action) => {
      const todoId = action.payload; // Get the ID of todo to remove
      state.todos = state.todos.filter(todo => todo.id !== todoId); // Filter out the todo
    },
    
    // Action to clear all todos (useful for logout)
    clearTodos: (state) => {
      state.todos = []; // Clear the todos array
    }
  }
});

// Export the action creators
export const { setTodos, addTodo, removeTodo, clearTodos } = todoSlice.actions;

// Export the reducer
export default todoSlice.reducer;

// Selector to get all todos
export const selectTodos = (state) => state.todos.todos;

// Selector to get todo count
export const selectTodoCount = (state) => state.todos.todos.length;

