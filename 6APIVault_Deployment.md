# 🚀 APIVault - Part 6: Deployment Guide

---

## 🎯 DEPLOYMENT OVERVIEW

**What we're deploying:**
- **Backend (Node.js)** → Render.com (Free tier)
- **Frontend (React)** → Vercel.com (Free tier)

**Why these platforms?**
- ✅ Free forever plans
- ✅ Easy deployment from GitHub
- ✅ Auto-deploy on code changes
- ✅ HTTPS by default (secure)
- ✅ Good for portfolios

---

## 🔧 PART 1: DEPLOY BACKEND TO RENDER

### Step 1: Prepare Backend for Deployment

**Create file:** `backend/README.md`

```markdown
# APIVault Backend

Backend API for APIVault - Public API Testing Hub

## Tech Stack
- Node.js
- Express
- MongoDB
- JWT Authentication

## Environment Variables Required
- PORT
- MONGO_URI
- JWT_SECRET
- JWT_EXPIRE
- FRONTEND_URL

## Installation
\`\`\`bash
npm install
\`\`\`

## Run Locally
\`\`\`bash
npm run dev
\`\`\`

## Production
\`\`\`bash
npm start
\`\`\`
```

**Update `backend/package.json`:**

Make sure you have these scripts:
```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "engines": {
    "node": ">=18.0.0"
  }
}
```

**Add engines** to specify Node version Render should use.

**Commit and push:**
```bash
git add .
git commit -m "Prepare backend for deployment"
git push
```

---

### Step 2: Create Render Account

1. **Visit:** https://render.com/
2. **Click:** "Get Started for Free"
3. **Sign up with GitHub** (easiest)
4. **Authorize Render** to access your GitHub

---

### Step 3: Create New Web Service

1. **On Render Dashboard:**
   - Click: **"+ New"** (top right)
   - Select: **"Web Service"**

2. **Connect Repository:**
   - Find: `apivault-backend`
   - Click: **"Connect"**

3. **Configure Service:**
   ```
   Name: apivault-backend
   (This will be your URL: apivault-backend.onrender.com)
   
   Region: Choose closest to you
   - Oregon (US West)
   - Frankfurt (Europe)
   - Singapore (Asia)
   
   Branch: main
   
   Root Directory: (leave empty)
   
   Runtime: Node
   
   Build Command: npm install
   
   Start Command: npm start
   
   Instance Type: Free
   (Select "Free" - $0/month)
   ```

4. **Click:** "Advanced" (expand advanced settings)

---

### Step 4: Add Environment Variables

**In the Advanced section, add:**

Click: **"Add Environment Variable"** for each:

| Key | Value |
|-----|-------|
| PORT | 5000 |
| NODE_ENV | production |
| MONGO_URI | `your_mongodb_connection_string` |
| JWT_SECRET | `your_jwt_secret` |
| JWT_EXPIRE | 7d |
| FRONTEND_URL | `https://apivault-frontend.vercel.app` |

**Important Notes:**
- **MONGO_URI:** Use your MongoDB Atlas connection string
- **JWT_SECRET:** Use the same secret from your .env
- **FRONTEND_URL:** We'll update this after deploying frontend
- For now, use: `https://apivault-frontend.vercel.app` (temporary)

**Screenshot of what it looks like:**
```
Key                Value
────────────────────────────────────────────
PORT               5000
NODE_ENV           production
MONGO_URI          mongodb+srv://user:pass@...
JWT_SECRET         your_secret_here
JWT_EXPIRE         7d
FRONTEND_URL       https://apivault-frontend.vercel.app
```

---

### Step 5: Deploy!

1. **Click:** "Create Web Service" (bottom)

2. **Wait for deployment** (3-5 minutes)
   - You'll see logs in real-time
   - Green "Live" badge when ready

3. **Expected logs:**
   ```
   ==> Building...
   Installing dependencies...
   ==> Build succeeded 🎉
   ==> Starting service...
   🚀 Server running on port 5000
   ✅ MongoDB Connected
   ==> Service is live 🎉
   ```

4. **Your backend is now live at:**
   ```
   https://apivault-backend.onrender.com
   ```

---

### Step 6: Test Deployment

**Open browser and visit:**
```
https://apivault-backend.onrender.com
```

**You should see:**
```json
{
  "success": true,
  "message": "APIVault Backend Server is running! 🚀",
  "timestamp": "2024-01-15T10:00:00.000Z"
}
```

**Test auth endpoint:**
```
https://apivault-backend.onrender.com/api/auth/register
```

**Using Thunder Client or Postman:**
```
POST https://apivault-backend.onrender.com/api/auth/register
Content-Type: application/json

{
  "name": "Test User",
  "email": "test@example.com",
  "password": "password123"
}
```

