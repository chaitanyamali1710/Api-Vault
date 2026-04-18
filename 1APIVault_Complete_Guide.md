# 🎯 APIVault - Public API Testing + Documentation Hub
## Complete Guide From Zero to Deployment

---

## 📚 TABLE OF CONTENTS

1. [Understanding Key Concepts](#concepts)
2. [Project Overview](#overview)
3. [Prerequisites & Setup](#prerequisites)
4. [Project Architecture](#architecture)
5. [Backend Development](#backend)
6. [Frontend Development](#frontend)
7. [Database Setup](#database)
8. [Git & Version Control](#git)
9. [Deployment Guide](#deployment)
10. [Terminal Management](#terminals)

---

## 🧠 PART 1: UNDERSTANDING KEY CONCEPTS {#concepts}

### What is an API?
**API (Application Programming Interface)** = A way for two applications to talk to each other.

**Real-world example:**
- You (your app) want to know the weather
- You ask a weather service (API): "What's the weather in Pune?"
- Weather service responds: "25°C, Sunny"

### What are "Dead APIs"?
**Dead API** = An API that no longer works or responds.

**Why APIs die:**
- Company shut down the service
- API moved to a new URL
- Service discontinued without notice

**Example:**
```
Dead API: https://api.oldservice.com/data
Status: 404 Not Found (Service doesn't exist anymore)
```

### What is "Rate Limiting"?
**Rate Limit** = Maximum number of API calls you can make in a time period.

**Why it exists:** Prevent abuse and manage server load.

**Example:**
```
Free Tier: 100 requests per hour
If you make 101 requests → Error: "Rate limit exceeded"
```

**Common Rate Limits:**
- 100 requests/hour (free tier)
- 1000 requests/day (basic plan)
- Unlimited (premium plan)

### What is JWT (JSON Web Token)?
**JWT** = A secure way to verify who you are without sending your password every time.

**How it works:**
1. You login with username/password
2. Server gives you a JWT (like a digital badge)
3. Every future request, you show this badge
4. Server verifies the badge (no password needed)

**JWT Structure:**
```
header.payload.signature
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxMjM0NSJ9.signature_here
```

**What's inside:**
- **Header**: Algorithm used (HS256)
- **Payload**: User data (userId, email)
- **Signature**: Secret code to verify it's real

### What is MERN Stack?
**M**ongoDB - Database (stores data)
**E**xpress - Backend framework (handles requests)
**R**eact - Frontend (what users see)
**N**ode.js - JavaScript runtime (runs backend code)

### What is REST API?
**REST** = Way to structure API endpoints using HTTP methods.

**HTTP Methods:**
- **GET**: Read data (get list of APIs)
- **POST**: Create data (add new API)
- **PUT**: Update data (edit API details)
- **DELETE**: Remove data (delete API)

**Example:**
```
GET    /api/apis       → Get all APIs
POST   /api/apis       → Add new API
PUT    /api/apis/:id   → Update specific API
DELETE /api/apis/:id   → Delete specific API
```

---

## 🎨 PART 2: PROJECT OVERVIEW {#overview}

### What We're Building

**APIVault** is a platform where developers can:
1. **Discover** curated public APIs (Weather, Movies, Currency, etc.)
2. **Test** APIs directly in browser (no Postman needed)
3. **Generate** code snippets in JavaScript, Python, Java
4. **Track** rate limits and API status
5. **Save** favorite APIs to personal collection
6. **Document** their own API notes

### Features Breakdown

#### 1. API Directory (Curated List)
```
Categories:
├── Weather APIs
├── Currency Exchange
├── Movie/TV Shows
├── News
├── Social Media
├── AI/ML Services
└── Fun/Random
```

#### 2. In-Browser Testing Console
```
User Flow:
1. Select an API from directory
2. See API details (endpoints, auth type, limits)
3. Click "Test in Browser"
4. Enter required parameters
5. Click "Send Request"
6. View formatted response (JSON, XML, etc.)
```

#### 3. Auto Code Generation
```
Input: API test result
Output: Copy-paste ready code in:
  - JavaScript (Fetch API)
  - JavaScript (Axios)
  - Python (Requests)
  - Java (HttpClient)
  - cURL command
```

#### 4. Rate Limit Tracker
```
Display:
- Current usage: 45/100 requests
- Reset time: 32 minutes
- Status: ⚠️ Approaching limit
```

#### 5. Personal Collection
```
User can:
- Save tested APIs
- Add custom notes
- Organize by folders
- Export as JSON/Markdown
```

---

## ⚙️ PART 3: PREREQUISITES & SETUP {#prerequisites}

### Software You Need to Install

#### 1. Node.js & npm
**What it is:** JavaScript runtime to run backend code.

**Installation:**
```bash
# Check if already installed
node --version
npm --version

# If not installed, download from: https://nodejs.org/
# Choose LTS version (Long Term Support)
```

**After Installation:**
```bash
# Verify
node --version  # Should show: v20.x.x or higher
npm --version   # Should show: 10.x.x or higher
```

#### 2. Git
**What it is:** Version control system to track code changes.

**Installation:**
```bash
# Check if installed
git --version

# Windows: Download from https://git-scm.com/
# Mac: Already installed or `brew install git`
# Linux: sudo apt-get install git
```

**Configure Git:**
```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

#### 3. VS Code (Code Editor)
**Download:** https://code.visualstudio.com/

**Essential Extensions to Install:**
1. ES7+ React/Redux/React-Native snippets
2. Prettier - Code formatter
3. ESLint
4. Tailwind CSS IntelliSense
5. GitLens
6. Thunder Client (for API testing)

#### 4. MongoDB Compass (Optional)
**What it is:** Visual interface to see your database.
**Download:** https://www.mongodb.com/try/download/compass

---

## 🏗️ PART 4: PROJECT ARCHITECTURE {#architecture}

### Folder Structure
```
apivault/
├── backend/                 # Node.js + Express server
│   ├── config/             # Database & environment config
│   │   └── db.js
│   ├── controllers/        # Business logic
│   │   ├── authController.js
│   │   ├── apiController.js
│   │   └── userController.js
│   ├── middleware/         # JWT verification, error handling
│   │   ├── auth.js
│   │   └── errorHandler.js
│   ├── models/             # Database schemas
│   │   ├── User.js
│   │   ├── API.js
│   │   └── Collection.js
│   ├── routes/             # API endpoints
│   │   ├── auth.js
│   │   ├── apis.js
│   │   └── user.js
│   ├── utils/              # Helper functions
│   │   ├── codeGenerator.js
│   │   └── rateLimitTracker.js
│   ├── .env                # Secret keys (never commit!)
│   ├── .gitignore
│   ├── package.json
│   └── server.js           # Entry point
│
├── frontend/               # React + Vite app
│   ├── public/
│   │   └── vite.svg
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   │   ├── Navbar.jsx
│   │   │   ├── APICard.jsx
│   │   │   ├── TestConsole.jsx
│   │   │   ├── CodeGenerator.jsx
│   │   │   └── RateLimitBadge.jsx
│   │   ├── pages/          # Main pages
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── APIDirectory.jsx
│   │   │   └── MyCollection.jsx
│   │   ├── context/        # Global state (Auth, APIs)
│   │   │   └── AuthContext.jsx
│   │   ├── utils/          # Helper functions
│   │   │   └── api.js      # Axios instance
│   │   ├── App.jsx         # Main app component
│   │   ├── main.jsx        # Entry point
│   │   └── index.css       # Global styles
│   ├── .env                # API base URL
│   ├── .gitignore
│   ├── package.json
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── index.html
│
└── README.md               # Project documentation
```

### How Components Talk to Each Other

```
User Browser (React)
       ↓
    Frontend (Port 5173)
       ↓
    Axios HTTP Request
       ↓
    Backend (Port 5000)
       ↓
    MongoDB Database
       ↓
    Response back to Frontend
       ↓
    Display to User
```

---

## 🔧 PART 5: BACKEND DEVELOPMENT {#backend}

### Step 1: Create Project Folder

**Open Terminal/Command Prompt:**
```bash
# Create main folder
mkdir apivault
cd apivault

# Create backend folder
mkdir backend
cd backend
```

**What just happened:**
- `mkdir` = Make Directory (create folder)
- `cd` = Change Directory (go inside folder)

### Step 2: Initialize Node.js Project

```bash
npm init -y
```

**What this does:**
- Creates `package.json` file
- This file tracks all your project dependencies (libraries)

**Output you'll see:**
```json
{
  "name": "backend",
  "version": "1.0.0",
  "description": "",
  "main": "index.js",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1"
  },
  "keywords": [],
  "author": "",
  "license": "ISC"
}
```

### Step 3: Install Backend Dependencies

```bash
npm install express mongoose dotenv cors bcryptjs jsonwebtoken axios
npm install --save-dev nodemon
```

**What each package does:**

| Package | Purpose | Example |
|---------|---------|---------|
| **express** | Web framework for handling routes | `app.get('/api/users')` |
| **mongoose** | MongoDB object modeling | Define User schema |
| **dotenv** | Load environment variables | Hide API keys |
| **cors** | Allow frontend to talk to backend | Cross-origin requests |
| **bcryptjs** | Hash passwords securely | Store passwords safely |
| **jsonwebtoken** | Create JWT tokens | User authentication |
| **axios** | Make HTTP requests | Test external APIs |
| **nodemon** | Auto-restart server on code change | Development tool |

**After installation, package.json will update:**
```json
{
  "dependencies": {
    "express": "^4.18.2",
    "mongoose": "^8.0.0",
    // ... other packages
  },
  "devDependencies": {
    "nodemon": "^3.0.1"
  }
}
```

### Step 4: Update package.json Scripts

**Open `package.json` and modify the scripts section:**
```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  }
}
```

**What this means:**
- `npm start` → Runs server in production mode
- `npm run dev` → Runs server with auto-restart (for development)

### Step 5: Create .env File (Environment Variables)

**Create file:** `backend/.env`

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Connection (we'll fill this later)
MONGO_URI=your_mongodb_connection_string_here

# JWT Secret (random string for security)
JWT_SECRET=your_super_secret_random_string_here_make_it_long_and_complex

# JWT Expiration
JWT_EXPIRE=7d

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:5173
```

**How to generate JWT_SECRET:**
```bash
# Option 1: Use Node.js
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"

# Option 2: Use online generator
# Visit: https://www.grc.com/passwords.htm
```

**⚠️ IMPORTANT:** Never commit `.env` file to Git! It contains secrets.

### Step 6: Create .gitignore File

**Create file:** `backend/.gitignore`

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

**What this does:**
- Tells Git to ignore these files/folders
- Prevents uploading sensitive data to GitHub

---

## 📊 PART 6: DATABASE MODELS {#database}

### Understanding MongoDB Collections

**MongoDB Structure:**
```
Database: apivault
  └── Collections (like tables in SQL)
      ├── users
      ├── apis
      └── collections
```

**Collection = Table**
**Document = Row**

### Model 1: User Schema

**Create file:** `backend/models/User.js`

```javascript
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  // Basic Information
  name: {
    type: String,
    required: [true, 'Please provide a name'],
    trim: true,
    maxlength: [50, 'Name cannot be more than 50 characters']
  },
  
  email: {
    type: String,
    required: [true, 'Please provide an email'],
    unique: true,
    lowercase: true,
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
      'Please provide a valid email'
    ]
  },
  
  password: {
    type: String,
    required: [true, 'Please provide a password'],
    minlength: [6, 'Password must be at least 6 characters'],
    select: false  // Don't return password in queries by default
  },
  
  // User Role
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  },
  
  // Profile
  avatar: {
    type: String,
    default: 'https://ui-avatars.com/api/?background=random'
  },
  
  // Saved APIs (references to API collection)
  savedAPIs: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'API'
  }],
  
  // User's custom API collections
  customCollections: [{
    name: String,
    apis: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'API'
    }],
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  
  // Timestamps
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true  // Automatically adds createdAt and updatedAt
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  // Only hash if password is modified
  if (!this.isModified('password')) {
    next();
  }
  
  // Generate salt and hash
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Method to compare passwords
userSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
```

**Explanation:**

1. **Schema Definition:**
   - Defines structure of User documents
   - Specifies data types, validation rules

2. **Password Hashing:**
   - Never store plain text passwords
   - Uses bcrypt to hash (one-way encryption)
   - Salt = random data added to password before hashing

3. **Pre-save Hook:**
   - Runs before saving to database
   - Automatically hashes password

4. **Methods:**
   - `matchPassword()` - Compare login password with hashed password

### Model 2: API Schema

**Create file:** `backend/models/API.js`

```javascript
const mongoose = require('mongoose');

const apiSchema = new mongoose.Schema({
  // Basic Information
  name: {
    type: String,
    required: [true, 'API name is required'],
    trim: true,
    unique: true
  },
  
  description: {
    type: String,
    required: [true, 'API description is required'],
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  
  category: {
    type: String,
    required: true,
    enum: [
      'Weather',
      'Currency',
      'Movies',
      'News',
      'Social Media',
      'AI/ML',
      'Sports',
      'Finance',
      'Games',
      'Food',
      'Animals',
      'Random/Fun',
      'Other'
    ]
  },
  
  // API Details
  baseURL: {
    type: String,
    required: [true, 'Base URL is required']
  },
  
  authType: {
    type: String,
    enum: ['none', 'apiKey', 'oauth', 'bearer'],
    default: 'none'
  },
  
  authDetails: {
    headerName: String,      // e.g., 'X-API-Key'
    paramName: String,       // e.g., 'api_key'
    authInstructions: String // How to get API key
  },
  
  // Endpoints
  endpoints: [{
    method: {
      type: String,
      enum: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
      required: true
    },
    path: {
      type: String,
      required: true
    },
    description: String,
    parameters: [{
      name: String,
      type: String,
      required: Boolean,
      description: String,
      example: String
    }],
    exampleResponse: mongoose.Schema.Types.Mixed
  }],
  
  // Rate Limiting
  rateLimits: {
    free: {
      requests: Number,      // e.g., 100
      period: String,        // e.g., 'hour', 'day'
      resetTime: String      // e.g., '1 hour'
    },
    paid: {
      tier: String,
      requests: Number,
      cost: String
    }
  },
  
  // Status & Health
  isActive: {
    type: Boolean,
    default: true
  },
  
  lastChecked: {
    type: Date,
    default: Date.now
  },
  
  healthStatus: {
    type: String,
    enum: ['healthy', 'degraded', 'down'],
    default: 'healthy'
  },
  
  responseTime: {
    type: Number,  // in milliseconds
    default: 0
  },
  
  // Documentation
  officialDocs: String,
  
  // Community Stats
  usageCount: {
    type: Number,
    default: 0
  },
  
  savedByUsers: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  
  rating: {
    average: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    count: {
      type: Number,
      default: 0
    }
  },
  
  // Tags for search
  tags: [String],
  
  // Added by
  addedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Index for faster searches
apiSchema.index({ name: 'text', description: 'text', tags: 'text' });
apiSchema.index({ category: 1 });
apiSchema.index({ isActive: 1, healthStatus: 1 });

module.exports = mongoose.model('API', apiSchema);
```

**Explanation:**

1. **Comprehensive API Metadata:**
   - All info needed to test and use an API
   - Authentication details
   - Rate limits
   - Health monitoring

2. **Endpoints Array:**
   - Each API can have multiple endpoints
   - Example: Weather API has `/current`, `/forecast`, `/historical`

3. **Health Monitoring:**
   - Track if API is working
   - Response time tracking
   - Auto-check status

4. **Indexes:**
   - Speed up searches by category, status
   - Text index for search functionality

---

*This is Part 1 of the guide. The file is getting long. Should I continue with the remaining parts in this file or create separate files for:*
- Part 2: Controllers & Routes
- Part 3: Frontend Development
- Part 4: Deployment

*Let me know if you want me to continue adding to this file or split into multiple files for easier reading!*
