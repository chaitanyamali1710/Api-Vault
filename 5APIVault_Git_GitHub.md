# 📦 APIVault - Part 5: Git & GitHub Setup

---

## 🎯 WHAT IS GIT & GITHUB?

**Git** = Version control system (tracks changes in your code)
- Like "Save" button with history
- Can undo changes
- Work with teammates

**GitHub** = Cloud storage for Git repositories
- Backup your code online
- Share with others
- Deploy apps from here

**Analogy:**
- Git = Microsoft Word's "Track Changes" feature
- GitHub = Google Drive for code

---

## 📋 GIT BASICS FOR BEGINNERS

### Important Git Concepts

**1. Repository (Repo):**
- Your project folder tracked by Git
- Contains all files + history

**2. Commit:**
- A "save point" in your project
- Like a checkpoint in a video game

**3. Branch:**
- A parallel version of your code
- Default branch: `main` or `master`

**4. Push:**
- Upload local commits to GitHub

**5. Pull:**
- Download changes from GitHub

---

## 🚀 SETUP GIT FOR YOUR PROJECT

### Step 1: Initialize Git in Backend

**Open Terminal in backend folder:**

```bash
# Navigate to backend folder
cd apivault/backend

# Initialize Git
git init
```

**Output:**
```
Initialized empty Git repository in /path/to/apivault/backend/.git/
```

**What this does:**
- Creates hidden `.git` folder
- Starts tracking changes

### Step 2: Configure Git (First time only)

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

**Example:**
```bash
git config --global user.name "John Doe"
git config --global user.email "john@example.com"
```

**Check configuration:**
```bash
git config --list
```

### Step 3: Create .gitignore

**Already created earlier!** Make sure it exists:

**File:** `backend/.gitignore`

```gitignore
# Dependencies
node_modules/

# Environment variables
.env
.env.local
.env.production

# Log files
*.log
npm-debug.log*

# OS files
.DS_Store
Thumbs.db

# IDE files
.vscode/
.idea/
```

**Why .gitignore?**
- Prevents uploading node_modules (huge folder)
- Keeps secrets (.env) private
- Ignores temporary files

### Step 4: Make First Commit

```bash
# Check what files will be added
git status
```

**Output:**
```
On branch main

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        .gitignore
        config/
        controllers/
        middleware/
        models/
        routes/
        package.json
        server.js
```

**Add all files:**
```bash
git add .
```

**What `.` means:** Add ALL files (except those in .gitignore)

**Create commit:**
```bash
git commit -m "Initial backend setup with auth and API routes"
```

**Output:**
```
[main (root-commit) a1b2c3d] Initial backend setup with auth and API routes
 15 files changed, 850 insertions(+)
 create mode 100644 .gitignore
 create mode 100644 config/db.js
 ...
```

**Check commit history:**
```bash
git log
```

---

### Step 5: Initialize Git in Frontend

**Open NEW Terminal for frontend:**

```bash
# Navigate to frontend folder
cd apivault/frontend

# Initialize Git
git init

# Add all files
git add .

# Create commit
git commit -m "Initial frontend setup with React and Tailwind"
```

---

## 🌐 CREATE GITHUB REPOSITORY

### Step 1: Create GitHub Account

1. **Visit:** https://github.com/signup
2. **Enter:**
   - Email address
   - Password
   - Username (e.g., johndoe123)
3. **Verify account**
4. **Choose:** Free plan

### Step 2: Create New Repository

1. **Click:** Green "New" button (or +  → New repository)

2. **Repository details:**
   ```
   Repository name: apivault-backend
   Description: APIVault - Public API Testing Hub (Backend)
   
   Visibility:
   ○ Public (visible to everyone)
   ● Private (only you can see)
   
   ⚠️ For learning: Choose Private
   
   Initialize repository:
   ☐ Add a README file (DON'T check - we already have code)
   ☐ Add .gitignore (DON'T check - we already have it)
   ☐ Choose a license (SKIP for now)
   ```

3. **Click:** "Create repository"

