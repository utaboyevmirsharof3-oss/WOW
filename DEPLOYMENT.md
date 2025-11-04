# Deployment Guide - LearnAI Nexus

## 🚀 Deployment Options

### Option 1: Vercel (Recommended)

Vercel is the recommended platform for deploying Next.js applications.

#### Prerequisites
- GitHub account
- Vercel account (free tier available)

#### Steps

1. **Push your code to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/learnai-nexus.git
git push -u origin main
```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Select your GitHub repository
   - Configure environment variables (see below)
   - Click "Deploy"

3. **Environment Variables**
Add these in Vercel dashboard:
```
OPENAI_API_KEY=your_openai_key
ANTHROPIC_API_KEY=your_anthropic_key
GOOGLE_AI_API_KEY=your_google_ai_key
NODE_ENV=production
NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app
```

4. **Custom Domain (Optional)**
   - Add your domain in Vercel dashboard
   - Update DNS records as instructed
   - Wait for SSL certificate provisioning

#### Vercel Configuration
The project includes a `next.config.js` that's optimized for Vercel deployment.

---

### Option 2: Netlify

Alternative platform with similar ease of use.

#### Steps

1. **Connect GitHub repository**
   - Go to [netlify.com](https://netlify.com)
   - Click "New site from Git"
   - Select your repository

2. **Build Settings**
```
Build command: npm run build
Publish directory: .next
```

3. **Environment Variables**
Add in Netlify dashboard under Site Settings > Environment Variables

4. **Deploy**
   - Click "Deploy site"
   - Wait for build to complete

---

### Option 3: Docker Deployment

For containerized deployments on any platform.

#### Dockerfile
Create a `Dockerfile` in the project root:

```dockerfile
FROM node:18-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM node:18-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

#### Build and Run
```bash
# Build image
docker build -t learnai-nexus .

# Run container
docker run -p 3000:3000 \
  -e OPENAI_API_KEY=your_key \
  -e ANTHROPIC_API_KEY=your_key \
  -e GOOGLE_AI_API_KEY=your_key \
  learnai-nexus
```

---

### Option 4: AWS Deployment

For enterprise-grade deployments.

#### AWS Amplify

1. **Install AWS Amplify CLI**
```bash
npm install -g @aws-amplify/cli
amplify configure
```

2. **Initialize Amplify**
```bash
amplify init
amplify add hosting
amplify publish
```

#### AWS EC2 + Docker

1. **Launch EC2 Instance**
   - Choose Ubuntu Server
   - Open ports 80, 443, 3000
   - Connect via SSH

2. **Install Dependencies**
```bash
sudo apt update
sudo apt install docker.io docker-compose nginx
```

3. **Deploy Application**
```bash
# Clone repository
git clone https://github.com/yourusername/learnai-nexus.git
cd learnai-nexus

# Build and run
docker build -t learnai-nexus .
docker run -d -p 3000:3000 --name learnai learnai-nexus
```

4. **Configure Nginx**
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

---

### Option 5: Google Cloud Platform

#### Cloud Run (Serverless)

1. **Install Google Cloud SDK**
```bash
# Install gcloud CLI
curl https://sdk.cloud.google.com | bash
gcloud init
```

2. **Build and Deploy**
```bash
# Build container
gcloud builds submit --tag gcr.io/PROJECT_ID/learnai-nexus

# Deploy to Cloud Run
gcloud run deploy learnai-nexus \
  --image gcr.io/PROJECT_ID/learnai-nexus \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

---

## 🔧 Environment Variables

### Required Variables
```env
# AI API Keys (at least one required)
OPENAI_API_KEY=sk-...
ANTHROPIC_API_KEY=sk-ant-...
GOOGLE_AI_API_KEY=AIza...

# Application
NODE_ENV=production
NEXT_PUBLIC_APP_URL=https://your-domain.com
```

### Optional Variables
```env
# Database (if using persistent storage)
DATABASE_URL=postgresql://...

# Analytics
NEXT_PUBLIC_ANALYTICS_ID=G-...

# Sentry (error tracking)
SENTRY_DSN=https://...

