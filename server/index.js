const path = require('path');
const fs = require('fs');
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const dotenv = require('dotenv');

dotenv.config();
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');
const videosRoutes = require('./routes/videos');
const { errorHandler } = require('./middleware/error');

connectDB();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

app.use('/api/auth', authRoutes);
app.use('/api/videos', videosRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', nodeEnv: process.env.NODE_ENV || 'development' });
});

app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`StreamForge server listening on port ${PORT}`);
});
