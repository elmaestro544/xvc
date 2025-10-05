# SciGenius Deployment Guide

This guide provides step-by-step instructions for deploying SciGenius to various hosting platforms.

## 📋 Pre-Deployment Checklist

- [ ] Configure API keys in `src/env.js`
- [ ] Test all features locally
- [ ] Run `pnpm run build` successfully
- [ ] Verify `dist/` folder contains all necessary files
- [ ] Test the production build with `pnpm run preview`

## 🚀 Deployment Options

### Option 1: Vercel (Recommended)

**Automatic Deployment from Git:**
1. Push your code to GitHub/GitLab/Bitbucket
2. Visit [vercel.com](https://vercel.com) and sign up
3. Click "New Project" and import your repository
4. Configure build settings:
   - **Framework Preset**: Vite
   - **Build Command**: `pnpm run build`
   - **Output Directory**: `dist`
5. Add environment variables if needed
6. Deploy!

**Manual Deployment:**
1. Build the project: `pnpm run build`
2. Install Vercel CLI: `npm i -g vercel`
3. Run `vercel` in the project directory
4. Follow the prompts

### Option 2: Netlify

**Drag & Drop Deployment:**
1. Build the project: `pnpm run build`
2. Visit [netlify.com](https://netlify.com)
3. Drag the `dist/` folder to the deployment area
4. Configure redirects (see below)

**Git Integration:**
1. Connect your Git repository
2. Set build command: `pnpm run build`
3. Set publish directory: `dist`
4. Deploy

**Netlify Redirects (_redirects file):**
```
/*    /index.html   200
```

### Option 3: GitHub Pages

1. Install gh-pages: `pnpm add -D gh-pages`
2. Add to package.json scripts:
   ```json
   {
     "scripts": {
       "deploy": "gh-pages -d dist"
     }
   }
   ```
3. Build and deploy:
   ```bash
   pnpm run build
   pnpm run deploy
   ```

### Option 4: Firebase Hosting

1. Install Firebase CLI: `npm install -g firebase-tools`
2. Login: `firebase login`
3. Initialize: `firebase init hosting`
4. Configure:
   - Public directory: `dist`
   - Single-page app: `Yes`
   - Overwrite index.html: `No`
5. Build and deploy:
   ```bash
   pnpm run build
   firebase deploy
   ```

### Option 5: Traditional Web Server

**Apache Configuration:**
1. Upload `dist/` contents to your web root
2. Create `.htaccess` file:
   ```apache
   RewriteEngine On
   RewriteRule ^(?!.*\.).*$ /index.html [L]
   ```

**Nginx Configuration:**
1. Upload `dist/` contents to your web root
2. Add to nginx config:
   ```nginx
   location / {
     try_files $uri $uri/ /index.html;
   }
   ```

## 🔐 Environment Variables

For production deployments, set these environment variables:

### Vercel
```bash
vercel env add VITE_GEMINI_API_KEY
```

### Netlify
Add in Site Settings > Environment Variables:
- `VITE_GEMINI_API_KEY`: Your Gemini API key

### Other Platforms
Set environment variables according to your platform's documentation.

## 🔧 Build Optimization

### Performance Tips
1. **Enable Gzip/Brotli compression** on your server
2. **Set proper cache headers** for static assets
3. **Use a CDN** for global distribution
4. **Enable HTTP/2** for better performance

### Example Nginx Configuration
```nginx
server {
    listen 443 ssl http2;
    server_name yourdomain.com;
    
    root /path/to/dist;
    index index.html;
    
    # Gzip compression
    gzip on;
    gzip_types text/css application/javascript application/json;
    
    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
    
    # SPA routing
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

## 🌐 Custom Domain Setup

### Vercel
1. Go to Project Settings > Domains
2. Add your custom domain
3. Configure DNS records as instructed

### Netlify
1. Go to Site Settings > Domain Management
2. Add custom domain
3. Update DNS records

### Cloudflare (Recommended)
1. Add your domain to Cloudflare
2. Update nameservers
3. Enable SSL/TLS encryption
4. Configure page rules for caching

## 📊 Monitoring & Analytics

### Google Analytics
Add to `index.html` before `</head>`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Error Monitoring
Consider integrating:
- **Sentry** for error tracking
- **LogRocket** for session replay
- **Hotjar** for user behavior analytics

## 🔍 SEO Optimization

### Meta Tags
Update `index.html` with proper meta tags:
```html
<meta name="description" content="SciGenius - AI-Powered Research & Creative Assistant">
<meta name="keywords" content="AI, research, creative, assistant, bilingual">
<meta property="og:title" content="SciGenius">
<meta property="og:description" content="AI-Powered Research & Creative Assistant">
<meta property="og:image" content="/og-image.png">
<meta name="twitter:card" content="summary_large_image">
```

### Sitemap
Generate and submit a sitemap to search engines.

## 🚨 Troubleshooting

### Common Issues

**Build Fails:**
- Check Node.js version (18+ required)
- Clear node_modules and reinstall: `rm -rf node_modules pnpm-lock.yaml && pnpm install`
- Check for TypeScript errors

**Blank Page After Deployment:**
- Verify routing configuration
- Check browser console for errors
- Ensure all assets are loading correctly

**API Errors:**
- Verify API keys are set correctly
- Check CORS configuration
- Ensure API endpoints are accessible

**Performance Issues:**
- Enable compression on your server
- Optimize images and assets
- Use a CDN for static files

### Debug Mode
Enable debug mode by adding to `src/env.js`:
```javascript
export const DEBUG = true;
```

## 📞 Support

If you encounter issues:
1. Check this deployment guide
2. Review the main README.md
3. Check browser console for errors
4. Verify server configuration
5. Create an issue on GitHub

## 🔄 Updates

To update your deployment:
1. Pull latest changes
2. Run `pnpm install` for new dependencies
3. Build: `pnpm run build`
4. Deploy using your chosen method

---

**Happy Deploying!** 🚀
