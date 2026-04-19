const axios = require('axios');
(async () => {
  const base = 'http://localhost:5000';
  try {
    const list = await axios.get(`${base}/api/apis?status=all&limit=5`);
    console.log('List fetched, count=', list.data.data.pagination.count);
    const api = list.data.data.apis[0];
    console.log('Testing API:', api.name, api._id);
    const endpoint = api.endpoints?.[0]?.path || '/';
    const res = await axios.post(`${base}/api/apis/${api._id}/test`, { method: 'GET', endpoint });
    console.log('Test result:', JSON.stringify(res.data, null, 2));
  } catch (err) {
    console.error('Request error:');
    if (err.response) console.error(JSON.stringify(err.response.data, null, 2));
    else console.error(err.message);
    process.exit(1);
  }
})();
