import { Routes, Route, Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import APIDirectory from './pages/APIDirectory';
import APIDetail from './pages/APIDetail';
import MyCollection from './pages/MyCollection';
import MyTests from './pages/MyTests';
import NotFound from './pages/NotFound';

import Collections from './pages/Collections';
import CollectionDetail from './pages/CollectionDetail';
import Monitors from './pages/Monitors';

const ProtectedRoute = ({ children }) => { const { user } = useContext(AuthContext); if (!user) return <Navigate to="/login" replace />; return children; };
const PublicRoute = ({ children }) => { const { user } = useContext(AuthContext); if (user) return <Navigate to="/dashboard" replace />; return children; };

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-16">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/directory" element={<APIDirectory />} />
          <Route path="/api/:id" element={<APIDetail />} />
          <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
          <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/collection" element={<ProtectedRoute><MyCollection /></ProtectedRoute>} />
          <Route path="/tested" element={<ProtectedRoute><MyTests /></ProtectedRoute>} />
          <Route path="/collections" element={<ProtectedRoute><Collections /></ProtectedRoute>} />
          <Route path="/collections/:id" element={<ProtectedRoute><CollectionDetail /></ProtectedRoute>} />
          <Route path="/monitors" element={<ProtectedRoute><Monitors /></ProtectedRoute>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
