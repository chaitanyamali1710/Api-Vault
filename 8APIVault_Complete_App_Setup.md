# 🔗 APIVault - Complete App Setup & Routing

---

## 📄 MAIN ENTRY POINT

**Create file:** `frontend/src/main.jsx`

```javascript
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
```

**Explanation:**
- **BrowserRouter**: Enables routing
- **AuthProvider**: Provides auth context to entire app
- **App**: Main app component with routes

---

## 🎯 COMPLETE APP COMPONENT

**Create file:** `frontend/src/App.jsx`

```javascript
import { Routes, Route, Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from './context/AuthContext';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import APIDirectory from './pages/APIDirectory';
import APIDetail from './pages/APIDetail';
import MyCollection from './pages/MyCollection';
import NotFound from './pages/NotFound';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { user } = useContext(AuthContext);
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
};

// Public Route Component (redirect to dashboard if already logged in)
const PublicRoute = ({ children }) => {
  const { user } = useContext(AuthContext);
  
  if (user) {
    return <Navigate to="/dashboard" replace />;
  }
  
  return children;
};

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-16">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/directory" element={<APIDirectory />} />
          <Route path="/api/:id" element={<APIDetail />} />
          
          {/* Auth Routes (redirect to dashboard if logged in) */}
          <Route 
            path="/login" 
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            } 
          />
          <Route 
            path="/register" 
            element={
              <PublicRoute>
                <Register />
              </PublicRoute>
            } 
          />
          
          {/* Protected Routes (require login) */}
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/collection" 
            element={
              <ProtectedRoute>
                <MyCollection />
              </ProtectedRoute>
            } 
          />
          
          {/* 404 Not Found */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
```

**Explanation:**

1. **Public Routes** (anyone can access):
   - `/` - Home page
   - `/directory` - Browse APIs
   - `/api/:id` - View API details

2. **Auth Routes** (redirect to dashboard if logged in):
   - `/login` - Login page
   - `/register` - Sign up page

3. **Protected Routes** (require login):
   - `/dashboard` - User dashboard
   - `/collection` - Saved APIs

4. **Not Found**:
   - `*` - Any other URL shows 404

---

## 📄 REMAINING PAGE COMPONENTS

### Page: Register

**Create file:** `frontend/src/pages/Register.jsx`

```javascript
import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    const result = await register(
      formData.name,
      formData.email,
      formData.password
    );
    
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
            <h2 className="text-3xl font-bold mb-2 gradient-text">
              Create Account
            </h2>
            <p className="text-gray-400">
              Join APIVault and start exploring APIs
            </p>
          </div>

          {/* Error message */}
          {error && (
            <div className="mb-4 p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-400">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium mb-2">Name</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 bg-dark-700 border border-white/10 rounded-lg focus:outline-none focus:border-primary-500 transition-colors"
                placeholder="John Doe"
              />
            </div>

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

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Confirm Password
              </label>
              <input
                type="password"
                required
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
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
              {loading ? 'Creating Account...' : 'Sign Up'}
            </button>
          </form>

          {/* Footer */}
          <p className="text-center mt-6 text-gray-400">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-400 hover:text-primary-300">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
```

---

### Page: Dashboard

**Create file:** `frontend/src/pages/Dashboard.jsx`

