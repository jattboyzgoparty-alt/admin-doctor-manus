# Netlify Deployment Checklist

Follow this checklist to successfully deploy your Admin Doctor Task Manager to Netlify.

## Pre-Deployment (Local Setup)

- [ ] Clone or navigate to project directory
- [ ] Run `pnpm install` to install all dependencies
- [ ] Run `pnpm run build` to test local build
- [ ] Run `pnpm run db:push` to initialize database schema
- [ ] Test application locally with `pnpm run dev`
- [ ] Verify all features work (login, create task, upload file, etc.)
- [ ] Commit all changes to Git

## GitHub Setup

- [ ] Create GitHub account (if needed)
- [ ] Create new repository on GitHub
- [ ] Initialize local Git repository: `git init`
- [ ] Add remote: `git remote add origin https://github.com/YOUR_USERNAME/admin-doctor-pwa.git`
- [ ] Rename branch to main: `git branch -M main`
- [ ] Push to GitHub: `git push -u origin main`
- [ ] Verify repository is public (for free tier)

## Netlify Setup

- [ ] Create Netlify account (free at netlify.com)
- [ ] Log in to Netlify dashboard
- [ ] Click "New site from Git"
- [ ] Connect GitHub account
- [ ] Select your `admin-doctor-pwa` repository
- [ ] Configure build settings:
  - [ ] Build command: `pnpm run build`
  - [ ] Publish directory: `dist`
  - [ ] Functions directory: `netlify/functions`
- [ ] Click "Advanced build settings"
- [ ] Set Node version: `18` or higher

## Environment Variables

- [ ] Click "Advanced" → "New variable"
- [ ] Add `NODE_ENV` = `production`
- [ ] Add `JWT_SECRET` = (generate random 32+ character string)
  - Use: https://randomkeygen.com (CodeIgniter option)
- [ ] Add `DATABASE_URL` = `file:./db.sqlite`
- [ ] Add `VITE_API_URL` = `/.netlify/functions/api`
- [ ] Verify all variables are set correctly
- [ ] Do NOT commit `.env` files to Git

## Deployment

- [ ] Review build settings one final time
- [ ] Click "Deploy site"
- [ ] Wait for build to complete (usually 2-5 minutes)
- [ ] Check build logs for any errors
- [ ] Verify deployment succeeded

## Post-Deployment Testing

- [ ] Visit your site URL (e.g., https://your-site-name.netlify.app)
- [ ] Test user registration
- [ ] Test user login
- [ ] Create a new task
- [ ] Add task description
- [ ] Set urgency level
- [ ] Add due date
- [ ] Add tags
- [ ] Upload a file attachment
- [ ] Download the file
- [ ] Toggle task completion
- [ ] Delete a task
- [ ] Filter tasks by urgency
- [ ] Filter tasks by tags
- [ ] View calendar
- [ ] Switch theme (dark/light)
- [ ] Change font size
- [ ] Test on mobile device
- [ ] Test offline mode (if PWA installed)

## Custom Domain (Optional)

- [ ] Purchase domain (GoDaddy, Namecheap, etc.)
- [ ] Go to Netlify Site settings → Domain management
- [ ] Click "Add custom domain"
- [ ] Enter your domain
- [ ] Follow DNS configuration instructions
- [ ] Wait for DNS to propagate (up to 48 hours)
- [ ] Verify custom domain works

## Security & Performance

- [ ] Verify HTTPS is enabled (automatic on Netlify)
- [ ] Check security headers in browser DevTools
- [ ] Test API endpoints with Postman or curl
- [ ] Verify JWT tokens are working
- [ ] Check service worker registration
- [ ] Test offline functionality
- [ ] Monitor Core Web Vitals

## Monitoring & Maintenance

- [ ] Set up Netlify Analytics (optional)
- [ ] Configure error tracking (optional)
- [ ] Set up backup strategy for database
- [ ] Plan for database migration if needed
- [ ] Document deployment process
- [ ] Create runbook for common issues

## Troubleshooting

If deployment fails, check:

- [ ] Build logs in Netlify dashboard
- [ ] All environment variables are set
- [ ] `pnpm-lock.yaml` is committed to Git
- [ ] Node version is 18+
- [ ] No syntax errors in code
- [ ] All dependencies are in `package.json`

## Common Issues & Solutions

### Build Fails with "pnpm: command not found"
**Solution:** Add `NODE_VERSION=18` to environment variables

### API endpoints return 404
**Solution:** Verify `VITE_API_URL` is set to `/.netlify/functions/api`

### Database errors
**Solution:** SQLite works for testing; use PostgreSQL for production

### CORS errors
**Solution:** Check that CORS is enabled in server code (already configured)

### Slow performance
**Solution:** Enable caching, optimize images, monitor database

## Next Steps After Deployment

1. **Monitor:** Check Netlify dashboard regularly
2. **Backup:** Export database periodically
3. **Scale:** Plan for PostgreSQL if user base grows
4. **Optimize:** Monitor performance metrics
5. **Update:** Keep dependencies up to date

## Useful Links

- Netlify Dashboard: https://app.netlify.com
- Netlify Docs: https://docs.netlify.com
- GitHub: https://github.com
- Random Key Generator: https://randomkeygen.com

## Support Resources

- Netlify Support: https://support.netlify.com
- Community Forums: https://community.netlify.com
- GitHub Issues: Create issue in your repository
- Project Documentation: See README.md

---

**Congratulations!** Once you've completed this checklist, your Admin Doctor Task Manager is live on Netlify! 🚀

For detailed information, see:
- `QUICK_START_NETLIFY.md` - 5-minute quick start
- `NETLIFY_DEPLOYMENT.md` - Comprehensive deployment guide
- `IMPLEMENTATION_GUIDE.md` - Technical documentation
