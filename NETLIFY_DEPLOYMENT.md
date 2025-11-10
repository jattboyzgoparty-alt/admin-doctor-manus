# Deploying Admin Doctor Task Manager to Netlify

This guide will help you deploy the Admin Doctor Task Manager PWA to Netlify with SQLite database support.

## Prerequisites

- Netlify account (free at https://netlify.com)
- Git repository (GitHub, GitLab, or Bitbucket)
- Node.js and pnpm installed locally

## Step 1: Prepare Your Repository

1. **Initialize Git (if not already done):**
   ```bash
   cd /home/ubuntu/admin_doctor_pwa
   git init
   git add .
   git commit -m "Initial commit: Admin Doctor Task Manager PWA"
   ```

2. **Create a GitHub repository:**
   - Go to https://github.com/new
   - Create a new repository (e.g., `admin-doctor-pwa`)
   - Follow the instructions to push your local repository

3. **Push to GitHub:**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/admin-doctor-pwa.git
   git branch -M main
   git push -u origin main
   ```

## Step 2: Configure Netlify

1. **Log in to Netlify:**
   - Visit https://app.netlify.com
   - Click "Sign up" or "Log in"

2. **Connect your Git repository:**
   - Click "New site from Git"
   - Choose your Git provider (GitHub, GitLab, or Bitbucket)
   - Authorize Netlify to access your repositories
   - Select your `admin-doctor-pwa` repository

3. **Configure build settings:**
   - **Build command:** `pnpm run build`
   - **Publish directory:** `dist`
   - **Functions directory:** `netlify/functions`

4. **Set environment variables:**
   - Click "Site settings" → "Build & deploy" → "Environment"
   - Add the following variables:
     ```
     NODE_ENV=production
     JWT_SECRET=your_secure_random_secret_key_here
     DATABASE_URL=file:./db.sqlite
     VITE_API_URL=/.netlify/functions/api
     ```
   - **Important:** Generate a strong random JWT_SECRET (at least 32 characters)

## Step 3: Deploy

1. **Trigger deployment:**
   - Netlify will automatically deploy when you push to main
   - Or manually trigger by clicking "Deploy site" in Netlify dashboard

2. **Monitor deployment:**
   - Watch the deployment logs in Netlify dashboard
   - Check for any build errors

3. **Access your app:**
   - Your site will be available at `https://your-site-name.netlify.app`
   - You can customize the domain in Site settings

## Step 4: Post-Deployment

1. **Initialize database:**
   - The database will be created automatically on first run
   - SQLite data persists in the `/db.sqlite` file

2. **Create test account:**
   - Visit your deployed site
   - Register a new account
   - Test creating tasks, tags, and uploading files

3. **Configure custom domain (optional):**
   - Go to Site settings → Domain management
   - Add your custom domain
   - Follow DNS configuration instructions

## Database Management

### SQLite on Netlify

The application uses SQLite which stores data in a local `db.sqlite` file. This works well for:
- Small to medium-sized deployments
- Development and testing
- Single-server deployments

**Important:** SQLite data is stored in the function's temporary filesystem and may be cleared between deployments. For production use with persistent data, consider:

### Upgrading to PostgreSQL (Recommended for Production)

For production deployments with persistent data:

1. **Set up PostgreSQL:**
   - Use Heroku Postgres (https://www.heroku.com/postgres)
   - Or AWS RDS
   - Or DigitalOcean Managed Databases

2. **Update database configuration:**
   - Change `DATABASE_URL` to your PostgreSQL connection string
   - Update Drizzle config to use PostgreSQL driver

3. **Migrate database:**
   ```bash
   pnpm run db:push
   ```

## Troubleshooting

### Build Fails

**Error: "pnpm: command not found"**
- Solution: Add `NODE_VERSION=18` to environment variables in Netlify

**Error: "Module not found"**
- Solution: Run `pnpm install` locally and commit `pnpm-lock.yaml`

### API Errors

**Error: "Cannot find module"**
- Solution: Ensure all dependencies are in `package.json`
- Run `pnpm install` and commit changes

**Error: "CORS error"**
- Solution: Check that `VITE_API_URL` is set to `/.netlify/functions/api`

### Database Issues

**Error: "Database locked"**
- Solution: SQLite doesn't handle concurrent writes well
- Consider upgrading to PostgreSQL for production

**Data loss after deployment**
- Solution: SQLite data may not persist between deployments
- Use PostgreSQL for production data persistence

## Performance Optimization

1. **Enable caching:**
   - Netlify automatically caches static assets
   - Service worker provides additional offline caching

2. **Optimize images:**
   - Compress images before uploading
   - Use modern formats (WebP)

3. **Monitor performance:**
   - Use Netlify Analytics
   - Check Core Web Vitals in Google Search Console

## Security Considerations

1. **Environment Variables:**
   - Never commit `.env` files
   - Use Netlify's environment variable management
   - Rotate `JWT_SECRET` periodically

2. **HTTPS:**
   - Netlify automatically provides HTTPS
   - All traffic is encrypted

3. **Database Security:**
   - SQLite doesn't have built-in authentication
   - Consider PostgreSQL with password protection for production

4. **API Security:**
   - All API endpoints require JWT authentication
   - Implement rate limiting for production

## Monitoring & Maintenance

1. **Check deployment logs:**
   - Netlify dashboard → Deploys → View logs

2. **Monitor errors:**
   - Set up error tracking (Sentry, LogRocket, etc.)
   - Monitor API response times

3. **Regular backups:**
   - Export database regularly
   - Keep backups of user data

## Scaling for Production

As your user base grows:

1. **Upgrade database:**
   - Migrate from SQLite to PostgreSQL
   - Use managed database service

2. **Add caching:**
   - Implement Redis for session caching
   - Cache frequently accessed data

3. **Load balancing:**
   - Use Netlify's CDN for static assets
   - Consider dedicated server for API

4. **Monitoring:**
   - Set up application performance monitoring
   - Monitor database performance
   - Track user analytics

## Support & Resources

- Netlify Documentation: https://docs.netlify.com
- Express.js Guide: https://expressjs.com
- Drizzle ORM: https://orm.drizzle.team
- SQLite Documentation: https://www.sqlite.org

## Next Steps

1. Deploy to Netlify following this guide
2. Test all features in production
3. Set up custom domain
4. Configure analytics and monitoring
5. Plan for database migration to PostgreSQL if needed

## Rollback

If you need to rollback to a previous version:

1. Go to Netlify dashboard → Deploys
2. Find the previous deployment
3. Click "Publish deploy"
4. Your site will be restored to that version

---

**Note:** For production use with multiple users and persistent data, strongly consider migrating to PostgreSQL and a dedicated hosting solution.
