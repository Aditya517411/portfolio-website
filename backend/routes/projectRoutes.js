const express = require('express');
const { protect } = require('../middleware/auth');
const {
  listProjects,
  listAllProjects,
  getProject,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
} = require('../controllers/projectController');

const router = express.Router();

router.get('/admin/all', protect, listAllProjects);
router.get('/admin/:id', protect, getProjectById);

router.get('/', listProjects);
router.get('/:slug', getProject);
router.post('/', protect, createProject);
router.put('/:id', protect, updateProject);
router.delete('/:id', protect, deleteProject);

module.exports = router;
