# 🔧 APIVault - Part 2: Backend Implementation

---

## 🎯 BACKEND CONTROLLERS

Controllers contain the **business logic** - what happens when someone visits a route.

### Controller 1: Authentication Controller

**Create file:** `backend/controllers/authController.js`

```javascript
const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE
  });
};

// @desc    Register new user
// @route   POST /api/auth/register
// @access  Public
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    
    // Validation
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields'
      });
    }
    
    // Check if user already exists
    const userExists = await User.findOne({ email });
    
    if (userExists) {
      return res.status(400).json({
        success: false,
        message: 'User already exists with this email'
      });
    }
    
    // Create user
    const user = await User.create({
      name,
      email,
      password  // Will be hashed by pre-save hook in model
    });
    
    // Generate token
    const token = generateToken(user._id);
    
    // Send response
    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          avatar: user.avatar,
          role: user.role
        },
        token
      }
    });
    
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during registration',
      error: error.message
    });
  }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Validation
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password'
      });
    }
    
    // Find user and include password field (normally excluded)
    const user = await User.findOne({ email }).select('+password');
    
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }
    
    // Check if password matches
    const isPasswordMatch = await user.matchPassword(password);
    
    if (!isPasswordMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }
    
    // Generate token
    const token = generateToken(user._id);
    
    // Send response
    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          avatar: user.avatar,
          role: user.role
        },
        token
      }
    });
    
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during login',
      error: error.message
    });
  }
};

// @desc    Get logged in user profile
// @route   GET /api/auth/me
// @access  Private (requires token)
exports.getMe = async (req, res) => {
  try {
    // req.user is set by auth middleware
    const user = await User.findById(req.user.id)
      .populate('savedAPIs', 'name category baseURL')
      .select('-password');
    
    res.status(200).json({
      success: true,
      data: user
    });
    
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching user profile',
      error: error.message
    });
  }
};

// @desc    Update user profile
// @route   PUT /api/auth/updateprofile
// @access  Private
exports.updateProfile = async (req, res) => {
  try {
    const { name, email } = req.body;
    
    // Find user and update
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { name, email },
      {
        new: true,  // Return updated document
        runValidators: true  // Run schema validations
      }
    );
    
    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: user
    });
    
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating profile',
      error: error.message
    });
  }
};
```

**Explanation:**

1. **generateToken():**
   - Creates JWT with user ID
   - Sets expiration time
   - Signs with secret key

2. **register():**
   - Validates input
   - Checks if email exists
   - Creates user (password auto-hashed)
   - Returns token

3. **login():**
   - Finds user by email
   - Compares password with hash
   - Returns token if valid

4. **Error Handling:**
   - 400: Bad request (validation errors)
   - 401: Unauthorized (wrong credentials)
   - 500: Server error

---

### Controller 2: API Controller

**Create file:** `backend/controllers/apiController.js`

