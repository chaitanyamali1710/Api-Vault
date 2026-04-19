const API = require('../models/API');
const User = require('../models/User');
const axios = require('axios');
const jwt = require('jsonwebtoken');

exports.getAllAPIs = async (req, res) => {
  try {
    const { category, search, page = 1, limit = 12, status = 'healthy' } = req.query;
    const filter = {};
    if (category && category !== 'all') filter.category = category;
    if (status !== 'all') filter.healthStatus = status;
    if (search) filter.$text = { $search: search };
    const skip = (page - 1) * limit;
    let apis = await API.find(filter).populate('addedBy', 'name email').sort({ usageCount: -1, createdAt: -1 }).skip(skip).limit(parseInt(limit));
    let total = await API.countDocuments(filter);

    // Fallback: if full-text search returns no results, try a case-insensitive partial regex on name/description/tags
    if (search && apis.length === 0) {
      const escaped = search.replace(/[.*+?^${}()|[\\]\\]/g, '\\$&');
      const regex = new RegExp(escaped, 'i');
      const altFilter = { ...filter };
      delete altFilter.$text;
      altFilter.$or = [{ name: regex }, { description: regex }, { tags: regex }];
      apis = await API.find(altFilter).populate('addedBy', 'name email').sort({ usageCount: -1, createdAt: -1 }).skip(skip).limit(parseInt(limit));
      total = await API.countDocuments(altFilter);
    }
    res.status(200).json({ success: true, data: { apis, pagination: { current: parseInt(page), total: Math.ceil(total / limit), count: apis.length, totalAPIs: total } } });
  } catch (error) {
    console.error('Get APIs error:', error);
    res.status(500).json({ success: false, message: 'Error fetching APIs', error: error.message });
  }
};

exports.getAPIById = async (req, res) => {
  try {
    const api = await API.findById(req.params.id).populate('addedBy', 'name email avatar');
    if (!api) return res.status(404).json({ success: false, message: 'API not found' });
    api.usageCount += 1;
    await api.save();
    res.status(200).json({ success: true, data: api });
  } catch (error) {
    console.error('Get API error:', error);
    res.status(500).json({ success: false, message: 'Error fetching API', error: error.message });
  }
};

exports.testAPI = async (req, res) => {
  try {
    const { method, endpoint, params, headers, body } = req.body;
    const api = await API.findById(req.params.id);
    if (!api) return res.status(404).json({ success: false, message: 'API not found' });
    const url = `${api.baseURL}${endpoint}`;
    const config = { method: method.toLowerCase(), url, headers: headers || {}, params: params || {}, timeout: 10000 };
    if (body && (method === 'POST' || method === 'PUT')) config.data = body;
    const startTime = Date.now();
    const response = await axios(config);
    const responseTime = Date.now() - startTime;
    api.responseTime = responseTime;
    api.lastChecked = Date.now();
    api.healthStatus = 'healthy';
    await api.save();
    // If request contains a valid token, record this API as tested for that user
    try {
      const authHeader = req.headers.authorization;
      if (authHeader && authHeader.startsWith('Bearer ')) {
        const token = authHeader.split(' ')[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.id);
        if (user) {
          user.testedAPIs = user.testedAPIs || [];
          // move to front, avoid duplicates
          user.testedAPIs = user.testedAPIs.filter(id => id.toString() !== api._id.toString());
          user.testedAPIs.unshift(api._id);
          if (user.testedAPIs.length > 50) user.testedAPIs.pop();
          await user.save();
        }
      }
    } catch (recErr) {
      console.error('Record test error:', recErr.message);
    }
    res.status(200).json({ success: true, data: { status: response.status, statusText: response.statusText, headers: response.headers, data: response.data, responseTime } });
  } catch (error) {
    console.error('Test API error:', error);
    const api = await API.findById(req.params.id);
    if (api) {
      api.healthStatus = error.code === 'ECONNABORTED' ? 'down' : 'degraded';
      api.lastChecked = Date.now();
      await api.save();
    }
    res.status(500).json({ success: false, message: 'Error testing API', error: { message: error.message, code: error.code, status: error.response?.status } });
  }
};

exports.generateCode = async (req, res) => {
  try {
    const { language, method, endpoint, params, headers, body } = req.body;
    const api = await API.findById(req.params.id);
    if (!api) return res.status(404).json({ success: false, message: 'API not found' });
    const url = `${api.baseURL}${endpoint}`;
    let code = '';
    switch (language) {
      case 'javascript-fetch': code = generateJSFetch(method, url, params, headers, body); break;
      case 'javascript-axios': code = generateJSAxios(method, url, params, headers, body); break;
      case 'python': code = generatePython(method, url, params, headers, body); break;
      case 'java': code = generateJava(method, url, params, headers, body); break;
      case 'curl': code = generateCurl(method, url, params, headers, body); break;
      default: return res.status(400).json({ success: false, message: 'Unsupported language' });
    }
    res.status(200).json({ success: true, data: { language, code } });
  } catch (error) {
    console.error('Generate code error:', error);
    res.status(500).json({ success: false, message: 'Error generating code', error: error.message });
  }
};

