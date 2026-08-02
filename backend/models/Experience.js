const mongoose = require('mongoose');

const experienceSchema = new mongoose.Schema(
  {
    company: { type: String, required: true, trim: true },
    position: { type: String, required: true, trim: true },
    employmentType: { type: String, trim: true }, // e.g. Internship, Full-time, Contract
    responsibilities: { type: String, trim: true },
    technologies: [{ type: String, trim: true }],
    startDate: Date,
    endDate: Date,
    achievements: { type: String, trim: true },
    logo: { url: String, publicId: String },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Experience', experienceSchema);
