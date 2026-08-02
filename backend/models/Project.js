const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, index: true },
    summary: { type: String, trim: true },
    description: { type: String, trim: true },
    challenges: { type: String, trim: true },
    solutions: { type: String, trim: true },
    lessonsLearned: { type: String, trim: true },

    coverImage: { url: String, publicId: String },
    screenshots: [{ url: String, publicId: String }],
    videoUrl: String,
    logo: { url: String, publicId: String },
    documentation: { url: String, publicId: String, label: String },

    githubUrl: String,
    liveUrl: String,
    figmaUrl: String,

    techStack: [{ type: String, trim: true }],
    category: { type: String, trim: true },
    tags: [{ type: String, trim: true }],

    featured: { type: Boolean, default: false },
    status: { type: String, enum: ['draft', 'published'], default: 'draft' },
    completionDate: Date,
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

projectSchema.index({ status: 1, order: 1 });

module.exports = mongoose.model('Project', projectSchema);