```javascript
import { useContext, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/api';
import APICard from '../components/APICard';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState({
    savedAPIs: 0,
    testedAPIs: 0,
    collections: 0
  });
  const [recentAPIs, setRecentAPIs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Fetch user's saved APIs
      const { data } = await api.get('/user/saved-apis');
      
      setStats({
        savedAPIs: data.data.length,
        testedAPIs: 0, // Implement tracking later
        collections: user.customCollections?.length || 0
      });
      
      setRecentAPIs(data.data.slice(0, 3)); // Show 3 most recent
      
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold gradient-text mb-2">
          Welcome back, {user.name}!
        </h1>
        <p className="text-gray-400">Here's your API activity overview</p>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        {/* Stat Card 1 */}
        <div className="glass rounded-xl p-6 card-hover">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-primary-500/20 rounded-lg flex items-center justify-center">
              <span className="text-2xl">⭐</span>
            </div>
            <span className="text-3xl font-bold gradient-text">
              {stats.savedAPIs}
            </span>
          </div>
          <h3 className="text-lg font-semibold mb-1">Saved APIs</h3>
          <p className="text-sm text-gray-400">APIs in your collection</p>
        </div>

        {/* Stat Card 2 */}
        <div className="glass rounded-xl p-6 card-hover">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
              <span className="text-2xl">⚡</span>
            </div>
            <span className="text-3xl font-bold gradient-text">
              {stats.testedAPIs}
            </span>
          </div>
          <h3 className="text-lg font-semibold mb-1">APIs Tested</h3>
          <p className="text-sm text-gray-400">In-browser tests run</p>
        </div>

        {/* Stat Card 3 */}
        <div className="glass rounded-xl p-6 card-hover">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <span className="text-2xl">📁</span>
            </div>
            <span className="text-3xl font-bold gradient-text">
              {stats.collections}
            </span>
          </div>
          <h3 className="text-lg font-semibold mb-1">Collections</h3>
          <p className="text-sm text-gray-400">Organized groups</p>
        </div>
      </div>

      {/* Recent APIs */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Recently Saved</h2>
          <Link 
            to="/collection" 
            className="text-primary-400 hover:text-primary-300 transition-colors"
          >
            View All →
          </Link>
        </div>

        {recentAPIs.length > 0 ? (
          <div className="grid md:grid-cols-3 gap-6">
            {recentAPIs.map((api) => (
              <APICard key={api._id} api={api} />
            ))}
          </div>
        ) : (
          <div className="glass rounded-xl p-12 text-center">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-bold mb-2">No APIs Saved Yet</h3>
            <p className="text-gray-400 mb-6">
              Start exploring our API directory and save your favorites
            </p>
            <Link
              to="/directory"
              className="inline-block px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 rounded-lg font-semibold transition-all"
            >
              Browse APIs
            </Link>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="glass rounded-xl p-6">
        <h2 className="text-2xl font-bold mb-6">Quick Actions</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <Link
            to="/directory"
            className="p-4 bg-primary-500/10 hover:bg-primary-500/20 rounded-lg border border-primary-500/20 transition-colors"
          >
            <div className="flex items-center space-x-3">
              <span className="text-2xl">🔍</span>
              <div>
                <h3 className="font-semibold">Browse APIs</h3>
                <p className="text-sm text-gray-400">Explore curated collection</p>
              </div>
            </div>
          </Link>

          <Link
            to="/collection"
            className="p-4 bg-purple-500/10 hover:bg-purple-500/20 rounded-lg border border-purple-500/20 transition-colors"
          >
            <div className="flex items-center space-x-3">
              <span className="text-2xl">⭐</span>
              <div>
                <h3 className="font-semibold">My Collection</h3>
                <p className="text-sm text-gray-400">View saved APIs</p>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
```

---

### Page: API Directory

**Create file:** `frontend/src/pages/APIDirectory.jsx`

