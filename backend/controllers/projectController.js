const slugify = require('slugify');
const Project = require('../models/Project');
const asyncHandler = require('../utils/asyncHandler');
const { cloudinary } = require('../config/cloudinary');

async function uniqueSlug(title, excludeId) {
  const base = slugify(title, { lower: true, strict: true });
  let slug = base;
  let i = 1;
  // eslint-disable-next-line no-await-in-loop
  while (await Project.findOne({ slug, _id: { $ne: excludeId } })) {
    slug = `${base}-${i++}`;
  }
  return slug;
}

// GET /api/projects  (public — published only)
const listProjects = asyncHandler(async (req, res) => {
  const filter = { status: 'published' };
  if (req.query.category) filter.category = req.query.category;
  if (req.query.tag) filter.tags = req.query.tag;
  const projects = await Project.find(filter).sort({ featured: -1, order: 1, createdAt: -1 });
  res.json(projects);
});

// GET /api/projects/admin/all  (admin — all statuses, for the CMS list view)
const listAllProjects = asyncHandler(async (req, res) => {
  const projects = await Project.find().sort({ order: 1, createdAt: -1 });
  res.json(projects);
});

// GET /api/projects/:slug  (public — published only)
const getProject = asyncHandler(async (req, res) => {
  const project = await Project.findOne({ slug: req.params.slug, status: 'published' });
  if (!project) return res.status(404).json({ message: 'Project not found' });
  res.json(project);
});

// GET /api/projects/admin/:id  (admin — by id, any status, for editing)
const getProjectById = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) return res.status(404).json({ message: 'Project not found' });
  res.json(project);
});

// POST /api/projects  (admin)
const createProject = asyncHandler(async (req, res) => {
  const slug = await uniqueSlug(req.body.title);
  const project = await Project.create({ ...req.body, slug });
  res.status(201).json(project);
});

// PUT /api/projects/:id  (admin)
const updateProject = asyncHandler(async (req, res) => {
  const existing = await Project.findById(req.params.id);
  if (!existing) return res.status(404).json({ message: 'Project not found' });

  const update = { ...req.body };
  if (req.body.title && req.body.title !== existing.title) {
    update.slug = await uniqueSlug(req.body.title, existing._id);
  }

  const project = await Project.findByIdAndUpdate(req.params.id, update, {
    new: true,
    runValidators: true,
  });
  res.json(project);
});

// DELETE /api/projects/:id  (admin) — also removes uploaded media from Cloudinary
const deleteProject = asyncHandler(async (req, res) => {
  const project = await Project.findByIdAndDelete(req.params.id);
  if (!project) return res.status(404).json({ message: 'Project not found' });

  const publicIds = [
    project.coverImage?.publicId,
    project.logo?.publicId,
    project.documentation?.publicId,
    ...(project.screenshots || []).map((s) => s.publicId),
  ].filter(Boolean);

  await Promise.allSettled(publicIds.map((id) => cloudinary.uploader.destroy(id)));
  res.json({ message: 'Deleted' });
});

module.exports = {
  listProjects,
  listAllProjects,
  getProject,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
};
