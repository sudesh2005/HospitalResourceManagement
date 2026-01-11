# ⚡ Quick Setup Commands - Cheat Sheet

## 🚀 Fast Track Setup (Copy & Paste)

### For Windows Users

```batch
# 1. Clone/Download the project (if using Git)
git clone <repository-url>
cd HospitalResourceManagement

# 2. Install Backend Dependencies
cd backend
npm install
cd ..

# 3. Install Frontend Dependencies
cd client
npm install
cd ..

# 4. Create Backend .env file
cd backend
echo MONGODB_URI=mongodb://localhost:27017/hospital-management > .env
echo PORT=3001 >> .env
echo NODE_ENV=development >> .env
cd ..

# 5. Create Frontend .env.local file
cd client
echo VITE_API_URL=http://localhost:3001 > .env.local
cd ..

# 6. Seed the Database
cd backend
npm run seed
cd ..

# 7. Start the Application
QUICK_START.bat
```

### For Mac/Linux Users

```bash
# 1. Clone/Download the project (if using Git)
git clone <repository-url>
cd HospitalResourceManagement

# 2. Install Backend Dependencies
cd backend
npm install
cd ..

# 3. Install Frontend Dependencies
cd client
npm install
cd ..

# 4. Create Backend .env file
cd backend
cat > .env << EOF
MONGODB_URI=mongodb://localhost:27017/hospital-management
PORT=3001
NODE_ENV=development
EOF
cd ..

# 5. Create Frontend .env.local file
cd client
cat > .env.local << EOF
VITE_API_URL=http://localhost:3001
EOF
cd ..

# 6. Seed the Database
cd backend
npm run seed
cd ..

# 7. Start Backend (Terminal 1)
cd backend
npm run dev

# 8. Start Frontend (Terminal 2 - open new terminal)
cd client
npm run dev
```

---

## 📋 Essential Commands

### One-Time Setup

| Step | Command | Location |
|------|---------|----------|
| Install Backend | `npm install` | `/backend` |
| Install Frontend | `npm install` | `/client` |
| Seed Database | `npm run seed` | `/backend` |

### Daily Use

| Action | Command | Location |
|--------|---------|----------|
| Start Everything | `QUICK_START.bat` | `/root` (Windows) |
| Start Backend | `npm run dev` | `/backend` |
| Start Frontend | `npm run dev` | `/client` |

### MongoDB

| Action | Windows | Mac | Linux |
|--------|---------|-----|-------|
| Start | `net start MongoDB` | `brew services start mongodb-community` | `sudo systemctl start mongod` |
| Stop | `net stop MongoDB` | `brew services stop mongodb-community` | `sudo systemctl stop mongod` |
| Status | `tasklist \| findstr mongod` | `brew services list` | `sudo systemctl status mongod` |

---

## 🌐 Access Points

| Service | URL | Default Port |
|---------|-----|--------------|
| Frontend | http://localhost:5173 | 5173 |
| Backend API | http://localhost:3001 | 3001 |
| MongoDB | mongodb://localhost:27017 | 27017 |

---

## 🔑 Default Login Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@hospital.com | admin123 |
| Doctor | doctor@hospital.com | doctor123 |
| Nurse | nurse@hospital.com | nurse123 |

---

## 🛠️ Troubleshooting Quick Fixes

### Port Already in Use

**Windows:**
```batch
# Find process on port 3001
netstat -ano | findstr :3001

# Kill process (replace <PID> with actual PID)
taskkill /PID <PID> /F
```

**Mac/Linux:**
```bash
# Kill process on port 3001
lsof -ti:3001 | xargs kill -9

# Kill process on port 5173
lsof -ti:5173 | xargs kill -9
```

### MongoDB Not Running

**Windows:**
```batch
net start MongoDB
```

**Mac:**
```bash
brew services start mongodb-community
```

**Linux:**
```bash
sudo systemctl start mongod
```

### Clean Install (if modules corrupted)

```bash
# Backend
cd backend
rm -rf node_modules package-lock.json
npm install

# Frontend
cd client
rm -rf node_modules package-lock.json
npm install
```

---

## 📦 Required Software

| Software | Minimum Version | Download Link |
|----------|----------------|---------------|
| Node.js | v18.0.0 | https://nodejs.org/ |
| MongoDB | v6.0.0 | https://www.mongodb.com/try/download/community |
| Git | Latest | https://git-scm.com/ |

### Verify Installation

```bash
node --version    # Should show v18.0.0 or higher
npm --version     # Should show v9.0.0 or higher
git --version     # Should show version number
mongod --version  # Should show v6.0.0 or higher
```

---

## 🎯 Quick Start Checklist

- [ ] Node.js installed
- [ ] MongoDB installed and running
- [ ] Project downloaded/cloned
- [ ] Backend dependencies installed
- [ ] Frontend dependencies installed
- [ ] `.env` files created
- [ ] Database seeded
- [ ] Backend running on port 3001
- [ ] Frontend running on port 5173
- [ ] Can access http://localhost:5173
- [ ] Can login successfully

---

## 📁 Project Structure (Quick Reference)

```
HospitalResourceManagement/
├── backend/           # Node.js + Express + MongoDB
│   ├── .env          # ⚠️ CREATE THIS
│   └── package.json
├── client/           # React + Vite
│   ├── .env.local    # ⚠️ CREATE THIS
│   └── package.json
└── QUICK_START.bat   # ▶️ RUN THIS (Windows)
```

---

## 🔄 Common Workflows

### First Time Setup

```bash
1. npm install (in backend/)
2. npm install (in client/)
3. Create .env files
4. npm run seed (in backend/)
5. QUICK_START.bat
```

### Daily Development

```bash
1. Start MongoDB
2. QUICK_START.bat
3. Open http://localhost:5173
```

### After Pulling Updates

```bash
1. npm install (in backend/)
2. npm install (in client/)
3. Restart servers
```

---

## 🆘 Emergency Commands

### Reset Everything

```bash
# Stop all servers (Ctrl+C in terminals)

# Delete all node_modules
cd backend && rm -rf node_modules package-lock.json
cd ../client && rm -rf node_modules package-lock.json

# Reinstall everything
cd ../backend && npm install
cd ../client && npm install

# Restart
cd .. && QUICK_START.bat
```

### Reset Database

```bash
cd backend
npm run seed
```

### Clear Browser Cache

```
Press: Ctrl + Shift + Delete
Clear: Cached images and files
```

---

## 📞 Quick Help

| Issue | Solution |
|-------|----------|
| Port in use | Kill process or change port |
| MongoDB error | Start MongoDB service |
| Module not found | Run `npm install` |
| Blank page | Check browser console (F12) |
| CORS error | Ensure backend is running |
| Login fails | Check if database is seeded |

---

## 🎉 Success Indicators

✅ Backend terminal shows: "Server running on port 3001"  
✅ Backend terminal shows: "MongoDB connected successfully"  
✅ Frontend terminal shows: "Local: http://localhost:5173/"  
✅ Browser opens and shows login page  
✅ Can login with default credentials  
✅ Dashboard loads with data  

---

**Print this page for quick reference! 📄**

**Last Updated:** January 11, 2026
