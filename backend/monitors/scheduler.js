const Monitor = require('../models/Monitor');
const API = require('../models/API');
const axios = require('axios');

const intervals = new Map();

async function runCheck(monitor) {
  try {
    const apiDoc = await API.findById(monitor.api);
    if (!apiDoc) return;
    const url = monitor.endpoint ? `${apiDoc.baseURL}${monitor.endpoint}` : apiDoc.baseURL;
    const start = Date.now();
    const resp = await axios.get(url, { timeout: 15000 });
    const status = (resp.status >= 200 && resp.status < 400) ? 'healthy' : 'degraded';
    const now = new Date();
    const prev = monitor.lastStatus;
    await Monitor.findByIdAndUpdate(monitor._id, { lastStatus: status, lastChecked: now });
    // notify via webhook only on status change
    if (monitor.webhookUrl && prev && prev !== status) {
      try { await axios.post(monitor.webhookUrl, { monitorId: monitor._id, status, timestamp: now.toISOString(), responseTime: Date.now() - start, api: apiDoc.name }); } catch (e) { console.error('Webhook notify failed:', e.message); }
    }
  } catch (error) {
    const now = new Date();
    await Monitor.findByIdAndUpdate(monitor._id, { lastStatus: 'down', lastChecked: now });
    if (monitor.webhookUrl) {
      try { await axios.post(monitor.webhookUrl, { monitorId: monitor._id, status: 'down', timestamp: now.toISOString(), error: error.message }); } catch (e) { console.error('Webhook notify failed:', e.message); }
    }
  }
}

function scheduleMonitor(monitor) {
  const id = monitor._id.toString();
  if (!monitor.enabled) return;
  const ms = Math.max(1, monitor.intervalMinutes) * 60 * 1000;
  if (intervals.has(id)) clearInterval(intervals.get(id));
  // run immediately
  runCheck(monitor).catch(err => console.error('Monitor run error:', err.message));
  const interval = setInterval(() => runCheck(monitor).catch(err => console.error('Monitor run error:', err.message)), ms);
  intervals.set(id, interval);
}

async function startAll() {
  try {
    const monitors = await Monitor.find({ enabled: true });
    monitors.forEach(m => scheduleMonitor(m));
    console.log('✅ Monitors started:', monitors.length);
  } catch (error) {
    console.error('Failed to start monitors:', error.message);
  }
}

function cancelMonitor(id) {
  if (intervals.has(id)) { clearInterval(intervals.get(id)); intervals.delete(id); }
}

module.exports = { scheduleMonitor, startAll, cancelMonitor };
