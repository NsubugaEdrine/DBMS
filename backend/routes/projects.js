const express = require('express');
const router = express.Router();
const projectController = require('../controllers/projectController');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');

// @route   POST api/projects
// @desc    Submit a project (with PDF upload)
// @access  Private (Students)
router.post('/', auth, upload.single('document'), projectController.submitProject);

// @route   GET api/projects
// @desc    Get projects (Approved by default for public)
// @access  Public (Optional auth)
router.get('/', projectController.getProjects);

// @route   GET api/projects/my
// @desc    Get authenticated user's projects
// @access  Private
router.get('/my', auth, projectController.getMyProjects);

// @route   PUT api/projects/:id/status
// @desc    Update project status
// @access  Private (Supervisor/Admin)
router.put('/:id/status', auth, projectController.updateProjectStatus);

module.exports = router;
