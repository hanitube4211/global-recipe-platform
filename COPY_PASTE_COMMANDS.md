# 📋 Copy & Paste Commands

**Just copy-paste these commands in order. Easy!**

---

## 🔴 STEP 1: GitHub Setup

### 1. After creating GitHub account and repo, copy this:

```bash
cd /Users/computer/Documents/global-recipe-platform

git remote add origin https://github.com/YOUR_USERNAME/global-recipe-platform.git

git branch -M main

git push -u origin main
```

**Before pasting:** Replace `YOUR_USERNAME` with your GitHub username

Example: `https://github.com/john_doe/global-recipe-platform.git`

**Paste in Terminal and press Enter**

✅ Your code is now on GitHub!

---

## 🟠 STEP 2: Railway Backend

### 1. Create PostgreSQL

Go to [railway.app](https://railway.app):
1. New Project
2. Add → Database → PostgreSQL
3. Click on PostgreSQL
4. Variables tab
5. **COPY** the `DATABASE_URL` value

### 2. Create Redis

In Railway project:
1. Add → Marketplace → Redis
2. Click on Redis
3. Variables tab
4. **COPY** the `REDIS_URL` value

### 3. Add GitHub Repo

In Railway project:
1. Add → Deploy from GitHub
2. Select `global-recipe-platform`
3. Wait for deployment (2-3 min)

### 4. Add Environment Variables

Click on deployed backend service:
1. Variables tab
2. Click "Add variable"
3. Paste each:

```
DATABASE_URL=<PASTE_POSTGRES_CONNECTION_STRING>
REDIS_URL=<PASTE_REDIS_URL>
CORS_ORIGIN=https://your-site.netlify.app
JWT_SECRET=super_secret_key_abc123
NODE_ENV=production
```

**✅ Wait for Railway to deploy (2-3 minutes)**

**Copy your Railway URL** (shown at top of Railway service)

Example: `https://my-app-12345.railway.app`

---

## 🟡 STEP 3: Netlify Frontend

Go to [netlify.com](https://netlify.com):

### 1. Create Site

1. Add new site
2. Import existing project
3. GitHub
4. Select `global-recipe-platform`
5. Authorize

### 2. Build Settings

Netlify auto-fills:
```
Base directory: frontend
Build command: npm run build
Publish directory: frontend/.next
```

If not showing, manually set them.

### 3. Environment Variables

Site settings → Build & deploy → Environment → Edit variables

```
NEXT_PUBLIC_API_URL=https://YOUR_RAILWAY_URL/api/v1
```

Replace `YOUR_RAILWAY_URL` with the URL you copied from Step 2!

Example: `https://my-app-12345.railway.app/api/v1`

### 4. Deploy

1. Click "Deploy site"
2. Wait 2-3 minutes
3. Netlify shows your live URL! 🎉

✅ **Your website is live!**

---

## ✨ Your URLs

After deployment, you have:

```
Frontend:  https://your-site-12345.netlify.app
Backend:   https://your-app-12345.railway.app
GitHub:    https://github.com/YOUR_USERNAME/global-recipe-platform
```

---

## 🧪 Test Your Site

Open your Netlify URL in browser:
```
https://your-site-12345.netlify.app
```

You should see:
- ✅ Recipe homepage
- ✅ Featured recipes
- ✅ Cuisines section
- ✅ Search bar

Click on a recipe → should load details

**If everything shows → You're done!** 🎉

---

## 🔄 Auto-Deploy Commands

From now on, just push to GitHub:

```bash
cd /Users/computer/Documents/global-recipe-platform

# Make a change to any file

git add .

git commit -m "Your message here"

git push
```

Netlify + Railway automatically redeploy! 🚀

---

## ❌ Troubleshooting Commands

### Check if your code is on GitHub:
```bash
git remote -v
```

Should show:
```
origin  https://github.com/YOUR_USERNAME/global-recipe-platform.git (fetch)
origin  https://github.com/YOUR_USERNAME/global-recipe-platform.git (push)
```

### Check your local code status:
```bash
git status
```

### View recent commits:
```bash
git log --oneline
```

---

## 💾 Environment Variables Template

**For Railway Backend:**
```
DATABASE_URL=postgresql://user:password@host:port/dbname
REDIS_URL=redis://username:password@host:port
CORS_ORIGIN=https://your-site.netlify.app
JWT_SECRET=your_random_secret_key_here
NODE_ENV=production
```

**For Netlify Frontend:**
```
NEXT_PUBLIC_API_URL=https://your-backend.railway.app/api/v1
NEXT_PUBLIC_SITE_URL=https://your-site.netlify.app
```

---

## 📱 Share Your Live Site

After getting your Netlify URL, share it:

```
Check out my recipe platform: https://your-site-12345.netlify.app
```

---

## ✅ Success Checklist

- [ ] GitHub account created
- [ ] Code pushed to GitHub
- [ ] Railway backend deployed
- [ ] Netlify frontend deployed
- [ ] Environment variables set
- [ ] Website loads on Netlify URL
- [ ] Recipes display
- [ ] Can click on recipe details
- [ ] Everything works! 🎉

---

**That's it! Your platform is live!** 🚀
