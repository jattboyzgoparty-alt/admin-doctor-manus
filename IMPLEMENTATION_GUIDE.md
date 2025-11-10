# Admin Doctor Task Manager PWA - Implementation Guide

## Project Overview

This is a complete Progressive Web Application (PWA) for administrative doctors to manage and monitor administrative tasks. The application features a modern, responsive interface with offline support, local data storage, and comprehensive task management capabilities.

## Architecture

### Technology Stack

**Backend:**
- Express.js - Web framework
- SQLite - Database with Drizzle ORM
- JWT - Authentication
- bcryptjs - Password hashing
- CORS - Cross-origin support

**Frontend:**
- React 19 - UI framework
- TypeScript - Type safety
- Vite - Build tool
- Tailwind CSS 4 - Styling
- Zustand - State management
- IndexedDB - Local storage
- React Router - Navigation

## Project Structure

```
admin_doctor_pwa/
├── server/
│   ├── db/
│   │   ├── schema.ts          # Database schema definitions
│   │   ├── index.ts           # Database connection
│   │   └── migrations/        # Database migrations
│   ├── routes/
│   │   ├── auth.ts            # Authentication endpoints
│   │   ├── tasks.ts           # Task CRUD endpoints
│   │   ├── tags.ts            # Tag management endpoints
│   │   └── attachments.ts     # File attachment endpoints
│   ├── middleware/
│   │   └── auth.ts            # JWT authentication middleware
│   ├── utils/
│   │   └── auth.ts            # Auth utilities (hashing, tokens)
│   └── index.ts               # Server entry point
├── src/
│   ├── components/
│   │   ├── CreateTaskModal.tsx    # Task creation modal
│   │   ├── TaskCard.tsx           # Task display component
│   │   ├── TaskFilter.tsx         # Filter sidebar
│   │   ├── CalendarView.tsx       # Calendar component
│   │   └── FileAttachment.tsx     # File management
│   ├── pages/
│   │   ├── LoginPage.tsx          # Login page
│   │   ├── RegisterPage.tsx       # Registration page
│   │   ├── DashboardPage.tsx      # Main dashboard
│   │   ├── TaskDetailPage.tsx     # Task details
│   │   └── SettingsPage.tsx       # Settings page
│   ├── store/
│   │   ├── authStore.ts          # Auth state (Zustand)
│   │   ├── taskStore.ts          # Task state (Zustand)
│   │   └── themeStore.ts         # Theme state (Zustand)
│   ├── utils/
│   │   ├── api.ts                # API client
│   │   ├── db.ts                 # IndexedDB utilities
│   │   └── sw.ts                 # Service worker utilities
│   ├── const.ts                  # Constants
│   ├── App.tsx                   # Main app component
│   ├── main.tsx                  # Entry point
│   └── index.css                 # Global styles
├── public/
│   ├── manifest.json             # PWA manifest
│   └── sw.js                     # Service worker
├── index.html                    # HTML template
├── vite.config.ts                # Vite configuration
├── tailwind.config.js            # Tailwind configuration
├── tsconfig.json                 # TypeScript configuration
├── drizzle.config.ts             # Drizzle ORM configuration
├── package.json                  # Dependencies
├── .env                          # Environment variables
├── .env.example                  # Environment template
├── README.md                     # Project documentation
└── todo.md                       # Development checklist
```

## Getting Started

### Installation Steps

1. **Install dependencies**
   ```bash
   cd admin_doctor_pwa
   pnpm install
   ```

2. **Setup environment**
   ```bash
   cp .env.example .env
   ```

3. **Initialize database**
   ```bash
   pnpm run db:push
   ```

4. **Start development**
   ```bash
   pnpm run dev
   ```

The application will be available at:
- Frontend: http://localhost:5173
- Backend: http://localhost:3000

## Key Features Implementation

### 1. User Authentication

**Files:** `server/routes/auth.ts`, `src/pages/LoginPage.tsx`, `src/pages/RegisterPage.tsx`

- Secure registration with password hashing
- JWT-based login system
- Token persistence in local storage
- Automatic logout on token expiration

**API Endpoints:**
- `POST /auth/register` - Create new account
- `POST /auth/login` - Login user
- `GET /auth/me` - Get current user info

### 2. Task Management

**Files:** `server/routes/tasks.ts`, `src/components/CreateTaskModal.tsx`, `src/pages/TaskDetailPage.tsx`

