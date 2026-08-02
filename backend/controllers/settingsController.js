const SiteSettings = require('../models/SiteSettings');
const asyncHandler = require('../utils/asyncHandler');

// GET /api/settings  (public)
const getSettings = asyncHandler(async (req, res) => {
  let settings = await SiteSettings.findOne({ key: 'main' });
  if (!settings) settings = await SiteSettings.create({ key: 'main' }); // first-run default
  res.json(settings);
});

// PUT /api/settings  (admin)
const updateSettings = asyncHandler(async (req, res) => {
  const settings = await SiteSettings.findOneAndUpdate({ key: 'main' }, req.body, {
    new: true,
    upsert: true,
    runValidators: true,
  });
  res.json(settings);
});

module.exports = { getSettings, updateSettings };
