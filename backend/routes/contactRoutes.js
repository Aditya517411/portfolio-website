const express = require('express');
const rateLimit = require('express-rate-limit');
const { protect } = require('../middleware/auth');
const { submitMessage, listMessages, markRead, deleteMessage } = require('../controllers/contactController');

const router = express.Router();

// Cap public submissions: 5 per 15 min per IP, to blunt spam/abuse.
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many messages sent. Try again later.' },
});

router.post('/', contactLimiter, submitMessage);
router.get('/', protect, listMessages);
router.put('/:id/read', protect, markRead);
router.delete('/:id', protect, deleteMessage);

module.exports = router;
