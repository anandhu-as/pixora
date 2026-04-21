const express = require('express');
const { generateImage } = require('../controllers/generateController');
const rateLimit = require('express-rate-limit');

const router = express.Router();

const generateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, 
  max: 50, 
  message: 'Too many image generation requests from this IP, please try again after 15 minutes',
});

router.post('/', generateLimiter, generateImage);

module.exports = router;
