# Global Recipe Platform - Deployment Guide

## ⚠️ Important: Platform Architecture

This is a **full-stack application** with:
- **Frontend**: Next.js (React)
- **Backend**: Express.js (Node.js)
- **Database**: PostgreSQL
- **Cache**: Redis

**Netlify Drop won't work** because it only handles static sites. You need options that support:
1. Frontend hosting (Next.js SSR/SSG)
2. Backend API server
3. Database
4. Environment variables

---

## 🚀 Best Deployment Options

### Option 1: **Vercel + Railway (RECOMMENDED - $0-20/month)**

**Frontend on Vercel (Free):**
1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Push code to GitHub
4. Click "Import Project"
5. Deploy automatically

**Backend + Database on Railway (Free tier available):**
1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub
3. Create new project
4. Add PostgreSQL
5. Add Node.js service (backend)
6. Deploy automatically

**Setup Steps:**
```bash
# 1. Create GitHub account and repo
git remote add origin https://github.com/yourusername/global-recipe-platform.git
git push -u origin main

# 2. Connect Vercel (frontend)
# 3. Connect Railway (backend)
# 4. Add environment variables to both

# Frontend env vars (Vercel):
NEXT_PUBLIC_API_URL=https://your-backend.railway.app/api/v1

# Backend env vars (Railway):
DATABASE_URL=postgres://user:pass@host:5432/db
REDIS_URL=redis://host:port
```

---

### Option 2: **Heroku (Legacy - $7+/month)**

Heroku is sunsetting their free tier, but still available:

```bash
# Install Heroku CLI
npm install -g heroku

# Login
heroku login

# Create apps
heroku create your-app-frontend
heroku create your-app-backend

# Deploy
git push heroku main
```

---

### Option 3: **Docker on Cloud Providers**

