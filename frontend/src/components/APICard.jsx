import { Link } from 'react-router-dom';
import { useState, useEffect, useContext } from 'react';
import apiClient from '../utils/api';
import { AuthContext } from '../context/AuthContext';

const APICard = ({ api }) => {
  const { user, refreshUser } = useContext(AuthContext);
  const [saved, setSaved] = useState(false);
  const [tested, setTested] = useState(false);
  const categoryColors = { 'Weather': 'from-blue-500 to-cyan-500', 'Currency': 'from-green-500 to-emerald-500', 'Movies': 'from-purple-500 to-pink-500', 'News': 'from-orange-500 to-red-500', 'Social Media': 'from-indigo-500 to-purple-500', 'AI/ML': 'from-pink-500 to-rose-500', 'Sports': 'from-yellow-500 to-orange-500', 'default': 'from-gray-500 to-gray-600' };
  const gradientClass = categoryColors[api.category] || categoryColors.default;
  const getStatusColor = (status) => { switch (status) { case 'healthy': return 'text-green-400'; case 'degraded': return 'text-yellow-400'; case 'down': return 'text-red-400'; default: return 'text-gray-400'; } };

  useEffect(() => {
    if (!user) { setSaved(false); setTested(false); return; }
    const isSaved = (user.savedAPIs || []).some(s => (s._id ? s._id === api._id : s.toString() === api._id));
    const isTested = (user.testedAPIs || []).some(t => (t._id ? t._id === api._id : t.toString() === api._id));
    setSaved(!!isSaved);
    setTested(!!isTested);
  }, [user, api._id]);

  const handleAddToCollection = async () => {
    try {
      const res = await apiClient.get('/collections');
      const cols = res.data.data || [];
      if (!cols.length) return alert('You have no collections. Create one first.');
      const list = cols.map((c, i) => `${i + 1}) ${c.name}`).join('\n');
      const choice = window.prompt(`Pick a collection number to add this API:\n${list}`);
      const idx = parseInt(choice, 10) - 1;
      if (isNaN(idx) || idx < 0 || idx >= cols.length) return;
      const colId = cols[idx]._id;
      await apiClient.post(`/collections/${colId}/apis`, { apiId: api._id });
      alert('API added to collection');
    } catch (err) {
      console.error(err);
      alert('Failed to add to collection');
    }
  };

  return (
    <div className="glass rounded-xl p-6 card-hover group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-white mb-2 group-hover:gradient-text transition-all">{api.name}</h3>
          <p className="text-gray-400 text-sm line-clamp-2">{api.description}</p>
        </div>
        <div className={`flex items-center space-x-1 ${getStatusColor(api.healthStatus)}`}>
          <div className="w-2 h-2 rounded-full bg-current animate-pulse"></div>
          <span className="text-xs capitalize">{api.healthStatus}</span>
        </div>
      </div>
      <div className="mb-4">
        <span className={`px-3 py-1 bg-gradient-to-r ${gradientClass} text-white text-xs font-medium rounded-full`}>{api.category}</span>
      </div>
      <div className="grid grid-cols-3 gap-4 mb-4 text-center">
        <div><div className="text-sm text-gray-400">Auth</div><div className="text-white font-medium capitalize">{api.authType}</div></div>
        <div><div className="text-sm text-gray-400">Rate</div><div className="text-white font-medium">{api.rateLimits?.free?.requests || 'N/A'}</div></div>
        <div><div className="text-sm text-gray-400">Used By</div><div className="text-white font-medium">{api.usageCount}</div></div>
      </div>
      <div className="flex gap-2">
        <Link to={`/api/${api._id}`} className="flex-1 px-4 py-2 bg-primary-500/20 hover:bg-primary-500/30 text-primary-400 rounded-lg text-center transition-colors font-medium">Test Now</Link>
        <button
          onClick={async () => {
            try {
              if (!saved) {
                await apiClient.post(`/apis/${api._id}/save`);
                setSaved(true);
                if (refreshUser) await refreshUser();
                alert('API saved to your collection');
              } else {
                await apiClient.delete(`/apis/${api._id}/save`);
                setSaved(false);
                if (refreshUser) await refreshUser();
                alert('API removed from your collection');
              }
            } catch (err) {
              console.error(err);
              alert('Save failed — please login to save APIs');
            }
          }}
          className={`px-4 py-2 glass hover:bg-white/10 rounded-lg transition-colors ${saved ? 'bg-yellow-400/20' : ''}`}>
          {saved ? 'Saved ⭐' : '⭐ Save'}
        </button>
        <button onClick={handleAddToCollection} className="px-3 py-2 glass hover:bg-white/10 rounded-lg">+ Add</button>
      </div>
    </div>
  );
};

export default APICard;
