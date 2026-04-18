# 💻 APIVault - Part 7: Terminal Management Guide

---

## 🎯 UNDERSTANDING TERMINALS

**Terminal/Command Prompt** = Text interface to run commands

**Why multiple terminals?**
- Backend and Frontend run on different ports
- Both need to stay running simultaneously
- Can't run both in one terminal (one would block the other)

---

## 📊 TERMINAL SETUP VISUALIZATION

### Development Setup (2 Terminals Minimum)

```
Terminal 1: BACKEND                 Terminal 2: FRONTEND
─────────────────────────            ─────────────────────────
Location: /apivault/backend          Location: /apivault/frontend
Running: npm run dev                 Running: npm run dev
Port: 5000                           Port: 5173
Purpose: API Server                  Purpose: React Dev Server

Console output:                      Console output:
🚀 Server running on port 5000       VITE v5.0.0 ready in 300 ms
✅ MongoDB Connected                  ➜ Local: http://localhost:5173
```

---

## 🚀 HOW TO OPEN MULTIPLE TERMINALS

### Option 1: VS Code Integrated Terminal

**Most common for development!**

**Step-by-step:**

1. **Open VS Code**
2. **Open Terminal:** 
   - Menu: `View → Terminal`
   - Shortcut: `` Ctrl + ` `` (backtick)
   - Shortcut (Mac): `` Cmd + ` ``

3. **Split Terminal:**
   - Click the **"+"** icon (top right of terminal)
   - OR: `Ctrl + Shift + 5`
   - OR: Right-click terminal → "Split Terminal"

4. **Result:**
   ```
   ┌─────────────────────┬─────────────────────┐
   │   Terminal 1        │   Terminal 2        │
   │   (Backend)         │   (Frontend)        │
   └─────────────────────┴─────────────────────┘
   ```

5. **Switch between terminals:**
   - Click on the terminal panel
   - Or use dropdown menu at top right

---

### Option 2: Separate Terminal Windows

**For More Screen Space:**

**Windows:**
1. Open Command Prompt (Terminal 1)
2. Press `Win + R` → type `cmd` → Enter (Terminal 2)
3. Arrange windows side by side

**Mac:**
1. Open Terminal (Terminal 1)
2. `Cmd + N` for new window (Terminal 2)
3. Arrange windows

**Linux:**
1. Open Terminal (Terminal 1)
2. `Ctrl + Shift + N` for new window (Terminal 2)
3. Arrange windows

---

### Option 3: Terminal Tabs

**Windows Terminal / iTerm2:**

**Windows Terminal:**
1. Open Windows Terminal
2. `Ctrl + Shift + T` for new tab
3. Switch tabs: `Ctrl + Tab`

**Mac iTerm2:**
1. Open iTerm2
2. `Cmd + T` for new tab
3. Switch tabs: `Cmd + number`

---

## 📋 TYPICAL WORKFLOW

### Starting Development

**Terminal 1: Backend**
```bash
# 1. Navigate to backend
cd apivault/backend

# 2. Check you're in right place
pwd  # Should show: /path/to/apivault/backend

# 3. Start backend
npm run dev

# Output:
# 🚀 Server running on port 5000
# 🌍 Environment: development
# 📡 API Base: http://localhost:5000
# ✅ MongoDB Connected: cluster0-xxxxx.mongodb.net
# ────────────────────────────────
# Server logs will appear here as requests come in
```

**Terminal 2: Frontend**
```bash
# 1. Navigate to frontend
cd apivault/frontend

# 2. Check you're in right place
pwd  # Should show: /path/to/apivault/frontend

# 3. Start frontend
npm run dev

# Output:
# VITE v5.0.0 ready in 350 ms
#
# ➜ Local:   http://localhost:5173/
# ➜ Network: use --host to expose
# ➜ press h to show help
# ────────────────────────────────
# Vite server logs will appear here
```

**Both should now be running!**

---

## 🎨 VISUAL TERMINAL LAYOUT

### Recommended VS Code Setup

