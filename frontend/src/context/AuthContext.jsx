import { createContext, useState, useEffect } from 'react';
import api from '../utils/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      setLoading(false);
      return;
    }
    const fetchMe = async () => {
      try {
        const { data } = await api.get('/auth/me');
        localStorage.setItem('user', JSON.stringify(data.data));
        setUser(data.data);
      } catch (err) {
        console.error('Failed to fetch profile:', err?.response?.data || err.message);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    fetchMe();
  }, []);

  const register = async (name, email, password) => {
    try {
      const { data } = await api.post('/auth/register', { name, email, password });
      localStorage.setItem('token', data.data.token);
      // refresh full profile (includes saved/tested APIs)
      try {
        const { data: me } = await api.get('/auth/me');
        localStorage.setItem('user', JSON.stringify(me.data));
        setUser(me.data);
      } catch (e) {
        localStorage.setItem('user', JSON.stringify(data.data.user));
        setUser(data.data.user);
      }
      return { success: true };
    } catch (error) {
      return { success: false, message: error.response?.data?.message || 'Registration failed' };
    }
  };

  const login = async (email, password) => {
    try {
      const { data } = await api.post('/auth/login', { email, password });
      localStorage.setItem('token', data.data.token);
      try {
        const { data: me } = await api.get('/auth/me');
        localStorage.setItem('user', JSON.stringify(me.data));
        setUser(me.data);
      } catch (e) {
        localStorage.setItem('user', JSON.stringify(data.data.user));
        setUser(data.data.user);
      }
      return { success: true };
    } catch (error) {
      return { success: false, message: error.response?.data?.message || 'Login failed' };
    }
  };

  const refreshUser = async () => {
    try {
      const { data } = await api.get('/auth/me');
      localStorage.setItem('user', JSON.stringify(data.data));
      setUser(data.data);
      return data.data;
    } catch (err) {
      return null;
    }
  };

  const logout = () => { localStorage.removeItem('token'); localStorage.removeItem('user'); setUser(null); };

  const value = { user, loading, register, login, logout, refreshUser };
  return <AuthContext.Provider value={value}>{!loading && children}</AuthContext.Provider>;
};
