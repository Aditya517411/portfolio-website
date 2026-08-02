const Resume = require('../models/Resume');
const asyncHandler = require('../utils/asyncHandler');
const { cloudinary } = require('../config/cloudinary');

// GET /api/resume  (public — the active version only)
const getActiveResume = asyncHandler(async (req, res) => {
  const resume = await Resume.findOne({ active: true }).sort({ createdAt: -1 });
  if (!resume) return res.status(404).json({ message: 'No resume uploaded yet' });
  res.json(resume);
});

// GET /api/resume/admin/all  (admin — version history)
const listResumes = asyncHandler(async (req, res) => {
  const resumes = await Resume.find().sort({ createdAt: -1 });
  res.json(resumes);
});

// POST /api/resume  (admin — upload new version; body.file set by upload middleware)
const uploadResume = asyncHandler(async (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

  const makeActive = req.body.active === 'true' || req.body.active === true;
  if (makeActive) {
    await Resume.updateMany({ active: true }, { active: false });
  }

  const resume = await Resume.create({
    label: req.body.label || 'Resume',
    file: { url: req.file.path, publicId: req.file.filename },
    active: makeActive,
  });

  res.status(201).json(resume);
});

// PUT /api/resume/:id/activate  (admin — make this version the public one)
const activateResume = asyncHandler(async (req, res) => {
  const resume = await Resume.findById(req.params.id);
  if (!resume) return res.status(404).json({ message: 'Not found' });

  await Resume.updateMany({ active: true }, { active: false });
  resume.active = true;
  await resume.save();
  res.json(resume);
});

// DELETE /api/resume/:id  (admin)
const deleteResume = asyncHandler(async (req, res) => {
  const resume = await Resume.findByIdAndDelete(req.params.id);
  if (!resume) return res.status(404).json({ message: 'Not found' });
  if (resume.file?.publicId) {
    await cloudinary.uploader.destroy(resume.file.publicId, { resource_type: 'raw' });
  }
  res.json({ message: 'Deleted' });
});

module.exports = { getActiveResume, listResumes, uploadResume, activateResume, deleteResume };