```
┌────────────────────────────────────────────────────────┐
│                    VS Code Window                      │
├────────────────────────────────────────────────────────┤
│                                                        │
│                    Code Editor                         │
│                   (Your files)                         │
│                                                        │
├─────────────────────┬──────────────────────────────────┤
│  Terminal 1         │  Terminal 2                      │
│  Backend            │  Frontend                        │
│  ─────────          │  ─────────                       │
│  $ cd backend       │  $ cd frontend                   │
│  $ npm run dev      │  $ npm run dev                   │
│                     │                                  │
│  🚀 Server 5000    │  ➜ Local: :5173                  │
│  ✅ MongoDB OK      │  Ready in 300ms                  │
└─────────────────────┴──────────────────────────────────┘
```

---

## ⚡ WHEN TO USE WHICH TERMINAL

### 2 Terminals: Standard Development

**Terminal 1: Backend**
- Running: `npm run dev`
- Purpose: API server
- Keep running: Always during development
- Logs: API requests, database operations, errors

**Terminal 2: Frontend**
- Running: `npm run dev`
- Purpose: React dev server
- Keep running: Always during development
- Logs: Hot reload, build warnings, compile errors

---

### 3 Terminals: Advanced Operations

**Terminal 3: Git & Commands**
- Purpose: Run additional commands without stopping servers
- Use for:
  - Git commands (`git add`, `git commit`, `git push`)
  - Installing packages (`npm install`)
  - Running database seeds (`node seed.js`)
  - Testing endpoints (using `curl`)
  - Checking logs

**Example scenario:**

```
Terminal 1: Backend (npm run dev) - RUNNING
Terminal 2: Frontend (npm run dev) - RUNNING
Terminal 3: 
  $ git add .
  $ git commit -m "Add new feature"
  $ git push
  $ npm install axios
```

---

### 4+ Terminals: Special Cases

**When you might need more:**

**Terminal 4: Database Operations**
```bash
mongosh "your_connection_string"  # MongoDB shell
```

**Terminal 5: Testing**
```bash
npm test  # Run test suite
```

**Terminal 6: Build Process**
```bash
npm run build  # Production build
```

---

## 🔄 STOPPING AND RESTARTING SERVERS

### Stopping a Server

**In the terminal running the server:**

**Windows/Linux/Mac:**
```
Press: Ctrl + C
```

**Mac alternative:**
```
Press: Cmd + C
```

**You'll see:**
```
^C
npm run dev exited with code 1
```

**Server is now stopped.**

---

### Restarting a Server

**After making changes:**

**Method 1: Auto-restart with Nodemon (Backend)**
```bash
# If using npm run dev (with nodemon)
# Just save file - it auto-restarts!
# You'll see: "Restarting due to changes..."
```

**Method 2: Auto-reload with Vite (Frontend)**
```bash
# If using npm run dev (with vite)
# Just save file - page auto-refreshes!
# You'll see: "hmr update"
```

**Method 3: Manual Restart**
```bash
# Stop: Ctrl + C
# Start again: npm run dev
```

---

## 🎯 COMMON TERMINAL COMMANDS

### Navigation

```bash
# See current location
pwd

# List files in current folder
ls          # Mac/Linux
dir         # Windows

# Change directory
cd folder_name

# Go up one level
cd ..

# Go to home directory
cd ~        # Mac/Linux
cd %USERPROFILE%  # Windows

# Clear terminal screen
clear       # Mac/Linux
cls         # Windows
```

### NPM Commands

```bash
# Install dependencies
npm install

# Install specific package
npm install package-name

# Start scripts
npm start           # Production mode
npm run dev         # Development mode

# Check Node/npm versions
node --version
npm --version
```

### Git Commands (Use in Terminal 3)

```bash
git status
git add .
git commit -m "message"
git push
git pull
```

---

## 🚨 TROUBLESHOOTING TERMINAL ISSUES

### Issue 1: "Port Already in Use"

**Error:**
```
Error: listen EADDRINUSE: address already in use :::5000
```

**Cause:** Another process using port 5000

**Fix:**

**Windows:**
```bash
# Find process using port
netstat -ano | findstr :5000

# Kill process (replace PID with actual number)
taskkill /PID <PID> /F
```

**Mac/Linux:**
```bash
# Find process using port
lsof -i :5000

# Kill process (replace PID)
kill -9 <PID>
```

**Or simply:**
```bash
# Use different port
PORT=5001 npm run dev
```

---

### Issue 2: Terminal Not Responding

