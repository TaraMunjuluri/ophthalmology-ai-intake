# 🚀 Deployment Guide - Visentia Intake AI

## Quick Deployment Options

### Option 1: Vercel (Recommended) - 3 minutes

Vercel is the creator of Next.js and provides seamless deployment.

#### Steps:
1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Visentia Intake AI MVP"
   git remote add origin https://github.com/yourusername/visentia-intake-ai.git
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to https://vercel.com/new
   - Import your GitHub repository
   - Select project root: `./visentia-intake-ai`
   - Add environment variables:
     ```
     OPENAI_API_KEY=sk-...your-key...
     ```
   - Click Deploy

3. **Done!** Your app is live at `https://visentia-intake-ai.vercel.app`

### Option 2: Docker Deployment

#### Create Dockerfile
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

#### Build and Run
```bash
docker build -t visentia-intake-ai .
docker run -p 3000:3000 -e OPENAI_API_KEY=sk-... visentia-intake-ai
```

#### Push to Docker Hub
```bash
docker tag visentia-intake-ai yourusername/visentia-intake-ai
docker push yourusername/visentia-intake-ai
```

### Option 3: AWS (EC2/ECS)

1. **Build and push Docker image to ECR**
   ```bash
   aws ecr create-repository --repository-name visentia-intake-ai
   docker tag visentia-intake-ai:latest 123456789.dkr.ecr.us-east-1.amazonaws.com/visentia-intake-ai:latest
   docker push 123456789.dkr.ecr.us-east-1.amazonaws.com/visentia-intake-ai:latest
   ```

2. **Deploy to ECS**
   - Create task definition with the ECR image
   - Set environment variables
   - Create service
   - Configure load balancer

### Option 4: Heroku

#### Steps:
1. **Install Heroku CLI**
   ```bash
   npm install -g heroku
   heroku login
   ```

2. **Create app and deploy**
   ```bash
   heroku create visentia-intake-ai
   heroku config:set OPENAI_API_KEY=sk-...your-key...
   git push heroku main
   ```

3. **View logs**
   ```bash
   heroku logs --tail
   ```

---

## Environment Variables

Required for production:

```env
# OpenAI Configuration
OPENAI_API_KEY=sk-...your-key...

# Optional: Application Settings
NEXT_PUBLIC_APP_NAME=Visentia Intake AI
NEXT_PUBLIC_APP_URL=https://your-domain.com
```

---

## Pre-Deployment Checklist

- [ ] Test locally: `npm run dev`
- [ ] Build successful: `npm run build`
- [ ] No TypeScript errors: `npm run build`
- [ ] Environment variables set
- [ ] API keys secured (not in code)
- [ ] CORS configured if needed
- [ ] Rate limiting configured
- [ ] Error monitoring setup
- [ ] SSL/TLS certificate ready

---

## Post-Deployment

### Monitor Your Application
```bash
# Vercel Dashboard
https://vercel.com/dashboard

# AWS CloudWatch
https://console.aws.amazon.com/cloudwatch

# Heroku Logs
heroku logs --tail
```

### Set Up Monitoring
- Sentry for error tracking
- DataDog for performance monitoring
- LogRocket for session replay

### Scale Configuration
- Set up auto-scaling
- Configure CDN
- Enable caching
- Optimize database queries

---

## Security Considerations

### API Keys
- Never commit `.env.local`
- Rotate keys regularly
- Use environment-specific keys
- Monitor usage

### HTTPS
- Enable for all production deployments
- Use Let's Encrypt (free)
- Enforce redirect from HTTP

### Rate Limiting
```javascript
// Add to your API routes
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use('/api/', limiter);
```

### CORS Configuration
```javascript
// next.config.ts
const nextConfig: NextConfig = {
  cors: {
    origin: process.env.NEXT_PUBLIC_APP_URL,
  },
};
```

---

## Performance Optimization

### Enable Caching
```javascript
// next.config.ts
export const revalidate = 60; // Revalidate every 60 seconds
```

### Optimize Images
```jsx
// Use Next.js Image component
import Image from 'next/image';

<Image
  src="/logo.png"
  alt="Logo"
  width={200}
  height={200}
  priority
/>
```

### Minify Bundle
```bash
npm run build
# Output shows bundle size
```

---

## Cost Estimation

### Vercel (Recommended)
- **Free tier:** $0/month (suitable for MVP)
- **Pro tier:** $20/month + usage
- **Enterprise:** Custom pricing

### AWS
- **EC2 t3.micro:** $7/month
- **ECS Fargate:** $0.04 per hour
- **Total:** $20-50/month

### Heroku
- **Free tier:** Limited (eco dyno $5/month)
- **Standard:** $7/month
- **Performance:** $25+/month

### OpenAI API
- **Usage-based pricing**
- **GPT-4 mini:** $0.00015 per 1K input tokens
- **Estimated:** $50-200/month depending on usage

---

## Scaling Considerations

### Database
- For MVP: In-memory or SQLite
- Production: PostgreSQL or MongoDB
- Connection pooling required

### Caching
- Redis for session management
- CloudFlare for CDN
- Next.js ISR for static pages

### Load Balancing
- Vercel auto-scales
- AWS load balancers
- Nginx reverse proxy

---

## Disaster Recovery

### Backups
```bash
# Automated backups for GitHub
git push origin main

# Database backups
# Set up automated daily backups
```

### Rollback Strategy
```bash
# Vercel: Automatic rollback available
# Manual: Push previous commit
git revert HEAD
git push origin main
```

---

## Monitoring & Maintenance

### Health Checks
```javascript
// Add to your app
export default function Health() {
  return { status: 'ok', timestamp: new Date() };
}
```

### Logging
```javascript
// Use structured logging
console.log({
  level: 'info',
  message: 'API call successful',
  userId: user.id,
  duration: Date.now() - start,
});
```

### Alerting
- Set up uptime monitoring
- Alert on errors
- Performance degradation alerts

---

## Troubleshooting Deployment

### 502 Bad Gateway
- Check if app is running
- Verify environment variables
- Check logs for errors
- Restart application

### High Memory Usage
- Check for memory leaks
- Optimize large queries
- Use pagination
- Implement caching

### Slow Response Times
- Enable compression
- Optimize database queries
- Use CDN
- Add caching headers

### API Key Issues
- Verify API key format
- Check key permissions
- Confirm key is active
- Check rate limits

---

## Going Live Checklist

### Before Launch
- [ ] Domain name registered
- [ ] SSL certificate installed
- [ ] Email configured
- [ ] Monitoring set up
- [ ] Backup strategy in place
- [ ] Documentation updated
- [ ] Team trained
- [ ] Support plan ready

### Launch Day
- [ ] Deploy to production
- [ ] Run smoke tests
- [ ] Monitor for errors
- [ ] Check performance
- [ ] Verify all features work
- [ ] Test payment processing (if applicable)

### Post-Launch
- [ ] Monitor usage patterns
- [ ] Gather user feedback
- [ ] Fix bugs immediately
- [ ] Optimize performance
- [ ] Update documentation

---

## Additional Resources

- **Vercel Docs:** https://vercel.com/docs
- **Next.js Deployment:** https://nextjs.org/docs/deployment
- **Docker Docs:** https://docs.docker.com/
- **AWS Documentation:** https://aws.amazon.com/documentation/

---

## Support

For deployment issues:
1. Check the relevant platform documentation
2. Review your application logs
3. Verify environment configuration
4. Contact platform support

---

**Happy deploying! 🚀**
