# Deploying Admin Doctor Task Manager to Manus

This guide explains how to deploy the Admin Doctor Task Manager PWA to the Manus platform with full-stack architecture and Manus database features.

## Overview

The Admin Doctor Task Manager is a complete full-stack application that includes:

- **Frontend:** React 19 with TypeScript, Tailwind CSS, and Zustand state management
- **Backend:** Express.js REST API with JWT authentication
- **Database:** Manus-managed PostgreSQL database
- **Features:** Task management, file attachments, calendar views, dark/light themes, offline support

## Prerequisites

- Manus account (https://manus.im)
- Git repository (GitHub, GitLab, or Bitbucket)
- Node.js 18+ and pnpm installed locally

## Project Structure

```
admin_doctor_manus/
├── src/                          # Frontend React application
│   ├── components/               # Reusable UI components
│   ├── pages/                    # Page components
│   ├── store/                    # Zustand state management
│   ├── utils/                    # Utility functions
│   ├── App.tsx                   # Main app component
│   ├── main.tsx                  # Entry point
│   └── index.css                 # Global styles
├── server/                       # Backend Express.js server
│   ├── db/                       # Database schema and connection
│   ├── routes/                   # API routes
│   ├── middleware/               # Express middleware
│   ├── utils/                    # Server utilities
│   └── index.ts                  # Server entry point
├── public/                       # Static assets
│   ├── manifest.json             # PWA manifest
│   └── sw.js                     # Service worker
├── index.html                    # HTML template
├── vite.config.ts                # Vite configuration
├── tsconfig.json                 # TypeScript config
├── tailwind.config.js            # Tailwind CSS config
├── package.json                  # Dependencies
└── .env.manus                    # Manus environment config
```

## Step 1: Prepare Your Repository

### Initialize Git (if not already done)

```bash
cd /home/ubuntu/admin_doctor_manus
git init
git add .
git commit -m "Initial commit: Admin Doctor Task Manager for Manus"
```

### Create GitHub Repository

1. Go to https://github.com/new
2. Create a new repository (e.g., `admin-doctor-manus`)
3. Push your local repository:

```bash
git remote add origin https://github.com/YOUR_USERNAME/admin-doctor-manus.git
git branch -M main
git push -u origin main
```

## Step 2: Connect to Manus

### 1. Log in to Manus Dashboard

Visit https://manus.im and log in to your account.

### 2. Create New Web Project

- Click "Create New Project" or "New Web App"
- Select "Connect from Git"
- Choose your Git provider (GitHub, GitLab, or Bitbucket)
- Authorize Manus to access your repositories
- Select the `admin-doctor-manus` repository

### 3. Configure Project Settings

**Basic Configuration:**
- **Project Name:** Admin Doctor Task Manager
- **Framework:** Node.js/React
- **Build Command:** `pnpm run build`
- **Start Command:** `pnpm run dev` (for development) or `node server/index.ts` (for production)
- **Root Directory:** `/` (or leave blank)

**Environment Variables:**
Set the following in Manus dashboard:

```
NODE_ENV=production
JWT_SECRET=<generate a strong random string>
DATABASE_URL=<Manus will provide this>
VITE_API_URL=/api
APP_NAME=Admin Doctor Task Manager
```

### 4. Configure Database

Manus provides built-in PostgreSQL database support:

1. In Manus dashboard, go to "Database" section
2. Create a new PostgreSQL database
3. Copy the connection string
4. Set `DATABASE_URL` environment variable with the connection string

### 5. Deploy

Click the "Deploy" button in Manus dashboard. The application will:

1. Clone your repository
2. Install dependencies (`pnpm install`)
3. Build the frontend (`pnpm run build`)
4. Initialize the database schema
5. Start the server

## Step 3: Post-Deployment Configuration

### Initialize Database Schema

After deployment, initialize the database:

```bash
# Via Manus dashboard terminal or SSH
pnpm run db:push
```

This will create all necessary tables:
- `users` - User accounts and authentication
- `tasks` - Task records with urgency and completion status
- `tags` - Task categorization tags
- `task_tags` - Many-to-many relationship between tasks and tags
- `attachments` - File attachments for tasks

### Create First User Account

1. Visit your deployed application URL
2. Click "Register"
3. Create your account with email and password
4. Log in and start using the app

## Features Overview

### Task Management
- Create tasks with title, description, and due dates
- Set urgency levels (Green, Yellow, Orange)
- Assign multiple tags for categorization
- Mark tasks as complete
- Delete tasks

### File Attachments
- Upload images, PDFs, and documents
- Download files from tasks
- Share files via native share API
- Automatic file type detection

### Views & Filtering
- List view with all tasks
- Calendar view showing tasks by due date
- Filter by urgency level
- Filter by tags
- Filter by completion status

### Theming & Accessibility
- Dark and light theme modes
- Three font size options (Small, Medium, Large)
- High contrast colors for readability
- Keyboard navigation support
- Responsive design for all devices

### PWA Features
- Install as native app on iOS and Android
- Offline support with service worker
- Local data caching
- Background synchronization
- Push notifications (optional)

## API Endpoints

### Authentication
```
POST   /auth/register          # Register new user
POST   /auth/login             # Login user
GET    /auth/me                # Get current user
```

### Tasks
```
GET    /tasks                  # Get all tasks
GET    /tasks/:id              # Get single task
POST   /tasks                  # Create task
PUT    /tasks/:id              # Update task
DELETE /tasks/:id              # Delete task
```

### Tags
```
GET    /tags                   # Get all tags
POST   /tags                   # Create tag
PUT    /tags/:id               # Update tag
DELETE /tags/:id               # Delete tag
```

### Attachments
```
POST   /attachments/:taskId    # Upload file
GET    /attachments/:taskId/:id # Download file
DELETE /attachments/:taskId/:id # Delete file
```

## Environment Variables Reference

| Variable | Description | Example |
|----------|-------------|---------|
| `NODE_ENV` | Environment mode | `production` |
| `JWT_SECRET` | Secret for JWT tokens | `your_secret_key_here` |
| `DATABASE_URL` | Database connection string | `postgresql://...` |
| `VITE_API_URL` | Frontend API URL | `/api` |
| `APP_NAME` | Application name | `Admin Doctor` |

## Database Schema

### Users Table
```sql
CREATE TABLE users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  firstName TEXT NOT NULL,
  lastName TEXT NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Tasks Table
```sql
CREATE TABLE tasks (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL REFERENCES users(id),
  title TEXT NOT NULL,
  description TEXT,
  urgency TEXT NOT NULL,
  dueDate TIMESTAMP,
  completed BOOLEAN DEFAULT FALSE,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Tags Table
```sql
CREATE TABLE tags (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL REFERENCES users(id),
  name TEXT NOT NULL,
  color TEXT NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Task Tags Junction Table
```sql
CREATE TABLE task_tags (
  taskId TEXT NOT NULL REFERENCES tasks(id),
  tagId TEXT NOT NULL REFERENCES tags(id),
  PRIMARY KEY (taskId, tagId)
);
```

### Attachments Table
```sql
CREATE TABLE attachments (
  id TEXT PRIMARY KEY,
  taskId TEXT NOT NULL REFERENCES tasks(id),
  fileName TEXT NOT NULL,
  fileType TEXT NOT NULL,
  fileSize INTEGER NOT NULL,
  fileData TEXT NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Monitoring & Maintenance

### Check Deployment Status
- Go to Manus dashboard → Deployments
- View build logs and deployment history
- Monitor application health

### View Database
- Manus provides a database management interface
- View tables, run queries, manage data
- Export/backup data as needed

### Monitor Performance
- Check application logs in Manus dashboard
- Monitor API response times
- Track database performance

### Update Application
- Push changes to your Git repository
- Manus will automatically redeploy
- Or manually trigger deployment from dashboard

## Troubleshooting

### Build Fails
**Error: "pnpm: command not found"**
- Solution: Ensure Node.js version is 18+
- Check Manus build logs for details

**Error: "Module not found"**
- Solution: Ensure all dependencies are in `package.json`
- Run `pnpm install` locally and commit changes

### Database Connection Issues
**Error: "Cannot connect to database"**
- Solution: Verify `DATABASE_URL` is correct
- Check database credentials in Manus dashboard
- Ensure database is running

### API Errors
**Error: "404 Not Found"**
- Solution: Verify API routes are correctly configured
- Check that backend server is running
- Review Manus application logs

**Error: "401 Unauthorized"**
- Solution: Verify JWT_SECRET is set correctly
- Check authentication token in browser storage
- Review token expiration settings

### Frontend Not Loading
**Error: "Cannot GET /"**
- Solution: Ensure frontend build completed successfully
- Check Manus build logs
- Verify `index.html` exists in dist folder

## Performance Optimization

1. **Enable Caching**
   - Manus automatically caches static assets
   - Service worker provides additional caching

2. **Optimize Images**
   - Compress images before uploading
   - Use modern formats (WebP)

3. **Database Optimization**
   - Add indexes to frequently queried columns
   - Monitor slow queries in Manus dashboard

4. **Monitor Metrics**
   - Check Core Web Vitals
   - Monitor API response times
   - Track database query performance

## Scaling Considerations

As your user base grows:

1. **Database Scaling**
   - Manus handles automatic scaling
   - Monitor database performance metrics
   - Consider read replicas for high traffic

2. **Caching Strategy**
   - Implement Redis caching (if available)
   - Cache frequently accessed data
   - Reduce database load

3. **Load Balancing**
   - Manus automatically load balances
   - Monitor server resources
   - Scale horizontally as needed

## Security Best Practices

1. **Environment Variables**
   - Never commit sensitive data to Git
   - Use Manus dashboard to manage secrets
   - Rotate JWT_SECRET periodically

2. **HTTPS**
   - Manus provides automatic HTTPS
   - All traffic is encrypted

3. **Database Security**
   - Use strong database passwords
   - Enable SSL connections
   - Regular backups

4. **API Security**
   - All endpoints require JWT authentication
   - Implement rate limiting
   - Validate all inputs

## Backup & Recovery

### Automatic Backups
- Manus provides automatic database backups
- Configure backup retention in dashboard
- Access backup history

### Manual Backup
```bash
# Export database
pg_dump $DATABASE_URL > backup.sql

# Restore from backup
psql $DATABASE_URL < backup.sql
```

## Support & Resources

- **Manus Documentation:** https://docs.manus.im
- **Manus Support:** https://support.manus.im
- **Express.js Guide:** https://expressjs.com
- **React Documentation:** https://react.dev
- **Drizzle ORM:** https://orm.drizzle.team

## Next Steps

1. Deploy to Manus following this guide
2. Test all features in production
3. Set up custom domain (if needed)
4. Configure monitoring and alerts
5. Plan for scaling and optimization

## Rollback

If you need to rollback to a previous version:

1. Go to Manus dashboard → Deployments
2. Find the previous deployment
3. Click "Rollback" or "Redeploy"
4. Application will be restored to that version

---

**Congratulations!** Your Admin Doctor Task Manager is now deployed on Manus! 🚀

For additional help, contact Manus support or refer to the project documentation.
