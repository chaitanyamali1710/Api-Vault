import { useState, useEffect } from 'react';
import api from '../utils/api';
import { Link } from 'react-router-dom';

const Collections = () => {
  const [cols, setCols] = useState([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => { fetchCollections(); }, []);
  const fetchCollections = async () => { try { setLoading(true); const { data } = await api.get('/collections'); setCols(data.data); } catch (err) { console.error(err); } finally { setLoading(false); } };

  const create = async () => {
    try {
      if (!name) return alert('Please provide a name');
      await api.post('/collections', { name, description });
      setName(''); setDescription('');
      fetchCollections();
    } catch (err) { console.error(err); alert('Create failed'); }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold gradient-text">Collections</h1>
      </div>
      <div className="mb-6 glass p-4 rounded-lg">
        <div className="flex gap-2">
          <input className="flex-1 p-2 rounded bg-dark-700 border border-white/10 text-white placeholder-gray-400" placeholder="Collection name" value={name} onChange={e => setName(e.target.value)} />
          <input className="flex-1 p-2 rounded bg-dark-700 border border-white/10 text-white placeholder-gray-400" placeholder="Description (optional)" value={description} onChange={e => setDescription(e.target.value)} />
          <button onClick={create} className="px-4 py-2 bg-primary-500 rounded text-white">Create</button>
        </div>
      </div>

      {loading ? <div>Loading...</div> : (
        cols.length ? (
          <div className="grid md:grid-cols-3 gap-6">
            {cols.map(c => (
              <div key={c._id} className="glass p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-2 gradient-text">{c.name}</h3>
                <p className="text-gray-400 text-sm mb-4">{c.description}</p>
                <div className="flex justify-between">
                  <Link to={`/collections/${c._id}`} className="text-primary-400">Open →</Link>
                  <span className="text-sm text-gray-400">{(c.apis || []).length} APIs</span>
                </div>
              </div>
            ))}
          </div>
        ) : (<div className="glass p-6">You have no collections yet.</div>)
      )}
    </div>
  );
};

export default Collections;
