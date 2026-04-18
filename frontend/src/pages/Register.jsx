import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (formData.password !== formData.confirmPassword) { setError('Passwords do not match'); return; }
    if (formData.password.length < 6) { setError('Password must be at least 6 characters'); return; }
    setLoading(true);
    const result = await register(formData.name, formData.email, formData.password);
    if (result.success) navigate('/dashboard'); else setError(result.message);
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="glass rounded-2xl p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-2 gradient-text">Create Account</h2>
            <p className="text-gray-400">Join APIVault and start exploring APIs</p>
          </div>
          {error && <div className="mb-4 p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-400">{error}</div>}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Name</label>
              <input type="text" required value={formData.name} onChange={(e)=>setFormData({...formData, name:e.target.value})} className="w-full px-4 py-3 bg-dark-700 border border-white/10 rounded-lg" placeholder="John Doe" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input type="email" required value={formData.email} onChange={(e)=>setFormData({...formData, email:e.target.value})} className="w-full px-4 py-3 bg-dark-700 border border-white/10 rounded-lg" placeholder="you@example.com" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <input type="password" required value={formData.password} onChange={(e)=>setFormData({...formData, password:e.target.value})} className="w-full px-4 py-3 bg-dark-700 border border-white/10 rounded-lg" placeholder="••••••••" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Confirm Password</label>
              <input type="password" required value={formData.confirmPassword} onChange={(e)=>setFormData({...formData, confirmPassword:e.target.value})} className="w-full px-4 py-3 bg-dark-700 border border-white/10 rounded-lg" placeholder="••••••••" />
            </div>
            <button type="submit" disabled={loading} className="w-full px-4 py-3 bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg font-semibold">{loading ? 'Creating Account...' : 'Sign Up'}</button>
          </form>
          <p className="text-center mt-6 text-gray-400">Already have an account? <Link to="/login" className="text-primary-400">Login</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Register;
