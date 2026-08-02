const express = require('express');
const { protect } = require('../middleware/auth');
const { upload, cloudinary } = require('../config/cloudinary');
const asyncHandler = require('../utils/asyncHandler');

const router = express.Router();

// POST /api/upload  (admin) — used for cover images, screenshots, logos, cert PDFs, etc.
// Frontend uploads here first, gets back { url, publicId }, then saves that object
// as part of whatever resource it's editing (project, education entry, settings...).
router.post(
  '/',
  protect,
  upload.single('file'),
  asyncHandler(async (req, res) => {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
    res.status(201).json({ url: req.file.path, publicId: req.file.filename });
  })
);

// DELETE /api/upload/:publicId  (admin) — remove an orphaned/replaced media asset.
// publicId may contain slashes (folder/name), so it's passed as a query param instead of :param.
router.delete(
  '/',
  protect,
  asyncHandler(async (req, res) => {
    const { publicId, resourceType } = req.query;
    if (!publicId) return res.status(400).json({ message: 'publicId is required' });
    await cloudinary.uploader.destroy(publicId, { resource_type: resourceType || 'image' });
    res.json({ message: 'Deleted' });
  })
);

module.exports = router;
