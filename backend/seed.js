const mongoose = require('mongoose');
const dotenv = require('dotenv');
const API = require('./models/API');

dotenv.config();

// Basic validation for MONGO_URI to provide clearer error messages for beginners
if (!process.env.MONGO_URI || (typeof process.env.MONGO_URI === 'string' && !process.env.MONGO_URI.startsWith('mongodb://') && !process.env.MONGO_URI.startsWith('mongodb+srv://'))) {
  console.error('❌ MONGO_URI is not configured or invalid in backend/.env. Please update backend/.env with a valid MongoDB connection string (mongodb:// or mongodb+srv://). See backend/.env.example.');
  process.exit(1);
}

const sampleAPIs = [
  {
    name: 'OpenWeatherMap',
    description: 'Get current weather data for any location worldwide',
    category: 'Weather',
    baseURL: 'https://api.openweathermap.org/data/2.5',
    authType: 'apiKey',
    authDetails: { paramName: 'appid', authInstructions: 'Sign up at openweathermap.org to get free API key' },
    endpoints: [{ method: 'GET', path: '/weather', description: 'Get current weather', parameters: [{ name: 'q', type: 'string', required: true, description: 'City name', example: 'London' }, { name: 'units', type: 'string', required: false, description: 'Units of measurement', example: 'metric' }] }],
    rateLimits: { free: { requests: 60, period: 'minute', resetTime: '1 minute' } },
    healthStatus: 'healthy',
    tags: ['weather','forecast','temperature']
  },
  {
    name: 'CoinGecko',
    description: 'Cryptocurrency data API with prices, market data, and more',
    category: 'Finance',
    baseURL: 'https://api.coingecko.com/api/v3',
    authType: 'none',
    endpoints: [{ method: 'GET', path: '/simple/price', description: 'Get cryptocurrency prices', parameters: [{ name: 'ids', type: 'string', required: true, description: 'Coin IDs comma-separated', example: 'bitcoin,ethereum' }, { name: 'vs_currencies', type: 'string', required: true, description: 'Target currencies', example: 'usd,eur' }] }],
    rateLimits: { free: { requests: 50, period: 'minute', resetTime: '1 minute' } },
    healthStatus: 'healthy',
    tags: ['crypto','bitcoin','prices']
  },
  {
    name: 'JSONPlaceholder',
    description: 'Fake online REST API for testing and prototyping',
    category: 'Testing',
    baseURL: 'https://jsonplaceholder.typicode.com',
    authType: 'none',
    endpoints: [{ method: 'GET', path: '/posts', description: 'List posts', parameters: [{ name: 'userId', type: 'number', required: false, description: 'Filter by user id', example: 1 }] }],
    tags: ['testing','placeholder','rest']
  },
  {
    name: 'Dog CEO',
    description: 'Dog pictures API',
    category: 'Animals',
    baseURL: 'https://dog.ceo/api',
    authType: 'none',
    endpoints: [{ method: 'GET', path: '/breeds/image/random', description: 'Random dog image', parameters: [] }],
    tags: ['dog','images','animals']
  },
  {
    name: 'Cat Facts',
    description: 'Daily cat facts',
    category: 'Animals',
    baseURL: 'https://catfact.ninja',
    authType: 'none',
    endpoints: [{ method: 'GET', path: '/fact', description: 'Random cat fact', parameters: [] }],
    tags: ['cat','facts','animals']
  },
  {
    name: 'Bored API',
    description: 'Suggests random activities to do when bored',
    category: 'Productivity',
    baseURL: 'https://www.boredapi.com/api',
    authType: 'none',
    endpoints: [{ method: 'GET', path: '/activity', description: 'Get a random activity', parameters: [] }],
    tags: ['bored','activity','random']
  },
  {
    name: 'Numbers API',
    description: 'Facts about numbers (math, trivia, date, year)',
    category: 'Utilities',
    baseURL: 'http://numbersapi.com',
    authType: 'none',
    endpoints: [{ method: 'GET', path: '/random/trivia', description: 'Random number trivia', parameters: [] }],
    tags: ['numbers','trivia','math']
  },
  {
    name: 'Open-Meteo',
    description: 'Free weather forecast API (no API key)',
    category: 'Weather',
    baseURL: 'https://api.open-meteo.com/v1',
    authType: 'none',
    endpoints: [{ method: 'GET', path: '/forecast', description: 'Weather forecast by latitude/longitude', parameters: [{ name: 'latitude', type: 'number', required: true }, { name: 'longitude', type: 'number', required: true }, { name: 'hourly', type: 'string', required: false, example: 'temperature_2m' }] }],
    tags: ['weather','forecast','open']
  },
  {
    name: 'Advice Slip',
    description: 'Random pieces of advice',
    category: 'Fun',
    baseURL: 'https://api.adviceslip.com',
    authType: 'none',
    endpoints: [{ method: 'GET', path: '/advice', description: 'Random advice', parameters: [] }],
    tags: ['advice','fun','random']
  },
  {
    name: 'TheMealDB',
    description: 'Meal recipes and ingredients',
    category: 'Food',
    baseURL: 'https://www.themealdb.com/api/json/v1/1',
    authType: 'none',
    endpoints: [{ method: 'GET', path: '/search.php', description: 'Search meals by name', parameters: [{ name: 's', type: 'string', required: true, description: 'Meal name', example: 'Arrabiata' }] }],
    tags: ['food','recipes','meals']
  },
  {
    name: 'TheCocktailDB',
    description: 'Cocktail recipes and images',
    category: 'Food',
    baseURL: 'https://www.thecocktaildb.com/api/json/v1/1',
    authType: 'none',
    endpoints: [{ method: 'GET', path: '/search.php', description: 'Search cocktails by name', parameters: [{ name: 's', type: 'string', required: true, example: 'Margarita' }] }],
    tags: ['cocktail','drinks','recipes']
  },
  {
    name: 'Agify',
    description: 'Predict age from a name',
    category: 'Utilities',
    baseURL: 'https://api.agify.io',
    authType: 'none',
    endpoints: [{ method: 'GET', path: '/', description: 'Predict age by name', parameters: [{ name: 'name', type: 'string', required: true, example: 'michael' }] }],
    tags: ['age','prediction','name']
  },
  {
    name: 'Genderize',
    description: 'Predict gender from a name',
    category: 'Utilities',
    baseURL: 'https://api.genderize.io',
    authType: 'none',
    endpoints: [{ method: 'GET', path: '/', description: 'Predict gender by name', parameters: [{ name: 'name', type: 'string', required: true, example: 'alex' }] }],
    tags: ['gender','prediction','name']
  },
  {
    name: 'JokeAPI',
    description: 'Programmatic jokes API',
    category: 'Fun',
    baseURL: 'https://v2.jokeapi.dev',
    authType: 'none',
    endpoints: [{ method: 'GET', path: '/joke/Any', description: 'Random joke', parameters: [] }],
    tags: ['joke','fun','random']
  }
];