# Email (for notifications)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-password
```

---

## 📊 Performance Optimization

### Build Optimization

1. **Enable SWC Minification**
Already configured in `next.config.js`

2. **Optimize Images**
```javascript
// next.config.js
images: {
  domains: ['your-cdn.com'],
  formats: ['image/avif', 'image/webp'],
}
```

3. **Enable Compression**
```bash
npm install compression
```

### CDN Configuration

1. **Vercel (Automatic)**
   - Built-in global CDN
   - Automatic edge caching

2. **Cloudflare**
   - Add your domain to Cloudflare
   - Configure DNS
   - Enable caching rules

3. **AWS CloudFront**
```bash
# Create CloudFront distribution
aws cloudfront create-distribution \
  --origin-domain-name your-app.vercel.app \
  --default-root-object index.html
```

---

## 🔐 Security Checklist

### Pre-Deployment

- [ ] Remove console.log statements
- [ ] Set secure environment variables
- [ ] Enable HTTPS only
- [ ] Configure CORS properly
- [ ] Set security headers
- [ ] Enable rate limiting
- [ ] Review API keys permissions
- [ ] Set up error monitoring
- [ ] Configure backup strategy
- [ ] Test in staging environment

### Security Headers

Add to `next.config.js`:
```javascript
async headers() {
  return [
    {
      source: '/:path*',
      headers: [
        {
          key: 'X-DNS-Prefetch-Control',
          value: 'on'
        },
        {
          key: 'Strict-Transport-Security',
          value: 'max-age=63072000; includeSubDomains; preload'
        },
        {
          key: 'X-Frame-Options',
          value: 'SAMEORIGIN'
        },
        {
          key: 'X-Content-Type-Options',
          value: 'nosniff'
        },
        {
          key: 'X-XSS-Protection',
          value: '1; mode=block'
        }
      ]
    }
  ]
}
```

---

## 📈 Monitoring & Analytics

### Performance Monitoring

1. **Vercel Analytics**
```bash
npm install @vercel/analytics
```

```javascript
// app/layout.tsx
import { Analytics } from '@vercel/analytics/react'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
```

2. **Google Analytics**
```javascript
// Add to app/layout.tsx
<Script
  src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"
  strategy="afterInteractive"
/>
```

3. **Sentry (Error Tracking)**
```bash
npm install @sentry/nextjs
npx @sentry/wizard -i nextjs
```

---

## 🔄 CI/CD Pipeline

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Run tests
        run: npm test
        
      - name: Build
        run: npm run build
        env:
          OPENAI_API_KEY: ${{ secrets.OPENAI_API_KEY }}
          
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
```

---

## 🧪 Testing Before Deployment

### Pre-Deployment Checklist

```bash
# 1. Run type checking
npm run type-check

# 2. Run linting
npm run lint

# 3. Test production build locally
npm run build
npm start

# 4. Check bundle size
npm run analyze

# 5. Test in different browsers
# - Chrome
# - Firefox
# - Safari
# - Edge

# 6. Test on different devices
# - Desktop
# - Tablet
# - Mobile
```

### Load Testing

```bash
# Install artillery
npm install -g artillery

# Create load test
artillery quick --count 100 --num 10 https://your-domain.com
```

---

## 🔧 Troubleshooting

### Common Issues

1. **Build Failures**
```bash
# Clear cache
rm -rf .next
npm run build
```

2. **Environment Variables Not Working**
- Verify variable names (must start with NEXT_PUBLIC_ for client-side)
- Restart development server
- Check Vercel dashboard settings

3. **API Rate Limits**
- Implement caching
- Add rate limiting middleware
- Use multiple API keys with rotation

4. **Slow Performance**
- Enable compression
- Optimize images
- Use CDN
- Enable caching headers

---

## 📞 Support

For deployment issues:
- GitHub Issues: https://github.com/yourusername/learnai-nexus/issues
- Discord: https://discord.gg/learnai-nexus
- Email: support@learnai-nexus.com

---

## 📚 Additional Resources

- [Next.js Deployment Documentation](https://nextjs.org/docs/deployment)
- [Vercel Documentation](https://vercel.com/docs)
- [Docker Documentation](https://docs.docker.com/)
- [AWS Documentation](https://docs.aws.amazon.com/)
- [GCP Documentation](https://cloud.google.com/docs)

---

**Last Updated**: 2024-11-04
