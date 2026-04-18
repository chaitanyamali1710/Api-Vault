import { useState } from 'react';

const CodeGenerator = ({ code, language, onLanguageChange }) => {
  const [copied, setCopied] = useState(false);
  const languages = [ { id: 'javascript-fetch', name: 'JavaScript (Fetch)' }, { id: 'javascript-axios', name: 'JavaScript (Axios)' }, { id: 'python', name: 'Python' }, { id: 'java', name: 'Java' }, { id: 'curl', name: 'cURL' } ];
  const copyToClipboard = () => { navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  return (
    <div className="glass rounded-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold">Generated Code</h3>
        <select value={language} onChange={(e) => onLanguageChange(e.target.value)} className="px-4 py-2 bg-dark-700 border border-white/10 rounded-lg text-white focus:outline-none">
          {languages.map((lang) => <option key={lang.id} value={lang.id}>{lang.name}</option>)}
        </select>
      </div>
      <div className="relative">
        <pre className="bg-dark-900 rounded-lg p-4 overflow-x-auto text-sm"><code className="text-gray-300">{code}</code></pre>
        <button onClick={copyToClipboard} className="absolute top-4 right-4 px-3 py-1 bg-primary-500/20 text-primary-400 rounded-lg text-sm">{copied ? '✓ Copied!' : '📋 Copy'}</button>
      </div>
    </div>
  );
};

export default CodeGenerator;
