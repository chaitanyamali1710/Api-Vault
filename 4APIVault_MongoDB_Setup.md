# 🗄️ APIVault - Part 4: MongoDB Atlas Setup

---

## 📚 WHAT IS MONGODB ATLAS?

**MongoDB Atlas** = Cloud-hosted MongoDB database (free tier available!)

**Why use it:**
- ✅ No need to install MongoDB on your computer
- ✅ Access from anywhere
- ✅ Free tier (512MB storage)
- ✅ Automatic backups
- ✅ Used by production apps

---

## 🚀 STEP-BY-STEP SETUP

### Step 1: Create MongoDB Atlas Account

1. **Visit:** https://www.mongodb.com/cloud/atlas/register
2. **Sign up with:**
   - Google account (easiest), OR
   - Email + password

3. **Fill in:**
   - First Name
   - Last Name
   - Email (if not using Google)
   - Password (if not using Google)

4. **Click:** "Create your Atlas account"

5. **Verify email** (check inbox)

---

### Step 2: Create Your First Cluster

**What is a Cluster?** = Your database server in the cloud.

1. **After login, you'll see:** "Welcome to Atlas" page

2. **Choose deployment type:**
   - Click: **"+ Create"** button
   - Select: **"Shared"** (FREE tier)

3. **Cloud Provider & Region:**
   ```
   Cloud Provider: AWS (recommended)
   Region: Choose closest to you
   Example: 
     - For India: Mumbai (ap-south-1)
     - For USA: Virginia (us-east-1)
     - For Europe: Ireland (eu-west-1)
   ```

4. **Cluster Tier:**
   - Select: **M0 Sandbox** (FREE FOREVER)
   - Shows: "Free forever" badge

5. **Cluster Name:**
   - Default: `Cluster0`
   - Or rename to: `APIVaultCluster`

6. **Click:** "Create Cluster" (bottom right)

**Wait:** 3-5 minutes for cluster to be created
**You'll see:** Loading spinner with "Creating cluster..."

---

### Step 3: Create Database User

**Why?** = Security! Your app needs username/password to access database.

1. **After cluster is ready:**
   - You'll see: "Security Quickstart" modal
   - Or go to: **Security → Database Access** (left sidebar)

2. **Click:** "+ ADD NEW DATABASE USER"

3. **Authentication Method:**
   - Select: **Password** (default)

4. **Username & Password:**
   ```
   Username: apivault_user
   Password: [Click "Autogenerate Secure Password"]
   
   IMPORTANT: Copy the password NOW!
   Example: xK9mP2vQ8rT5nL4j
   
   Store it safely - you can't see it again!
   ```

5. **Database User Privileges:**
   - Select: **"Read and write to any database"**

6. **Click:** "Add User"

**SAVE THESE CREDENTIALS:**
```
Username: apivault_user
Password: xK9mP2vQ8rT5nL4j  (your generated password)
```

---

### Step 4: Whitelist IP Address (Network Access)

**Why?** = Security! Only allowed IPs can connect to your database.

1. **Go to:** Security → Network Access (left sidebar)

2. **Click:** "+ ADD IP ADDRESS"

3. **Choose one:**

   **Option A: Allow from Anywhere (easier for development):**
   ```
   Click: "ALLOW ACCESS FROM ANYWHERE"
   IP Address will auto-fill: 0.0.0.0/0
   Click: "Confirm"
   ```
   
   **Option B: Your current IP only (more secure):**
   ```
   Click: "ADD CURRENT IP ADDRESS"
   Your IP will auto-fill
   Click: "Confirm"
   ```

**Recommendation for beginners:** Use Option A for now (0.0.0.0/0)
- Makes development easier
- Can restrict later for production

4. **Click:** "Confirm"

**Wait:** 1-2 minutes for IP to be active
**Status:** Should show green "Active" badge

---

### Step 5: Get Connection String

**This is the MOST IMPORTANT step!**

1. **Go to:** Database (left sidebar)

2. **Find your cluster:** (e.g., Cluster0 or APIVaultCluster)

3. **Click:** "Connect" button

4. **Choose connection method:**
   - Click: **"Drivers"**

5. **Select your driver:**
   - Driver: **Node.js**
   - Version: **5.5 or later** (or latest)