```javascript
import { useState, useEffect } from 'react';
import api from '../utils/api';
import APICard from '../components/APICard';

const APIDirectory = () => {
  const [apis, setApis] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: 'all',
    search: '',
    status: 'all'
  });
  const [pagination, setPagination] = useState({
    current: 1,
    total: 1
  });

  const categories = [
    'all',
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
  ];

  useEffect(() => {
    fetchAPIs();
  }, [filters.category, filters.status, pagination.current]);

  const fetchAPIs = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/apis', {
        params: {
          category: filters.category,
          status: filters.status,
          search: filters.search,
          page: pagination.current
        }
      });
      
      setApis(data.data.apis);
      setPagination(data.data.pagination);
      
    } catch (error) {
      console.error('Error fetching APIs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchAPIs();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold gradient-text mb-4">
          API Directory
        </h1>
        <p className="text-xl text-gray-400">
          Explore {pagination.totalAPIs || 0}+ curated public APIs
        </p>
      </div>

      {/* Filters */}
      <div className="glass rounded-xl p-6 mb-8">
        <div className="grid md:grid-cols-3 gap-4">
          {/* Search */}
          <form onSubmit={handleSearch} className="md:col-span-2">
            <div className="relative">
              <input
                type="text"
                placeholder="Search APIs..."
                value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                className="w-full px-4 py-3 pl-10 bg-dark-700 border border-white/10 rounded-lg focus:outline-none focus:border-primary-500 transition-colors"
              />
              <span className="absolute left-3 top-3.5 text-gray-400">🔍</span>
            </div>
          </form>

          {/* Category Filter */}
          <select
            value={filters.category}
            onChange={(e) => setFilters({ ...filters, category: e.target.value })}
            className="px-4 py-3 bg-dark-700 border border-white/10 rounded-lg focus:outline-none focus:border-primary-500 transition-colors"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'all' ? 'All Categories' : cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* API Grid */}
      {loading ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400">Loading APIs...</p>
        </div>
      ) : apis.length > 0 ? (
        <>
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {apis.map((api) => (
              <APICard key={api._id} api={api} />
            ))}
          </div>

          {/* Pagination */}
          {pagination.total > 1 && (
            <div className="flex justify-center items-center space-x-4">
              <button
                onClick={() => setPagination({ ...pagination, current: pagination.current - 1 })}
                disabled={pagination.current === 1}
                className="px-4 py-2 glass hover:bg-white/10 rounded-lg disabled:opacity-50 transition-colors"
              >
                ← Previous
              </button>
              
              <span className="text-gray-400">
                Page {pagination.current} of {pagination.total}
              </span>
              
              <button
                onClick={() => setPagination({ ...pagination, current: pagination.current + 1 })}
                disabled={pagination.current === pagination.total}
                className="px-4 py-2 glass hover:bg-white/10 rounded-lg disabled:opacity-50 transition-colors"
              >
                Next →
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="text-center py-12 glass rounded-xl">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-2xl font-bold mb-2">No APIs Found</h3>
          <p className="text-gray-400">Try adjusting your filters</p>
        </div>
      )}
    </div>
  );
};

export default APIDirectory;
```

---

### Page: 404 Not Found

**Create file:** `frontend/src/pages/NotFound.jsx`

```javascript
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <div className="text-9xl font-bold gradient-text mb-4">404</div>
        <h1 className="text-4xl font-bold mb-4">Page Not Found</h1>
        <p className="text-xl text-gray-400 mb-8">
          The page you're looking for doesn't exist.
        </p>
        <Link
          to="/"
          className="inline-block px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 rounded-lg font-semibold transition-all"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
```

---

### Component: Footer

**Create file:** `frontend/src/components/Footer.jsx`

```javascript
const Footer = () => {
  return (
    <footer className="glass border-t border-white/10 mt-20">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center">
          <div className="text-2xl font-bold gradient-text mb-2">APIVault</div>
          <p className="text-gray-400 mb-4">
            Your hub for testing and exploring public APIs
          </p>
          <div className="text-sm text-gray-500">
            © 2024 APIVault. Built with ❤️ using MERN Stack
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
```

---

## ✅ COMPLETE FILE CHECKLIST

**Frontend Structure:**
```
frontend/src/
├── components/
│   ├── ✅ Navbar.jsx
│   ├── ✅ Hero.jsx
│   ├── ✅ APICard.jsx
│   ├── ✅ CodeGenerator.jsx
│   └── ✅ Footer.jsx
├── pages/
│   ├── ✅ Home.jsx
│   ├── ✅ Login.jsx
│   ├── ✅ Register.jsx
│   ├── ✅ Dashboard.jsx
│   ├── ✅ APIDirectory.jsx
│   └── ✅ NotFound.jsx
├── context/
│   └── ✅ AuthContext.jsx
├── utils/
│   └── ✅ api.js
├── ✅ App.jsx
├── ✅ main.jsx
└── ✅ index.css
```

---

**🎉 Your frontend is now complete with full routing!**

**Test the app:**
```bash
cd frontend
npm run dev
```

**Visit:** http://localhost:5173

**Routes to test:**
- `/` - Home
- `/directory` - API Directory
- `/login` - Login
- `/register` - Register
- `/dashboard` - Dashboard (after login)
- `/404-test` - Not Found page
