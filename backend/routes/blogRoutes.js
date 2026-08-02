const express = require('express');
const { protect } = require('../middleware/auth');
const {
  listPosts,
  listAllPosts,
  getPost,
  getPostById,
  createPost,
  updatePost,
  deletePost,
} = require('../controllers/blogController');

const router = express.Router();

router.get('/admin/all', protect, listAllPosts);
router.get('/admin/:id', protect, getPostById);

router.get('/', listPosts);
router.get('/:slug', getPost);
router.post('/', protect, createPost);
router.put('/:id', protect, updatePost);
router.delete('/:id', protect, deletePost);

module.exports = router;
