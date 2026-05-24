const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();
 
const authRoutes = require('./routes/auth.routes');
const classRoutes = require('./routes/class.routes');
const workoutRoutes = require('./routes/workout.routes');
const progressRoutes = require('./routes/progress.routes');
const bookingRoutes = require('./routes/booking.routes');
 
const app = express();
 
// ── Middleware ──────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(morgan(process.env.NODE_ENV === 'development' ? 'dev' : 'combined'));
 
// ── Routes ─────────────────────────────────────────────
app.use('/api/auth',     authRoutes);
app.use('/api/classes',  classRoutes);
app.use('/api/workouts', workoutRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/bookings', bookingRoutes);
 
// Health check
app.get('/api/health', (req, res) => res.json({ status: 'ok', timestamp: new Date() }));
 
// 404 handler
app.use((req, res) => res.status(404).json({ message: 'Route not found' }));
 
// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    message: err.message || 'Internal Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
});

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log(' Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(` Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error(' MongoDB connection error:', err.message);
    process.exit(1); // Зупинити процес при критичній помилці
  });