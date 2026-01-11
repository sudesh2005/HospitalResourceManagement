# 🌐 Deployment Guide - Production Setup

## Complete Guide for Deploying to Production

This guide covers deploying the Hospital Resource Management System to production environments.

---

## 📋 Table of Contents

1. [Pre-Deployment Checklist](#pre-deployment-checklist)
2. [Environment Setup](#environment-setup)
3. [Database Configuration](#database-configuration)
4. [Backend Deployment](#backend-deployment)
5. [Frontend Deployment](#frontend-deployment)
6. [Popular Hosting Options](#popular-hosting-options)
7. [Security Best Practices](#security-best-practices)
8. [Monitoring & Maintenance](#monitoring--maintenance)

---

## ✅ Pre-Deployment Checklist

Before deploying to production:

- [ ] All features tested locally
- [ ] Environment variables configured
- [ ] Database backup created
- [ ] Security measures implemented
- [ ] SSL certificate obtained
- [ ] Domain name purchased (if needed)
- [ ] Hosting service selected
- [ ] Production database setup
- [ ] API endpoints tested
- [ ] Error handling verified
- [ ] Performance optimized
- [ ] Documentation updated

---

## 🔧 Environment Setup

### Production Environment Variables

#### Backend (.env)

```env
# MongoDB Connection (Production)
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/hospital-prod?retryWrites=true&w=majority

# Server Configuration
PORT=3001
NODE_ENV=production

# Security
JWT_SECRET=your-super-secret-jwt-key-change-this
SESSION_SECRET=your-super-secret-session-key-change-this

# CORS Origins (your frontend domain)
CORS_ORIGIN=https://your-domain.com

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

#### Frontend (.env.production)

```env
# API URL (your backend domain)
VITE_API_URL=https://api.your-domain.com

# Environment
VITE_ENV=production
```

---

## 🗄️ Database Configuration

### Option 1: MongoDB Atlas (Recommended)

**Advantages:**
- Fully managed
- Automatic backups
- High availability
- Easy scaling

**Setup Steps:**

1. **Create Account**
   - Go to https://www.mongodb.com/cloud/atlas
   - Sign up for free tier or paid plan

2. **Create Cluster**
   - Choose cloud provider (AWS, Google Cloud, Azure)
   - Select region closest to your users
   - Choose cluster tier

3. **Configure Security**
   ```
   - Database Access → Add Database User
   - Network Access → Add IP Address (0.0.0.0/0 for all, or specific IPs)
   ```

4. **Get Connection String**
   ```
   mongodb+srv://username:password@cluster.mongodb.net/hospital-prod
   ```

5. **Update Backend .env**
   ```env
   MONGODB_URI=<your-connection-string>
   ```

### Option 2: Self-Hosted MongoDB

**For VPS/Dedicated Server:**

```bash
# Install MongoDB on Ubuntu
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod

# Secure MongoDB
mongo
> use admin
> db.createUser({
    user: "admin",
    pwd: "strong-password",
    roles: ["root"]
  })
> exit

# Enable authentication in /etc/mongod.conf
security:
  authorization: enabled
```

---

## 🚀 Backend Deployment

### Option 1: Deploy to Heroku

**Steps:**

1. **Install Heroku CLI**
   ```bash
   npm install -g heroku
   ```

2. **Login to Heroku**
   ```bash
   heroku login
   ```

3. **Create Heroku App**
   ```bash
   cd backend
   heroku create your-app-name
   ```

4. **Set Environment Variables**
   ```bash
   heroku config:set MONGODB_URI=your-mongodb-uri
   heroku config:set NODE_ENV=production
   heroku config:set JWT_SECRET=your-secret
   ```

5. **Deploy**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git push heroku main
   ```

6. **Open App**
   ```bash
   heroku open
   ```

### Option 2: Deploy to DigitalOcean/AWS/Azure

**Using PM2 for Process Management:**

1. **Install PM2**
   ```bash
   npm install -g pm2
   ```

2. **Create ecosystem.config.js**
   ```javascript
   module.exports = {
     apps: [{
       name: 'hospital-backend',
       script: './server.js',
       instances: 'max',
       exec_mode: 'cluster',
       env: {
         NODE_ENV: 'production',
         PORT: 3001
       }
     }]
   };
   ```

3. **Start with PM2**
   ```bash
   cd backend
   pm2 start ecosystem.config.js
   pm2 save
   pm2 startup
   ```

4. **Setup Nginx Reverse Proxy**
   ```nginx
   server {
       listen 80;
       server_name api.your-domain.com;

       location / {
           proxy_pass http://localhost:3001;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

### Option 3: Deploy to Render

**Steps:**

1. **Create Render Account**
   - Go to https://render.com

2. **Create New Web Service**
   - Connect your Git repository
   - Select backend folder
   - Build Command: `npm install`
   - Start Command: `npm start`

3. **Add Environment Variables**
   - Add all variables from .env

4. **Deploy**
   - Render will auto-deploy on git push

---

## 🎨 Frontend Deployment

### Build for Production

```bash
cd client
npm run build
```

This creates a `dist` folder with optimized production files.

### Option 1: Deploy to Vercel (Recommended)

**Steps:**

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   cd client
   vercel --prod
   ```

4. **Set Environment Variables**
   - Go to Vercel Dashboard
   - Settings → Environment Variables
   - Add `VITE_API_URL`

### Option 2: Deploy to Netlify

**Steps:**

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Login**
   ```bash
   netlify login
   ```

3. **Deploy**
   ```bash
   cd client
   netlify deploy --prod
   ```

4. **Configure**
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Add environment variables in Netlify dashboard

### Option 3: Deploy to AWS S3 + CloudFront

**Steps:**

1. **Build the app**
   ```bash
   npm run build
   ```

2. **Create S3 Bucket**
   - Enable static website hosting
   - Upload dist folder contents

3. **Create CloudFront Distribution**
   - Point to S3 bucket
   - Configure SSL certificate

4. **Update DNS**
   - Point domain to CloudFront

---

## 🔒 Security Best Practices

### 1. Environment Variables

**Never commit .env files!**

```bash
# Add to .gitignore
.env
.env.local
.env.production
```

### 2. HTTPS/SSL

**Use Let's Encrypt for free SSL:**

```bash
# Install Certbot
sudo apt-get install certbot python3-certbot-nginx

# Get certificate
sudo certbot --nginx -d your-domain.com -d www.your-domain.com
```

### 3. Security Headers

**Add to backend server.js:**

```javascript
const helmet = require('helmet');
app.use(helmet());

// CORS
app.use(cors({
  origin: process.env.CORS_ORIGIN,
  credentials: true
}));

// Rate limiting
const rateLimit = require('express-rate-limit');
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use('/api/', limiter);
```

### 4. Database Security

- Use strong passwords
- Enable authentication
- Whitelist IP addresses
- Regular backups
- Encryption at rest

### 5. API Security

- Implement JWT authentication
- Validate all inputs
- Sanitize user data
- Use HTTPS only
- Implement CSRF protection

---

## 📊 Monitoring & Maintenance

### 1. Application Monitoring

**Using PM2:**

```bash
# Monitor processes
pm2 monit

# View logs
pm2 logs

# Restart app
pm2 restart all
```

**Using New Relic/DataDog:**
- Sign up for monitoring service
- Install agent
- Configure dashboards

### 2. Database Monitoring

**MongoDB Atlas:**
- Built-in monitoring dashboard
- Performance alerts
- Query optimization suggestions

### 3. Error Tracking

**Using Sentry:**

```bash
npm install @sentry/node
```

```javascript
// In server.js
const Sentry = require("@sentry/node");
Sentry.init({ dsn: "your-sentry-dsn" });
```

### 4. Backup Strategy

**Automated Backups:**

```bash
# MongoDB backup script
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
mongodump --uri="mongodb://..." --out=/backups/backup_$DATE
```

**Schedule with cron:**

```bash
# Daily backup at 2 AM
0 2 * * * /path/to/backup-script.sh
```

### 5. Performance Optimization

**Backend:**
- Enable compression
- Use caching (Redis)
- Optimize database queries
- Use CDN for static assets

**Frontend:**
- Code splitting
- Lazy loading
- Image optimization
- Minimize bundle size

---

## 🌍 Popular Hosting Options Comparison

| Service | Backend | Frontend | Database | Cost | Difficulty |
|---------|---------|----------|----------|------|------------|
| **Heroku** | ✅ | ✅ | Add-on | $7+/mo | Easy |
| **Vercel** | ❌ | ✅ | External | Free-$20/mo | Easy |
| **Netlify** | ❌ | ✅ | External | Free-$19/mo | Easy |
| **Render** | ✅ | ✅ | ✅ | Free-$7/mo | Easy |
| **DigitalOcean** | ✅ | ✅ | ✅ | $5+/mo | Medium |
| **AWS** | ✅ | ✅ | ✅ | Variable | Hard |
| **Azure** | ✅ | ✅ | ✅ | Variable | Hard |
| **Google Cloud** | ✅ | ✅ | ✅ | Variable | Hard |

### Recommended Combinations

**Budget Option:**
- Frontend: Vercel (Free)
- Backend: Render (Free)
- Database: MongoDB Atlas (Free)

**Production Option:**
- Frontend: Vercel ($20/mo)
- Backend: Heroku ($7/mo)
- Database: MongoDB Atlas ($9/mo)

**Enterprise Option:**
- Frontend: AWS CloudFront + S3
- Backend: AWS EC2 + Load Balancer
- Database: MongoDB Atlas (Dedicated)

---

## 🚀 Deployment Workflow

### Recommended Git Workflow

```bash
# Development
git checkout develop
git add .
git commit -m "Feature: Add new feature"
git push origin develop

# Staging
git checkout staging
git merge develop
git push origin staging
# Auto-deploys to staging environment

# Production
git checkout main
git merge staging
git tag -a v1.0.0 -m "Release version 1.0.0"
git push origin main --tags
# Auto-deploys to production
```

### CI/CD Pipeline (GitHub Actions)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '18'
    
    - name: Install dependencies
      run: |
        cd client && npm install
        cd ../backend && npm install
    
    - name: Build frontend
      run: cd client && npm run build
    
    - name: Deploy to Vercel
      run: cd client && vercel --prod --token=${{ secrets.VERCEL_TOKEN }}
    
    - name: Deploy backend to Heroku
      run: |
        cd backend
        git push https://heroku:${{ secrets.HEROKU_API_KEY }}@git.heroku.com/your-app.git main
```

---

## 📝 Post-Deployment Checklist

- [ ] Application accessible via domain
- [ ] HTTPS working correctly
- [ ] Database connected successfully
- [ ] All API endpoints working
- [ ] Authentication working
- [ ] File uploads working (if applicable)
- [ ] Email notifications working (if applicable)
- [ ] Error tracking configured
- [ ] Monitoring dashboards set up
- [ ] Backup system running
- [ ] Performance acceptable
- [ ] Security headers configured
- [ ] DNS configured correctly
- [ ] SSL certificate valid
- [ ] Documentation updated

---

## 🆘 Troubleshooting Production Issues

### Issue: 502 Bad Gateway

**Causes:**
- Backend server not running
- Wrong port configuration
- Firewall blocking requests

**Solutions:**
```bash
# Check if backend is running
pm2 status

# Check logs
pm2 logs

# Restart backend
pm2 restart all
```

### Issue: CORS Errors

**Solution:**
```javascript
// Update CORS configuration in server.js
app.use(cors({
  origin: ['https://your-domain.com', 'https://www.your-domain.com'],
  credentials: true
}));
```

### Issue: Database Connection Failed

**Solutions:**
- Check MongoDB Atlas IP whitelist
- Verify connection string
- Check database user permissions
- Ensure database is running

---

## 📞 Support Resources

- **MongoDB Atlas Docs**: https://docs.atlas.mongodb.com/
- **Heroku Docs**: https://devcenter.heroku.com/
- **Vercel Docs**: https://vercel.com/docs
- **Netlify Docs**: https://docs.netlify.com/
- **PM2 Docs**: https://pm2.keymetrics.io/docs/

---

**Last Updated:** January 11, 2026  
**Version:** 1.0.0

**Good luck with your deployment! 🚀**
