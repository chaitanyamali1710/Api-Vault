import { useState, useEffect } from 'react';
import api from '../utils/api';
import APICard from '../components/APICard';

const MyCollection = () => {
  const [apis, setApis] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchSaved(); }, []);
  const fetchSaved = async () => { try { setLoading(true); const { data } = await api.get('/user/saved-apis'); setApis(data.data); } catch (err) { console.error(err); } finally { setLoading(false); } };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-4 gradient-text">My Collection</h1>
      {loading ? <div>Loading...</div> : apis.length ? (<div className="grid md:grid-cols-3 gap-6">{apis.map(a => <APICard key={a._id} api={a} />)}</div>) : (<div className="glass p-6">You have no saved APIs yet.</div>)}
    </div>
  );
};

export default MyCollection;
