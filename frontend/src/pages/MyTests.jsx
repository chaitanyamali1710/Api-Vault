import { useState, useEffect } from 'react';
import api from '../utils/api';
import APICard from '../components/APICard';

const MyTests = () => {
  const [apis, setApis] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchTested(); }, []);
  const fetchTested = async () => { try { setLoading(true); const { data } = await api.get('/user/tested-apis'); setApis(data.data); } catch (err) { console.error(err); } finally { setLoading(false); } };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-4">APIs You Tested</h1>
      {loading ? <div>Loading...</div> : apis.length ? (<div className="grid md:grid-cols-3 gap-6">{apis.map(a => <APICard key={a._id} api={a} />)}</div>) : (<div className="glass p-6">You haven't tested any APIs yet.</div>)}
    </div>
  );
};

export default MyTests;
