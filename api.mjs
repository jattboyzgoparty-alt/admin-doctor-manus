import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();

// Middleware
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use(cors());

// Import routes dynamically
let authRoutes, taskRoutes, tagRoutes, attachmentRoutes;

try {
  const authModule = await import('../../server/routes/auth.ts');
  const tasksModule = await import('../../server/routes/tasks.ts');
  const tagsModule = await import('../../server/routes/tags.ts');
  const attachmentsModule = await import('../../server/routes/attachments.ts');
  
  authRoutes = authModule.default;
  taskRoutes = tasksModule.default;
  tagRoutes = tagsModule.default;
  attachmentRoutes = attachmentsModule.default;
} catch (error) {
  console.error('Error importing routes:', error);
}

// Routes
if (authRoutes) app.use('/auth', authRoutes);
if (taskRoutes) app.use('/tasks', taskRoutes);
if (tagRoutes) app.use('/tags', tagRoutes);
if (attachmentRoutes) app.use('/attachments', attachmentRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// Error handling
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

export const handler = async (event, context) => {
  // Handle CORS preflight
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      },
      body: '',
    };
  }

  return new Promise((resolve) => {
    const req = {
      method: event.httpMethod,
      url: event.path.replace('/.netlify/functions/api', ''),
      headers: event.headers,
      body: event.body ? JSON.parse(event.body) : {},
      query: event.queryStringParameters || {},
    };

    let responseBody = '';
    let statusCode = 200;
    const headers = {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    };

    const res = {
      statusCode: 200,
      headers,
      body: '',
      status: function(code) {
        statusCode = code;
        return this;
      },
      json: function(data) {
        responseBody = JSON.stringify(data);
        return this;
      },
      send: function(data) {
        responseBody = typeof data === 'string' ? data : JSON.stringify(data);
        return this;
      },
      end: function() {
        resolve({
          statusCode,
          headers,
          body: responseBody,
        });
      },
    };

    try {
      app(req, res);
      
      // Timeout after 5 seconds
      setTimeout(() => {
        if (!responseBody) {
          resolve({
            statusCode: 504,
            headers,
            body: JSON.stringify({ error: 'Gateway timeout' }),
          });
        }
      }, 5000);
    } catch (error) {
      console.error('Handler error:', error);
      resolve({
        statusCode: 500,
        headers,
        body: JSON.stringify({ error: 'Internal server error' }),
      });
    }
  });
};
