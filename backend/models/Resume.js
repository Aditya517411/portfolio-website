const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema(
  {
    label: { type: String, trim: true, default: 'Resume' }, // e.g. "2026 — General", "2026 — SOC roles"
    file: { url: String, publicId: String },
    active: { type: Boolean, default: false }, // which version is the public "current" one
  },
  { timestamps: true }
);

module.exports = mongoose.model('Resume', resumeSchema);
