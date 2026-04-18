# 🎨 APIVault - Part 3: Frontend Development (Modern UI/UX)

---

## 🚀 FRONTEND SETUP

### Step 1: Create React + Vite Project

**Open NEW Terminal** (keep backend running in first terminal!)

```bash
# Go back to main apivault folder
cd ..  # Should be in /apivault folder now

# Create frontend with Vite
npm create vite@latest frontend -- --template react

# Navigate into frontend
cd frontend

# Install dependencies
npm install
```

**What just happened:**
- Created React app with Vite (faster than Create React App)
- Vite = Modern build tool (lightning fast hot reload)

### Step 2: Install Frontend Dependencies

```bash
npm install axios react-router-dom
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

**Package explanations:**

| Package | Purpose |
|---------|---------|
| **axios** | HTTP client for API calls |
| **react-router-dom** | Navigation between pages |
| **tailwindcss** | Modern utility-first CSS framework |
| **postcss** | CSS processor (required by Tailwind) |
| **autoprefixer** | Add vendor prefixes automatically |

### Step 3: Configure Tailwind CSS

**Edit `frontend/tailwind.config.js`:**

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
        },
        dark: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px #0ea5e9, 0 0 10px #0ea5e9' },
          '100%': { boxShadow: '0 0 10px #0ea5e9, 0 0 20px #0ea5e9' },
        }
      }
    },
  },
  plugins: [],
}
```

**Edit `frontend/src/index.css`:**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 10px;
}

::-webkit-scrollbar-track {
  background: #1e293b;
}

::-webkit-scrollbar-thumb {
  background: #0ea5e9;
  border-radius: 5px;
}

::-webkit-scrollbar-thumb:hover {
  background: #0284c7;
}

/* Base styles */
body {
  @apply bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900;
  @apply text-white min-h-screen;
}

