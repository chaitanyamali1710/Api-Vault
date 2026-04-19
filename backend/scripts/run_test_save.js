const axios = require('axios');
(async () => {
  const base = 'http://localhost:5000';
  try {
    const list = await axios.get(`${base}/api/apis?status=all&limit=5`);
    const api = list.data.data.apis[0];
    console.log('Using API:', api.name, api._id);

    const email = `testuser+${Date.now()}@example.com`;
    const password = 'Password123!';
    // Register
    try {
      const reg = await axios.post(`${base}/api/auth/register`, { name: 'Test User', email, password });
      console.log('Registered user:', reg.data.data.user.email);
    } catch (e) {
      if (e.response) console.log('Register failed:', e.response.data.message || e.response.data);
      else console.error('Register error', e.message);
    }
    // Login
    const login = await axios.post(`${base}/api/auth/login`, { email, password });
    const token = login.data.data.token;
    console.log('Logged in, token length=', token.length);
    // Save API
    const save = await axios.post(`${base}/api/apis/${api._id}/save`, {}, { headers: { Authorization: `Bearer ${token}` } });
    console.log('Save result:', save.data);
    // Fetch saved APIs for this user
    const savedList = await axios.get(`${base}/api/user/saved-apis`, { headers: { Authorization: `Bearer ${token}` } });
    console.log('Saved APIs count:', savedList.data.data.length);
    console.log('Saved APIs names:', savedList.data.data.map(a => a.name));
  } catch (err) {
    console.error('Error:');
    if (err.response) console.error(JSON.stringify(err.response.data, null, 2));
    else console.error(err.message);
    process.exit(1);
  }
})();