```javascript
const API = require('../models/API');
const axios = require('axios');

// @desc    Get all APIs with filters and pagination
// @route   GET /api/apis
// @access  Public
exports.getAllAPIs = async (req, res) => {
  try {
    // Query parameters
    const { 
      category, 
      search, 
      page = 1, 
      limit = 12,
      status = 'healthy'
    } = req.query;
    
    // Build filter object
    const filter = {};
    
    if (category && category !== 'all') {
      filter.category = category;
    }
    
    if (status !== 'all') {
      filter.healthStatus = status;
    }
    
    if (search) {
      // Text search across name, description, tags
      filter.$text = { $search: search };
    }
    
    // Calculate pagination
    const skip = (page - 1) * limit;
    
    // Execute query
    const apis = await API.find(filter)
      .populate('addedBy', 'name email')
      .sort({ usageCount: -1, createdAt: -1 })  // Most used first
      .skip(skip)
      .limit(parseInt(limit));
    
    // Get total count for pagination
    const total = await API.countDocuments(filter);
    
    res.status(200).json({
      success: true,
      data: {
        apis,
        pagination: {
          current: parseInt(page),
          total: Math.ceil(total / limit),
          count: apis.length,
          totalAPIs: total
        }
      }
    });
    
  } catch (error) {
    console.error('Get APIs error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching APIs',
      error: error.message
    });
  }
};

// @desc    Get single API by ID
// @route   GET /api/apis/:id
// @access  Public
exports.getAPIById = async (req, res) => {
  try {
    const api = await API.findById(req.params.id)
      .populate('addedBy', 'name email avatar');
    
    if (!api) {
      return res.status(404).json({
        success: false,
        message: 'API not found'
      });
    }
    
    // Increment usage count
    api.usageCount += 1;
    await api.save();
    
    res.status(200).json({
      success: true,
      data: api
    });
    
  } catch (error) {
    console.error('Get API error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching API',
      error: error.message
    });
  }
};

// @desc    Test API endpoint in browser
// @route   POST /api/apis/:id/test
// @access  Private (to track usage)
exports.testAPI = async (req, res) => {
  try {
    const { method, endpoint, params, headers, body } = req.body;
    const api = await API.findById(req.params.id);
    
    if (!api) {
      return res.status(404).json({
        success: false,
        message: 'API not found'
      });
    }
    
    // Build request URL
    const url = `${api.baseURL}${endpoint}`;
    
    // Prepare request config
    const config = {
      method: method.toLowerCase(),
      url,
      headers: headers || {},
      params: params || {},
      timeout: 10000  // 10 seconds timeout
    };
    
    if (body && (method === 'POST' || method === 'PUT')) {
      config.data = body;
    }
    
    // Start timer
    const startTime = Date.now();
    
    // Make request to external API
    const response = await axios(config);
    
    // Calculate response time
    const responseTime = Date.now() - startTime;
    
    // Update API health status
    api.responseTime = responseTime;
    api.lastChecked = Date.now();
    api.healthStatus = 'healthy';
    await api.save();
    
    // Send response
    res.status(200).json({
      success: true,
      data: {
        status: response.status,
        statusText: response.statusText,
        headers: response.headers,
        data: response.data,
        responseTime
      }
    });
    
  } catch (error) {
    console.error('Test API error:', error);
    
    // Update API as degraded/down
    const api = await API.findById(req.params.id);
    if (api) {
      api.healthStatus = error.code === 'ECONNABORTED' ? 'down' : 'degraded';
      api.lastChecked = Date.now();
      await api.save();
    }
    
    res.status(500).json({
      success: false,
      message: 'Error testing API',
      error: {
        message: error.message,
        code: error.code,
        status: error.response?.status
      }
    });
  }
};

// @desc    Generate code snippet for API call
// @route   POST /api/apis/:id/generate-code
// @access  Public
exports.generateCode = async (req, res) => {
  try {
    const { language, method, endpoint, params, headers, body } = req.body;
    const api = await API.findById(req.params.id);
    
    if (!api) {
      return res.status(404).json({
        success: false,
        message: 'API not found'
      });
    }
    
    const url = `${api.baseURL}${endpoint}`;
    let code = '';
    
    // Generate code based on language
    switch (language) {
      case 'javascript-fetch':
        code = generateJSFetch(method, url, params, headers, body);
        break;
      case 'javascript-axios':
        code = generateJSAxios(method, url, params, headers, body);
        break;
      case 'python':
        code = generatePython(method, url, params, headers, body);
        break;
      case 'java':
        code = generateJava(method, url, params, headers, body);
        break;
      case 'curl':
        code = generateCurl(method, url, params, headers, body);
        break;
      default:
        return res.status(400).json({
          success: false,
          message: 'Unsupported language'
        });
    }
    
    res.status(200).json({
      success: true,
      data: {
        language,
        code
      }
    });
    
  } catch (error) {
    console.error('Generate code error:', error);
    res.status(500).json({
      success: false,
      message: 'Error generating code',
      error: error.message
    });
  }
};

// Helper Functions for Code Generation

function generateJSFetch(method, url, params, headers, body) {
  const urlWithParams = params ? `${url}?${new URLSearchParams(params)}` : url;
  
  let code = `// Using Fetch API
fetch('${urlWithParams}', {
  method: '${method}',
  headers: {
    'Content-Type': 'application/json'`;
  
  if (headers) {
    Object.entries(headers).forEach(([key, value]) => {
      code += `,
    '${key}': '${value}'`;
    });
  }
  
  code += `
  }`;
  
  if (body && (method === 'POST' || method === 'PUT')) {
    code += `,
  body: JSON.stringify(${JSON.stringify(body, null, 2)})`;
  }
  
  code += `
})
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error('Error:', error));`;
  
  return code;
}

function generateJSAxios(method, url, params, headers, body) {
  let code = `// Using Axios
import axios from 'axios';

axios({
  method: '${method.toLowerCase()}',
  url: '${url}',`;
  
  if (params) {
    code += `
  params: ${JSON.stringify(params, null, 2)},`;
  }
  
  if (headers) {
    code += `
  headers: ${JSON.stringify(headers, null, 2)},`;
  }
  
  if (body && (method === 'POST' || method === 'PUT')) {
    code += `
  data: ${JSON.stringify(body, null, 2)},`;
  }
  
  code += `
})
  .then(response => console.log(response.data))
  .catch(error => console.error('Error:', error));`;
  
  return code;
}

function generatePython(method, url, params, headers, body) {
  let code = `# Using Python Requests library
import requests

