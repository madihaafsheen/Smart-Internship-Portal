const express = require('express');
const router = express.Router();
const applicationController = require('../controllers/applicationController');
const { auth, checkRole } = require('../middleware/authMiddleware');

// @route   POST api/applications
// @desc    Apply for an internship
// @access  Private (Student only)
router.post('/', auth, checkRole(['Student']), applicationController.applyForInternship);

// @route   GET api/applications
// @desc    Get applications list matching role scope
// @access  Private (Student, Company, Admin)
router.get('/', auth, checkRole(['Student', 'Company', 'Admin']), applicationController.getApplications);

// @route   PUT api/applications/:id
// @desc    Update application status (Accept / Reject)
// @access  Private (Company only)
router.put('/:id', auth, checkRole(['Company']), applicationController.updateApplicationStatus);

module.exports = router;