function generateJSFetch(method, url, params, headers, body) {
  const urlWithParams = params ? `${url}?${new URLSearchParams(params)}` : url;
  let code = `// Using Fetch API\nfetch('${urlWithParams}', {\n  method: '${method}',\n  headers: {\n    'Content-Type': 'application/json'`;
  if (headers) Object.entries(headers).forEach(([k,v]) => { code += `,\n    '${k}': '${v}'`; });
  code += `\n  }`;
  if (body && (method === 'POST' || method === 'PUT')) code += `,\n  body: JSON.stringify(${JSON.stringify(body, null, 2)})`;
  code += `\n})\n  .then(response => response.json())\n  .then(data => console.log(data))\n  .catch(error => console.error('Error:', error));`;
  return code;
}

function generateJSAxios(method, url, params, headers, body) {
  let code = `// Using Axios\nimport axios from 'axios';\n\naxios({\n  method: '${method.toLowerCase()}',\n  url: '${url}',`;
  if (params) code += `\n  params: ${JSON.stringify(params, null, 2)},`;
  if (headers) code += `\n  headers: ${JSON.stringify(headers, null, 2)},`;
  if (body && (method === 'POST' || method === 'PUT')) code += `\n  data: ${JSON.stringify(body, null, 2)},`;
  code += `\n})\n  .then(response => console.log(response.data))\n  .catch(error => console.error('Error:', error));`;
  return code;
}

function generatePython(method, url, params, headers, body) {
  let code = `# Using Python Requests library\nimport requests\n\n`;
  if (headers) code += `headers = ${JSON.stringify(headers, null, 2).replace(/"/g, "'")}\n\n`;
  if (params) code += `params = ${JSON.stringify(params, null, 2).replace(/"/g, "'")}\n\n`;
  if (body && (method === 'POST' || method === 'PUT')) code += `data = ${JSON.stringify(body, null, 2).replace(/"/g, "'")}\n\n`;
  code += `response = requests.${method.toLowerCase()}('${url}'`;
  if (params) code += `, params=params`;
  if (headers) code += `, headers=headers`;
  if (body && (method === 'POST' || method === 'PUT')) code += `, json=data`;
  code += `)\n\nprint(response.json())`;
  return code;
}

function generateJava(method, url, params, headers, body) {
  const urlWithParams = params ? `${url}?${new URLSearchParams(params)}` : url;
  let code = `// Using Java HttpClient (Java 11+)\nimport java.net.http.HttpClient;\nimport java.net.http.HttpRequest;\nimport java.net.http.HttpResponse;\nimport java.net.URI;\n\nHttpClient client = HttpClient.newHttpClient();\nHttpRequest.Builder requestBuilder = HttpRequest.newBuilder()\n    .uri(URI.create("${urlWithParams}"))`;
  if (headers) Object.entries(headers).forEach(([k,v]) => { code += `\n    .header("${k}", "${v}")`; });
  if (body && (method === 'POST' || method === 'PUT')) {
    code += `\n    .${method}(HttpRequest.BodyPublishers.ofString("""\n        ${JSON.stringify(body, null, 2)}\n        """))`;
  } else {
    code += `\n    .${method}()`;
  }
  code += `;\n\nHttpRequest request = requestBuilder.build();\nHttpResponse<String> response = client.send(request, \n    HttpResponse.BodyHandlers.ofString());\n    \nSystem.out.println(response.body());`;
  return code;
}

function generateCurl(method, url, params, headers, body) {
  const urlWithParams = params ? `${url}?${new URLSearchParams(params)}` : url;
  let code = `curl -X ${method} '${urlWithParams}'`;
  if (headers) Object.entries(headers).forEach(([k,v]) => { code += ` \\n+  -H '${k}: ${v}'`; });
  if (body && (method === 'POST' || method === 'PUT')) code += ` \\n+  -d '${JSON.stringify(body)}'`;
  return code;
}

exports.saveAPI = async (req, res) => {
  try {
    const api = await API.findById(req.params.id);
    if (!api) return res.status(404).json({ success: false, message: 'API not found' });
    const user = await User.findById(req.user.id);
    if (user.savedAPIs.includes(api._id)) return res.status(400).json({ success: false, message: 'API already in your collection' });
    user.savedAPIs.push(api._id);
    await user.save();
    api.savedByUsers.push(user._id);
    await api.save();
    res.status(200).json({ success: true, message: 'API added to your collection' });
  } catch (error) {
    console.error('Save API error:', error);
    res.status(500).json({ success: false, message: 'Error saving API', error: error.message });
  }
};

exports.unsaveAPI = async (req, res) => {
  try {
    const api = await API.findById(req.params.id);
    if (!api) return res.status(404).json({ success: false, message: 'API not found' });
    const user = await User.findById(req.user.id);
    user.savedAPIs = user.savedAPIs.filter(id => id.toString() !== api._id.toString());
    await user.save();
    api.savedByUsers = api.savedByUsers.filter(id => id.toString() !== user._id.toString());
    await api.save();
    res.status(200).json({ success: true, message: 'API removed from your collection' });
  } catch (error) {
    console.error('Unsave API error:', error);
    res.status(500).json({ success: false, message: 'Error removing API from collection', error: error.message });
  }
};

module.exports = exports;
