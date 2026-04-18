# 📋 APIVault - Master Commands Reference

---

## 🚀 QUICK START COMMANDS

### Initial Setup (One-time)

```bash
# 1. Create project folders
mkdir apivault
cd apivault

# 2. Setup Backend
mkdir backend
cd backend
npm init -y
npm install express mongoose dotenv cors bcryptjs jsonwebtoken axios
npm install --save-dev nodemon

# 3. Setup Frontend (from apivault folder)
cd ..
npm create vite@latest frontend -- --template react
cd frontend
npm install
npm install axios react-router-dom
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

---

## 💻 DAILY DEVELOPMENT WORKFLOW

### Start Development (2 Terminals)

**Terminal 1: Backend**
```bash
cd apivault/backend
npm run dev

# Expected output:
# 🚀 Server running on port 5000
# ✅ MongoDB Connected
```

**Terminal 2: Frontend**
```bash
cd apivault/frontend
npm run dev

# Expected output:
# ➜ Local: http://localhost:5173/
```

### Stop Servers
```bash
# In each terminal:
Ctrl + C
```

---

## 📦 GIT COMMANDS

### First Time Setup

```bash
# Backend
cd apivault/backend
git init
git add .
git commit -m "Initial backend setup"
git remote add origin https://github.com/USERNAME/apivault-backend.git
git branch -M main
git push -u origin main

# Frontend
cd ../frontend
git init
git add .
git commit -m "Initial frontend setup"
git remote add origin https://github.com/USERNAME/apivault-frontend.git
git branch -M main
git push -u origin main
```

### Regular Updates

```bash
# Check what changed
git status

# Add changes
git add .

# Commit with message
git commit -m "Add new feature"

# Push to GitHub
git push

# Pull latest changes
git pull
```

---

## 🗄️ MONGODB COMMANDS

### Connection String Format
```
mongodb+srv://USERNAME:PASSWORD@cluster.xxxxx.mongodb.net/DATABASE?retryWrites=true&w=majority
```

### Example Connection String
```
mongodb+srv://apivault_user:xK9mP2vQ8rT5nL4j@cluster0.xxxxx.mongodb.net/apivault?retryWrites=true&w=majority
```

### Seed Sample Data
```bash
cd backend
node seed.js
```

---

## 🚀 DEPLOYMENT COMMANDS

### Deploy to Render (Backend)

**No commands needed!**
- Push to GitHub
- Render auto-deploys from main branch

**Check deployment:**
```bash
# Test your deployed API
curl https://apivault-backend.onrender.com
```

### Deploy to Vercel (Frontend)

**No commands needed!**
- Push to GitHub
- Vercel auto-deploys from main branch

**Preview deployment:**
```
https://apivault-frontend.vercel.app
```

---

## 🧪 TESTING COMMANDS

### Test Backend API

**Using curl:**

```bash
# Health check
curl http://localhost:5000

# Register user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Get APIs (with token)
curl http://localhost:5000/api/apis \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Using Postman/Thunder Client:**
- Import collection
- Test all endpoints
- Save environment variables

---

## 🔧 NPM SCRIPTS REFERENCE

### Backend (package.json scripts)

```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js",
    "seed": "node seed.js"
  }
}
```

**Usage:**
```bash
npm start      # Production mode
npm run dev    # Development with auto-restart
npm run seed   # Seed sample data
```

### Frontend (package.json scripts)

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

**Usage:**
```bash
npm run dev      # Development server
npm run build    # Production build
npm run preview  # Preview production build
```

---

## 📊 PROJECT STRUCTURE COMMANDS

### Navigate to folders

```bash
# From root
cd apivault

# To backend
cd backend

# To frontend
cd frontend

# Go up one level
cd ..

# Go to home directory
cd ~

# Check current location
pwd
```

### View project structure

```bash
# List files (Mac/Linux)
ls
ls -la    # Show hidden files

# List files (Windows)
dir

# View file tree
tree      # If installed
```

---

## 🛠️ TROUBLESHOOTING COMMANDS

### Check versions

```bash
node --version
npm --version
git --version
mongod --version  # If MongoDB installed locally
```

### Clear npm cache

```bash
npm cache clean --force
```

### Remove node_modules and reinstall

```bash
# Delete node_modules
rm -rf node_modules  # Mac/Linux
rmdir /s node_modules  # Windows

# Reinstall
npm install
```

### Kill process on port

**Mac/Linux:**
```bash
# Find process on port 5000
lsof -i :5000

# Kill process (replace PID)
kill -9 PID
```

