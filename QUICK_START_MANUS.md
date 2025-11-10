# Quick Start: Deploy to Manus in 10 Minutes

## Prerequisites
- Manus account (free at manus.im)
- GitHub account (free at github.com)
- This project repository

## Step 1: Push to GitHub (3 minutes)

```bash
cd /home/ubuntu/admin_doctor_manus

# Initialize git if not already done
git init
git add .
git commit -m "Admin Doctor Task Manager for Manus"

# Create a new repository on GitHub at github.com/new
# Then run:
git remote add origin https://github.com/YOUR_USERNAME/admin-doctor-manus.git
git branch -M main
git push -u origin main
```

## Step 2: Connect to Manus (7 minutes)

1. **Go to Manus:** https://manus.im

2. **Create New Project**
   - Click "Create New Project"
   - Select "Connect from Git"

3. **Authorize GitHub**
   - Click "GitHub"
   - Authorize Manus to access your repositories

4. **Select Repository**
   - Choose `admin-doctor-manus`
   - Click "Next"

5. **Configure Build Settings**
   - **Build Command:** `pnpm run build`
   - **Start Command:** `pnpm run dev`
   - **Root Directory:** `/` (leave blank)

6. **Add Environment Variables**
   Click "Add Environment Variable" and add:
   
   | Key | Value |
   |-----|-------|
   | `NODE_ENV` | `production` |
   | `JWT_SECRET` | Generate random string (32+ chars) |
   | `VITE_API_URL` | `/api` |
   | `APP_NAME` | `Admin Doctor Task Manager` |

   **Note:** Manus will provide `DATABASE_URL` automatically

7. **Create Database**
   - Manus will automatically create PostgreSQL database
   - Connection string will be set as `DATABASE_URL`

8. **Deploy**
   - Click "Deploy"
   - Wait for build to complete (2-3 minutes)

## That's it! 🎉

Your app will be live at: `https://your-project-name.manus.app`

## First Time Setup

1. Visit your deployed site
2. Register a new account
3. Create your first task
4. Upload a file to test attachments
5. Explore all features

## Important Notes

### JWT Secret
- Generate a strong random string (use https://randomkeygen.com)
- Use the "CodeIgniter" option for a good random string
- Never share or commit this to Git

### Database
- Manus automatically provides PostgreSQL
- No additional configuration needed
- Automatic backups included

### Custom Domain
- Go to Manus dashboard → Project Settings
- Add your custom domain
- Follow DNS configuration instructions

## Features Available

✅ User authentication with secure passwords
✅ Complete task management system
✅ Urgency levels with color coding
✅ Tag-based task categorization
✅ File attachment support
✅ Calendar and list views
✅ Advanced filtering and sorting
✅ Dark and light themes
✅ Accessibility features
✅ Offline support with PWA
✅ Local data persistence
✅ Native file sharing
✅ Background synchronization

## Troubleshooting

### Build Fails
- Check Manus build logs
- Ensure all dependencies are in `package.json`
- Verify `pnpm-lock.yaml` is committed

### Database Connection Error
- Wait for database to initialize (1-2 minutes)
- Check `DATABASE_URL` is set correctly
- Restart deployment if needed

### API Not Working
- Verify `VITE_API_URL` is set to `/api`
- Check Manus application logs
- Ensure backend server started successfully

## Next Steps

1. Customize your app (colors, logo, etc.)
2. Set up a custom domain
3. Configure monitoring and alerts
4. Plan for scaling as needed

## Support

- Full deployment guide: See `MANUS_DEPLOYMENT.md`
- Implementation details: See `README.md`
- Manus documentation: https://docs.manus.im

---

**Congratulations!** Your Admin Doctor Task Manager is now live on Manus! 🚀
