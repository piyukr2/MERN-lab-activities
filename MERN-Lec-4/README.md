# MERN Todo App with Redux and Authentication

A full-stack todo application built with MongoDB, Express.js, React, and Node.js, featuring Redux state management and JWT authentication.

## Features

- **User Authentication**: Sign up, sign in, and logout with JWT tokens
- **Persistent Storage**: MongoDB database for users and todos
- **Redux State Management**: Global state management for authentication and todos
- **Protected Routes**: Todos are user-specific and protected by authentication
- **Modern UI**: Clean and responsive user interface

## Project Structure

```
MERN-Lec-4/
├── backend/                 # Express.js backend
│   ├── models/             # MongoDB models
│   │   ├── User.js         # User schema with password hashing
│   │   └── Todo.js         # Todo schema linked to users
│   ├── routes/             # API routes
│   │   ├── auth.js         # Authentication routes
│   │   └── todos.js        # Todo CRUD routes
│   ├── middleware/         # Custom middleware
│   │   └── auth.js         # JWT authentication middleware
│   ├── package.json        # Backend dependencies
│   ├── server.js           # Main server file
│   └── README.md           # Backend setup instructions
├── frontend/               # React frontend
│   ├── src/
│   │   ├── store/          # Redux store configuration
│   │   │   ├── store.js    # Store setup
│   │   │   ├── authSlice.js # Authentication state
│   │   │   └── todoSlice.js # Todo state
│   │   ├── components/     # React components
│   │   │   ├── Signin.js   # Login component
│   │   │   ├── Signup.js   # Registration component
│   │   │   └── TodoList.js # Todo management component
│   │   ├── services/       # API services
│   │   │   └── api.js      # HTTP client configuration
│   │   ├── App.js          # Main app component
│   │   └── index.js        # React entry point
│   ├── public/
│   │   └── index.html      # HTML template
│   └── package.json        # Frontend dependencies
└── README.md               # This file
```

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

## Installation & Setup

### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env
# Edit .env with your MongoDB connection string and JWT secret

# Start MongoDB (if running locally)
# Make sure MongoDB is running on localhost:27017

# Start the backend server
npm run dev
```

The backend will run on `http://localhost:5000`

### 2. Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm start
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /signup` - Register new user
- `POST /signin` - Login user
- `POST /logout` - Logout user

### Todos (Protected)
- `GET /todos` - Get user's todos
- `POST /todos` - Create new todo
- `DELETE /todos/:id` - Delete todo

## Redux State Structure

### Auth Slice
```javascript
{
  token: string | null,
  user: object | null
}
```

### Todo Slice
```javascript
{
  todos: []
}
```

## Key Features Implementation

### 1. JWT Authentication
- JWT tokens stored in httpOnly cookies
- Automatic token verification on protected routes
- Password hashing with bcryptjs

### 2. Redux State Management
- Centralized state management
- Actions for authentication and todo operations
- Selectors for accessing state

### 3. Persistent Storage
- MongoDB collections for users and todos
- User-todo relationships maintained
- Data persists across server restarts

### 4. Protected Todo Features
- Todos are user-specific
- Authentication required for all todo operations
- Automatic state updates on CRUD operations

## Usage

1. **Sign Up**: Create a new account with email and password
2. **Sign In**: Login with existing credentials
3. **Add Todos**: Create new todo items
4. **View Todos**: See all your todos in a list
5. **Delete Todos**: Remove completed todos
6. **Logout**: Sign out and clear session

## Testing

The application includes comprehensive error handling and validation:

- Form validation for signup/signin
- Password strength requirements
- Duplicate email prevention
- Authentication error handling
- Todo operation error handling

## Security Features

- Password hashing with salt
- JWT token authentication
- HttpOnly cookies for token storage
- CORS configuration
- Input validation and sanitization

## Development Notes

- Backend uses Express.js with MongoDB
- Frontend uses React with Redux Toolkit
- Axios for HTTP requests
- Cookie-based authentication
- Responsive design with inline styles

## Troubleshooting

1. **MongoDB Connection Issues**: Ensure MongoDB is running and connection string is correct
2. **CORS Errors**: Check that frontend and backend URLs match in CORS configuration
3. **Authentication Issues**: Verify JWT secret is consistent between frontend and backend
4. **Port Conflicts**: Ensure ports 3000 and 5000 are available

## Future Enhancements

- Todo editing functionality
- Todo completion status
- User profile management
- Password reset functionality
- Email verification
- Todo categories and tags