/* Glassmorphism utility */
.glass {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

/* Gradient text */
.gradient-text {
  @apply bg-clip-text text-transparent bg-gradient-to-r from-primary-400 to-primary-600;
}

/* Card hover effect */
.card-hover {
  @apply transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-primary-500/20;
}
```

### Step 4: Create .env File

**Create file:** `frontend/.env`

```env
VITE_API_URL=http://localhost:5000/api
```

**Note:** Vite requires `VITE_` prefix for environment variables.

---

## 🗂️ PROJECT STRUCTURE

```
frontend/src/
├── components/          # Reusable components
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── APICard.jsx
│   ├── TestConsole.jsx
│   ├── CodeGenerator.jsx
│   ├── RateLimitBadge.jsx
│   └── Footer.jsx
├── pages/              # Main pages
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Dashboard.jsx
│   ├── APIDirectory.jsx
│   └── MyCollection.jsx
├── context/            # Global state
│   └── AuthContext.jsx
├── utils/              # Helper functions
│   └── api.js
├── App.jsx
├── main.jsx
└── index.css
```

---

## 🛠️ UTILITY: API CLIENT

**Create file:** `frontend/src/utils/api.js`

```javascript
import axios from 'axios';

// Create axios instance
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor - add token to all requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - handle errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle 401 - Unauthorized
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
```

**Explanation:**
- Creates axios instance with base URL
- Automatically adds token to all requests
- Handles 401 errors (logout if token expired)

---

## 🔐 CONTEXT: AUTH CONTEXT

**Create file:** `frontend/src/context/AuthContext.jsx`

```javascript
import { createContext, useState, useEffect } from 'react';
import api from '../utils/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if user is logged in on mount
  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
      setUser(JSON.parse(userData));
    }
    setLoading(false);
  }, []);

  // Register function
  const register = async (name, email, password) => {
    try {
      const { data } = await api.post('/auth/register', {
        name,
        email,
        password
      });
      
      localStorage.setItem('token', data.data.token);
      localStorage.setItem('user', JSON.stringify(data.data.user));
      setUser(data.data.user);
      
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Registration failed'
      };
    }
  };

  // Login function
  const login = async (email, password) => {
    try {
      const { data } = await api.post('/auth/login', {
        email,
        password
      });
      
      localStorage.setItem('token', data.data.token);
      localStorage.setItem('user', JSON.stringify(data.data.user));
      setUser(data.data.user);
      
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Login failed'
      };
    }
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  const value = {
    user,
    loading,
    register,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
```

**Explanation:**
- Provides auth state to entire app
- Stores token and user in localStorage
- Functions: register, login, logout
- Auto-loads user on page refresh

---

## 🧩 COMPONENTS

### Component 1: Navbar

**Create file:** `frontend/src/components/Navbar.jsx`

```javascript
import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-primary-600 rounded-lg flex items-center justify-center animate-glow">
              <span className="text-2xl font-bold">🔐</span>
            </div>
            <span className="text-xl font-bold gradient-text">
              APIVault
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              to="/directory" 
              className="text-gray-300 hover:text-white transition-colors"
            >
              API Directory
            </Link>
            
            {user && (
              <>
                <Link 
                  to="/dashboard" 
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Dashboard
                </Link>
                <Link 
                  to="/collection" 
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  My Collection
                </Link>
              </>
            )}
          </div>

          {/* Auth Buttons */}
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <div className="flex items-center space-x-3">
                  <img 
                    src={user.avatar || 'https://ui-avatars.com/api/?background=random'} 
                    alt={user.name}
                    className="w-8 h-8 rounded-full"
                  />
                  <span className="text-sm text-gray-300">{user.name}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 text-gray-300 hover:text-white transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 rounded-lg font-medium transition-all"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
```

### Component 2: Hero Section

**Create file:** `frontend/src/components/Hero.jsx`

```javascript
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background gradients */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-500/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Main heading */}
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          <span className="gradient-text">Discover, Test & Integrate</span>
          <br />
          <span className="text-white">Public APIs in Seconds</span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-gray-400 mb-8 max-w-3xl mx-auto">
          Your one-stop hub for curated public APIs. Test in browser, 
          generate code snippets, and track rate limits — all in one place.
        </p>

        {/* Feature badges */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <div className="glass px-6 py-3 rounded-full">
            <span className="text-primary-400">🚀</span> In-Browser Testing
          </div>
          <div className="glass px-6 py-3 rounded-full">
            <span className="text-primary-400">💻</span> Auto Code Generation
          </div>
          <div className="glass px-6 py-3 rounded-full">
            <span className="text-primary-400">📊</span> Rate Limit Tracking
          </div>
          <div className="glass px-6 py-3 rounded-full">
            <span className="text-primary-400">⭐</span> Personal Collections
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/directory"
            className="px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 rounded-lg font-semibold text-lg transition-all card-hover"
          >
            Explore APIs →
          </Link>
          <Link
            to="/register"
            className="px-8 py-4 glass hover:bg-white/10 rounded-lg font-semibold text-lg transition-all"
          >
            Get Started Free
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 mt-20 max-w-2xl mx-auto">
          <div>
            <div className="text-4xl font-bold gradient-text">100+</div>
            <div className="text-gray-400 mt-2">Curated APIs</div>
          </div>
          <div>
            <div className="text-4xl font-bold gradient-text">5</div>
            <div className="text-gray-400 mt-2">Languages</div>
          </div>
          <div>
            <div className="text-4xl font-bold gradient-text">∞</div>
            <div className="text-gray-400 mt-2">Free Tests</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
```

### Component 3: API Card

**Create file:** `frontend/src/components/APICard.jsx`

```javascript
import { Link } from 'react-router-dom';

const APICard = ({ api }) => {
  const categoryColors = {
    'Weather': 'from-blue-500 to-cyan-500',
    'Currency': 'from-green-500 to-emerald-500',
    'Movies': 'from-purple-500 to-pink-500',
    'News': 'from-orange-500 to-red-500',
    'Social Media': 'from-indigo-500 to-purple-500',
    'AI/ML': 'from-pink-500 to-rose-500',
    'Sports': 'from-yellow-500 to-orange-500',
    'default': 'from-gray-500 to-gray-600'
  };

  const gradientClass = categoryColors[api.category] || categoryColors.default;

  const getStatusColor = (status) => {
    switch (status) {
      case 'healthy': return 'text-green-400';
      case 'degraded': return 'text-yellow-400';
      case 'down': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="glass rounded-xl p-6 card-hover group">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-white mb-2 group-hover:gradient-text transition-all">
            {api.name}
          </h3>
          <p className="text-gray-400 text-sm line-clamp-2">
            {api.description}
          </p>
        </div>
        
        {/* Status indicator */}
        <div className={`flex items-center space-x-1 ${getStatusColor(api.healthStatus)}`}>
          <div className="w-2 h-2 rounded-full bg-current animate-pulse"></div>
          <span className="text-xs capitalize">{api.healthStatus}</span>
        </div>
      </div>

      {/* Category badge */}
      <div className="mb-4">
        <span className={`px-3 py-1 bg-gradient-to-r ${gradientClass} text-white text-xs font-medium rounded-full`}>
          {api.category}
        </span>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-4 text-center">
        <div>
          <div className="text-sm text-gray-400">Auth</div>
          <div className="text-white font-medium capitalize">{api.authType}</div>
        </div>
        <div>
          <div className="text-sm text-gray-400">Rate</div>
          <div className="text-white font-medium">
            {api.rateLimits?.free?.requests || 'N/A'}
          </div>
        </div>
        <div>
          <div className="text-sm text-gray-400">Used By</div>
          <div className="text-white font-medium">{api.usageCount}</div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <Link
          to={`/api/${api._id}`}
          className="flex-1 px-4 py-2 bg-primary-500/20 hover:bg-primary-500/30 text-primary-400 rounded-lg text-center transition-colors font-medium"
        >
          Test Now
        </Link>
        <button className="px-4 py-2 glass hover:bg-white/10 rounded-lg transition-colors">
          ⭐
        </button>
      </div>
    </div>
  );
};

export default APICard;
```

### Component 4: Code Generator

**Create file:** `frontend/src/components/CodeGenerator.jsx`

```javascript
import { useState } from 'react';

const CodeGenerator = ({ code, language, onLanguageChange }) => {
  const [copied, setCopied] = useState(false);

  const languages = [
    { id: 'javascript-fetch', name: 'JavaScript (Fetch)' },
    { id: 'javascript-axios', name: 'JavaScript (Axios)' },
    { id: 'python', name: 'Python' },
    { id: 'java', name: 'Java' },
    { id: 'curl', name: 'cURL' },
  ];

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="glass rounded-xl p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold">Generated Code</h3>
        
        {/* Language selector */}
        <select
          value={language}
          onChange={(e) => onLanguageChange(e.target.value)}
          className="px-4 py-2 bg-dark-700 border border-white/10 rounded-lg text-white focus:outline-none focus:border-primary-500"
        >
          {languages.map((lang) => (
            <option key={lang.id} value={lang.id}>
              {lang.name}
            </option>
          ))}
        </select>
      </div>

      {/* Code block */}
      <div className="relative">
        <pre className="bg-dark-900 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{code}</code>
        </pre>
        
        {/* Copy button */}
        <button
          onClick={copyToClipboard}
          className="absolute top-4 right-4 px-3 py-1 bg-primary-500/20 hover:bg-primary-500/30 text-primary-400 rounded-lg text-sm transition-colors"
        >
          {copied ? '✓ Copied!' : '📋 Copy'}
        </button>
      </div>
    </div>
  );
};

export default CodeGenerator;
```

---

## 📄 PAGES

### Page 1: Home

**Create file:** `frontend/src/pages/Home.jsx`

```javascript
import Hero from '../components/Hero';

const Home = () => {
  return (
    <div>
      <Hero />
      
      {/* How it works section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 gradient-text">
            How It Works
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Browse APIs',
                description: 'Explore our curated directory of 100+ public APIs across various categories',
                icon: '🔍'
              },
              {
                step: '02',
                title: 'Test in Browser',
                description: 'Try APIs directly without writing code. See real responses instantly',
                icon: '⚡'
              },
              {
                step: '03',
                title: 'Copy Code',
                description: 'Get ready-to-use code snippets in your preferred language',
                icon: '📝'
              }
            ].map((item, index) => (
              <div key={index} className="glass rounded-xl p-8 text-center card-hover">
                <div className="text-6xl mb-4 animate-float">{item.icon}</div>
                <div className="text-primary-400 font-bold mb-2">STEP {item.step}</div>
                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                <p className="text-gray-400">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
```

### Page 2: Login

**Create file:** `frontend/src/pages/Login.jsx`

```javascript
import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await login(formData.email, formData.password);
    
    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.message);
    }
    
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        {/* Card */}
        <div className="glass rounded-2xl p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-2 gradient-text">Welcome Back</h2>
            <p className="text-gray-400">Login to access your API collection</p>
          </div>

          {/* Error message */}
          {error && (
            <div className="mb-4 p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-400">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 bg-dark-700 border border-white/10 rounded-lg focus:outline-none focus:border-primary-500 transition-colors"
                placeholder="you@example.com"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <input
                type="password"
                required
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full px-4 py-3 bg-dark-700 border border-white/10 rounded-lg focus:outline-none focus:border-primary-500 transition-colors"
                placeholder="••••••••"
              />
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full px-4 py-3 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 rounded-lg font-semibold transition-all disabled:opacity-50"
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          {/* Footer */}
          <p className="text-center mt-6 text-gray-400">
            Don't have an account?{' '}
            <Link to="/register" className="text-primary-400 hover:text-primary-300">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
```

*This file is getting long. Should I continue with remaining pages (Register, Dashboard, APIDirectory) in this file or create a separate file for them?*
