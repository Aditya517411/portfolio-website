const slugify = require('slugify');
const BlogPost = require('../models/BlogPost');
const asyncHandler = require('../utils/asyncHandler');

async function uniqueSlug(title, excludeId) {
  const base = slugify(title, { lower: true, strict: true });
  let slug = base;
  let i = 1;
  // eslint-disable-next-line no-await-in-loop
  while (await BlogPost.findOne({ slug, _id: { $ne: excludeId } })) {
    slug = `${base}-${i++}`;
  }
  return slug;
}

function estimateReadingTime(content = '') {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200)); // ~200 wpm
}

// GET /api/blog  (public — published only, optional ?category= / ?tag= / ?search=)
const listPosts = asyncHandler(async (req, res) => {
  const filter = { status: 'published' };
  if (req.query.category) filter.category = req.query.category;
  if (req.query.tag) filter.tags = req.query.tag;
  if (req.query.search) filter.title = { $regex: req.query.search, $options: 'i' };
  const posts = await BlogPost.find(filter).sort({ publishedAt: -1 });
  res.json(posts);
});

// GET /api/blog/admin/all  (admin — all statuses)
const listAllPosts = asyncHandler(async (req, res) => {
  const posts = await BlogPost.find().sort({ createdAt: -1 });
  res.json(posts);
});

// GET /api/blog/:slug  (public)
const getPost = asyncHandler(async (req, res) => {
  const post = await BlogPost.findOne({ slug: req.params.slug, status: 'published' });
  if (!post) return res.status(404).json({ message: 'Post not found' });

  // "Related posts" — same category, excluding this one.
  const related = await BlogPost.find({
    status: 'published',
    category: post.category,
    _id: { $ne: post._id },
  })
    .limit(3)
    .select('title slug excerpt coverImage');

  res.json({ post, related });
});

// GET /api/blog/admin/:id  (admin, by id)
const getPostById = asyncHandler(async (req, res) => {
  const post = await BlogPost.findById(req.params.id);
  if (!post) return res.status(404).json({ message: 'Post not found' });
  res.json(post);
});

// POST /api/blog  (admin)
const createPost = asyncHandler(async (req, res) => {
  const slug = await uniqueSlug(req.body.title);
  const readingTimeMinutes = estimateReadingTime(req.body.content);
  const payload = { ...req.body, slug, readingTimeMinutes };
  if (payload.status === 'published' && !payload.publishedAt) {
    payload.publishedAt = new Date();
  }
  const post = await BlogPost.create(payload);
  res.status(201).json(post);
});

// PUT /api/blog/:id  (admin)
const updatePost = asyncHandler(async (req, res) => {
  const existing = await BlogPost.findById(req.params.id);
  if (!existing) return res.status(404).json({ message: 'Post not found' });

  const update = { ...req.body };
  if (req.body.title && req.body.title !== existing.title) {
    update.slug = await uniqueSlug(req.body.title, existing._id);
  }
  if (req.body.content) {
    update.readingTimeMinutes = estimateReadingTime(req.body.content);
  }
  if (update.status === 'published' && existing.status !== 'published' && !update.publishedAt) {
    update.publishedAt = new Date();
  }

  const post = await BlogPost.findByIdAndUpdate(req.params.id, update, {
    new: true,
    runValidators: true,
  });
  res.json(post);
});

// DELETE /api/blog/:id  (admin)
const deletePost = asyncHandler(async (req, res) => {
  const post = await BlogPost.findByIdAndDelete(req.params.id);
  if (!post) return res.status(404).json({ message: 'Post not found' });
  res.json({ message: 'Deleted' });
});

module.exports = {
  listPosts,
  listAllPosts,
  getPost,
  getPostById,
  createPost,
  updatePost,
  deletePost,
};