**Features:**
- Create tasks with title, description, urgency level, and due date
- Edit existing tasks
- Mark tasks as complete
- Delete tasks
- Automatic sorting by urgency and due date

**Urgency Levels:**
- Green (Low priority)
- Yellow (Medium priority)
- Orange (High priority)

### 3. Task Tagging System

**Files:** `server/routes/tags.ts`, `src/components/TaskFilter.tsx`

**Predefined Tags:**
- Employee Pay
- Complaints
- Clinical
- Court Case
- Field Task
- Repair
- Upgradation
- Pending Dues
- Other

**Features:**
- Create custom tags
- Assign multiple tags to tasks
- Filter tasks by tags
- Color-coded tag display

### 4. File Attachments

**Files:** `server/routes/attachments.ts`, `src/components/FileAttachment.tsx`

**Supported Formats:**
- Images (PNG, JPG, GIF, etc.)
- PDFs
- Documents (DOCX, XLSX, etc.)

**Features:**
- Upload files to tasks
- Download files
- Delete attachments
- Share files via native share API
- File size display
- File type icons

### 5. Dashboard & Views

**Files:** `src/pages/DashboardPage.tsx`, `src/components/CalendarView.tsx`, `src/components/TaskFilter.tsx`

**Views:**
- **List View:** All tasks with filtering and sorting
- **Calendar View:** Visual calendar with task indicators
- **Filter Panel:** Filter by urgency, tags, and completion status

**Features:**
- Real-time task updates
- Quick task completion toggle
- Inline task deletion
- Task count display

### 6. Theming & Accessibility

**Files:** `src/store/themeStore.ts`, `src/pages/SettingsPage.tsx`, `src/index.css`

**Theme Options:**
- Light mode (default)
- Dark mode with optimized colors

**Font Sizes:**
- Small (14px)
- Medium (16px - default)
- Large (18px)

**Accessibility Features:**
- High contrast colors
- Keyboard navigation support
- Focus indicators
- Semantic HTML
- ARIA labels where needed

### 7. Local Storage & Offline Support

**Files:** `src/utils/db.ts`, `public/sw.js`, `src/utils/sw.ts`

**IndexedDB Structure:**
- `tasks` - Local task storage
- `tags` - Local tag storage
- `attachments` - Local file storage
- `syncQueue` - Pending changes queue

**Service Worker Features:**
- Offline page caching
- API response caching
- Background sync for offline changes
- Automatic sync on reconnection

### 8. PWA Installation

**Files:** `public/manifest.json`, `index.html`

**Features:**
- Install as native app on iOS and Android
- Custom app icon and splash screen
- Standalone mode (no browser UI)
- App shortcuts
- Theme color customization

## Database Schema

### Users Table
```sql
CREATE TABLE users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  firstName TEXT NOT NULL,
  lastName TEXT NOT NULL,
  createdAt INTEGER NOT NULL,
  updatedAt INTEGER NOT NULL
);
```

### Tasks Table
```sql
CREATE TABLE tasks (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  urgency TEXT NOT NULL,
  dueDate INTEGER,
  completed INTEGER NOT NULL,
  createdAt INTEGER NOT NULL,
  updatedAt INTEGER NOT NULL
);
```

### Tags Table
```sql
CREATE TABLE tags (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  name TEXT NOT NULL,
  color TEXT NOT NULL,
  createdAt INTEGER NOT NULL
);
```

### Task Tags Junction Table
```sql
CREATE TABLE task_tags (
  taskId TEXT NOT NULL,
  tagId TEXT NOT NULL,
  PRIMARY KEY (taskId, tagId)
);
```

### Attachments Table
```sql
CREATE TABLE attachments (
  id TEXT PRIMARY KEY,
  taskId TEXT NOT NULL,
  fileName TEXT NOT NULL,
  fileType TEXT NOT NULL,
  fileSize INTEGER NOT NULL,
  fileData TEXT NOT NULL,
  createdAt INTEGER NOT NULL
);
```

## API Documentation

### Authentication Endpoints

**Register User**
```
POST /auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe"
}

Response: { token, user }
```

**Login User**
```
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}

Response: { token, user }
```

**Get Current User**
```
GET /auth/me
Authorization: Bearer <token>

Response: { id, email, firstName, lastName }
```

### Task Endpoints

**Get All Tasks**
```
GET /tasks
Authorization: Bearer <token>

Response: [{ id, title, description, urgency, dueDate, completed, tags, attachments }]
```