const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB Connected');
    await API.deleteMany({});
    console.log('🗑️  Cleared existing APIs');
    // Normalize sample data to avoid schema cast errors when seed data contains
    // loose JS-style object literals or stringified parameter lists.
    const normalizeValue = (val) => {
      if (val === null || val === undefined) return val;
      if (typeof val !== 'string') return val;
      // Try JSON.parse first
      try {
        return JSON.parse(val);
      } catch (e) {
        // Fallthrough to attempt a loose JS-object-to-JSON conversion
      }

      // Replace newline/return/tab with spaces
      let s = val.replace(/\r/g, '').replace(/\n/g, ' ').replace(/\t/g, ' ').trim();
      // Quote unquoted object keys: { name: -> { "name":
      s = s.replace(/([,{\s])([a-zA-Z0-9_]+)\s*:/g, (m, p1, p2) => `${p1}\"${p2}\":`);
      // Convert single-quoted strings to double-quoted
      s = s.replace(/'([^']*)'/g, '"$1"');
      try {
        return JSON.parse(s);
      } catch (e) {
        // If still failing, return original string so insertion can decide
        return val;
      }
    };

    const sanitized = sampleAPIs.map(api => {
      const copy = JSON.parse(JSON.stringify(api));
      if (Array.isArray(copy.endpoints)) {
        copy.endpoints = copy.endpoints.map(ep => {
          if (!ep) return ep;
          if (ep.parameters) {
            if (typeof ep.parameters === 'string') {
              const parsed = normalizeValue(ep.parameters);
              ep.parameters = Array.isArray(parsed) ? parsed : ep.parameters;
            } else if (Array.isArray(ep.parameters)) {
              ep.parameters = ep.parameters.map(p => normalizeValue(p));
            }
          }
          return ep;
        });
      }

      return copy;
    });

    // Debug: print sanitized structure types to help diagnose casting issues
    console.log('--- Sanitized sampleAPIs preview ---');
    sanitized.forEach((api, ai) => {
      console.log(`API[${ai}] name=${api.name}`);
      if (Array.isArray(api.endpoints)) {
        api.endpoints.forEach((ep, ei) => {
          const params = ep.parameters;
          console.log(` endpoints[${ei}] parameters: type=${Array.isArray(params) ? 'array' : typeof params}`);
          if (Array.isArray(params)) params.forEach((p, pi) => console.log(`  param[${pi}] typeof=${typeof p}`));
        });
      }
    });

    await API.insertMany(sanitized);
    console.log('✅ Sample APIs inserted');
    console.log('🎉 Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error);
    process.exit(1);
  }
};

seedDatabase();
