import express from 'express';
import cors from 'cors';
import { env } from './config/env';
import { pool } from './config/database';
import { connectRedis } from './config/redis';
import { errorHandler, asyncHandler } from './middleware/errorHandler';
import { optionalAuthMiddleware } from './middleware/auth';

// Import routes
import recipesRouter from './routes/recipes';
import categoriesRouter from './routes/categories';
import authRouter from './routes/auth';
import usersRouter from './routes/users';
import reviewsRouter from './routes/reviews';
import collectionsRouter from './routes/collections';
import blogRouter from './routes/blog';

const app = express();

// Middleware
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

// API v1 routes
app.use('/api/v1/recipes', recipesRouter);
app.use('/api/v1/categories', categoriesRouter);
app.use('/api/v1/cuisines', (req, res) => {
  res.redirect('/api/v1/categories/cuisines');
});
app.use('/api/v1/dietary-tags', (req, res) => {
  res.redirect('/api/v1/categories/dietary-tags');
});
app.use('/api/v1/occasions', (req, res) => {
  res.redirect('/api/v1/categories/occasions');
});
app.use('/api/v1/auth', authRouter);
app.use('/api/v1/users', usersRouter);
app.use('/api/v1/reviews', reviewsRouter);
app.use('/api/v1/collections', collectionsRouter);
app.use('/api/v1/blog', blogRouter);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, error: 'Endpoint not found' });
});

// Error handling middleware
app.use(errorHandler);

async function startServer() {
  try {
    // Test database connection
    const dbResult = await pool.query('SELECT NOW()');
    console.log('✓ Database connection established');

    // Test Redis connection
    await connectRedis();
    console.log('✓ Redis connection established');

    // Start server
    app.listen(env.PORT, () => {
      console.log(`\n🚀 Server running on http://localhost:${env.PORT}`);
      console.log(`📚 API Documentation:`);
      console.log(`   Recipes:      GET  /api/v1/recipes`);
      console.log(`   Categories:   GET  /api/v1/categories/cuisines`);
      console.log(`   Auth:         POST /api/v1/auth/login`);
      console.log(`   Users:        GET  /api/v1/users/:userId`);
      console.log(`   Reviews:      GET  /api/v1/reviews/recipe/:recipeId`);
      console.log(`   Collections:  GET  /api/v1/collections/user/:userId`);
      console.log(`   Blog:         GET  /api/v1/blog`);
      console.log(`   Health:       GET  /health`);
      console.log(`\n📖 Environment: ${env.NODE_ENV}`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}

startServer();
