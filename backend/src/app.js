const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const { globalLimiter } = require('./middleware/rateLimiter');
const { errorHandler, notFoundHandler } = require('./middleware/errorHandler');
const { setupSwagger } = require('./config/swagger');

// Route imports
const authRouter = require('./modules/auth/auth.router');
const usersRouter = require('./modules/users/users.router');
const disabilitiesRouter = require('./modules/disabilities/disabilities.router');
const exercisesRouter = require('./modules/exercises/exercises.router');
const workoutsRouter = require('./modules/workouts/workouts.router');
const nutritionRouter = require('./modules/nutrition/nutrition.router');
const recoveryRouter = require('./modules/recovery/recovery.router');
const progressRouter = require('./modules/progress/progress.router');

function createApp() {
  const app = express();

  // Security & parsing
  app.use(helmet());
  app.use(cors({ origin: process.env.FRONTEND_URL || '*', credentials: true }));
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true }));

  // Logging
  if (process.env.NODE_ENV !== 'test') {
    app.use(morgan('short'));
  }

  // Rate limiting
  app.use(globalLimiter);

  // Swagger docs
  setupSwagger(app);

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ success: true, message: 'AbilityFit API is running', timestamp: new Date().toISOString() });
  });

  // API routes
  app.use('/api/auth', authRouter);
  app.use('/api/users', usersRouter);
  app.use('/api/disability-profiles', disabilitiesRouter);
  app.use('/api/exercises', exercisesRouter);
  app.use('/api/workouts', workoutsRouter);
  app.use('/api/nutrition', nutritionRouter);
  app.use('/api/recovery', recoveryRouter);
  app.use('/api/progress', progressRouter);

  // Error handling
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

module.exports = { createApp };
