# Quick Start: Deploy to Netlify in 5 Minutes

## Prerequisites
- GitHub account (free at github.com)
- Netlify account (free at netlify.com)

## Step 1: Push to GitHub (2 minutes)

```bash
cd /home/ubuntu/admin_doctor_pwa

# Initialize git if not already done
git init
git add .
git commit -m "Admin Doctor Task Manager PWA"

# Create a new repository on GitHub at github.com/new
# Then run:
git remote add origin https://github.com/YOUR_USERNAME/admin-doctor-pwa.git
git branch -M main
git push -u origin main
```

## Step 2: Connect to Netlify (3 minutes)

1. **Go to Netlify:** https://app.netlify.com

2. **Click "New site from Git"**

3. **Choose GitHub** and authorize Netlify

4. **Select your repository:** `admin-doctor-pwa`

5. **Configure build settings:**
   - Build command: `pnpm run build`
   - Publish directory: `dist`
   - Functions directory: `netlify/functions`

6. **Add Environment Variables:**
   Click "Advanced" → "New variable"
   
   Add these variables:
   ```
   NODE_ENV = production
   JWT_SECRET = (generate a random 32+ character string)
   DATABASE_URL = file:./db.sqlite
   VITE_API_URL = /.netlify/functions/api
   ```

7. **Click "Deploy site"**

## That's it! 🎉

Your app will be live at: `https://your-site-name.netlify.app`

## First Time Setup

1. Visit your deployed site
2. Register a new account
3. Create a task to test functionality
4. Upload a file to test attachments

## Important Notes

### Database
- SQLite works great for testing and small deployments
- For production with many users, upgrade to PostgreSQL

### Custom Domain
- Go to Site settings → Domain management
- Add your custom domain

### Environment Variables
- **JWT_SECRET:** Generate a strong random string (use https://randomkeygen.com)
- Never commit `.env` files to GitHub
- Always set variables in Netlify dashboard

## Troubleshooting

### Build fails
- Check that `pnpm-lock.yaml` is committed
- Ensure all dependencies are in `package.json`

### API not working
- Verify `VITE_API_URL` is set to `/.netlify/functions/api`
- Check Netlify function logs in dashboard

### Database issues
- SQLite data persists between deployments
- For production, migrate to PostgreSQL

## Next Steps

1. Customize your app (colors, logo, etc.)
2. Set up a custom domain
3. Configure analytics
4. Plan for scaling (PostgreSQL for production)

## Support

- Full deployment guide: See `NETLIFY_DEPLOYMENT.md`
- Implementation details: See `IMPLEMENTATION_GUIDE.md`
- Project documentation: See `README.md`

---

**Congratulations!** Your Admin Doctor Task Manager is now live on Netlify! 🚀
