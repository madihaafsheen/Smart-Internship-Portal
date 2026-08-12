const express = require('express');
const router = express.Router();
const internshipController = require('../controllers/internshipController');
const { auth, checkRole } = require('../middleware/authMiddleware');

// @route   GET api/internships
// @desc    Get list of internships with filters
// @access  Public
router.get('/', internshipController.getInternships);

// @route   GET api/internships/:id
// @desc    Get details of a single internship
// @access  Public
router.get('/:id', internshipController.getInternshipById);

// @route   POST api/internships
// @desc    Create a new internship listing
// @access  Private (Company only)
router.post('/', auth, checkRole(['Company']), internshipController.createInternship);

// @route   PUT api/internships/:id
// @desc    Update an internship listing
// @access  Private (Company or Admin)
router.put('/:id', auth, checkRole(['Company', 'Admin']), internshipController.updateInternship);

// @route   DELETE api/internships/:id
// @desc    Delete an internship listing
// @access  Private (Company or Admin)
router.delete('/:id', auth, checkRole(['Company', 'Admin']), internshipController.deleteInternship);

module.exports = router;
