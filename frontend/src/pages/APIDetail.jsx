import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../utils/api';
import CodeGenerator from '../components/CodeGenerator';

const APIDetail = () => {
  const { id } = useParams();
  const [apiData, setApiData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [codeLang, setCodeLang] = useState('javascript-fetch');
  const [generatedCode, setGeneratedCode] = useState('');

  useEffect(() => { fetchAPI(); }, []);

  const fetchAPI = async () => {
    try { setLoading(true); const { data } = await api.get(`/apis/${id}`); setApiData(data.data); } catch (err) { console.error(err); } finally { setLoading(false); }
  };

  const handleGenerate = async () => {
    try {
      const payload = { language: codeLang, method: 'GET', endpoint: apiData.endpoints?.[0]?.path || '/', params: {}, headers: {}, body: null };
      const { data } = await api.post(`/apis/${id}/generate-code`, payload);
      setGeneratedCode(data.data.code);
    } catch (err) { console.error(err); }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!apiData) return <div className="min-h-screen flex items-center justify-center">API not found</div>;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-4">{apiData.name}</h1>
      <p className="text-gray-400 mb-6">{apiData.description}</p>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="glass p-6">
          <h3 className="font-semibold mb-2">Endpoints</h3>
          <ul className="space-y-2">
            {apiData.endpoints?.map((ep, idx) => (
              <li key={idx} className="p-3 bg-dark-800 rounded">{ep.method} <code className="ml-2">{ep.path}</code></li>
            ))}
          </ul>
        </div>
        <div className="glass p-6">
          <h3 className="font-semibold mb-2">Actions</h3>
          <div className="space-y-3">
            <button onClick={handleGenerate} className="px-4 py-2 bg-primary-500/20 rounded">Generate Code</button>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <CodeGenerator code={generatedCode} language={codeLang} onLanguageChange={setCodeLang} />
      </div>
    </div>
  );
};

export default APIDetail;
