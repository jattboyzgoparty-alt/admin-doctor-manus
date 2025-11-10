# Admin Doctor Task Manager PWA

A Progressive Web Application for administrative doctors to manage, complete, and monitor administrative tasks with offline support, local storage, and advanced features.

## Features

### Core Functionality
- **User Authentication**: Secure login and registration system with JWT tokens
- **Task Management**: Create, read, update, and delete tasks with rich descriptions
- **Urgency Levels**: Color-coded urgency system (Green, Yellow, Orange)
- **Task Tagging**: Categorize tasks with predefined and custom tags
- **File Attachments**: Upload and manage images, PDFs, and documents within tasks
- **Task Sharing**: Share tasks with other users with permission controls

### Dashboard & Views
- **Calendar View**: Visual calendar showing tasks by due date
- **List View**: Comprehensive task list with filtering and sorting
- **Task Filtering**: Filter by urgency, tags, and completion status
- **Task Details**: Full task editing and management interface

### Accessibility & Theming
- **Dark/Light Mode**: Toggle between dark and light themes with persistence
- **Font Size Options**: Three font size levels for accessibility
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **High Contrast**: Accessible color schemes for better readability

### PWA Features
- **Offline Support**: Service worker enables offline functionality
- **Local Storage**: IndexedDB for local data persistence
- **Installable**: Install as a native app on iOS and Android
- **Background Sync**: Automatic synchronization when connection is restored
- **Push Notifications**: Optional push notification support

## Tech Stack

### Backend
- **Framework**: Express.js with TypeScript
- **Database**: SQLite with Drizzle ORM
- **Authentication**: JWT with bcrypt password hashing
- **API**: RESTful API with CORS support

### Frontend
- **Framework**: React 19 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS 4 with dark mode
- **State Management**: Zustand
- **Local Storage**: IndexedDB with idb library
- **UI Components**: Lucide React icons
- **Routing**: React Router v7

## Installation

### Prerequisites
- Node.js 18+ and pnpm

### Setup

1. **Clone and install dependencies**
   ```bash
   cd admin_doctor_pwa
   pnpm install
   ```

2. **Configure environment**
   ```bash
   cp .env.example .env
   ```
   Update `.env` with your configuration:
   ```
   DATABASE_URL=file:./db.sqlite
   JWT_SECRET=your_secure_secret_key
   PORT=3000
   NODE_ENV=development
   ```

3. **Initialize database**
   ```bash
   pnpm run db:push
   ```

4. **Start development servers**
   ```bash
   pnpm run dev
   ```
   - Backend runs on `http://localhost:3000`
   - Frontend runs on `http://localhost:5173`

## Development

### Available Scripts

```bash
# Start both frontend and backend
pnpm run dev

# Start only backend
pnpm run server:dev

# Start only frontend
pnpm run client:dev

# Build for production
pnpm run build

# Preview production build
pnpm run preview

# Database operations
pnpm run db:push      # Generate and migrate database
pnpm run db:studio    # Open Drizzle Studio
```

## Project Structure

```
admin_doctor_pwa/
├── server/                    # Backend code
│   ├── db/
│   │   ├── schema.ts         # Database schema
│   │   └── index.ts          # Database connection
│   ├── routes/               # API routes
│   │   ├── auth.ts
│   │   ├── tasks.ts
│   │   ├── tags.ts
│   │   └── attachments.ts
│   ├── middleware/           # Express middleware
│   ├── utils/                # Utility functions
│   └── index.ts              # Server entry point
├── src/                       # Frontend code
│   ├── components/           # Reusable components
│   ├── pages/                # Page components
│   ├── store/                # Zustand stores
│   ├── utils/                # Utility functions
│   ├── App.tsx               # Main app component
│   ├── main.tsx              # Entry point
│   └── index.css             # Global styles
├── public/                    # Static assets
│   ├── manifest.json         # PWA manifest
│   └── sw.js                 # Service worker
├── index.html                # HTML entry point
├── vite.config.ts            # Vite configuration
├── tailwind.config.js        # Tailwind configuration
└── tsconfig.json             # TypeScript configuration
```

## API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `GET /auth/me` - Get current user

### Tasks
- `GET /tasks` - Get all tasks
- `GET /tasks/:id` - Get single task
- `POST /tasks` - Create task
- `PUT /tasks/:id` - Update task
- `DELETE /tasks/:id` - Delete task

### Tags
- `GET /tags` - Get all tags
- `POST /tags` - Create tag
- `PUT /tags/:id` - Update tag
- `DELETE /tags/:id` - Delete tag

### Attachments
- `POST /attachments/:taskId` - Upload attachment
- `GET /attachments/:taskId/:attachmentId` - Get attachment
- `DELETE /attachments/:taskId/:attachmentId` - Delete attachment

## Database Schema

### Users
- `id`: Primary key
- `email`: Unique email address
- `password`: Hashed password
- `firstName`: User's first name
- `lastName`: User's last name
- `createdAt`: Creation timestamp
- `updatedAt`: Last update timestamp

### Tasks
- `id`: Primary key
- `userId`: Foreign key to users
- `title`: Task title
- `description`: Task description
- `urgency`: Urgency level (green, yellow, orange)
- `dueDate`: Due date timestamp
- `completed`: Completion status
- `createdAt`: Creation timestamp
- `updatedAt`: Last update timestamp

### Tags
- `id`: Primary key
- `userId`: Foreign key to users
- `name`: Tag name
- `color`: Tag color
- `createdAt`: Creation timestamp

### Attachments
- `id`: Primary key
- `taskId`: Foreign key to tasks
- `fileName`: File name
- `fileType`: MIME type
- `fileSize`: File size in bytes
- `fileData`: Base64 encoded file data
- `createdAt`: Creation timestamp

## Usage

### Creating a Task
1. Click "New Task" button
2. Fill in task details (title required)
3. Select urgency level
4. Add due date (optional)
5. Select tags for categorization
6. Click "Create Task"

### Managing Tasks
- **View**: Click on any task to see full details
- **Edit**: Click "Edit" button on task detail page
- **Complete**: Check the circle icon next to task title
- **Delete**: Click trash icon (appears on hover)
- **Filter**: Use the filter panel to narrow down tasks

### Uploading Files
1. Open task details
2. Scroll to "Attachments" section
3. Click upload area or drag and drop files
4. Supported formats: images, PDFs, documents

### Sharing Tasks
1. Open task details
2. Use the share button to share with other users
3. Control permissions (view/edit)

### Theming
1. Go to Settings
2. Select preferred theme (Light/Dark)
3. Choose font size (Small/Medium/Large)
4. Settings are automatically saved

## Offline Support

The app uses Service Workers to provide offline functionality:
- Cached static assets load instantly
- API requests are cached and synced when online
- IndexedDB stores all task data locally
- Background sync queues changes while offline

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Optimized bundle size with code splitting
- Lazy loading of components
- Efficient database queries with indexing
- Service worker caching strategy
- Responsive images and assets

## Security

- JWT token-based authentication
- Password hashing with bcrypt
- CORS protection
- Input validation on backend
- Secure cookie handling

## Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues or questions, please create an issue in the repository.

## Roadmap

- [ ] Real-time collaboration features
- [ ] Advanced reporting and analytics
- [ ] Email notifications
- [ ] Mobile app versions
- [ ] Integration with calendar services
- [ ] Advanced search and filtering
- [ ] Task templates
- [ ] Team management features
