# 🚀 QUICK START GUIDE

## Task Management System - MERN + Vite

### ⚡ Fastest Way to Get Started

#### Step 1: Install Dependencies
```powershell
.\install.ps1
```
This will install all dependencies for both backend and frontend.

#### Step 2: Start MongoDB
- **Option A**: Start local MongoDB
  ```powershell
  # Start MongoDB service (Windows)
  net start MongoDB
  ```

- **Option B**: Use MongoDB Atlas (Cloud)
  - Create free account at https://www.mongodb.com/cloud/atlas
  - Get connection string
  - Update `backend\.env` file

#### Step 3: Run the Application
```powershell
.\start.ps1
```

This will open two terminal windows:
- Backend Server (Port 5000)
- Frontend Server (Port 3000)

#### Step 4: Open Browser
Navigate to: **http://localhost:3000**

---

## 🎯 What You Can Do

### Create Tasks
1. Fill the form on the left
2. Add title, description, priority, and due date
3. Click "Create Task"

### Manage Tasks
- **Edit**: Click ✏️ button
- **Delete**: Click 🗑️ button
- **Change Status**: Use dropdown (Pending → In Progress → Completed)

### Filter Tasks
- Click "All", "Pending", "In Progress", or "Completed" buttons
- View statistics at the top

---

## 📂 Project Files Created

### Backend (Node.js + Express + MongoDB)
```
backend/
├── config/database.js          # MongoDB connection
├── models/Task.js              # Task schema
├── routes/taskRoutes.js        # API endpoints
├── server.js                   # Express server
├── package.json                # Dependencies
└── .env                        # Environment config
```

### Frontend (React + Vite)
```
frontend/
├── src/
│   ├── components/
│   │   ├── TaskForm.jsx        # Create/Edit form
│   │   ├── TaskForm.css
│   │   ├── TaskList.jsx        # Task list
│   │   ├── TaskList.css
│   │   ├── TaskItem.jsx        # Single task card
│   │   ├── TaskItem.css
│   │   ├── TaskFilter.jsx      # Filter buttons
│   │   └── TaskFilter.css
│   ├── services/
│   │   └── api.js              # API calls
│   ├── App.jsx                 # Main app
│   ├── App.css
│   ├── main.jsx                # Entry point
│   └── index.css
├── package.json
└── vite.config.js
```

---

## 🛠️ Manual Installation (Alternative)

If scripts don't work, run these commands:

### Backend
```powershell
cd backend
npm install
npm run dev
```

### Frontend (in new terminal)
```powershell
cd frontend
npm install
npm run dev
```

---

## ❗ Troubleshooting

### MongoDB Not Running
```powershell
# Check if MongoDB is running
Get-Service MongoDB

# Start MongoDB
net start MongoDB
```

### Port Already in Use
- Backend: Change `PORT` in `backend\.env`
- Frontend: Change port in `frontend\vite.config.js`

### Cannot Connect to Backend
1. Ensure backend is running on port 5000
2. Check console for errors
3. Verify `.env` file exists in backend folder

---

## 📋 Features Included

✅ Complete CRUD operations
✅ Task status management (Pending, In Progress, Completed)
✅ Priority levels (Low, Medium, High)
✅ Due date tracking
✅ Real-time statistics dashboard
✅ Filter by status
✅ Responsive design
✅ Form validation
✅ Error handling

---

## 🎨 Technology Stack

**Frontend:**
- React 18
- Vite
- Axios
- CSS3

**Backend:**
- Node.js
- Express
- MongoDB
- Mongoose

---

## 📚 Next Steps

1. **Customize**: Edit CSS files to change colors and styling
2. **Extend**: Add new features like user authentication
3. **Deploy**: Build for production and deploy to hosting service

For more details, see:
- **README.md** - Complete documentation
- **SETUP.md** - Detailed setup instructions

---

## 💡 Tips

- Press `Ctrl+C` in terminal windows to stop servers
- Backend API is available at http://localhost:5000/api/tasks
- Frontend dev server has hot reload - changes appear instantly
- MongoDB data persists between restarts

---

**Happy Task Managing! 🎉**
