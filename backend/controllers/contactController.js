const nodemailer = require('nodemailer');
const validator = require('validator');
const ContactMessage = require('../models/ContactMessage');
const asyncHandler = require('../utils/asyncHandler');

let transporter = null;
if (process.env.SMTP_HOST) {
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
}

// POST /api/contact  (public)
const submitMessage = asyncHandler(async (req, res) => {
  const { name, email, phone, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ message: 'Name, email, and message are required' });
  }
  if (!validator.isEmail(email)) {
    return res.status(400).json({ message: 'Enter a valid email address' });
  }

  const saved = await ContactMessage.create({
    name: validator.escape(name),
    email,
    phone,
    subject: subject ? validator.escape(subject) : '',
    message: validator.escape(message),
  });

  // Email delivery is best-effort — the message is already safely stored either way.
  if (transporter && process.env.CONTACT_TO_EMAIL) {
    transporter
      .sendMail({
        from: process.env.SMTP_USER,
        to: process.env.CONTACT_TO_EMAIL,
        replyTo: email,
        subject: `[Portfolio contact] ${subject || 'New message'}`,
        text: `From: ${name} <${email}>\nPhone: ${phone || '—'}\n\n${message}`,
      })
      .catch((err) => console.error('Contact email failed to send:', err.message));
  }

  res.status(201).json({ message: 'Message received', id: saved._id });
});

// GET /api/contact  (admin — inbox)
const listMessages = asyncHandler(async (req, res) => {
  const messages = await ContactMessage.find().sort({ createdAt: -1 });
  res.json(messages);
});

// PUT /api/contact/:id/read  (admin — mark read/unread)
const markRead = asyncHandler(async (req, res) => {
  const msg = await ContactMessage.findByIdAndUpdate(
    req.params.id,
    { read: req.body.read !== undefined ? req.body.read : true },
    { new: true }
  );
  if (!msg) return res.status(404).json({ message: 'Not found' });
  res.json(msg);
});

// DELETE /api/contact/:id  (admin)
const deleteMessage = asyncHandler(async (req, res) => {
  const msg = await ContactMessage.findByIdAndDelete(req.params.id);
  if (!msg) return res.status(404).json({ message: 'Not found' });
  res.json({ message: 'Deleted' });
});

module.exports = { submitMessage, listMessages, markRead, deleteMessage };
