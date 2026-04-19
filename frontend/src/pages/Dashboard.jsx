import { useContext, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/api';
import APICard from '../components/APICard';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState({ savedAPIs: 0, testedAPIs: 0, collections: 0 });
  const [recentAPIs, setRecentAPIs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchDashboardData(); }, []);

  const fetchDashboardData = async () => {
    try {
      const [savedRes, testedRes] = await Promise.all([api.get('/user/saved-apis'), api.get('/user/tested-apis')]);
      const saved = savedRes.data.data || [];
      const tested = testedRes.data.data || [];
      setStats({ savedAPIs: saved.length, testedAPIs: tested.length, collections: user.customCollections?.length || 0 });
      // merge recent saved + tested, unique by _id
      const combined = [...saved, ...tested];
      const seen = new Set();
      const unique = [];
      for (const a of combined) {
        if (!seen.has(a._id)) { unique.push(a); seen.add(a._id); }
      }
      setRecentAPIs(unique.slice(0,3));
    } catch (error) { console.error('Error fetching dashboard data:', error); } finally { setLoading(false); }
  };

  if (loading) return (<div className="min-h-screen flex items-center justify-center"><div className="text-center"><div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div><p className="text-gray-400">Loading dashboard...</p></div></div>);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8"><h1 className="text-4xl font-bold gradient-text mb-2">Welcome back, {user.name}!</h1><p className="text-gray-400">Here's your API activity overview</p></div>
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        <div className="glass rounded-xl p-6 card-hover"><div className="flex items-center justify-between mb-4"><div className="w-12 h-12 bg-primary-500/20 rounded-lg flex items-center justify-center"><span className="text-2xl">⭐</span></div><span className="text-3xl font-bold gradient-text">{stats.savedAPIs}</span></div><h3 className="text-lg font-semibold mb-1">Saved APIs</h3><p className="text-sm text-gray-400">APIs in your collection</p></div>
        <div className="glass rounded-xl p-6 card-hover"><div className="flex items-center justify-between mb-4"><div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center"><span className="text-2xl">⚡</span></div><span className="text-3xl font-bold gradient-text">{stats.testedAPIs}</span></div><h3 className="text-lg font-semibold mb-1">APIs Tested</h3><p className="text-sm text-gray-400">In-browser tests run</p></div>
        <div className="glass rounded-xl p-6 card-hover"><div className="flex items-center justify-between mb-4"><div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center"><span className="text-2xl">📁</span></div><span className="text-3xl font-bold gradient-text">{stats.collections}</span></div><h3 className="text-lg font-semibold mb-1">Collections</h3><p className="text-sm text-gray-400">Organized groups</p></div>
      </div>
      <div className="mb-8"><div className="flex items-center justify-between mb-6"><h2 className="text-2xl font-bold">Recently Saved</h2><Link to="/collection" className="text-primary-400">View All →</Link></div>
        {recentAPIs.length > 0 ? (<div className="grid md:grid-cols-3 gap-6">{recentAPIs.map((api)=> <APICard key={api._id} api={api} />)}</div>) : (<div className="glass rounded-xl p-12 text-center"><div className="text-6xl mb-4">🔍</div><h3 className="text-xl font-bold mb-2">No APIs Saved Yet</h3><p className="text-gray-400 mb-6">Start exploring our API directory and save your favorites</p><Link to="/directory" className="inline-block px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg font-semibold">Browse APIs</Link></div>) }
      </div>
    </div>
  );
};

export default Dashboard;
