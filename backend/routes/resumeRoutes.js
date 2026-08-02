const express = require('express');
const { protect } = require('../middleware/auth');
const { upload } = require('../config/cloudinary');
const {
  getActiveResume,
  listResumes,
  uploadResume,
  activateResume,
  deleteResume,
} = require('../controllers/resumeController');

const router = express.Router();

router.get('/', getActiveResume);
router.get('/admin/all', protect, listResumes);
router.post('/', protect, upload.single('file'), uploadResume);
router.put('/:id/activate', protect, activateResume);
router.delete('/:id', protect, deleteResume);

module.exports = router;
