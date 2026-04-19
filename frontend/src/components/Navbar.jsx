import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-primary-600 rounded-lg flex items-center justify-center animate-pulse">
              <span className="text-2xl font-bold">🔐</span>
            </div>
            <span className="text-xl font-bold gradient-text">APIVault</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/directory" className="text-gray-300 hover:text-white">API Directory</Link>
            {user && <Link to="/dashboard" className="text-gray-300 hover:text-white">Dashboard</Link>}
            {user && <Link to="/collections" className="text-gray-300 hover:text-white">Collections</Link>}
            {user && <Link to="/monitors" className="text-gray-300 hover:text-white">Monitors</Link>}
          </div>

          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <div className="flex items-center space-x-3">
                  <img src={user.avatar || 'https://ui-avatars.com/api/?background=random'} alt={user.name} className="w-8 h-8 rounded-full" />
                  <span className="text-sm text-gray-300">{user.name}</span>
                </div>
                <button onClick={handleLogout} className="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="px-4 py-2 text-gray-300">Login</Link>
                <Link to="/register" className="px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg font-medium">Sign Up</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