6. **Copy connection string:**
   ```
   Example connection string:
   mongodb+srv://apivault_user:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

7. **IMPORTANT: Replace `<password>` with your actual password!**

   **Before:**
   ```
   mongodb+srv://apivault_user:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

   **After (replace with YOUR password):**
   ```
   mongodb+srv://apivault_user:xK9mP2vQ8rT5nL4j@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

8. **Add database name (optional but recommended):**
   
   **Before:**
   ```
   mongodb+srv://apivault_user:xK9mP2vQ8rT5nL4j@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
   
   **After (add `/apivault` before `?`):**
   ```
   mongodb+srv://apivault_user:xK9mP2vQ8rT5nL4j@cluster0.xxxxx.mongodb.net/apivault?retryWrites=true&w=majority
   ```

---

### Step 6: Update Your .env File

**Edit:** `backend/.env`

**Replace this line:**
```env
MONGO_URI=your_mongodb_connection_string_here
```

**With your actual connection string:**
```env
MONGO_URI=mongodb+srv://apivault_user:xK9mP2vQ8rT5nL4j@cluster0.xxxxx.mongodb.net/apivault?retryWrites=true&w=majority
```

**Full .env file should look like:**
```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Connection
MONGO_URI=mongodb+srv://apivault_user:xK9mP2vQ8rT5nL4j@cluster0.xxxxx.mongodb.net/apivault?retryWrites=true&w=majority

# JWT Secret
JWT_SECRET=your_super_secret_random_string_here

# JWT Expiration
JWT_EXPIRE=7d

# Frontend URL
FRONTEND_URL=http://localhost:5173
```

---

### Step 7: Test Database Connection

1. **Start your backend server:**
   ```bash
   cd backend
   npm run dev
   ```

2. **Look for this in terminal:**
   ```
   🚀 Server running on port 5000
   🌍 Environment: development
   📡 API Base: http://localhost:5000
   ✅ MongoDB Connected: cluster0-xxxxx.mongodb.net
   📦 Database: apivault
   ```

3. **If you see ✅ MongoDB Connected:** SUCCESS! 🎉

4. **If you see ❌ MongoDB Connection Error:**
   - Check password is correct (no `<` `>` brackets)
   - Check IP address is whitelisted (0.0.0.0/0)
   - Check connection string in .env has no spaces
   - Check database user was created

---

## 🔍 VIEWING YOUR DATABASE

### Option 1: MongoDB Compass (Desktop App)

**Download:** https://www.mongodb.com/try/download/compass

**Steps:**
1. Open MongoDB Compass
2. Click: "New Connection"
3. Paste your connection string
4. Click: "Connect"

**You'll see:**
- Database: `apivault`
- Collections: `users`, `apis`, `collections` (after first data is added)

### Option 2: MongoDB Atlas Web Interface

1. **Go to:** Database → Browse Collections
2. **View/Edit data** directly in browser
3. **Useful for:** Checking if data is being saved

---

## 🎯 UNDERSTANDING THE CONNECTION STRING

Let's break down what each part means:

```
mongodb+srv://apivault_user:xK9mP2vQ8rT5nL4j@cluster0.xxxxx.mongodb.net/apivault?retryWrites=true&w=majority
     ↓              ↓              ↓                    ↓            ↓                ↓
  Protocol      Username       Password           Cluster URL    Database       Options
```

**1. Protocol:**
- `mongodb+srv://` = Secure MongoDB connection

**2. Username:**
- `apivault_user` = Database user you created

**3. Password:**
- `xK9mP2vQ8rT5nL4j` = Password you generated

**4. Cluster URL:**
- `cluster0.xxxxx.mongodb.net` = Your cluster's address

**5. Database:**
- `/apivault` = Name of your database (auto-created)

**6. Options:**
- `retryWrites=true` = Auto-retry failed writes
- `w=majority` = Wait for majority of replicas to confirm write

---

## 🚨 COMMON ERRORS & SOLUTIONS

### Error 1: "MongoServerError: bad auth"
**Cause:** Wrong username or password
**Fix:**
1. Go to Atlas → Security → Database Access
2. Check username matches
3. Reset password if needed
4. Update .env file with new password

### Error 2: "MongoNetworkError: connect ETIMEDOUT"
**Cause:** IP address not whitelisted
**Fix:**
1. Go to Atlas → Security → Network Access
2. Add 0.0.0.0/0
3. Wait 1-2 minutes for it to become active

### Error 3: "MongoParseError: Invalid connection string"
**Cause:** Connection string has syntax error
**Fix:**
1. Check for spaces in connection string
2. Ensure `<password>` is replaced with actual password
3. No `<` or `>` brackets should remain

