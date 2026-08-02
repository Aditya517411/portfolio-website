const mongoose = require('mongoose');

// Singleton document — always one record, fetched/updated by fixed key "main".
const siteSettingsSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'main', unique: true },

    // Hero
    name: { type: String, default: 'Aditya' },
    roles: [{ type: String, trim: true }], // typing-effect rotating titles
    profilePhoto: { url: String, publicId: String },
    stats: {
      totalProjects: { type: Number, default: 0 },
      certifications: { type: Number, default: 0 },
      labsSolved: { type: Number, default: 0 },
      tryHackMeRank: { type: String, default: '' },
      githubRepos: { type: Number, default: 0 },
      yearsLearning: { type: Number, default: 0 },
      blogPosts: { type: Number, default: 0 },
    },

    // About
    introduction: { type: String, default: '' },
    biography: { type: String, default: '' },
    careerGoal: { type: String, default: '' },
    mission: { type: String, default: '' },
    vision: { type: String, default: '' },
    professionalSummary: { type: String, default: '' },
    interests: [{ type: String, trim: true }],
    languages: [{ type: String, trim: true }],
    softSkills: [{ type: String, trim: true }],

    // Contact
    officeAddress: { type: String, default: '' },
    workingHours: { type: String, default: '' },
    whatsapp: { type: String, default: '' },
    telegram: { type: String, default: '' },

    // SEO
    seoTitle: { type: String, default: '' },
    seoDescription: { type: String, default: '' },
    ogImage: { url: String, publicId: String },

    // Theme
    theme: {
      mode: { type: String, enum: ['dark', 'light', 'system'], default: 'system' },
      accent: { type: String, default: '#00e5ff' },
      secondaryAccent: { type: String, default: '#7c3aed' },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('SiteSettings', siteSettingsSchema);
