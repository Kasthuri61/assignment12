// server.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const itemsRouter = require('./routes/items'); // our routes file

const app = express();
const PORT = process.env.PORT || 3000;

// --- Middleware: log request method + url ---
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.originalUrl}`);
  next();
});

// JSON body parser
app.use(express.json());

// --- Routes required by assignment ---
app.get('/', (req, res) => res.send('Inventory API is Running'));
app.get('/health', (req, res) => res.json({ status: 'ok', uptime: process.uptime() }));

// Items routes (POST /items, GET /items)
app.use('/items', itemsRouter);

// --- 404 handler (JSON) ---
app.use((req, res) => {
  res.status(404).json({ error: 'Not Found' });
});

// --- MongoDB connection + start server ---
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/inventory';

// ✅ No need for useNewUrlParser/useUnifiedTopology in mongoose v6+
mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log(' Connected to MongoDB');
    app.listen(PORT, () => console.log(` Server listening on port ${PORT}`));
  })
  .catch(err => {
    console.error(' Failed to connect to MongoDB:', err.message);
    process.exit(1);
  });