**Get Single Task**
```
GET /tasks/:id
Authorization: Bearer <token>

Response: { id, title, description, urgency, dueDate, completed, tags, attachments }
```

**Create Task**
```
POST /tasks
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Task title",
  "description": "Task description",
  "urgency": "green|yellow|orange",
  "dueDate": 1234567890,
  "tagIds": ["tag1", "tag2"]
}

Response: { id, message }
```

**Update Task**
```
PUT /tasks/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Updated title",
  "description": "Updated description",
  "urgency": "yellow",
  "dueDate": 1234567890,
  "completed": true,
  "tagIds": ["tag1"]
}

Response: { message }
```

**Delete Task**
```
DELETE /tasks/:id
Authorization: Bearer <token>

Response: { message }
```

### Tag Endpoints

**Get All Tags**
```
GET /tags
Authorization: Bearer <token>

Response: [{ id, name, color, createdAt }]
```

**Create Tag**
```
POST /tags
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Tag name",
  "color": "#3b82f6"
}

Response: { id, name, color }
```

**Update Tag**
```
PUT /tags/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Updated name",
  "color": "#f59e0b"
}

Response: { message }
```

**Delete Tag**
```
DELETE /tags/:id
Authorization: Bearer <token>

Response: { message }
```

### Attachment Endpoints

**Upload Attachment**
```
POST /attachments/:taskId
Authorization: Bearer <token>
Content-Type: application/json

{
  "fileName": "document.pdf",
  "fileType": "application/pdf",
  "fileData": "base64-encoded-data"
}

Response: { id, fileName, fileType, fileSize }
```

**Download Attachment**
```
GET /attachments/:taskId/:attachmentId
Authorization: Bearer <token>

Response: { id, fileName, fileType, fileSize, fileData }
```

**Delete Attachment**
```
DELETE /attachments/:taskId/:attachmentId
Authorization: Bearer <token>

Response: { message }
```

## Development Workflow

### Running the Application

**Development Mode (with hot reload):**
```bash
pnpm run dev
```

**Frontend Only:**
```bash
pnpm run client:dev
```

**Backend Only:**
```bash
pnpm run server:dev
```

### Building for Production

```bash
pnpm run build
```

This creates optimized bundles in the `dist` directory.

### Database Management

**Generate migrations:**
```bash
pnpm run db:push
```

**Open Drizzle Studio (visual database editor):**
```bash
pnpm run db:studio
```

## Testing Checklist

- [ ] User registration and login
- [ ] Create, edit, delete tasks
- [ ] Mark tasks as complete
- [ ] Filter tasks by urgency
- [ ] Filter tasks by tags
- [ ] Upload and download files
- [ ] Share files via native API
- [ ] Switch themes (light/dark)
- [ ] Change font sizes
- [ ] Calendar view navigation
- [ ] Offline functionality
- [ ] Service worker caching
- [ ] Background sync
- [ ] Mobile responsiveness

## Deployment Considerations

1. **Environment Variables:**
   - Set `JWT_SECRET` to a strong random value
   - Configure `DATABASE_URL` for production database
   - Set `NODE_ENV=production`

2. **Security:**
   - Use HTTPS in production
   - Enable CORS for your domain
   - Implement rate limiting
   - Add input validation

3. **Performance:**
   - Enable gzip compression
   - Use CDN for static assets
   - Implement caching headers
   - Monitor database performance

4. **Monitoring:**
   - Set up error logging
   - Monitor API response times
   - Track user engagement
   - Monitor service worker health

## Troubleshooting

### Service Worker Not Registering
- Clear browser cache
- Check browser console for errors
- Ensure HTTPS in production
- Verify manifest.json is accessible

### Database Errors
- Check database file permissions
- Ensure DATABASE_URL is correct
- Run `pnpm run db:push` to initialize
- Check SQLite version compatibility

### API Connection Issues
- Verify backend is running on correct port
- Check CORS configuration
- Verify JWT tokens are being sent
- Check network tab in browser DevTools

## Future Enhancements

- Real-time collaboration with WebSockets
- Advanced reporting and analytics
- Email notifications
- Integration with calendar services
- Mobile app versions
- Task templates
- Team management features
- Advanced search capabilities

## Support & Maintenance

For issues or questions:
1. Check the README.md for common solutions
2. Review the API documentation
3. Check browser console for errors
4. Verify environment configuration

## License

MIT License - Feel free to use and modify for your needs.
