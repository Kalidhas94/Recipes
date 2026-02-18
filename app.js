require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');
const recipeRoutes = require('./routes/recipeRoutes');
const { errorHandler, notFound } = require('./middleware/errorMiddleware');

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// Health Check Route
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running successfully',
    timestamp: new Date().toISOString(),
  });
});

// API Routes
app.use('/api/recipes', recipeRoutes);

// 404 Not Found Handler
app.use(notFound);

// Error Handling Middleware
app.use(errorHandler);

module.exports = app;
