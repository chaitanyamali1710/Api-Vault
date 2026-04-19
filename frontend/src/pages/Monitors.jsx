import { useState, useEffect } from 'react';
import api from '../utils/api';
import APICard from '../components/APICard';

const Monitors = () => {
  const [monitors, setMonitors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: '', api: '', endpoint: '', intervalMinutes: 5, webhookUrl: '' });

  useEffect(() => { fetch(); }, []);
  const fetch = async () => { try { setLoading(true); const { data } = await api.get('/monitors'); setMonitors(data.data); } catch (err) { console.error(err); } finally { setLoading(false); } };

  const create = async () => {
    try {
      if (!form.name || !form.api) return alert('Name and API id required');
      await api.post('/monitors', form);
      setForm({ name: '', api: '', endpoint: '', intervalMinutes: 5, webhookUrl: '' });
      fetch();
    } catch (err) { console.error(err); alert('Create failed'); }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-6"><h1 className="text-3xl font-bold gradient-text">Monitors</h1><p className="text-gray-400">Create scheduled checks and receive webhook alerts on status change</p></div>
      <div className="glass p-4 rounded mb-6">
        <div className="grid md:grid-cols-6 gap-2">
          <input className="col-span-2 p-2 rounded bg-dark-700 border border-white/10 text-white placeholder-gray-400" placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
          <input className="col-span-2 p-2 rounded bg-dark-700 border border-white/10 text-white placeholder-gray-400" placeholder="API id" value={form.api} onChange={e => setForm({...form, api: e.target.value})} />
          <input className="p-2 rounded bg-dark-700 border border-white/10 text-white placeholder-gray-400" placeholder="Endpoint (optional)" value={form.endpoint} onChange={e => setForm({...form, endpoint: e.target.value})} />
          <input className="p-2 rounded bg-dark-700 border border-white/10 text-white placeholder-gray-400" placeholder="Webhook URL" value={form.webhookUrl} onChange={e => setForm({...form, webhookUrl: e.target.value})} />
        </div>
        <div className="mt-3 flex items-center gap-2">
          <input type="number" min="1" className="p-2 rounded w-32 bg-dark-700 border border-white/10 text-white" value={form.intervalMinutes} onChange={e => setForm({...form, intervalMinutes: parseInt(e.target.value || '1', 10)})} />
          <button onClick={create} className="px-4 py-2 bg-primary-500 rounded text-white">Create Monitor</button>
        </div>
      </div>

      {loading ? <div>Loading...</div> : (
        monitors.length ? (
          <div className="grid md:grid-cols-3 gap-6">
            {monitors.map(m => (
              <div key={m._id} className="glass p-4 rounded">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold">{m.name}</h3>
                  <span className="text-sm text-gray-400">{m.intervalMinutes}m</span>
                </div>
                <div className="text-sm text-gray-400 mb-2">API: {m.api?.name || m.api}</div>
                <div className="text-sm text-gray-400">Last: {m.lastStatus} {m.lastChecked ? `• ${new Date(m.lastChecked).toLocaleString()}` : ''}</div>
              </div>
            ))}
          </div>
        ) : (<div className="glass p-6">No monitors yet.</div>)
      )}
    </div>
  );
};

export default Monitors;
