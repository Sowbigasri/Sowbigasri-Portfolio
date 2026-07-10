# Deployment Guide

Complete guide to deploy your portfolio to production.

## 🚀 Best Deployment Platforms

### 1. Vercel (Recommended - Easiest)

**Why Vercel?**
- Made by Next.js creators
- Automatic deployments from Git
- Free tier included
- Fast performance

**Steps:**

1. **Create Vercel Account**
   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub

2. **Connect Repository**
   - Import your GitHub repo
   - Select `portfolio` directory

3. **Configure Project**
   ```
   Build Command: npm run build
   Output Directory: .next
   Install Command: npm install
   ```

4. **Deploy**
   - Click "Deploy"
   - Your site is live!

5. **Connect Domain**
   - Add your domain in Project Settings
   - Update DNS records

### 2. Netlify

**Steps:**

1. **Build Locally**
   ```bash
   npm run build
   ```

2. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

3. **Deploy**
   ```bash
   netlify deploy --prod --dir=.next
   ```

4. **Connect Domain**
   - Follow Netlify's domain setup

### 3. Self-Hosted (Linux Server)

**Prerequisites:**
- Server with Node.js 18+
- SSH access
- Domain name

**Steps:**

1. **Connect via SSH**
   ```bash
   ssh user@your-server.com
   ```

2. **Clone Repository**
   ```bash
   git clone https://github.com/youruser/portfolio.git
   cd portfolio
   ```

3. **Install Dependencies**
   ```bash
   npm install
   ```

4. **Build**
   ```bash
   npm run build
   ```

5. **Setup with PM2 (Process Manager)**
   ```bash
   npm install -g pm2
   pm2 start npm --name "portfolio" -- start
   pm2 startup
   pm2 save
   ```

6. **Setup Nginx Reverse Proxy**
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;
       
       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

7. **Setup SSL with Let's Encrypt**
   ```bash
   sudo apt-get install certbot python3-certbot-nginx
   sudo certbot --nginx -d your-domain.com
   ```

### 4. Docker Deployment

**Create Dockerfile:**
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

**Build and Run:**
```bash
docker build -t my-portfolio .
docker run -p 3000:80 my-portfolio
```

## 🔐 Environment Variables

### Create `.env.production`

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_GA_ID=your-google-analytics-id
# Add other production variables
```

**Important:** Never commit `.env.production` with secrets!

## 📊 Domain Setup

### Using Vercel Domain
1. Buy domain from Vercel
2. Automatically connected

### Using External Domain

**For Vercel:**
1. Go to Project Settings → Domains
2. Add your domain
3. Follow DNS setup instructions
4. Update registrar DNS records

**For Netlify:**
1. DNS panel → Add custom domain
2. Update registrar with Netlify nameservers

**For Self-Hosted:**
1. Update registrar nameservers to your server
2. Or add A record pointing to server IP

## 🔐 SSL/HTTPS

### Vercel & Netlify
- Automatic SSL with free certificate
- Renews automatically

### Self-Hosted
```bash
# Using Let's Encrypt (Free)
sudo apt-get install certbot
sudo certbot certonly --standalone -d your-domain.com

# Auto-renewal
sudo certbot renew --dry-run
```

## ⚡ Performance Optimization

### Enable Compression
```bash
# In nginx
gzip on;
gzip_types text/plain text/css text/javascript;
```

### Setup CDN
- Vercel: Built-in
- Netlify: Built-in
- Self-hosted: Use Cloudflare (free tier)

### Image Optimization
```tsx
import Image from 'next/image';

<Image
  src="/profile.jpg"
  alt="Profile"
  width={400}
  height={400}
  priority
/>
```

## 📈 Monitoring & Analytics

### Google Analytics
1. Create GA4 property
2. Get measurement ID
3. Update `NEXT_PUBLIC_GA_ID` in env

### Uptime Monitoring
```bash
# Using Uptime Robot (free)
# Create monitor for your site
# Get email alerts if down
```

### Error Tracking
```bash
# Using Sentry (free tier)
npm install @sentry/nextjs
```

## 🔄 CI/CD Pipeline

### GitHub Actions Example
```yaml
# .github/workflows/deploy.yml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: npm install
      - run: npm run build
      - name: Deploy to Vercel
        run: vercel --prod --token=${{ secrets.VERCEL_TOKEN }}
```

## 📋 Pre-Deployment Checklist

```
✓ All personal information updated
✓ Profile photo added and optimized
✓ All links tested and working
✓ Mobile responsiveness verified
✓ npm run build passes with no errors
✓ Environment variables configured
✓ .env.local added to .gitignore
✓ Sensitive data not in code
✓ SEO metadata updated
✓ Google Analytics setup (optional)
✓ Domain name registered
✓ DNS records ready to update
✓ SSL certificate ready
```

## 🆘 Troubleshooting

### Build Fails on Deployment
```bash
# Clear cache
rm -rf .next node_modules
npm install
npm run build
```

### Site Shows Old Content
```bash
# Hard refresh browser
Ctrl+Shift+Delete (or Cmd+Shift+Delete)
```

### Domain not connecting
- Allow 24-48 hours for DNS propagation
- Check registrar DNS settings
- Verify nameservers match platform

### Performance Issues
- Enable compression
- Optimize images
- Setup CDN
- Check for large bundles: `npm run analyze`

## 📞 Support

- **Vercel**: [vercel.com/support](https://vercel.com/support)
- **Netlify**: [netlify.com/support](https://netlify.com/support)
- **Let's Encrypt**: [letsencrypt.org/docs](https://letsencrypt.org/docs)

## 🎯 What's Next?

After deployment:
1. Monitor site performance
2. Collect analytics
3. Get feedback
4. Iterate and improve
5. Keep content updated

---

**Congratulations! Your portfolio is live to the world!** 🎉
