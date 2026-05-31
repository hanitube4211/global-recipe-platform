import express from 'express';
import cors from 'cors';
import { env } from './config/env';
import { pool } from './config/database';
import { connectRedis } from './config/redis';
import { errorHandler, asyncHandler } from './middleware/errorHandler';
import { optionalAuthMiddleware } from './middleware/auth';

const app = express();

app.use(cors({ origin: env.CORS_ORIGIN }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(optionalAuthMiddleware);

// Health check endpoint
app.get('/health', asyncHandler(async (req, res) => {
  const dbResult = await pool.query('SELECT NOW()');
  res.json({
    status: 'healthy',
    timestamp: new Date(),
    database: dbResult.rows[0],
  });
}));

// API v1 routes (to be implemented)
app.use('/api/v1/recipes', (req, res) => {
  res.json({ message: 'Recipes endpoint' });
});

app.use('/api/v1/cuisines', (req, res) => {
  res.json({ message: 'Cuisines endpoint' });
});

app.use('/api/v1/dietary-tags', (req, res) => {
  res.json({ message: 'Dietary tags endpoint' });
});

app.use('/api/v1/occasions', (req, res) => {
  res.json({ message: 'Occasions endpoint' });
});

app.use('/api/v1/auth', (req, res) => {
  res.json({ message: 'Auth endpoint' });
});

app.use('/api/v1/users', (req, res) => {
  res.json({ message: 'Users endpoint' });
});

app.use('/api/v1/reviews', (req, res) => {
  res.json({ message: 'Reviews endpoint' });
});

app.use('/api/v1/collections', (req, res) => {
  res.json({ message: 'Collections endpoint' });
});

app.use('/api/v1/blog', (req, res) => {
  res.json({ message: 'Blog endpoint' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// Error handling middleware
app.use(errorHandler);

async function startServer() {
  try {
    await pool.query('SELECT NOW()');
    console.log('✓ Database connection established');

    await connectRedis();
    console.log('✓ Redis connection established');

    app.listen(env.PORT, () => {
      console.log(`Server running on http://localhost:${env.PORT}`);
      console.log(`Environment: ${env.NODE_ENV}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();
