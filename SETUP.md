# Task Management System - Setup Guide

## Project Structure
```
task-manager/
├── backend/          # Node.js + Express API
│   ├── config/       # Database configuration
│   ├── models/       # MongoDB models
│   ├── routes/       # API routes
│   ├── server.js     # Entry point
│   └── package.json
└── frontend/         # React + Vite UI
    ├── src/
    │   ├── components/  # React components
    │   ├── services/    # API services
    │   ├── App.jsx
    │   └── main.jsx
    └── package.json
```

## Installation Steps

### 1. Install MongoDB
- **Windows**: Download from https://www.mongodb.com/try/download/community
- Or use MongoDB Atlas (cloud): https://www.mongodb.com/cloud/atlas

### 2. Backend Setup
```powershell
cd backend
npm install
```

### 3. Configure Environment Variables
Edit `backend/.env` and update MongoDB connection:
```
MONGODB_URI=mongodb://localhost:27017/taskmanager
PORT=5000
```

For MongoDB Atlas, use:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/taskmanager
```

### 4. Frontend Setup
```powershell
cd frontend
npm install
```

## Running the Application

### Option 1: Run Manually (Two Terminals)

**Terminal 1 - Backend:**
```powershell
cd backend
npm run dev
```
Backend will run on http://localhost:5000

**Terminal 2 - Frontend:**
```powershell
cd frontend
npm run dev
```
Frontend will run on http://localhost:3000

### Option 2: Use the provided scripts (see below)

## Quick Start Scripts

I've created PowerShell scripts for easy setup and running.

## Features

### Task Management
- ✅ Create tasks with title, description, priority, and due date
- ✅ Update task details and status
- ✅ Delete tasks with confirmation
- ✅ Filter tasks by status (All, Pending, In Progress, Completed)

### Status Tracking
- **Pending**: New tasks waiting to be started
- **In Progress**: Tasks currently being worked on
- **Completed**: Finished tasks

### Priority Levels
- **Low**: Can be done later
- **Medium**: Normal priority
- **High**: Urgent tasks

### Statistics Dashboard
- Real-time count of tasks by status
- Total task count
- Visual indicators for each category

## API Endpoints

### GET /api/tasks
Get all tasks

### GET /api/tasks/status/:status
Get tasks by status (Pending, In Progress, Completed)

### GET /api/tasks/:id
Get a single task by ID

### POST /api/tasks
Create a new task
```json
{
  "title": "Task title",
  "description": "Task description",
  "status": "Pending",
  "priority": "Medium",
  "dueDate": "2025-12-31"
}
```

### PUT /api/tasks/:id
Update a task

### DELETE /api/tasks/:id
Delete a task

## Technologies Used

### Backend
- **Node.js**: JavaScript runtime
- **Express**: Web framework
- **MongoDB**: Database
- **Mongoose**: MongoDB ODM
- **CORS**: Cross-origin resource sharing
- **dotenv**: Environment variables

### Frontend
- **React**: UI library
- **Vite**: Build tool and dev server
- **Axios**: HTTP client
- **CSS**: Styling

## Troubleshooting

### Backend won't start
- Ensure MongoDB is running
- Check `.env` file has correct MongoDB URI
- Verify port 5000 is not in use

### Frontend can't connect to backend
- Ensure backend is running on port 5000
- Check browser console for errors
- Verify CORS is configured correctly

### Database connection errors
- Check MongoDB service is running
- Verify connection string in `.env`
- For Atlas, check network access settings

## Project Features Completed

✅ Full MERN stack implementation
✅ CRUD operations for tasks
✅ Status-based task organization
✅ Priority levels
✅ Due date tracking
✅ Real-time statistics
✅ Responsive UI design
✅ Filter and search functionality
✅ Error handling
✅ Form validation

## Next Steps (Optional Enhancements)

- Add user authentication
- Implement task categories/tags
- Add search functionality
- Enable task sorting
- Add notifications for due dates
- Implement task assignment to users
- Add dark mode
- Export tasks to CSV/PDF
