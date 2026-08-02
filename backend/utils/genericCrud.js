const asyncHandler = require('./asyncHandler');

// Builds { list, getOne, create, update, remove } handlers for any Mongoose model
// that doesn't need bespoke logic (no slugs, no file-upload orchestration).
// Public routes only ever hit `list`/`getOne`; `create`/`update`/`remove` sit
// behind the `protect` middleware in the route file.
function buildCrud(Model) {
  const list = asyncHandler(async (req, res) => {
    const items = await Model.find().sort({ order: 1, createdAt: -1 });
    res.json(items);
  });

  const getOne = asyncHandler(async (req, res) => {
    const item = await Model.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Not found' });
    res.json(item);
  });

  const create = asyncHandler(async (req, res) => {
    const item = await Model.create(req.body);
    res.status(201).json(item);
  });

  const update = asyncHandler(async (req, res) => {
    const item = await Model.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!item) return res.status(404).json({ message: 'Not found' });
    res.json(item);
  });

  const remove = asyncHandler(async (req, res) => {
    const item = await Model.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Deleted' });
  });

  return { list, getOne, create, update, remove };
}

module.exports = buildCrud;
