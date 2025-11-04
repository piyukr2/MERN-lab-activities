// TodoList component for displaying and managing todos
import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setTodos, addTodo, removeTodo } from '../store/todoSlice';
import { todoAPI } from '../services/api';

const TodoList = () => {
  // Get todos from Redux store
  const todos = useSelector(state => state.todos.todos);
  
  // Local state for new todo input
  const [newTodo, setNewTodo] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Get dispatch function from Redux
  const dispatch = useDispatch();

  // Fetch todos when component mounts
  useEffect(() => {
    fetchTodos();
  }, []);

  // Function to fetch todos from server
  const fetchTodos = async () => {
    try {
      setLoading(true);
      const todosData = await todoAPI.getTodos();
      dispatch(setTodos(todosData)); // Update Redux store
    } catch (err) {
      setError(err.error || 'Failed to fetch todos');
    } finally {
      setLoading(false);
    }
  };

  // Function to add a new todo
  const handleAddTodo = async (e) => {
    e.preventDefault(); // Prevent page refresh
    
    if (!newTodo.trim()) {
      setError('Please enter a todo title');
      return;
    }

    try {
      setLoading(true);
      setError('');
      
      // Create todo on server
      const createdTodo = await todoAPI.createTodo(newTodo.trim());
      
      // Add todo to Redux store
      dispatch(addTodo(createdTodo));
      
      // Clear input field
      setNewTodo('');
      
    } catch (err) {
      setError(err.error || 'Failed to create todo');
    } finally {
      setLoading(false);
    }
  };

  // Function to delete a todo
  const handleDeleteTodo = async (todoId) => {
    try {
      setLoading(true);
      
      // Delete todo from server
      await todoAPI.deleteTodo(todoId);
      
      // Remove todo from Redux store
      dispatch(removeTodo(todoId));
      
    } catch (err) {
      setError(err.error || 'Failed to delete todo');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '20px auto', padding: '20px' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>My Todos</h2>
      
      {/* Display error message if any */}
      {error && (
        <div style={{ color: 'red', marginBottom: '15px', padding: '10px', backgroundColor: '#ffe6e6', borderRadius: '4px' }}>
          {error}
        </div>
      )}
      
      {/* Add new todo form */}
      <form onSubmit={handleAddTodo} style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', gap: '10px' }}>
          <input
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            placeholder="Enter a new todo..."
            style={{ 
              flex: 1, 
              padding: '10px', 
              border: '1px solid #ccc', 
              borderRadius: '4px',
              fontSize: '16px'
            }}
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !newTodo.trim()}
            style={{
              padding: '10px 20px',
              backgroundColor: loading ? '#ccc' : '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: loading ? 'not-allowed' : 'pointer',
              fontSize: '16px'
            }}
          >
            {loading ? 'Adding...' : 'Add Todo'}
          </button>
        </div>
      </form>
      
      {/* Loading indicator */}
      {loading && (
        <div style={{ textAlign: 'center', margin: '20px 0' }}>
          <p>Loading...</p>
        </div>
      )}
      
      {/* Todos list */}
      {todos.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
          <p>No todos yet. Add one above!</p>
        </div>
      ) : (
        <div>
          <h3 style={{ marginBottom: '15px' }}>Your Todos ({todos.length}):</h3>
          {todos.map((todo) => (
            <div
              key={todo.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '12px',
                marginBottom: '8px',
                backgroundColor: '#f8f9fa',
                border: '1px solid #dee2e6',
                borderRadius: '4px'
              }}
            >
              <span style={{ fontSize: '16px' }}>{todo.title}</span>
              <button
                onClick={() => handleDeleteTodo(todo.id)}
                disabled={loading}
                style={{
                  padding: '6px 12px',
                  backgroundColor: '#dc3545',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  fontSize: '14px'
                }}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TodoList;