**Should get:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": { ... },
    "token": "..."
  }
}
```

---

### Step 7: Important Render Notes

**⚠️ Free Tier Limitations:**

1. **Service Spins Down:**
   - After 15 minutes of inactivity
   - First request after spin-down takes 30-60 seconds
   - Subsequent requests are fast

2. **750 Hours/Month:**
   - Free tier limit
   - Enough for one service running 24/7

3. **Auto-Deploy:**
   - Every push to `main` branch triggers deployment
   - Takes 3-5 minutes

**How to handle spin-down:**
- Use a service like UptimeRobot to ping your API every 10 minutes
- Or accept the cold start delay (it's free!)

---

## 🎨 PART 2: DEPLOY FRONTEND TO VERCEL

### Step 1: Prepare Frontend for Deployment

**Update `frontend/.env`:**

```env
# For production (Render backend URL)
VITE_API_URL=https://apivault-backend.onrender.com/api
```

**Important:** Vercel needs environment variables set in their dashboard, not in .env

**Update `frontend/package.json`:**

Make sure you have:
```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

**Commit and push:**
```bash
git add .
git commit -m "Prepare frontend for deployment"
git push
```

---

### Step 2: Create Vercel Account

1. **Visit:** https://vercel.com/signup
2. **Click:** "Continue with GitHub"
3. **Authorize Vercel**

---

### Step 3: Import Project

1. **On Vercel Dashboard:**
   - Click: **"Add New..."** → **"Project"**

2. **Import Git Repository:**
   - Find: `apivault-frontend`
   - Click: **"Import"**

3. **Configure Project:**
   ```
   Project Name: apivault-frontend
   (This becomes: apivault-frontend.vercel.app)
   
   Framework Preset: Vite
   (Auto-detected)
   
   Root Directory: ./
   
   Build Command: npm run build
   (Auto-filled)
   
   Output Directory: dist
   (Auto-filled)
   
   Install Command: npm install
   (Auto-filled)
   ```

---

### Step 4: Add Environment Variables

**Click:** "Environment Variables" section

**Add variable:**
```
Name:  VITE_API_URL
Value: https://apivault-backend.onrender.com/api
```

**For all environments:**
- ✅ Production
- ✅ Preview
- ✅ Development

**Important:** Must start with `VITE_` for Vite apps!

---

### Step 5: Deploy!

1. **Click:** "Deploy"

2. **Wait** (1-2 minutes)
   - Building...
   - Deploying...

3. **Success! 🎉**
   - Your site is live at: `https://apivault-frontend.vercel.app`

---

### Step 6: Update Backend CORS

**Remember:** We need to update FRONTEND_URL in Render!

1. **Go to Render Dashboard**
2. **Click:** Your backend service
3. **Go to:** Environment
4. **Update:** FRONTEND_URL
   ```
   Old: https://apivault-frontend.vercel.app
   New: https://apivault-frontend.vercel.app
   (Should be the same if you used default name)
   
   Or your custom domain:
   https://your-custom-domain.vercel.app
   ```
5. **Save Changes**
6. **Wait for auto-redeploy** (2-3 minutes)

---

### Step 7: Test Full Application

**Open your frontend:**
```
https://apivault-frontend.vercel.app
```

**Test flow:**
1. ✅ Homepage loads
2. ✅ Click "Sign Up"
3. ✅ Create account
4. ✅ Login
5. ✅ Browse API directory
6. ✅ Test an API

**Check browser console:**
- Should show successful API calls
- No CORS errors
- No 404 errors

---

## 🔐 MONGODB ATLAS FOR PRODUCTION

### Update IP Whitelist

**For production, you need to allow Render's IPs:**

**Option 1: Allow from Anywhere (easiest):**
1. MongoDB Atlas → Network Access
2. Click: "+ ADD IP ADDRESS"
3. Click: "ALLOW ACCESS FROM ANYWHERE"
4. IP: 0.0.0.0/0
5. Click: "Confirm"

**Option 2: Specific Render IPs (more secure):**

Render doesn't have static IPs, so Option 1 is recommended for free tier.

For paid plans, you can use Render's static IP feature.

---

## 🌐 CUSTOM DOMAIN (Optional)

### For Frontend (Vercel)

**If you own a domain (e.g., apivault.com):**

1. **Vercel Dashboard:**
   - Go to your project
   - Click: "Settings" → "Domains"
   - Add your domain: `apivault.com`

2. **DNS Settings (at your domain registrar):**
   ```
   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   
   Type: A
   Name: @
   Value: 76.76.21.21
   ```

3. **Wait** for DNS propagation (up to 24 hours)

### For Backend (Render)

1. **Render Dashboard:**
   - Go to your service
   - Click: "Settings" → "Custom Domain"
   - Add: `api.apivault.com`

2. **DNS Settings:**
   ```
   Type: CNAME
   Name: api
   Value: apivault-backend.onrender.com
   ```

---

## 🔄 AUTO-DEPLOYMENT WORKFLOW

### How it Works

**Every time you push code to GitHub:**

1. **GitHub** receives push
2. **Webhook** notifies Render/Vercel
3. **Platform** pulls latest code
4. **Builds** and **deploys** automatically
5. **Live** in 2-5 minutes

### Typical Workflow

```bash
# Make changes locally
# Edit files...

# Test locally
npm run dev  # Frontend
npm run dev  # Backend

# Commit and push
git add .
git commit -m "Add new feature"
git push

# Wait 2-5 minutes
# Check deployment status on Render/Vercel
# Visit your live site!
```

