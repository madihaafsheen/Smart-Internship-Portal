const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { auth, checkRole } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

// @route   PUT api/profile
// @desc    Update student or company profile details, including image/resume files
// @access  Private (Student, Company)
router.put(
  '/profile',
  auth,
  checkRole(['Student', 'Company']),
  upload.fields([
    { name: 'profileImage', maxCount: 1 },
    { name: 'resume', maxCount: 1 },
    { name: 'logo', maxCount: 1 }
  ]),
  userController.updateProfile
);

// @route   GET api/students
// @desc    Get list of all students
// @access  Private (Admin only)
router.get('/students', auth, checkRole(['Admin']), userController.getStudents);

// @route   GET api/companies
// @desc    Get list of all companies
// @access  Private (Admin only)
router.get('/companies', auth, checkRole(['Admin']), userController.getCompanies);

// @route   DELETE api/users/:id
// @desc    Moderate and delete a user account (Student or Company)
// @access  Private (Admin only)
router.delete('/users/:id', auth, checkRole(['Admin']), userController.deleteUser);

// @route   GET api/analytics
// @desc    Get administrative platform counters & status charts
// @access  Private (Admin only)
router.get('/analytics', auth, checkRole(['Admin']), userController.getAnalytics);

module.exports = router;
