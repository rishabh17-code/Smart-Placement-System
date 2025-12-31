const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db.js');

// 1. Load Environment Variables
dotenv.config();

// 2. Connect Database
connectDB();

const app = express();

// 3. Optimized CORS Middleware
// Jab aapka frontend deploy ho jaye, toh .env mein FRONTEND_URL daal dena
app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173", // Vite ka default port
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

// 4. Body Parser Middleware
app.use(express.json());

// 5. Routes Integration
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/ai', require('./routes/aiRoutes'));
app.use('/api/student', require('./routes/studentRoutes'));
app.use('/api/jobs', require('./routes/jobRoutes'));
app.use('/api/applications', require('./routes/applicationRoutes'));

// 6. Health Check Route
app.get('/', (req, res) => res.send('Smart Placement System API Running... ✅'));

// 7. Port Configuration
// Render automatically PORT assign karta hai, isliye process.env.PORT zaroori hai
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server started on port ${PORT}`);
});