---

## 📊 DEPLOYMENT CHECKLIST

### Backend (Render) ✅
- [ ] Code pushed to GitHub
- [ ] Render account created
- [ ] Web Service created
- [ ] Environment variables added
- [ ] Deployment successful (green "Live" badge)
- [ ] API responding at render.com URL
- [ ] MongoDB connected

### Frontend (Vercel) ✅
- [ ] Code pushed to GitHub
- [ ] Vercel account created
- [ ] Project imported
- [ ] VITE_API_URL set to Render backend
- [ ] Deployment successful
- [ ] Site loads at vercel.app URL
- [ ] Can register/login
- [ ] API calls working (no CORS errors)

### MongoDB Atlas ✅
- [ ] IP whitelist allows Render (0.0.0.0/0)
- [ ] Connection string in Render env vars
- [ ] Database accessible from deployed backend

---

## 🚨 COMMON DEPLOYMENT ISSUES

### Issue 1: "Application Failed to Start"

**Render Logs:**
```
Error: Cannot find module 'express'
```

**Cause:** Dependencies not installed

**Fix:**
1. Check `package.json` has all dependencies
2. Build command: `npm install`
3. Redeploy

---

### Issue 2: CORS Error on Frontend

**Browser Console:**
```
Access to fetch at 'https://...' from origin 'https://...' has been blocked by CORS
```

**Fix:**
1. Go to Render backend env vars
2. Update `FRONTEND_URL` to exact Vercel URL
3. Save and wait for redeploy

---

### Issue 3: "502 Bad Gateway"

**Cause:** Backend not listening on correct PORT

**Fix:**
1. Make sure `server.js` uses:
   ```javascript
   const PORT = process.env.PORT || 5000;
   ```
2. Render env var PORT = 5000
3. Redeploy

---

### Issue 4: Environment Variables Not Working

**Symptoms:**
- MongoDB connection fails
- JWT errors
- "undefined" in logs

**Fix:**
1. Check variable names exactly match
2. No quotes needed in Render/Vercel dashboard
3. Redeploy after adding variables

---

### Issue 5: Build Fails on Vercel

**Error:**
```
Error: Cannot find module 'vite'
```

**Fix:**
1. Make sure `vite` is in `dependencies`, not `devDependencies`
2. Or update build command to: `npm install && npm run build`

---

## 📈 MONITORING YOUR APP

### Render Logs

**View real-time logs:**
1. Render Dashboard → Your Service
2. Click: "Logs" tab
3. See all console.log output
4. Filter by date/time

**Useful for:**
- Debugging errors
- Monitoring API requests
- Checking database connections

### Vercel Analytics (Free)

**Enable analytics:**
1. Vercel Dashboard → Your Project
2. Click: "Analytics" tab
3. See visitor stats, page views, performance

### MongoDB Atlas Monitoring

**View database activity:**
1. Atlas Dashboard → Your Cluster
2. Click: "Metrics" tab
3. See:
   - Connections
   - Operations per second
   - Storage size

---

## 🎯 PERFORMANCE OPTIMIZATION

### Backend (Render)

**Reduce cold start time:**
```javascript
// Add to server.js
app.get('/wake', (req, res) => {
  res.json({ status: 'awake' });
});
```

**Use UptimeRobot:**
1. Visit: uptimerobot.com
2. Add monitor for: `https://apivault-backend.onrender.com/wake`
3. Interval: Every 5 minutes
4. Prevents spin-down!

### Frontend (Vercel)

**Already optimized by Vercel:**
- ✅ CDN (Content Delivery Network)
- ✅ Automatic compression
- ✅ Image optimization
- ✅ Edge caching

---

## ✅ FINAL CHECKLIST

**Before considering your app "production-ready":**

- [ ] Both frontend and backend deployed
- [ ] Custom domain configured (optional)
- [ ] All features working in production
- [ ] Error handling in place
- [ ] Environment variables secure (not in code)
- [ ] MongoDB connection stable
- [ ] Auto-deployment working
- [ ] README.md updated with live URLs
- [ ] Monitoring set up (optional)
- [ ] Tested on multiple devices/browsers

---

## 🎓 DEPLOYMENT CHEAT SHEET

### Render (Backend)
```
1. Push to GitHub
2. Create Web Service on Render
3. Connect GitHub repo
4. Add environment variables
5. Deploy
6. Test API endpoints
```

### Vercel (Frontend)
```
1. Push to GitHub
2. Import project on Vercel
3. Set VITE_API_URL
4. Deploy
5. Test in browser
```

### Update Deployed App
```bash
# Make changes
git add .
git commit -m "Update"
git push

# Wait 2-5 minutes
# Check Render/Vercel dashboard
# Deployment automatic!
```

---

**🎉 CONGRATULATIONS!**

Your app is now live on the internet!

**Share your links:**
- Frontend: https://apivault-frontend.vercel.app
- Backend API: https://apivault-backend.onrender.com

**Add to portfolio:**
- GitHub repos (both frontend & backend)
- Live demo link
- Screenshots
- Tech stack description

---

**Next:** Part 7 - Terminal Management Guide
