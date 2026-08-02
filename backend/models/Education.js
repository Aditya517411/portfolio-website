const mongoose = require('mongoose');

const educationSchema = new mongoose.Schema(
  {
    institution: { type: String, required: true, trim: true },
    degree: { type: String, trim: true },
    major: { type: String, trim: true },
    grade: { type: String, trim: true },
    startDate: Date,
    endDate: Date,
    achievements: { type: String, trim: true },
    activities: { type: String, trim: true },
    description: { type: String, trim: true },
    skillsLearned: [{ type: String, trim: true }],
    logo: { url: String, publicId: String },
    certificateImage: { url: String, publicId: String },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Education', educationSchema);
