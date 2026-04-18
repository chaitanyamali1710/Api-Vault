import { useState, useEffect } from 'react';
import api from '../utils/api';
import APICard from '../components/APICard';
import useDebounce from '../hooks/useDebounce';

const APIDirectory = () => {
  const [apis, setApis] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ category: 'all', search: '', status: 'all' });
  const [pagination, setPagination] = useState({ current: 1, total: 1 });
  const categories = ['all','Weather','Currency','Movies','News','Social Media','AI/ML','Sports','Finance','Games','Food','Animals','Random/Fun','Other'];

  const debouncedSearch = useDebounce(filters.search, 350);

  useEffect(() => { fetchAPIs(); }, [filters.category, filters.status, pagination.current, debouncedSearch]);

  const fetchAPIs = async (searchParam = debouncedSearch) => {
    try {
      setLoading(true);
      const { data } = await api.get('/apis', { params: { category: filters.category, status: filters.status, search: searchParam, page: pagination.current } });
      setApis(data.data.apis);
      setPagination(data.data.pagination);
    } catch (error) {
      console.error('Error fetching APIs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => { e.preventDefault(); setPagination({...pagination, current: 1}); fetchAPIs(filters.search); };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="text-center mb-12"><h1 className="text-5xl font-bold gradient-text mb-4">API Directory</h1><p className="text-xl text-gray-400">Explore curated public APIs</p></div>
      <div className="glass rounded-xl p-6 mb-8"><div className="grid md:grid-cols-3 gap-4"><form onSubmit={handleSearch} className="md:col-span-2"><div className="relative"><input type="text" placeholder="Search APIs..." value={filters.search} onChange={(e)=>setFilters({...filters, search: e.target.value})} className="w-full px-4 py-3 pl-10 bg-dark-700 border border-white/10 rounded-lg" /><span className="absolute left-3 top-3.5 text-gray-400">🔍</span></div></form>
        <select value={filters.category} onChange={(e)=>setFilters({...filters, category: e.target.value})} className="px-4 py-3 bg-dark-700 border border-white/10 rounded-lg">
          {categories.map((cat)=> <option key={cat} value={cat}>{cat === 'all' ? 'All Categories' : cat}</option>)}
        </select>
      </div></div>

      {loading ? (<div className="text-center py-12"><div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div><p className="text-gray-400">Loading APIs...</p></div>) : apis.length > 0 ? (<><div className="grid md:grid-cols-3 gap-6 mb-8">{apis.map((api)=> <APICard key={api._id} api={api} />)}</div>{pagination.total > 1 && (<div className="flex justify-center items-center space-x-4"><button onClick={()=>setPagination({...pagination, current: pagination.current - 1})} disabled={pagination.current === 1} className="px-4 py-2 glass hover:bg-white/10 rounded-lg disabled:opacity-50">← Previous</button><span className="text-gray-400">Page {pagination.current} of {pagination.total}</span><button onClick={()=>setPagination({...pagination, current: pagination.current + 1})} disabled={pagination.current === pagination.total} className="px-4 py-2 glass hover:bg-white/10 rounded-lg disabled:opacity-50">Next →</button></div>)}</>) : (<div className="text-center py-12 glass rounded-xl"><div className="text-6xl mb-4">🔍</div><h3 className="text-2xl font-bold mb-2">No APIs Found</h3><p className="text-gray-400">Try adjusting your filters</p></div>)}
    </div>
  );
};

export default APIDirectory;
