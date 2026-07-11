const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

// Load env variables
dotenv.config();

const app = express();

// ─── Middleware ─────────────────────────────
app.use(express.json());

// ✅ FIXED CORS FOR VERCEL + LOCALHOST + PREFLIGHT
app.use(
  cors({
    origin: [
    'http://localhost:5173',
    'https://localhost',
    'capacitor://localhost',
  process.env.CLIENT_URL,
  'https://smart-task-manager-git-main-s-karuppannans-projects.vercel.app',
  'https://smart-task-manager-7sgsmh0i7-s-karuppannans-projects.vercel.app',
],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// ✅ HANDLE PREFLIGHT REQUESTS
app.options('*', cors());

// ─── ROOT ROUTE ─────────────────────────────
app.get('/', (req, res) => {
  res.send('Backend is running 🚀');
});

// ─── Routes ────────────────────────────────
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/tasks', require('./routes/taskRoutes'));

// ─── Health Check ──────────────────────────
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    time: new Date().toISOString(),
  });
});

// ─── 404 Handler ───────────────────────────
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// ─── Error Handler ─────────────────────────
app.use((err, req, res, next) => {
  console.error('ERROR:', err.message);
  res.status(err.status || 500).json({
    message: err.message || 'Internal Server Error',
  });
});

// ─── Server + DB Start ─────────────────────
const PORT = process.env.PORT || 5000;

// Debug logs
console.log('MONGO_URI:', process.env.MONGO_URI ? 'Loaded ✅' : 'Missing ❌');
console.log('CLIENT_URL:', process.env.CLIENT_URL);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB Connected');

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ MongoDB Error:', err.message);
    process.exit(1);
  });