`;
  
  if (headers) {
    code += `headers = ${JSON.stringify(headers, null, 2).replace(/"/g, "'")}

`;
  }
  
  if (params) {
    code += `params = ${JSON.stringify(params, null, 2).replace(/"/g, "'")}

`;
  }
  
  if (body && (method === 'POST' || method === 'PUT')) {
    code += `data = ${JSON.stringify(body, null, 2).replace(/"/g, "'")}

`;
  }
  
  code += `response = requests.${method.toLowerCase()}(
  '${url}'`;
  
  if (params) code += `,
  params=params`;
  if (headers) code += `,
  headers=headers`;
  if (body && (method === 'POST' || method === 'PUT')) code += `,
  json=data`;
  
  code += `
)

print(response.json())`;
  
  return code;
}

function generateJava(method, url, params, headers, body) {
  const urlWithParams = params ? `${url}?${new URLSearchParams(params)}` : url;
  
  let code = `// Using Java HttpClient (Java 11+)
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.net.URI;

HttpClient client = HttpClient.newHttpClient();
HttpRequest.Builder requestBuilder = HttpRequest.newBuilder()
    .uri(URI.create("${urlWithParams}"))`;
  
  if (headers) {
    Object.entries(headers).forEach(([key, value]) => {
      code += `
    .header("${key}", "${value}")`;
    });
  }
  
  if (body && (method === 'POST' || method === 'PUT')) {
    code += `
    .${method}(HttpRequest.BodyPublishers.ofString("""
        ${JSON.stringify(body, null, 2)}
        """))`;
  } else {
    code += `
    .${method}()`;
  }
  
  code += `;

HttpRequest request = requestBuilder.build();
HttpResponse<String> response = client.send(request, 
    HttpResponse.BodyHandlers.ofString());
    
System.out.println(response.body());`;
  
  return code;
}

function generateCurl(method, url, params, headers, body) {
  const urlWithParams = params ? `${url}?${new URLSearchParams(params)}` : url;
  
  let code = `curl -X ${method} '${urlWithParams}'`;
  
  if (headers) {
    Object.entries(headers).forEach(([key, value]) => {
      code += ` \\
  -H '${key}: ${value}'`;
    });
  }
  
  if (body && (method === 'POST' || method === 'PUT')) {
    code += ` \\
  -d '${JSON.stringify(body)}'`;
  }
  
  return code;
}

// @desc    Save API to user's collection
// @route   POST /api/apis/:id/save
// @access  Private
exports.saveAPI = async (req, res) => {
  try {
    const api = await API.findById(req.params.id);
    
    if (!api) {
      return res.status(404).json({
        success: false,
        message: 'API not found'
      });
    }
    
    const user = await User.findById(req.user.id);
    
    // Check if already saved
    if (user.savedAPIs.includes(api._id)) {
      return res.status(400).json({
        success: false,
        message: 'API already in your collection'
      });
    }
    
    // Add to user's saved APIs
    user.savedAPIs.push(api._id);
    await user.save();
    
    // Add user to API's savedByUsers
    api.savedByUsers.push(user._id);
    await api.save();
    
    res.status(200).json({
      success: true,
      message: 'API added to your collection'
    });
    
  } catch (error) {
    console.error('Save API error:', error);
    res.status(500).json({
      success: false,
      message: 'Error saving API',
      error: error.message
    });
  }
};

module.exports = exports;
```

**Explanation:**

1. **getAllAPIs():**
   - Supports filtering (category, search, status)
   - Pagination for performance
   - Text search using MongoDB indexes

2. **testAPI():**
   - Makes real HTTP request to external API
   - Measures response time
   - Updates health status
   - Returns result to user

3. **generateCode():**
   - Creates code snippets in multiple languages
   - Properly formats headers, params, body
   - Returns ready-to-use code

4. **Code Generators:**
   - Separate function for each language
   - Handles different HTTP methods
   - Includes error handling

---

## 🛡️ MIDDLEWARE

Middleware = Functions that run **before** controllers.

### Middleware 1: Auth Middleware (JWT Verification)

**Create file:** `backend/middleware/auth.js`

```javascript
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Protect routes - verify JWT token
exports.protect = async (req, res, next) => {
  try {
    let token;
    
    // Check if token exists in Authorization header
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer')
    ) {
      // Extract token from "Bearer <token>"
      token = req.headers.authorization.split(' ')[1];
    }
    
    // Check if token exists
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to access this route. Please login.'
      });
    }
    
    try {
      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
      // Get user from token
      req.user = await User.findById(decoded.id).select('-password');
      
      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: 'User not found. Invalid token.'
        });
      }
      
      next();  // Continue to controller
      
    } catch (error) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized. Invalid token.'
      });
    }
    
  } catch (error) {
    console.error('Auth middleware error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error in authentication',
      error: error.message
    });
  }
};

// Restrict to specific roles
exports.authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `User role '${req.user.role}' is not authorized to access this route`
      });
    }
    next();
  };
};
```

**Explanation:**

1. **protect middleware:**
   - Extracts token from header
   - Verifies token with secret
   - Finds user and attaches to req.user
   - Calls next() to continue to controller

2. **authorize middleware:**
   - Checks if user has required role
   - Used for admin-only routes

**How to use:**
```javascript
router.get('/admin/dashboard', protect, authorize('admin'), getDashboard);
//                              ↑        ↑
//                          Must login  Must be admin
```

---

## 🛣️ ROUTES

Routes define **URL paths** and connect them to controllers.

### Route 1: Auth Routes

**Create file:** `backend/routes/auth.js`

```javascript
const express = require('express');
const router = express.Router();
const {
  register,
  login,
  getMe,
  updateProfile
} = require('../controllers/authController');
const { protect } = require('../middleware/auth');

// Public routes
router.post('/register', register);
router.post('/login', login);

// Protected routes (require login)
router.get('/me', protect, getMe);
router.put('/updateprofile', protect, updateProfile);

module.exports = router;
```

### Route 2: API Routes

**Create file:** `backend/routes/apis.js`

```javascript
const express = require('express');
const router = express.Router();
const {
  getAllAPIs,
  getAPIById,
  testAPI,
  generateCode,
  saveAPI
} = require('../controllers/apiController');
const { protect } = require('../middleware/auth');

// Public routes
router.get('/', getAllAPIs);
router.get('/:id', getAPIById);
router.post('/:id/generate-code', generateCode);

// Protected routes
router.post('/:id/test', protect, testAPI);
router.post('/:id/save', protect, saveAPI);

module.exports = router;
```

**Route Explanation:**

- `GET /api/apis` → Get all APIs
- `GET /api/apis/:id` → Get specific API
- `POST /api/apis/:id/test` → Test API (requires login)
- `POST /api/apis/:id/generate-code` → Generate code snippet
- `POST /api/apis/:id/save` → Save to collection (requires login)

---

## 🔌 DATABASE CONNECTION

**Create file:** `backend/config/db.js`

```javascript
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      // These options are for compatibility and performance
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    console.log(`📦 Database: ${conn.connection.name}`);
    
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    process.exit(1);  // Exit with failure
  }
};

module.exports = connectDB;
```

**Explanation:**

- Connects to MongoDB using connection string
- Logs success/failure
- Exits process if connection fails

---

## 🚀 MAIN SERVER FILE

**Create file:** `backend/server.js`

```javascript
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

// Load environment variables
dotenv.config();

// Connect to database
connectDB();

// Initialize Express app
const app = express();

// Middleware
app.use(express.json());  // Parse JSON bodies
app.use(express.urlencoded({ extended: true }));  // Parse URL-encoded bodies

// CORS configuration
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/apis', require('./routes/apis'));

// Health check route
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'APIVault Backend Server is running! 🚀',
    timestamp: new Date().toISOString()
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Server error',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV}`);
  console.log(`📡 API Base: http://localhost:${PORT}`);
});
```

**Explanation:**

1. **Load environment variables:** `dotenv.config()`
2. **Connect to database:** `connectDB()`
3. **Setup middleware:**
   - `express.json()` - Parse JSON request bodies
   - `cors()` - Allow frontend to communicate
4. **Register routes:** `/api/auth`, `/api/apis`
5. **Error handling:** 404 and 500 errors
6. **Start server:** Listen on port 5000

---

## ✅ TESTING THE BACKEND

### Start the Server

```bash
# Make sure you're in backend folder
cd backend

# Start with nodemon (auto-restart on changes)
npm run dev
```

**Expected output:**
```
🚀 Server running on port 5000
🌍 Environment: development
📡 API Base: http://localhost:5000
✅ MongoDB Connected: cluster0-xxxxx.mongodb.net
📦 Database: apivault
```

### Test Endpoints

**Using Thunder Client (VS Code Extension) or Postman:**

#### 1. Health Check
```
GET http://localhost:5000/
```

**Expected Response:**
```json
{
  "success": true,
  "message": "APIVault Backend Server is running! 🚀",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

#### 2. Register User
```
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### 3. Login
```
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Copy the token from response!**

#### 4. Get User Profile (Protected Route)
```
GET http://localhost:5000/api/auth/me
Authorization: Bearer YOUR_TOKEN_HERE
```

---

**This completes Part 2! Next files will cover:**
- ✅ Part 3: Frontend Development (React components, pages, styling)
- ✅ Part 4: MongoDB Atlas Setup
- ✅ Part 5: Git & GitHub
- ✅ Part 6: Deployment (Render + Vercel)

*Continue to next file!*
