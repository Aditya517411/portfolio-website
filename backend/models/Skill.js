const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: { type: String, trim: true }, // e.g. Cyber Security, Frontend, Backend
    proficiency: { type: Number, min: 0, max: 100, default: 50 },
    icon: { type: String, trim: true }, // icon key or URL
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Skill', skillSchema);
