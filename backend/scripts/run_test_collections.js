const axios = require('axios');
(async () => {
  const base = 'http://localhost:5000';
  try {
    // create test user
    const email = `coltest+${Date.now()}@example.com`;
    const password = 'Password123!';
    await axios.post(`${base}/api/auth/register`, { name: 'Collection Tester', email, password }).catch(()=>{});
    const login = await axios.post(`${base}/api/auth/login`, { email, password });
    const token = login.data.data.token;

    // create a collection
    const colRes = await axios.post(`${base}/api/collections`, { name: 'My Favorite APIs', description: 'Test collection' }, { headers: { Authorization: `Bearer ${token}` } });
    console.log('Created collection:', colRes.data.data._id);
    const colId = colRes.data.data._id;

    // get an API
    const list = await axios.get(`${base}/api/apis?status=all&limit=5`);
    const api = list.data.data.apis[0];
    console.log('Adding API to collection:', api.name);

    await axios.post(`${base}/api/collections/${colId}/apis`, { apiId: api._id }, { headers: { Authorization: `Bearer ${token}` } });
    const getCol = await axios.get(`${base}/api/collections/${colId}`, { headers: { Authorization: `Bearer ${token}` } });
    console.log('Collection now contains:', getCol.data.data.apis.map(a => a.name));

    // export the collection
    const exp = await axios.get(`${base}/api/collections/${colId}/export`, { headers: { Authorization: `Bearer ${token}` } });
    console.log('Export keys:', Object.keys(exp.data.data));

    // cleanup: delete collection
    await axios.delete(`${base}/api/collections/${colId}`, { headers: { Authorization: `Bearer ${token}` } });
    console.log('Collection created/added/exported/deleted successfully');
  } catch (err) {
    console.error('Error in collections test:');
    if (err.response) console.error(JSON.stringify(err.response.data, null, 2));
    else console.error(err.message);
    process.exit(1);
  }
})();