#### **AWS (Elastic Container Service)**
- Cost: $0-50/month (free tier available)
- Complexity: Medium
- [Guide](https://docs.aws.amazon.com/ecs/)

#### **Google Cloud Run**
- Cost: Free tier available
- Complexity: Low-Medium
- [Guide](https://cloud.google.com/run/docs)

#### **DigitalOcean App Platform**
- Cost: $5-12/month
- Complexity: Low
- [Guide](https://www.digitalocean.com/docs/app-platform/)

---

### Option 4: **Local Docker Setup (Development)**

```bash
# Start everything locally
docker-compose up

# Access:
# Frontend: http://localhost:3000
# API: http://localhost:3001
```

---

## 📦 Recommended Setup: Vercel + Railway

### Step 1: Prepare Code for Deployment

```bash
# Update backend .env
cp backend/.env.example backend/.env

# Update frontend .env.local
cp frontend/.env.example frontend/.env.local
```

### Step 2: Deploy Frontend to Vercel

1. **Create GitHub Repository:**
```bash
git remote add origin https://github.com/yourusername/global-recipe-platform.git
git push -u origin main
```

2. **Deploy to Vercel:**
   - Go to [vercel.com/import](https://vercel.com/import)
   - Select your GitHub repo
   - Set environment variables:
     - `NEXT_PUBLIC_API_URL` = your Railway API URL
   - Click Deploy

3. **Result:** Your frontend gets a live URL like `https://your-app.vercel.app`

### Step 3: Deploy Backend to Railway

1. **Go to [railway.app](https://railway.app)**

2. **Create PostgreSQL Database:**
   - New Project → Add → Database → PostgreSQL
   - Copy connection string

3. **Create Redis Cache:**
   - New Project → Add → Redis
   - Copy connection URL

4. **Deploy Backend:**
   - New Service → GitHub → Select your repo → Deploy
   - Or use Railway CLI:

```bash
# Install Railway CLI
npm install -g @railway/cli

# Login
railway login

# Create project
railway init

# Deploy
railway up
```

5. **Set Environment Variables on Railway:**
```
DATABASE_URL = postgres://...
REDIS_URL = redis://...
CORS_ORIGIN = https://your-app.vercel.app
JWT_SECRET = your-secret-key
PORT = 3001
NODE_ENV = production
```

6. **Result:** Your API gets a live URL like `https://your-backend.railway.app`

### Step 4: Connect Frontend to Backend

Update `frontend/.env.production`:
```
NEXT_PUBLIC_API_URL=https://your-backend.railway.app/api/v1
```

Redeploy to Vercel.

---

## 📋 Environment Variables Checklist

### Frontend (Vercel)
```
NEXT_PUBLIC_API_URL = https://your-backend.railway.app/api/v1
NEXT_PUBLIC_SITE_URL = https://your-app.vercel.app
```

### Backend (Railway)
```
NODE_ENV = production
PORT = 3001
DATABASE_URL = postgres://user:pass@host:5432/db
REDIS_URL = redis://user:pass@host:port
CORS_ORIGIN = https://your-app.vercel.app
JWT_SECRET = generate-a-random-string-here
JWT_EXPIRES_IN = 7d
```

---

## 🔧 Database Migration

### Run Schema on Railway PostgreSQL:

```bash
# 1. Get DATABASE_URL from Railway
# 2. Connect using psql
psql $DATABASE_URL

# 3. Paste contents of backend/schema.sql
\i backend/schema.sql

# 4. Run seed script
\i backend/scripts/seed-recipes.sql
```

Or use pgAdmin:
1. Railway provides pgAdmin link
2. Connect to your database
3. Run SQL scripts from there

---

## 🌐 Domain Setup

### Add Custom Domain (Optional)

**Vercel:**
1. Go to project settings
2. Domains
3. Add your custom domain
4. Follow DNS instructions

**Railway:**
1. Go to service settings
2. Environment → Add domain
3. Follow DNS instructions

---

## 📊 Cost Breakdown

| Service | Free Tier | Paid | Notes |
|---------|-----------|------|-------|
| **Vercel** | ✅ Yes | $20+/mo | Frontend hosting |
| **Railway** | ✅ Yes | $5-50+/mo | Backend + DB |
| **GitHub** | ✅ Yes | Free | Code hosting |
| **Domain** | ❌ | $10-15/yr | Optional custom domain |
| **Total** | **$0-20/mo** | $15-85+/mo | Depending on usage |

---

## 🚀 Deploy Now (Quick Start)

### 1. Prepare Local:
```bash
cd /Users/computer/Documents/global-recipe-platform

# Test locally first
docker-compose up
# Verify everything works on localhost:3000
```

### 2. Push to GitHub:
```bash
git remote add origin https://github.com/yourusername/global-recipe-platform.git
git push -u origin main
```

### 3. Deploy to Vercel:
- [vercel.com/import](https://vercel.com/import)
- Select repo
- Deploy (30 seconds)

### 4. Deploy to Railway:
- [railway.app](https://railway.app)
- New project
- Add GitHub repo
- Add PostgreSQL
- Add Redis
- Deploy (2-5 minutes)

### 5. Connect:
- Update `NEXT_PUBLIC_API_URL` in Vercel
- Redeploy frontend

**Total Time: 15 minutes**

---

## 🔍 Verify Deployment

```bash
# Test frontend
curl https://your-app.vercel.app

# Test API
curl https://your-backend.railway.app/health

# Test recipes endpoint
curl https://your-backend.railway.app/api/v1/recipes
```

---

## 🐛 Troubleshooting

### Frontend shows 500 error
- Check `NEXT_PUBLIC_API_URL` is correct
- Check API is running on Railway
- Check CORS settings

### API returns 500 error
- Check database is running
- Check `DATABASE_URL` is correct
- Check environment variables are set
- Check Redis is running

### Database connection fails
- Verify `DATABASE_URL` is correct
- Run schema migration again
- Check database credentials

### API timeout
- Check Railway service is running
- Increase Railway plan if needed
- Check backend logs on Railway dashboard

---

## 📚 Resources

- [Vercel Docs](https://vercel.com/docs)
- [Railway Docs](https://railway.app/docs)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [Express Deployment](https://expressjs.com/en/advanced/best-practice-deployment.html)

---

## ⚡ Alternative: Full Docker Deployment

If you prefer, deploy everything as Docker containers:

### AWS ECS:
```bash
# Build Docker images
docker-compose build

# Push to AWS ECR
docker tag my-app:latest 123456789.dkr.ecr.us-east-1.amazonaws.com/my-app:latest
docker push 123456789.dkr.ecr.us-east-1.amazonaws.com/my-app:latest

# Create ECS service
# Use AWS Console or CLI
```

### Google Cloud Run:
```bash
# Build and deploy
gcloud run deploy my-backend --source . --region us-central1

# Deploy frontend separately
gcloud storage buckets create my-bucket
# Build and deploy Next.js static export
```

---

## 🎯 Recommended Path

1. **Start**: Docker locally (docker-compose up)
2. **Test**: Everything works on localhost
3. **Deploy**: Vercel (frontend) + Railway (backend)
4. **Monitor**: Check logs and uptime
5. **Scale**: Upgrade as needed

---

## 💡 Pro Tips

1. **Use GitHub Actions** for automated deployment
2. **Set up monitoring** on both Vercel and Railway
3. **Enable automatic SSL** (both provide this)
4. **Set up email notifications** for failures
5. **Keep backups** of PostgreSQL database
6. **Monitor costs** - set up billing alerts

---

## 🎉 You're Ready!

Your platform can be live on the internet in **15 minutes** using Vercel + Railway!

**Next Steps:**
1. Choose your deployment option
2. Follow the setup steps
3. Push to GitHub
4. Deploy to cloud
5. Share your live URL!

---

**Questions?** Check the service documentation or reach out to their support teams - both Vercel and Railway have excellent docs and community support.