**Windows:**
```bash
# Find process
netstat -ano | findstr :5000

# Kill process (replace PID)
taskkill /PID PID /F
```

---

## 🌐 ENVIRONMENT VARIABLES

### Backend .env

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/apivault
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:5173
```

### Frontend .env

```env
VITE_API_URL=http://localhost:5000/api
```

### Production .env (Render)

```env
PORT=5000
NODE_ENV=production
MONGO_URI=mongodb+srv://...
JWT_SECRET=production_secret
JWT_EXPIRE=7d
FRONTEND_URL=https://apivault-frontend.vercel.app
```

---

## 📱 USEFUL SHORTCUTS

### VS Code

```
Ctrl + `           Open terminal
Ctrl + Shift + `   New terminal
Ctrl + P           Quick file search
Ctrl + Shift + F   Search in all files
Ctrl + /           Comment line
Ctrl + S           Save file
Ctrl + Z           Undo
Ctrl + Shift + Z   Redo
```

### Terminal

```
Ctrl + C           Stop running process
Ctrl + L           Clear terminal
Tab                Autocomplete
↑ / ↓             Previous/Next command
Ctrl + R           Search command history
```

---

## 🎯 COMMON TASK COMMANDS

### Install new package

```bash
# Backend
cd backend
npm install package-name

# Frontend
cd frontend
npm install package-name
```

### Update dependencies

```bash
# Check outdated packages
npm outdated

# Update all packages
npm update

# Update specific package
npm install package-name@latest
```

### Create new file

```bash
# Mac/Linux
touch filename.js

# Windows
type nul > filename.js

# Or create in VS Code:
# Ctrl + N, then Ctrl + S to save
```

---

## 🔍 DEBUGGING COMMANDS

### View logs

```bash
# Backend - in terminal running npm run dev
# Logs appear automatically

# Check specific log file (if using logger)
tail -f logs/error.log

# Render logs
# View in Render dashboard → Logs tab
```

### Network debugging

```bash
# Test if port is accessible
curl http://localhost:5000

# Test with headers
curl -I http://localhost:5000

# Test POST request
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"test123"}'
```

---

## 📚 QUICK REFERENCE

### Start fresh session

```bash
# 1. Start backend (Terminal 1)
cd apivault/backend && npm run dev

# 2. Start frontend (Terminal 2)
cd apivault/frontend && npm run dev

# 3. Open browser
# http://localhost:5173
```

### Deploy updates

```bash
# 1. Make changes
# Edit files...

# 2. Test locally
npm run dev

# 3. Commit and push
git add .
git commit -m "Description of changes"
git push

# 4. Wait 2-5 minutes
# Check Render/Vercel dashboard for deployment status
```

### Reset everything

```bash
# Delete node_modules
rm -rf node_modules

# Delete package-lock.json
rm package-lock.json

# Reinstall
npm install

# Restart servers
npm run dev
```

---

## 💡 PRO TIPS

### Alias commands (add to ~/.bashrc or ~/.zshrc)

```bash
# Backend shortcuts
alias bdev="cd ~/apivault/backend && npm run dev"
alias bstart="cd ~/apivault/backend && npm start"

# Frontend shortcuts
alias fdev="cd ~/apivault/frontend && npm run dev"
alias fbuild="cd ~/apivault/frontend && npm run build"

# Git shortcuts
alias gs="git status"
alias ga="git add ."
alias gc="git commit -m"
alias gp="git push"

# Reload aliases
source ~/.bashrc  # or ~/.zshrc
```

### Package.json custom scripts

```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js",
    "seed": "node seed.js",
    "clean": "rm -rf node_modules package-lock.json",
    "reinstall": "npm run clean && npm install",
    "reset-db": "node scripts/resetDatabase.js"
  }
}
```

---

## ✅ COMMAND CHEAT SHEET

**Most used commands:**

```bash
# Setup
npm install                # Install dependencies
npm init -y               # Initialize project

# Development
npm run dev               # Start dev server
Ctrl + C                  # Stop server

# Git
git status                # Check changes
git add .                 # Stage all changes
git commit -m "msg"       # Commit
git push                  # Push to GitHub

# Navigation
cd folder                 # Change directory
cd ..                     # Go up
pwd                       # Show current location
ls / dir                  # List files

# NPM
npm install pkg           # Install package
npm uninstall pkg         # Remove package
npm update                # Update packages
```

---

**🎉 Save this file for quick reference during development!**

**Tip:** Keep this file open in a separate tab while coding for instant command lookup.