### Error 4: "getaddrinfo ENOTFOUND cluster0.xxxxx.mongodb.net"
**Cause:** Internet connection issue or wrong cluster URL
**Fix:**
1. Check internet connection
2. Verify cluster URL in Atlas
3. Try regenerating connection string

---

## 📊 SEEDING SAMPLE DATA (Optional)

Want some test APIs to display? Create a seed script!

**Create file:** `backend/seed.js`

```javascript
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const API = require('./models/API');

dotenv.config();

const sampleAPIs = [
  {
    name: 'OpenWeatherMap',
    description: 'Get current weather data for any location worldwide',
    category: 'Weather',
    baseURL: 'https://api.openweathermap.org/data/2.5',
    authType: 'apiKey',
    authDetails: {
      paramName: 'appid',
      authInstructions: 'Sign up at openweathermap.org to get free API key'
    },
    endpoints: [
      {
        method: 'GET',
        path: '/weather',
        description: 'Get current weather',
        parameters: [
          {
            name: 'q',
            type: 'string',
            required: true,
            description: 'City name',
            example: 'London'
          },
          {
            name: 'units',
            type: 'string',
            required: false,
            description: 'Units of measurement',
            example: 'metric'
          }
        ]
      }
    ],
    rateLimits: {
      free: {
        requests: 60,
        period: 'minute',
        resetTime: '1 minute'
      }
    },
    healthStatus: 'healthy',
    tags: ['weather', 'forecast', 'temperature']
  },
  {
    name: 'CoinGecko',
    description: 'Cryptocurrency data API with prices, market data, and more',
    category: 'Finance',
    baseURL: 'https://api.coingecko.com/api/v3',
    authType: 'none',
    endpoints: [
      {
        method: 'GET',
        path: '/simple/price',
        description: 'Get cryptocurrency prices',
        parameters: [
          {
            name: 'ids',
            type: 'string',
            required: true,
            description: 'Coin IDs comma-separated',
            example: 'bitcoin,ethereum'
          },
          {
            name: 'vs_currencies',
            type: 'string',
            required: true,
            description: 'Target currencies',
            example: 'usd,eur'
          }
        ]
      }
    ],
    rateLimits: {
      free: {
        requests: 50,
        period: 'minute',
        resetTime: '1 minute'
      }
    },
    healthStatus: 'healthy',
    tags: ['crypto', 'bitcoin', 'prices']
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB Connected');

    // Clear existing data
    await API.deleteMany({});
    console.log('🗑️  Cleared existing APIs');

    // Insert sample data
    await API.insertMany(sampleAPIs);
    console.log('✅ Sample APIs inserted');

    console.log('🎉 Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error);
    process.exit(1);
  }
};

seedDatabase();
```

**Run seed script:**
```bash
node seed.js
```

**Output:**
```
✅ MongoDB Connected
🗑️  Cleared existing APIs
✅ Sample APIs inserted
🎉 Database seeded successfully!
```

Now you have test data to work with!

---

## 🎓 MONGODB BASICS FOR BEGINNERS

### What is a Document?
A document = one record (like a row in Excel)

**Example User Document:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "john@example.com",
  "password": "$2a$10$hashed_password_here",
  "savedAPIs": [],
  "createdAt": "2024-01-15T10:00:00Z"
}
```

### What is a Collection?
A collection = group of documents (like a table in Excel)

**Example:**
- `users` collection contains all user documents
- `apis` collection contains all API documents

### What is a Database?
A database = group of collections

**Our database structure:**
```
apivault (database)
├── users (collection)
│   ├── User 1 (document)
│   ├── User 2 (document)
│   └── User 3 (document)
├── apis (collection)
│   ├── API 1 (document)
│   ├── API 2 (document)
│   └── API 3 (document)
└── collections (collection)
    └── ...
```

---

## ✅ CHECKLIST

Before moving forward, make sure:

- [ ] MongoDB Atlas account created
- [ ] Cluster created (M0 Free tier)
- [ ] Database user created with password saved
- [ ] IP address whitelisted (0.0.0.0/0)
- [ ] Connection string copied
- [ ] .env file updated with connection string
- [ ] Backend server connects successfully (✅ in terminal)
- [ ] (Optional) Sample data seeded

**If all checkmarks done:** You're ready to move to deployment! 🚀

---

**Next:** Part 5 - Git & GitHub Setup