**Symptoms:**
- Commands don't execute
- Can't type
- Frozen

**Fix:**
```
1. Press Ctrl + C (try to cancel current operation)
2. If still frozen, close terminal and open new one
3. Navigate back to project folder
4. Restart servers
```

---

### Issue 3: Command Not Found

**Error:**
```
npm: command not found
```

**Cause:** Node.js not installed or not in PATH

**Fix:**
1. Install Node.js from nodejs.org
2. Close and reopen terminal
3. Verify: `node --version`

---

### Issue 4: Wrong Directory

**Error:**
```
Error: Cannot find module './server.js'
```

**Cause:** Running command in wrong folder

**Fix:**
```bash
# Check where you are
pwd

# Navigate to correct folder
cd apivault/backend  # For backend
cd apivault/frontend  # For frontend
```

---

## 📚 TERMINAL CHEAT SHEET

### Essential Commands

```bash
# Navigation
pwd                    # Print working directory
cd <folder>           # Change directory
cd ..                 # Go up one level
ls / dir              # List files

# NPM
npm install           # Install dependencies
npm run dev           # Start development server
npm start             # Start production server
Ctrl + C              # Stop server

# Git
git status            # Check changes
git add .             # Stage all changes
git commit -m "msg"   # Commit
git push              # Upload to GitHub

# Utilities
clear / cls           # Clear screen
exit                  # Close terminal
```

---

## 🎓 WORKFLOW EXAMPLES

### Example 1: Starting Fresh Development Session

```bash
# Terminal 1
cd apivault/backend
npm run dev
# ✅ Backend running on :5000

# Terminal 2  
cd apivault/frontend
npm run dev
# ✅ Frontend running on :5173

# Terminal 3 (optional)
cd apivault/backend
# Ready for Git commands
```

---

### Example 2: Installing New Package

**Scenario:** Need to install `moment` package for backend

```bash
# DON'T do this in Terminal 1 (stops server)

# Terminal 3 (or new terminal)
cd apivault/backend
npm install moment

# Output:
# added 1 package...

# Terminal 1 (backend) will auto-restart if using nodemon
# You'll see: "Restarting due to changes..."
```

---

### Example 3: Committing Changes

**Scenario:** Made changes, want to commit

```bash
# Terminal 1 & 2: Keep running!

# Terminal 3
cd apivault/backend    # or frontend
git add .
git commit -m "Add new API endpoint"
git push

# Servers continue running in other terminals
```

---

### Example 4: Debugging Backend Issue

**Scenario:** Need to check backend logs

```bash
# Terminal 1: Backend running
# Look at console output here
# You'll see all API requests, errors, database operations

# If need to restart:
Ctrl + C
npm run dev
```

---

## ✅ TERMINAL BEST PRACTICES

### 1. **Name Your Terminals**

In VS Code:
- Right-click terminal tab
- Select "Rename"
- Name: "Backend", "Frontend", "Git"

### 2. **Keep Them Organized**

```
Left side: Backend
Right side: Frontend
Bottom: Git/Commands
```

### 3. **Use Colors (Optional)**

**VS Code:**
- Settings → Terminal → Integrated: Terminal Tab Color
- Backend: Red
- Frontend: Blue
- Git: Green

### 4. **Save Terminal Commands**

Create `package.json` scripts:
```json
{
  "scripts": {
    "dev": "nodemon server.js",
    "seed": "node seed.js",
    "test": "jest"
  }
}
```

Then just: `npm run <script>`

---

## 🎯 SUMMARY

**Minimum terminals needed:**
- **2 terminals** - Backend + Frontend

**Recommended setup:**
- **3 terminals** - Backend + Frontend + Git/Commands

**When to add more:**
- Database operations
- Testing
- Building
- Multiple services

**Key points:**
- ✅ Backend must stay running
- ✅ Frontend must stay running  
- ✅ Use separate terminal for other commands
- ✅ `Ctrl + C` to stop servers
- ✅ Check you're in right directory (`pwd`)

---

**🎉 You now understand terminal management!**

Remember:
- Backend = Terminal 1 (always running)
- Frontend = Terminal 2 (always running)
- Everything else = Terminal 3+

---

**Next:** Complete App.jsx and routing setup
