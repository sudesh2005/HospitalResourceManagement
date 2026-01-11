# 🚀 Hospital Resource Management System - Setup Guide

## Complete Installation Guide for New Users

This guide will help you set up and run the Hospital Resource Management System on your PC.

---

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [Getting the Project](#getting-the-project)
3. [Installation Steps](#installation-steps)
4. [Running the Application](#running-the-application)
5. [Accessing the System](#accessing-the-system)
6. [Troubleshooting](#troubleshooting)
7. [Project Structure](#project-structure)

---

## 📦 Prerequisites

Before you begin, ensure you have the following installed on your PC:

### Required Software

1. **Node.js** (v18.0.0 or higher)
   - Download from: https://nodejs.org/
   - Verify installation:
     ```bash
     node --version
     npm --version
     ```

2. **MongoDB** (v6.0 or higher)
   - **Option A - Local Installation:**
     - Download from: https://www.mongodb.com/try/download/community
     - Install and start MongoDB service
   
   - **Option B - MongoDB Atlas (Cloud):**
     - Create free account at: https://www.mongodb.com/cloud/atlas
     - Create a cluster and get connection string

3. **Git** (for cloning the repository)
   - Download from: https://git-scm.com/
   - Verify installation:
     ```bash
     git --version
     ```

4. **Code Editor** (Optional but recommended)
   - Visual Studio Code: https://code.visualstudio.com/
   - Or any editor of your choice

---

## 🔽 Getting the Project

### Method 1: Clone from Git Repository

If the project is hosted on GitHub/GitLab/Bitbucket:

```bash
# Clone the repository
git clone <repository-url>

# Navigate to project directory
cd HospitalResourceManagement
```

### Method 2: Download ZIP File

If you received the project as a ZIP file:

1. Extract the ZIP file to your desired location
2. Open terminal/command prompt
3. Navigate to the extracted folder:
   ```bash
   cd path/to/HospitalResourceManagement
   ```

### Method 3: Copy from Source

If copying from another PC:

1. Copy the entire `HospitalResourceManagement` folder
2. Paste it to your desired location
3. Navigate to the folder in terminal

---

## 🛠️ Installation Steps

### Step 1: Install Backend Dependencies

```bash
# Navigate to backend folder
cd backend

# Install all dependencies
npm install

# Go back to root directory
cd ..
```

**Expected output:** Dependencies installed successfully (express, mongoose, cors, etc.)

### Step 2: Install Frontend Dependencies

```bash
# Navigate to client folder
cd client

# Install all dependencies
npm install

# Go back to root directory
cd ..
```

**Expected output:** Dependencies installed successfully (react, vite, recharts, etc.)

### Step 3: Configure Environment Variables

#### For Backend:

Create a `.env` file in the `backend` folder:

```bash
# Navigate to backend folder
cd backend

# Create .env file (Windows)
type nul > .env

# OR Create .env file (Mac/Linux)
touch .env
```

Add the following content to `backend/.env`:

```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/hospital-management

# Server Port
PORT=3001

# Environment
NODE_ENV=development
```

**For MongoDB Atlas (Cloud):**
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/hospital-management?retryWrites=true&w=majority
PORT=3001
NODE_ENV=development
```

#### For Frontend:

Create a `.env.local` file in the `client` folder:

```bash
# Navigate to client folder
cd client

# Create .env.local file (Windows)
type nul > .env.local

# OR Create .env.local file (Mac/Linux)
touch .env.local
```

Add the following content to `client/.env.local`:

```env
VITE_API_URL=http://localhost:3001
```

### Step 4: Seed the Database (Optional but Recommended)

```bash
# Navigate to backend folder
cd backend

# Run the seed script
npm run seed

# Go back to root directory
cd ..
```

**Expected output:** Sample data created for beds, equipment, staff, and patients.

---

## 🚀 Running the Application

### Option 1: Quick Start (Recommended)

Use the provided batch file to start both backend and frontend:

**Windows:**
```bash
# From the root directory
QUICK_START.bat
```

This will:
- Start the backend server on `http://localhost:3001`
- Start the frontend on `http://localhost:5173`
- Open two terminal windows

**Mac/Linux:**
Create a shell script or run manually (see Option 2)

### Option 2: Manual Start

#### Terminal 1 - Start Backend:

```bash
# Navigate to backend folder
cd backend

# Start the backend server
npm run dev
```

**Expected output:**
```
Server running on port 3001
MongoDB connected successfully
```

#### Terminal 2 - Start Frontend:

```bash
# Navigate to client folder (open new terminal)
cd client

# Start the frontend development server
npm run dev
```

**Expected output:**
```
VITE v7.2.4  ready in XXX ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

---

## 🌐 Accessing the System

### 1. Open Your Browser

Navigate to: **http://localhost:5173**

### 2. Login Credentials

If you ran the seed script, use these default credentials:

**Admin Account:**
- Email: `admin@hospital.com`
- Password: `admin123`

**Doctor Account:**
- Email: `doctor@hospital.com`
- Password: `doctor123`

**Nurse Account:**
- Email: `nurse@hospital.com`
- Password: `nurse123`

### 3. Explore the Features

After logging in, you can access:

- 📊 **Dashboard** - Overview of hospital resources
- 👥 **Patients** - Patient management
- 👨‍⚕️ **Doctors** - Doctor directory
- 🛏️ **Beds** - Bed management
- 📅 **Appointments** - Appointment scheduling
- 📦 **Inventory** - Inventory management
- 🔧 **Equipment** - Equipment tracking
- 📈 **Predictions** - Predictive analytics (NEW!)

---

## 🔧 Troubleshooting

### Common Issues and Solutions

#### Issue 1: "Port already in use"

**Error:** `Port 3001 is already in use`

**Solution:**
```bash
# Windows - Kill process on port 3001
netstat -ano | findstr :3001
taskkill /PID <PID> /F

# Mac/Linux - Kill process on port 3001
lsof -ti:3001 | xargs kill -9
```

Or change the port in `backend/.env`:
```env
PORT=3002
```

#### Issue 2: "MongoDB connection failed"

**Error:** `MongooseServerSelectionError: connect ECONNREFUSED`

**Solutions:**

1. **Check if MongoDB is running:**
   ```bash
   # Windows
   net start MongoDB
   
   # Mac
   brew services start mongodb-community
   
   # Linux
   sudo systemctl start mongod
   ```

2. **Verify connection string in `.env`:**
   ```env
   MONGODB_URI=mongodb://localhost:27017/hospital-management
   ```

3. **Use MongoDB Atlas (cloud):**
   - Create account at mongodb.com/cloud/atlas
   - Get connection string
   - Update `.env` file

#### Issue 3: "Module not found"

**Error:** `Cannot find module 'express'` or similar

**Solution:**
```bash
# Delete node_modules and reinstall
cd backend
rm -rf node_modules package-lock.json
npm install

cd ../client
rm -rf node_modules package-lock.json
npm install
```

#### Issue 4: "npm command not found"

**Error:** `'npm' is not recognized as an internal or external command`

**Solution:**
- Install Node.js from https://nodejs.org/
- Restart your terminal/command prompt
- Verify installation: `node --version`

#### Issue 5: Frontend not loading

**Error:** Blank page or errors in browser console

**Solutions:**

1. **Clear browser cache:**
   - Press `Ctrl + Shift + Delete`
   - Clear cached images and files

2. **Check browser console:**
   - Press `F12` to open developer tools
   - Look for errors in Console tab

3. **Restart frontend:**
   ```bash
   cd client
   npm run dev
   ```

#### Issue 6: CORS errors

**Error:** `Access to fetch at 'http://localhost:3001' has been blocked by CORS policy`

**Solution:**
- Ensure backend is running
- Check `backend/server.js` has CORS enabled
- Verify `VITE_API_URL` in `client/.env.local`

---

## 📁 Project Structure

```
HospitalResourceManagement/
│
├── backend/                    # Backend (Node.js + Express + MongoDB)
│   ├── models/                 # Database models
│   ├── routes/                 # API routes
│   ├── middleware/             # Validation middleware
│   ├── server.js               # Main server file
│   ├── seed.js                 # Database seeding script
│   ├── package.json            # Backend dependencies
│   └── .env                    # Environment variables (create this)
│
├── client/                     # Frontend (React + Vite)
│   ├── src/
│   │   ├── components/         # React components
│   │   ├── pages/              # Page components
│   │   ├── store/              # State management
│   │   ├── utils/              # Utility functions
│   │   ├── App.jsx             # Main app component
│   │   └── main.jsx            # Entry point
│   ├── public/                 # Static assets
│   ├── package.json            # Frontend dependencies
│   ├── vite.config.js          # Vite configuration
│   ├── tailwind.config.js      # Tailwind CSS config
│   └── .env.local              # Environment variables (create this)
│
├── QUICK_START.bat             # Quick start script (Windows)
├── README.md                   # Project documentation
├── SETUP_GUIDE_FOR_NEW_USERS.md # This file
└── .gitignore                  # Git ignore file
```

---

## 📝 Quick Reference Commands

### Backend Commands

```bash
cd backend

# Install dependencies
npm install

# Start development server
npm run dev

# Start production server
npm start

# Seed database
npm run seed
```

### Frontend Commands

```bash
cd client

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Database Commands

```bash
# Start MongoDB (Windows)
net start MongoDB

# Start MongoDB (Mac)
brew services start mongodb-community

# Start MongoDB (Linux)
sudo systemctl start mongod

# Stop MongoDB (Windows)
net stop MongoDB

# Stop MongoDB (Mac)
brew services stop mongodb-community

# Stop MongoDB (Linux)
sudo systemctl stop mongod
```

---

## 🎯 Next Steps After Setup

1. **Explore the Dashboard** - Get familiar with the interface
2. **Test CRUD Operations** - Create, read, update, delete resources
3. **Check Predictions Module** - View predictive analytics
4. **Review Documentation** - Read other .md files in the project
5. **Customize** - Modify as per your requirements

---

## 📚 Additional Documentation

- **API Documentation**: `API_TEST_GUIDE.md`
- **Backend Details**: `BACKEND_COMPLETION_SUMMARY.md`
- **Architecture**: `ARCHITECTURE.md`
- **Predictions Module**: `PREDICTIONS_MODULE_DOCUMENTATION.md`
- **Project Summary**: `PROJECT_SUMMARY.md`

---

## 🆘 Getting Help

### If you encounter issues:

1. **Check this troubleshooting section** above
2. **Review error messages** carefully
3. **Check browser console** (F12) for frontend errors
4. **Check terminal output** for backend errors
5. **Verify all prerequisites** are installed
6. **Ensure MongoDB is running**
7. **Check environment variables** in `.env` files

### Common Checks:

```bash
# Verify Node.js installation
node --version
npm --version

# Verify Git installation
git --version

# Check if MongoDB is running (Windows)
tasklist | findstr mongod

# Check if MongoDB is running (Mac/Linux)
ps aux | grep mongod

# Check if ports are available
netstat -ano | findstr :3001
netstat -ano | findstr :5173
```

---

## ✅ Setup Checklist

Use this checklist to ensure everything is set up correctly:

- [ ] Node.js installed (v18+)
- [ ] MongoDB installed and running
- [ ] Git installed (if cloning)
- [ ] Project downloaded/cloned
- [ ] Backend dependencies installed (`npm install` in backend/)
- [ ] Frontend dependencies installed (`npm install` in client/)
- [ ] Backend `.env` file created and configured
- [ ] Frontend `.env.local` file created and configured
- [ ] Database seeded (`npm run seed` in backend/)
- [ ] Backend server running (port 3001)
- [ ] Frontend server running (port 5173)
- [ ] Can access http://localhost:5173
- [ ] Can login with default credentials
- [ ] All features working

---

## 🎉 Success!

If you've completed all the steps and can access the application, congratulations! 🎊

You now have a fully functional Hospital Resource Management System running on your PC.

### What's Next?

- Explore all the features
- Create your own data
- Customize the system
- Deploy to production (if needed)

---

## 📞 Support

For additional help or questions:

1. Check the documentation files in the project
2. Review the code comments
3. Check the GitHub issues (if applicable)
4. Contact the project maintainer

---

**Last Updated:** January 11, 2026  
**Version:** 1.0.0  
**Compatibility:** Windows, Mac, Linux

---

**Happy Coding! 🚀**
