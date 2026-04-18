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
import NotFound from './pages/NotFound';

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
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
