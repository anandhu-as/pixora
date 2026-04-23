const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const generateRoute = require('./routes/generateRoute');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const allowedOrigins = (process.env.FRONTEND_ORIGIN || 'http://localhost:5173,http://127.0.0.1:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);
const localhostPattern = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i;

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow server-to-server requests (no Origin) and local dev hosts on any port.
      if (!origin || allowedOrigins.includes(origin) || localhostPattern.test(origin)) {
        return callback(null, true);
      }
      return callback(new Error('Not allowed by CORS'));
    },
  })
);
app.use(express.json({ limit: '10mb' }));

app.use('/api/generate', generateRoute);
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.get('/', (req, res) => {
  res.send('AI Image Generator API is running...');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
