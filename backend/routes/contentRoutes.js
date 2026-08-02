const express = require('express');
const buildCrud = require('../utils/genericCrud');
const { protect } = require('../middleware/auth');

const Education = require('../models/Education');
const Experience = require('../models/Experience');
const Certification = require('../models/Certification');
const Skill = require('../models/Skill');
const Achievement = require('../models/Achievement');
const SocialLink = require('../models/SocialLink');

// Each entry becomes GET /api/<path> (public) and
// GET/POST /api/<path>, PUT/DELETE /api/<path>/:id (admin only).
const RESOURCES = [
  { path: 'education', model: Education },
  { path: 'experience', model: Experience },
  { path: 'certifications', model: Certification },
  { path: 'skills', model: Skill },
  { path: 'achievements', model: Achievement },
  { path: 'social-links', model: SocialLink },
];

function mountContentRoutes(app) {
  RESOURCES.forEach(({ path, model }) => {
    const router = express.Router();
    const crud = buildCrud(model);

    router.get('/', crud.list);
    router.get('/:id', crud.getOne);
    router.post('/', protect, crud.create);
    router.put('/:id', protect, crud.update);
    router.delete('/:id', protect, crud.remove);

    app.use(`/api/${path}`, router);
  });
}

module.exports = mountContentRoutes;
