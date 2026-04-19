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
  const [testMethod, setTestMethod] = useState('GET');
  const [testEndpoint, setTestEndpoint] = useState('');
  const [testParams, setTestParams] = useState('');
  const [testHeaders, setTestHeaders] = useState('');
  const [testBody, setTestBody] = useState('');
  const [testResult, setTestResult] = useState(null);
  const [testLoading, setTestLoading] = useState(false);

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

  const handleTest = async () => {
    try {
      setTestLoading(true);
      let params = {};
      let headers = {};
      let body = null;
      if (testParams) params = JSON.parse(testParams);
      if (testHeaders) headers = JSON.parse(testHeaders);
      if (testBody) body = JSON.parse(testBody);
      const payload = { method: testMethod, endpoint: testEndpoint || apiData.endpoints?.[0]?.path || '/', params, headers, body };
      const { data } = await api.post(`/apis/${id}/test`, payload);
      setTestResult(data.data);
    } catch (err) {
      console.error(err);
      setTestResult({ error: err.response?.data || err.message });
    } finally {
      setTestLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      await api.post(`/apis/${id}/save`);
      alert('API saved to your collection');
    } catch (err) {
      console.error(err);
      alert('Save failed — please login to save APIs');
    }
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
            <div className="flex items-center gap-2">
              <button onClick={handleGenerate} className="px-4 py-2 bg-primary-500/20 rounded">Generate Code</button>
              <button onClick={handleSave} className="px-4 py-2 glass rounded">Save to Collection</button>
            </div>

            <div className="pt-2">
              <label className="text-sm text-gray-400">Method</label>
              <select value={testMethod} onChange={(e)=>setTestMethod(e.target.value)} className="w-full p-2 bg-dark-800 rounded mt-1">
                <option>GET</option>
                <option>POST</option>
                <option>PUT</option>
                <option>DELETE</option>
                <option>PATCH</option>
              </select>
            </div>

            <div>
              <label className="text-sm text-gray-400">Endpoint</label>
              <select value={testEndpoint} onChange={(e)=>setTestEndpoint(e.target.value)} className="w-full p-2 bg-dark-800 rounded mt-1">
                {(apiData.endpoints || []).map((ep, i) => (
                  <option key={i} value={ep.path}>{ep.method} {ep.path}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm text-gray-400">Params (JSON)</label>
              <textarea value={testParams} onChange={(e)=>setTestParams(e.target.value)} placeholder='{"q":"London"}' className="w-full p-2 bg-dark-800 rounded mt-1 h-20"></textarea>
            </div>

            <div>
              <label className="text-sm text-gray-400">Headers (JSON)</label>
              <textarea value={testHeaders} onChange={(e)=>setTestHeaders(e.target.value)} placeholder='{"Accept":"application/json"}' className="w-full p-2 bg-dark-800 rounded mt-1 h-20"></textarea>
            </div>

            <div>
              <label className="text-sm text-gray-400">Body (JSON)</label>
              <textarea value={testBody} onChange={(e)=>setTestBody(e.target.value)} placeholder='{"name":"alice"}' className="w-full p-2 bg-dark-800 rounded mt-1 h-24"></textarea>
            </div>

            <div className="flex items-center gap-2">
              <button onClick={handleTest} disabled={testLoading} className="px-4 py-2 bg-green-600 text-white rounded">{testLoading ? 'Running...' : 'Run Test'}</button>
              <button onClick={()=>{ setTestParams(''); setTestHeaders(''); setTestBody(''); setTestResult(null); }} className="px-4 py-2 glass rounded">Reset</button>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <CodeGenerator code={generatedCode} language={codeLang} onLanguageChange={setCodeLang} />
      </div>
      {testResult && (
        <div className="mt-6 glass p-6">
          <h3 className="font-semibold mb-2">Test Result</h3>
          {testResult.status && <div className="mb-2">Status: <strong>{testResult.status} {testResult.statusText}</strong></div>}
          {testResult.responseTime !== undefined && <div className="mb-2">Response time: <strong>{testResult.responseTime} ms</strong></div>}
          <div className="mt-2">
            <h4 className="text-sm text-gray-400">Response Body</h4>
            <pre className="bg-dark-900 p-3 rounded mt-1 overflow-auto text-sm"><code>{JSON.stringify(testResult.data || testResult.error || testResult, null, 2)}</code></pre>
          </div>
        </div>
      )}
    </div>
  );
};

export default APIDetail;
