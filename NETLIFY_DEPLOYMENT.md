# Deploy to Netlify - Step by Step Guide

## ✅ Yes, You Can Deploy on Netlify!

This guide shows you how to deploy the **complete platform** on Netlify for free.

---

## 🏗️ Architecture

```
Your Domain (netlify.app or custom)
        ↓
┌─────────────────┐
│  Netlify        │  Frontend (React/Next.js)
│  (Free)         │  
└────────┬────────┘
         │ API calls
         ↓
┌─────────────────┐
│  Railway        │  Backend API (Express)
│  (Free tier)    │
└────────┬────────┘
         │ Database queries
         ↓
┌─────────────────┐
│  Railway        │  PostgreSQL Database
│  (Free tier)    │
└─────────────────┘
```

---

## 📋 Prerequisites

- GitHub account (free)
- Netlify account (free)
- Railway account (free)

---

## 🚀 Step 1: Push Code to GitHub

### 1.1 Create GitHub Account
Go to [github.com](https://github.com) and sign up (free)

### 1.2 Create Repository
1. Go to [github.com/new](https://github.com/new)
2. Name: `global-recipe-platform`
3. Description: `Global Recipe Platform - 100,000+ Recipes`
4. Public or Private (both work)
5. Click "Create repository"

### 1.3 Push Your Code
```bash
cd /Users/computer/Documents/global-recipe-platform

# Add GitHub remote
git remote add origin https://github.com/YOUR_USERNAME/global-recipe-platform.git

# Push code
git branch -M main
git push -u origin main
```

**Result:** Your code is now on GitHub ✅

---

## 🌐 Step 2: Deploy Backend to Railway (5 minutes)

### 2.1 Create Railway Account
1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub
3. Authorize Railway to access your repos

### 2.2 Create PostgreSQL Database
1. Click "New Project"
2. Click "Add → Database → PostgreSQL"
3. Railway creates a PostgreSQL database
4. Copy the connection string

### 2.3 Create Redis Cache
1. In same project, click "Add → Marketplace → Redis"
2. Railway adds Redis
3. Copy the connection URL

### 2.4 Deploy Backend
1. Click "Add → GitHub Repo"
2. Select `global-recipe-platform`
3. Railway auto-deploys from your repo
4. Add environment variables:

```
DATABASE_URL = [paste PostgreSQL connection string]
REDIS_URL = [paste Redis connection string]
CORS_ORIGIN = https://your-site.netlify.app
JWT_SECRET = [generate random string]
NODE_ENV = production
PORT = [Railway will set this]
```

5. Click "Deploy"

### 2.5 Get Your API URL
Railway shows a URL like: `https://global-recipe-platform-backend.railway.app`

**Save this URL!** You'll need it for the frontend.

**Result:** Backend is live ✅

---

## 🎨 Step 3: Deploy Frontend to Netlify (3 minutes)

### 3.1 Create Netlify Account
1. Go to [netlify.com](https://netlify.com)
2. Sign up with GitHub
3. Authorize Netlify to access your repos

### 3.2 Connect GitHub Repo
1. Click "Add new site" → "Import an existing project"
2. Select GitHub
3. Find and select `global-recipe-platform`
4. Click "Install"

### 3.3 Configure Build Settings
Netlify shows build settings:

```
Build command:     npm run build
(or: cd frontend && npm run build)

Publish directory: frontend/.next
(or: frontend/out for static)

Base directory:    frontend
```

**If Netlify doesn't auto-detect:**
- Click "Edit settings"
- Set build command and directory
- Save

### 3.4 Add Environment Variables
1. Go to "Site settings" → "Build & deploy" → "Environment"
2. Click "Edit variables"
3. Add:

```
NEXT_PUBLIC_API_URL = https://your-backend.railway.app/api/v1
NEXT_PUBLIC_SITE_URL = https://your-site.netlify.app
```

(Replace with your actual Railway backend URL)

### 3.5 Deploy
1. Click "Deploy site"
2. Netlify builds and deploys (takes 2-3 minutes)
3. You get a URL like: `https://your-site.netlify.app`

**Result:** Frontend is live ✅

---

## ✅ Verify Everything Works

### Test Frontend
```bash
# Open in browser
https://your-site.netlify.app

# Should show homepage with recipes
```

### Test API Connection
```bash
# Open browser console (F12)
# Go to Network tab
# Try searching for recipes
# Should see successful API calls to your Railway backend
```

### Test Individual Endpoints
```bash
# Test health check
curl https://your-backend.railway.app/health

# Test recipes
curl https://your-backend.railway.app/api/v1/recipes
```

---

## 🔧 Troubleshooting

### Website shows blank page
**Solution:**
1. Check Netlify build logs
2. Verify `NEXT_PUBLIC_API_URL` is correct
3. Redeploy

### API returns 404 or 500
**Solution:**
1. Check Railway backend logs
2. Verify `DATABASE_URL` is correct
3. Run database migration:
```bash
psql [your-database-url] < backend/schema.sql
```

### "Cannot find module" errors
**Solution:**
1. Make sure `cd frontend && npm install` was run
2. Check Netlify logs for build errors
3. Redeploy

### CORS errors
**Solution:**
1. Check `CORS_ORIGIN` in Railway backend
2. Should be exactly: `https://your-site.netlify.app`
3. Restart Railway service
4. Redeploy frontend

---

## 🎯 Your Netlify URLs

After deployment, you have:

| Service | URL | Status |
|---------|-----|--------|
| **Frontend** | https://your-site.netlify.app | ✅ Live |
| **API** | https://your-backend.railway.app | ✅ Live |
| **GitHub** | https://github.com/user/global-recipe-platform | ✅ Live |

---

## 📱 Test All Features

Try these on your live site:

1. **Homepage**
   - [ ] Load recipes
   - [ ] Show featured recipes
   - [ ] Show cuisines

2. **Recipe Detail**
   - [ ] Load recipe from URL
   - [ ] Show ingredients
   - [ ] Show instructions

3. **Search**
   - [ ] Search for recipes
   - [ ] Filter by cuisine
   - [ ] Filter by dietary tag

4. **Blog**
   - [ ] Load blog posts
   - [ ] Read blog post
   - [ ] Leave comment

5. **Authentication**
   - [ ] Sign up
   - [ ] Login
   - [ ] View profile

---

## 🔄 Auto-Deploy Updates

**Great news:** Netlify auto-deploys every time you push to GitHub!

```bash
# Make a change
echo "# Updated" >> README.md

# Push to GitHub
git add .
git commit -m "Update README"
git push

# Netlify automatically:
# 1. Detects the push
# 2. Rebuilds your site
# 3. Deploys new version
# 4. You get a deploy notification
```

---

## 🌐 Add Custom Domain (Optional)

If you own a domain (like `myrecipes.com`):

**On Netlify:**
1. Site settings → Domain management
2. Add domain
3. Update DNS records with your registrar
4. Done! Site works on your custom domain

---

## 📊 Monitor Your Site

**Netlify Dashboard shows:**
- Deployment history
- Build logs
- Site analytics
- Performance metrics
- Error logs

**Railway Dashboard shows:**
- Backend logs
- Database usage
- Memory/CPU usage
- Uptime

---

## 💰 Costs

| Service | Free Tier | Notes |
|---------|-----------|-------|
| Netlify | ✅ Yes | Up to 300 build minutes/month |
| Railway | ✅ Yes | $5 free credits/month |
| GitHub | ✅ Yes | Unlimited free repos |
| **Total** | **FREE** | First month completely free |

After free tier:
- Netlify: $19+/month (optional paid plans)
- Railway: Pay-as-you-go ($5+/month minimum)

---

## 🎉 You're Live!

In just a few minutes, you have:
- ✅ Full-stack platform live
- ✅ Frontend on Netlify
- ✅ API on Railway
- ✅ Database on Railway
- ✅ Auto-deploy from GitHub
- ✅ Free SSL certificate
- ✅ CDN included

**Share your live URL:**
```
https://your-site.netlify.app
```

---

## 📚 Next Steps

1. **Share Your Site**
   - Tell friends
   - Share on social media
   - Get feedback

2. **Monitor**
   - Check Netlify logs
   - Monitor Railway usage
   - Watch for errors

3. **Add Features**
   - User authentication improvements
   - Recipe creation
   - Email notifications
   - Analytics

4. **Optimize**
   - Add custom domain
   - Set up monitoring
   - Optimize images
   - Track analytics

---

## 📞 Support

If issues occur:

**Netlify Docs:** [netlify.com/docs](https://netlify.com/docs)
**Railway Docs:** [railway.app/docs](https://railway.app/docs)
**GitHub Help:** [docs.github.com](https://docs.github.com)

---

## ✨ Summary

You now have a **complete, live, full-stack recipe platform** deployed for free on:
- **Frontend:** Netlify
- **Backend:** Railway
- **Database:** Railway PostgreSQL
- **Code:** GitHub

**Everything is automated.** Push to GitHub → auto-deployed → live!

🎉 **Congratulations! Your platform is live on the internet!**
