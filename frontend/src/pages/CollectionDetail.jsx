import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../utils/api';
import APICard from '../components/APICard';

const CollectionDetail = () => {
  const { id } = useParams();
  const [collection, setCollection] = useState(null);
  const [loading, setLoading] = useState(true);
  const [apiToAdd, setApiToAdd] = useState('');

  useEffect(() => { fetch(); }, [id]);
  const fetch = async () => { try { setLoading(true); const { data } = await api.get(`/collections/${id}`); setCollection(data.data); } catch (err) { console.error(err); } finally { setLoading(false); } };

  const addById = async () => {
    try {
      if (!apiToAdd) return alert('Enter API id');
      await api.post(`/collections/${id}/apis`, { apiId: apiToAdd });
      setApiToAdd('');
      fetch();
    } catch (err) { console.error(err); alert('Add failed'); }
  };

  const exportCollection = async () => {
    try {
      const { data } = await api.get(`/collections/${id}/export`);
      const blob = new Blob([JSON.stringify(data.data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = `${collection.name.replace(/\s+/g,'_')}_postman.json`; document.body.appendChild(a); a.click(); a.remove();
    } catch (err) { console.error(err); alert('Export failed'); }
  };

  if (loading) return <div className="p-8">Loading...</div>;
  if (!collection) return <div className="p-8">Collection not found</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold gradient-text">{collection.name}</h1>
          <p className="text-gray-400">{collection.description}</p>
        </div>
        <div className="flex gap-2">
          <button onClick={exportCollection} className="px-4 py-2 bg-primary-500 rounded text-white">Export (Postman)</button>
          <Link to="/collections" className="px-4 py-2 glass rounded">Back</Link>
        </div>
      </div>

      <div className="glass p-4 rounded mb-6 flex gap-2">
        <input className="flex-1 p-2 rounded bg-dark-700 border border-white/10 text-white placeholder-gray-400" placeholder="Add API by id" value={apiToAdd} onChange={e => setApiToAdd(e.target.value)} />
        <button onClick={addById} className="px-4 py-2 bg-primary-500 rounded text-white">Add</button>
      </div>

      {collection.apis && collection.apis.length ? (
        <div className="grid md:grid-cols-3 gap-6">{collection.apis.map(a => <APICard key={a._id} api={a} />)}</div>
      ) : (<div className="glass p-6">No APIs in this collection yet.</div>)}
    </div>
  );
};

export default CollectionDetail;
