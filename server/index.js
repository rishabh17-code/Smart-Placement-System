const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// --- 1. MIDDLEWARES ---

// FIXED: CORS settings for Production (Vercel) and Local
app.use(cors({
  origin: [
    "http://localhost:5173", 
    "https://smart-placement-system-kappa.vercel.app" // Aapka Vercel URL
  ],
  credentials: true
}));

// FIXED: JSON Parser (Warna req.body khali rahegi aur validation error aayega)
app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));

// --- 2. DATABASE CONNECTION ---
mongoose.connect(process.env.MONGO_URI || 'your_mongodb_connection_string')
  .then(() => console.log('✅ MongoDB Connected Successfully'))
  .catch(err => console.error('❌ MongoDB Connection Error:', err));

// --- 3. ROUTES ---
// Saare routes jo humne banaye hain unhe yahan mount karein
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/jobs', require('./routes/jobRoutes'));
app.use('/api/applications', require('./routes/applicationRoutes'));
app.use('/api/student', require('./routes/studentRoutes'));

// Root route for testing backend status
app.get('/', (req, res) => {
  res.send('Smart Placement API is Running... 🚀');
});

// --- 4. GLOBAL ERROR HANDLER ---
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ msg: 'Something went wrong on the server!' });
});

// --- 5. SERVER START ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server started on port ${PORT}`);
});