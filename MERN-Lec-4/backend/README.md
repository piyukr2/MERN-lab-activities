# Backend Setup Instructions

## Environment Variables
Create a `.env` file in the backend directory with the following variables:

```
MONGODB_URI=mongodb://localhost:27017/todoapp
JWT_SECRET=your-super-secret-jwt-key-change-in-production
PORT=5000
```

## Installation
```bash
cd backend
npm install
```

## Running the Server
```bash
# Development mode
npm run dev

# Production mode
npm start
```

## API Endpoints
- POST /signup - Register new user
- POST /signin - Login user
- POST /logout - Logout user
- GET /todos - Get user's todos
- POST /todos - Create new todo
- DELETE /todos/:id - Delete todo

## Database
The app uses MongoDB for persistent storage of users and todos.