### Step 3: Link Local Repo to GitHub

**You'll see a page with commands. Copy the "push an existing repository" section:**

**In your backend terminal:**
```bash
# Add remote repository
git remote add origin https://github.com/YOUR_USERNAME/apivault-backend.git

# Rename branch to main (if needed)
git branch -M main

# Push code to GitHub
git push -u origin main
```

**Example with actual username:**
```bash
git remote add origin https://github.com/johndoe123/apivault-backend.git
git branch -M main
git push -u origin main
```

**Might ask for authentication:**
- **Username:** Your GitHub username
- **Password:** Use Personal Access Token (not your GitHub password)

### Step 4: Create Personal Access Token (if needed)

**GitHub stopped accepting passwords in 2021. You need a token.**

1. **Go to:** https://github.com/settings/tokens
2. **Click:** "Generate new token (classic)"
3. **Note:** APIVault Access
4. **Expiration:** 90 days (or No expiration)
5. **Select scopes:**
   - ✅ repo (full control)
6. **Click:** "Generate token"
7. **COPY TOKEN NOW!** (You can't see it again)
   ```
   Example: ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   ```
8. **Use this as password** when pushing to GitHub

### Step 5: Repeat for Frontend

**Create another repository:**
```
Repository name: apivault-frontend
Description: APIVault - Public API Testing Hub (Frontend)
Visibility: Private
```

**In frontend terminal:**
```bash
git remote add origin https://github.com/YOUR_USERNAME/apivault-frontend.git
git branch -M main
git push -u origin main
```

---

## 🔄 DAILY GIT WORKFLOW

### Making Changes

**1. Edit your code** (e.g., add a new feature)

**2. Check what changed:**
```bash
git status
```

**Output:**
```
On branch main
Changes not staged for commit:
  modified:   controllers/apiController.js
  modified:   routes/apis.js
```

**3. See exact changes:**
```bash
git diff
```

**4. Stage changes:**
```bash
# Add specific file
git add controllers/apiController.js

# Or add all changed files
git add .
```

**5. Commit with meaningful message:**
```bash
git commit -m "Add endpoint for rating APIs"
```

**6. Push to GitHub:**
```bash
git push
```

---

## 📝 GOOD COMMIT MESSAGE EXAMPLES

**❌ Bad:**
```bash
git commit -m "update"
git commit -m "fix"
git commit -m "changes"
```

**✅ Good:**
```bash
git commit -m "Add user authentication with JWT"
git commit -m "Fix API rate limit tracking bug"
git commit -m "Update API card component styling"
git commit -m "Add MongoDB connection error handling"
```

**Format:**
```
Type: Brief description

Types:
- feat: New feature
- fix: Bug fix
- docs: Documentation
- style: Code formatting
- refactor: Code restructuring
- test: Adding tests
```

**Examples:**
```bash
git commit -m "feat: Add code generation for Python"
git commit -m "fix: Resolve CORS error in production"
git commit -m "docs: Update README with setup instructions"
git commit -m "style: Format code with Prettier"
```

---

## 🌳 WORKING WITH BRANCHES

**Why branches?**
- Work on features without breaking main code
- Test changes safely
- Collaborate with teammates

### Create and Switch Branch

```bash
# Create new branch
git branch feature/add-favorites

# Switch to branch
git checkout feature/add-favorites

# OR do both in one command
git checkout -b feature/add-favorites
```

### Work on Branch

```bash
# Make changes...
git add .
git commit -m "feat: Add ability to favorite APIs"

# Push branch to GitHub
git push -u origin feature/add-favorites
```

### Merge Branch to Main

```bash
# Switch back to main
git checkout main

# Merge feature branch
git merge feature/add-favorites

# Push updated main
git push
```

### Delete Branch (after merging)

```bash
# Delete local branch
git branch -d feature/add-favorites

# Delete remote branch
git push origin --delete feature/add-favorites
```

---

## 🔍 USEFUL GIT COMMANDS

### View History

```bash
# See commit history
git log

# See compact history
git log --oneline

# See last 5 commits
git log -5

# See changes in commits
git log -p
```

### Undo Changes

```bash
# Undo changes in working directory (not committed)
git checkout -- filename.js

# Undo all uncommitted changes
git reset --hard

# Undo last commit (keep changes)
git reset --soft HEAD~1

# Undo last commit (discard changes)
git reset --hard HEAD~1
```

### View Differences

```bash
# See unstaged changes
git diff

# See staged changes
git diff --staged

# Compare branches
git diff main..feature/new-feature
```

### Stash Changes (temporary save)

```bash
# Save changes without committing
git stash

# See stashed changes
git stash list

# Apply stashed changes
git stash apply

# Apply and remove from stash
git stash pop
```

---

## 🚨 COMMON GIT PROBLEMS & SOLUTIONS

### Problem 1: "fatal: not a git repository"

**Cause:** You're not in a Git-initialized folder

**Fix:**
```bash
# Make sure you're in project folder
cd apivault/backend

# Initialize Git
git init
```

### Problem 2: "error: failed to push some refs"

**Cause:** Remote has changes you don't have locally

**Fix:**
```bash
# Pull changes first
git pull origin main

# Then push
git push
```

### Problem 3: Accidentally committed .env file

**Fix:**
```bash
# Remove from Git tracking (keeps local file)
git rm --cached .env

# Add to .gitignore
echo ".env" >> .gitignore

# Commit the removal
git add .gitignore
git commit -m "Remove .env from tracking"
git push
```

**Then on GitHub:**
1. Go to repository settings
2. Secrets → Actions → Manage Environment Secrets
3. Add .env variables as secrets

### Problem 4: Merge Conflicts

**When:** Two people edit same file

**Fix:**
```bash
# Open conflicted file
# You'll see:
<<<<<<< HEAD
Your changes
=======
Their changes
>>>>>>> branch-name

# Edit to keep what you want
# Remove conflict markers
# Save file

git add filename.js
git commit -m "Resolve merge conflict"
```

### Problem 5: Want to start over

**Fix:**
```bash
# Delete .git folder (loses all history)
rm -rf .git

# Start fresh
git init
git add .
git commit -m "Fresh start"
```

---

## 📊 PROJECT STRUCTURE ON GITHUB

**Your GitHub should have 2 repositories:**

### Repository 1: apivault-backend
```
apivault-backend/
├── .gitignore
├── README.md
├── package.json
├── server.js
├── config/
├── controllers/
├── middleware/
├── models/
└── routes/
```

### Repository 2: apivault-frontend
```
apivault-frontend/
├── .gitignore
├── README.md
├── package.json
├── index.html
├── vite.config.js
└── src/
    ├── components/
    ├── pages/
    ├── context/
    └── utils/
```

---

## ✅ CHECKLIST

Before moving to deployment:

- [ ] Git installed and configured
- [ ] Backend repository initialized
- [ ] Frontend repository initialized
- [ ] Both pushed to GitHub
- [ ] .env files in .gitignore (NOT uploaded)
- [ ] GitHub account created
- [ ] Personal Access Token saved (for authentication)

---

## 🎓 GIT CHEAT SHEET

```bash
# Setup
git init                          # Initialize repo
git clone <url>                   # Copy repo from GitHub

# Basic workflow
git status                        # Check status
git add .                         # Stage all changes
git commit -m "message"           # Commit changes
git push                          # Upload to GitHub
git pull                          # Download from GitHub

# Branches
git branch                        # List branches
git branch <name>                 # Create branch
git checkout <name>               # Switch branch
git merge <branch>                # Merge branch

# Info
git log                           # View history
git diff                          # See changes
git remote -v                     # See remote URL

# Undo
git reset --soft HEAD~1           # Undo last commit (keep changes)
git reset --hard HEAD~1           # Undo last commit (discard changes)
git checkout -- <file>            # Undo file changes
```

---

**Next:** Part 6 - Deployment to Render & Vercel

