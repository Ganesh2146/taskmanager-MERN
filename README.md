# Task Manager - Complete MERN Stack Application

A full-featured task management system built with MongoDB, Express, React, and Node.js (MERN stack) using Vite for optimal development experience.

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- PowerShell (Windows)

### Installation

1. **Clone or navigate to the project directory**
   ```powershell
   cd task-manager
   ```

2. **Install all dependencies**
   ```powershell
   .\install.ps1
   ```

3. **Configure MongoDB**
   - Edit `backend/.env` file
   - Update `MONGODB_URI` with your MongoDB connection string
   - Default: `mongodb://localhost:27017/taskmanager`

4. **Start the application**
   ```powershell
   .\start.ps1
   ```

5. **Open your browser**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 📁 Project Structure

```
task-manager/
├── backend/                 # Node.js + Express API
│   ├── config/
│   │   └── database.js     # MongoDB connection
│   ├── models/
│   │   └── Task.js         # Task model schema
│   ├── routes/
│   │   └── taskRoutes.js   # API endpoints
│   ├── server.js           # Express server
│   ├── package.json
│   └── .env                # Environment variables
│
├── frontend/               # React + Vite application
│   ├── src/
│   │   ├── components/
│   │   │   ├── TaskForm.jsx       # Create/Edit form
│   │   │   ├── TaskList.jsx       # Task list container
│   │   │   ├── TaskItem.jsx       # Individual task
│   │   │   └── TaskFilter.jsx     # Status filter
│   │   ├── services/
│   │   │   └── api.js             # API calls
│   │   ├── App.jsx                # Main component
│   │   └── main.jsx               # Entry point
│   ├── package.json
│   └── vite.config.js
│
├── install.ps1             # Installation script
├── start.ps1               # Start both servers
├── SETUP.md                # Detailed setup guide
└── README.md               # This file
```

## ✨ Features

### Task Management
- ✅ **Create Tasks**: Add new tasks with title, description, priority, and due date
- ✅ **Edit Tasks**: Update any task details
- ✅ **Delete Tasks**: Remove tasks with confirmation
- ✅ **Status Tracking**: Track tasks through Pending → In Progress → Completed
- ✅ **Priority Levels**: Organize by Low, Medium, or High priority
- ✅ **Due Dates**: Set and track task deadlines

### User Interface
- 📊 **Statistics Dashboard**: Real-time count of tasks by status
- 🔍 **Smart Filtering**: Filter tasks by status (All, Pending, In Progress, Completed)
- 🎨 **Modern Design**: Clean, responsive interface with smooth animations
- 📱 **Mobile Responsive**: Works perfectly on all device sizes
- 🎯 **Priority Badges**: Visual indicators for task importance
- 🔄 **Real-time Updates**: Instant UI updates after any operation

### Technical Features
- ⚡ **Fast Development**: Vite for instant hot module replacement
- 🔒 **Data Validation**: Input validation on both frontend and backend
- 🛡️ **Error Handling**: Comprehensive error handling and user feedback
- 🔌 **RESTful API**: Clean, well-structured API endpoints
- 💾 **MongoDB**: Efficient document-based data storage

## 🛠️ Technology Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Axios** - HTTP client
- **CSS3** - Modern styling with gradients and animations

## 📖 API Documentation

### Base URL
`http://localhost:5000/api/tasks`

### Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get single task |
| GET | `/api/tasks/status/:status` | Get tasks by status |
| POST | `/api/tasks` | Create new task |
| PUT | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |

### Request/Response Examples

**Create Task (POST /api/tasks)**
```json
{
  "title": "Complete project documentation",
  "description": "Write comprehensive README and setup guide",
  "status": "Pending",
  "priority": "High",
  "dueDate": "2025-11-30"
}
```

**Response**
```json
{
  "_id": "673d...",
  "title": "Complete project documentation",
  "description": "Write comprehensive README and setup guide",
  "status": "Pending",
  "priority": "High",
  "dueDate": "2025-11-30T00:00:00.000Z",
  "createdAt": "2025-11-20T...",
  "updatedAt": "2025-11-20T..."
}
```

## 🔧 Configuration

### Backend Configuration (`backend/.env`)
```env
MONGODB_URI=mongodb://localhost:27017/taskmanager
PORT=5000
```

### Frontend Configuration (`frontend/vite.config.js`)
- Development server port: 3000
- API proxy configured to backend port 5000

## 🚦 Running the Project

### Option 1: Using Scripts (Recommended)
```powershell
# Install dependencies
.\install.ps1

# Start both servers
.\start.ps1
```

### Option 2: Manual Start

**Terminal 1 - Backend:**
```powershell
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```powershell
cd frontend
npm run dev
```

## 📝 Usage Guide

1. **Create a Task**
   - Fill in the form on the left side
   - All fields with * are required
   - Click "Create Task"

2. **Edit a Task**
   - Click the "✏️ Edit" button on any task
   - Form will populate with task data
   - Make changes and click "Update Task"

3. **Change Task Status**
   - Use the status dropdown on each task card
   - Changes are saved immediately

4. **Filter Tasks**
   - Use filter buttons to view specific status
   - "All" shows all tasks

5. **Delete a Task**
   - Click "🗑️ Delete" button
   - Confirm the deletion

## 🐛 Troubleshooting

### Backend Issues

**MongoDB Connection Error**
- Ensure MongoDB is running: `mongod`
- Check connection string in `.env`
- For Windows: Start MongoDB service in Services

**Port Already in Use**
- Change PORT in `backend/.env`
- Kill process using port 5000: `Get-Process -Id (Get-NetTCPConnection -LocalPort 5000).OwningProcess | Stop-Process`

### Frontend Issues

**Cannot Connect to Backend**
- Verify backend is running on port 5000
- Check browser console for errors
- Ensure CORS is properly configured

**Vite Build Errors**
- Delete `node_modules` and run `npm install` again
- Clear Vite cache: `npm run dev -- --force`

## 🎨 Customization

### Changing Colors
Edit `frontend/src/App.css` and component CSS files to modify:
- Gradient backgrounds
- Button colors
- Card styling
- Priority badge colors

### Adding Features
- User authentication: Add JWT to backend, login forms to frontend
- Task categories: Extend Task model, add category selector
- Search: Implement text search in TaskFilter component
- Sorting: Add sort options by date, priority, status

## 📦 Building for Production

### Backend
```powershell
cd backend
# Set NODE_ENV=production in .env
npm start
```

### Frontend
```powershell
cd frontend
npm run build
npm run preview
```

## 🤝 Contributing

This is a complete project ready for use or further development. Feel free to:
- Add new features
- Improve the UI/UX
- Optimize performance
- Add tests

## 📄 License

This project is open source and available for educational purposes.

## 👥 Support

For detailed setup instructions, see `SETUP.md`

For issues or questions:
1. Check the troubleshooting section
2. Review the setup guide
3. Verify all dependencies are installed correctly

## 🎯 Project Highlights

✅ **Production Ready**: Complete error handling and validation  
✅ **Clean Code**: Well-organized, commented, and maintainable  
✅ **Modern Stack**: Latest versions of React, Vite, and Express  
✅ **Responsive Design**: Mobile-first, works on all devices  
✅ **Easy Setup**: One-command installation and startup  
✅ **Full CRUD**: Complete Create, Read, Update, Delete operations  
✅ **Real-time Stats**: Live task statistics dashboard  

---

**Built with ❤️ using MERN Stack + Vite**
"# taskmanager-MERN" 
