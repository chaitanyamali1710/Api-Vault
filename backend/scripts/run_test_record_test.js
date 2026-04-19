const axios = require('axios');
(async () => {
  const base = 'http://localhost:5000';
  try {
    // get an API
    const list = await axios.get(`${base}/api/apis?status=all&limit=5`);
    const api = list.data.data.apis[0];
    console.log('Using API:', api.name, api._id);

    const email = `tester+${Date.now()}@example.com`;
    const password = 'Password123!';
    // Register
    try {
      const reg = await axios.post(`${base}/api/auth/register`, { name: 'Tester', email, password });
      console.log('Registered user:', reg.data.data.user.email);
    } catch (e) {
      if (e.response) console.log('Register failed:', e.response.data.message || e.response.data);
      else console.error('Register error', e.message);
    }

    const login = await axios.post(`${base}/api/auth/login`, { email, password });
    const token = login.data.data.token;
    console.log('Logged in, token length=', token.length);

    // Call test endpoint with Authorization
    const endpoint = api.endpoints?.[0]?.path || '/';
    const res = await axios.post(`${base}/api/apis/${api._id}/test`, { method: 'GET', endpoint }, { headers: { Authorization: `Bearer ${token}` } });
    console.log('Test call result status:', res.data.data.status);

    // Fetch tested apis
    const tested = await axios.get(`${base}/api/user/tested-apis`, { headers: { Authorization: `Bearer ${token}` } });
    console.log('Tested APIs count:', tested.data.data.length);
    console.log('Tested API names:', tested.data.data.map(a => a.name));
  } catch (err) {
    console.error('Error:');
    if (err.response) console.error(JSON.stringify(err.response.data, null, 2));
    else console.error(err.message);
    process.exit(1);
  }
})();
